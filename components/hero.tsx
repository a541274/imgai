import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background">
      {/* Banana decorations */}
      <div className="absolute top-10 right-10 opacity-20 text-8xl rotate-12 hidden lg:block">🍌</div>
      <div className="absolute bottom-20 left-10 opacity-15 text-6xl -rotate-12 hidden lg:block">🍌</div>

      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span className="text-2xl">🍌</span>
            <span>The AI model that outperforms Flux Kontext</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance">Nano Banana</h1>

          <p className="text-xl lg:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform any image with simple text prompts. Nano-banana's advanced model delivers consistent character
            editing and scene preservation that surpasses Flux Kontext. Experience the future of AI image editing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="text-lg px-8 group">
              Start Editing
              <span className="ml-2 text-xl">🍌</span>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 group bg-transparent">
              View Examples
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-primary rounded-full" />
              <span>One-shot editing</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-primary rounded-full" />
              <span>Multi-image support</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-primary rounded-full" />
              <span>Natural language</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
