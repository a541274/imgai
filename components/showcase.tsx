import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const examples = [
  {
    title: "Ultra-Fast Mountain Generation",
    time: "0.8 seconds",
    description: "Created in 0.8 seconds with Nano Banana's optimized neural engine",
    query: "majestic mountain landscape with snow peaks at sunset",
  },
  {
    title: "Instant Garden Creation",
    time: "0.6 seconds",
    description: "Complex scene rendered in milliseconds using Nano Banana technology",
    query: "beautiful zen garden with cherry blossoms and koi pond",
  },
  {
    title: "Real-time Beach Synthesis",
    time: "0.7 seconds",
    description: "Nano Banana delivers photorealistic results at lightning speed",
    query: "tropical beach with turquoise water and palm trees",
  },
  {
    title: "Rapid Aurora Generation",
    time: "0.9 seconds",
    description: "Advanced effects processed instantly with Nano Banana AI",
    query: "northern lights aurora borealis over snowy landscape",
  },
]

export function Showcase() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4">Showcase</h2>
          <p className="text-xl text-muted-foreground">Lightning-Fast AI Creations</p>
          <p className="text-muted-foreground mt-2">See what Nano Banana generates in milliseconds</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
          {examples.map((example, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-xl transition-shadow">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 relative overflow-hidden">
                <img
                  src={`/.jpg?height=400&width=600&query=${encodeURIComponent(example.query)}`}
                  alt={example.title}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  <span className="mr-1">🍌</span>
                  Nano Banana Speed
                </Badge>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{example.title}</h3>
                <p className="text-muted-foreground">{example.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <p className="text-lg mb-4">Experience the power of Nano Banana yourself</p>
          <Button size="lg" className="text-lg px-8">
            Try Nano Banana Generator
          </Button>
        </div>
      </div>
    </section>
  )
}
