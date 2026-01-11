import { NextResponse } from "next/server"

type OpenRouterMessageContent =
  | string
  | Array<
      | { type: "text"; text: string }
      | { type: "image_url"; image_url: { url: string } }
      | Record<string, unknown>
    >

type OpenRouterMessageImages = Array<
  | { type: "image_url"; image_url: { url: string } }
  | Record<string, unknown>
>

type OpenRouterChatCompletion = {
  choices?: Array<{
    message?: {
      content?: OpenRouterMessageContent
      images?: OpenRouterMessageImages
    }
  }>
  error?: { message?: string }
}

function extractImageUrlsFromParts(parts: Array<Record<string, unknown>>) {
  return parts
    .map((part) => {
      if (part && typeof part === "object" && "type" in part && part.type === "image_url") {
        const imageUrl = (part as { image_url?: { url?: string } }).image_url?.url
        return typeof imageUrl === "string" ? imageUrl : null
      }
      return null
    })
    .filter((url): url is string => Boolean(url))
}

function extractImageUrlsFromContent(content: OpenRouterMessageContent | undefined) {
  if (!content) return []

  if (Array.isArray(content)) return extractImageUrlsFromParts(content as Array<Record<string, unknown>>)

  if (typeof content === "string") {
    const urls: string[] = []
    const re = /(data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+|https?:\/\/[^\s"'()<>]+)\b/g
    for (const match of content.matchAll(re)) urls.push(match[1])
    return urls
  }

  return []
}

function extractImageUrlsFromMessageImages(images: OpenRouterMessageImages | undefined) {
  if (!images) return []
  return extractImageUrlsFromParts(images as Array<Record<string, unknown>>)
}

export async function POST(req: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: "Missing OPENROUTER_API_KEY (set it in .env.local)" },
      { status: 500 }
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const prompt = typeof (body as any)?.prompt === "string" ? (body as any).prompt.trim() : ""
  const imageDataUrl =
    typeof (body as any)?.imageDataUrl === "string" ? (body as any).imageDataUrl.trim() : ""

  if (!prompt) return NextResponse.json({ error: "Missing prompt" }, { status: 400 })
  if (!imageDataUrl.startsWith("data:image/")) {
    return NextResponse.json({ error: "Missing or invalid imageDataUrl" }, { status: 400 })
  }

  const referer = req.headers.get("referer") || req.headers.get("origin") || ""
  const siteUrl = process.env.OPENROUTER_SITE_URL || referer
  const appName = process.env.OPENROUTER_APP_NAME || "image-editor-clone"

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...(siteUrl ? { "HTTP-Referer": siteUrl } : {}),
      "X-Title": appName,
    },
    body: JSON.stringify({
      model: "google/gemini-2.5-flash-image",
      modalities: ["image", "text"],
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: imageDataUrl } },
          ],
        },
      ],
    }),
  })

  const data = (await res.json().catch(() => null)) as OpenRouterChatCompletion | null

  if (!res.ok) {
    const message = data?.error?.message || `OpenRouter request failed (${res.status})`
    return NextResponse.json({ error: message }, { status: 500 })
  }

  const message = data?.choices?.[0]?.message
  const images = [
    ...extractImageUrlsFromMessageImages(message?.images),
    ...extractImageUrlsFromContent(message?.content),
  ]

  return NextResponse.json({ images })
}
