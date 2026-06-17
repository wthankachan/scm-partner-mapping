import Link from "next/link"
import { notFound } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import scmData from "@/lib/scm-data.json"

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const industry = scmData.data.find((ind) => ind.industry.toLowerCase() === slug.toLowerCase())

  if (!industry || !industry.capabilities) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Industries
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-foreground">{industry.industry}</h1>
          <p className="text-muted-foreground mt-2">{industry.capabilities.length} capabilities available</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industry.capabilities.map((capability, index) => (
            <Link
              key={index}
              href={`/industry/${slug}/capability/${encodeURIComponent(capability.capability)}`}
              className="transition-transform hover:scale-105"
            >
              <Card className="h-full cursor-pointer hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg leading-tight">{capability.capability}</CardTitle>
                    <Badge variant={capability.type === "Horizontal" ? "secondary" : "outline"}>
                      {capability.type}
                    </Badge>
                  </div>
                  <CardDescription>{capability.usecases?.length || 0} use cases</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Click to explore use cases and solutions</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
