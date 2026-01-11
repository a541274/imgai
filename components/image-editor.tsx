"use client"

import type React from "react"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Sparkles } from "lucide-react"

export function ImageEditor() {
  const [image, setImage] = useState<string | null>(null)
  const [prompt, setPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [outputImages, setOutputImages] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError("Image is too large (max 10MB)")
        return
      }
      const reader = new FileReader()
      reader.onload = (e) => {
        setImage(e.target?.result as string)
        setError(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGenerate = async () => {
    if (!image || !prompt || isGenerating) return

    setIsGenerating(true)
    setError(null)

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          imageDataUrl: image,
        }),
      })

      const data = (await res.json()) as { images?: string[]; error?: string }
      if (!res.ok) throw new Error(data.error || "Generation failed")

      setOutputImages(data.images || [])
      if (!data.images?.length) setError("No images returned by the API")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <section id="generator" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4">Get Started</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Try The AI Editor</p>
          <p className="text-muted-foreground">
            Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
            commands
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Prompt Engine
            </h3>
            <p className="text-sm text-muted-foreground mb-6">Transform your image with AI-powered editing</p>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label className="block text-sm font-medium">Upload Image</label>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Add Image
                  </Button>
                </div>
                <div className="relative">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                  >
                    {image ? (
                      <img
                        src={image || "/placeholder.svg"}
                        alt="Uploaded"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <>
                        <Upload className="h-12 w-12 text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">Click to upload image</p>
                        <p className="text-xs text-muted-foreground mt-1">Max 10MB</p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Main Prompt</label>
                <Textarea
                  placeholder="Describe your desired edits... e.g., 'place the person in a snowy mountain landscape'"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[120px]"
                />
              </div>

              {error ? <p className="text-sm text-destructive">{error}</p> : null}

              <Button
                onClick={handleGenerate}
                disabled={!image || !prompt || isGenerating}
                className="w-full"
                size="lg"
              >
                {isGenerating ? (
                  <>
                    <span className="animate-spin mr-2">🍌</span>
                    Generating...
                  </>
                ) : (
                  <>Generate Now</>
                )}
              </Button>
            </div>
          </Card>

          {/* Output Section */}
          <Card className="p-6 bg-muted/50">
            <h3 className="text-xl font-semibold mb-4">Output Gallery</h3>
            <p className="text-sm text-muted-foreground mb-6">Your ultra-fast AI creations appear here instantly</p>

            {isGenerating ? (
              <div className="flex flex-col items-center justify-center h-[400px] border-2 border-dashed border-border rounded-lg">
                <div className="text-center">
                  <div className="text-6xl mb-4">🍌</div>
                  <p className="text-muted-foreground">Generating...</p>
                </div>
              </div>
            ) : outputImages.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {outputImages.map((src, idx) => (
                  <img
                    key={`${src}-${idx}`}
                    src={src}
                    alt={`Generated ${idx + 1}`}
                    className="w-full h-[190px] object-cover rounded-lg border"
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-[400px] border-2 border-dashed border-border rounded-lg">
                <div className="text-center">
                  <div className="text-6xl mb-4">🍌</div>
                  <p className="text-muted-foreground">Ready for instant generation</p>
                  <p className="text-sm text-muted-foreground mt-2">Enter your prompt and unleash the power</p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  )
}
