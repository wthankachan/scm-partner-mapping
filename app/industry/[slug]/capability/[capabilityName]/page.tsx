import Link from "next/link"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SolutionPieChart } from "@/components/solution-pie-chart"
import { UsecaseCard } from "@/components/usecase-card"
import scmData from "@/lib/scm-data.json"

export default async function CapabilityPage({
  params,
}: {
  params: Promise<{ slug: string; capabilityName: string }>
}) {
  const { slug, capabilityName } = await params
  const decodedCapabilityName = decodeURIComponent(capabilityName)

  const industry = scmData.data.find((ind) => ind.industry.toLowerCase() === slug.toLowerCase())

  if (!industry || !industry.capabilities) {
    notFound()
  }

  const capability = industry.capabilities.find((cap) => cap.capability === decodedCapabilityName)

  if (!capability) {
    notFound()
  }

  // Count total providers by solution type across all usecases
  const solutionCounts: Record<string, number> = {}

  capability.usecases?.forEach((usecase) => {
    usecase.solutions?.forEach((solution) => {
      if (!solution.type) return
      const count = solution.providers?.length ?? 0
      solutionCounts[solution.type] = (solutionCounts[solution.type] ?? 0) + count
    })
  })

  const COLORS: Record<string, string> = {
    "Partner Solution": "#3b82f6",
    "Guidance": "#10b981",
    "AWS Service": "#f59e0b",
    "Partner-(G)SI": "#8b5cf6",
  }

  const pieChartData = Object.entries(solutionCounts)
    .filter(([, value]) => value > 0)
    .map(([name, value]) => ({
      name,
      value,
      color: COLORS[name] ?? "#6b7280",
    }))

  const totalSolutions = Object.values(solutionCounts).reduce((sum, v) => sum + v, 0)

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <Link href={`/industry/${slug}`}>
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to {industry.industry}
            </Button>
          </Link>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">{capability.capability}</h1>
              <p className="text-muted-foreground mt-2">{capability.usecases?.length || 0} use cases</p>
            </div>
            <Badge variant={capability.type === "Horizontal" ? "secondary" : "outline"} className="text-sm">
              {capability.type}
            </Badge>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: use case cards */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Use Cases</h2>
            <div className="space-y-4">
              {capability.usecases?.map((usecase, index) => (
                <UsecaseCard key={index} usecase={usecase} usecaseIndex={index} />
              ))}
            </div>
          </div>

          {/* Right: overview + pie chart */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <p className="text-lg font-semibold text-foreground">{capability.type}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Use Cases</p>
                  <p className="text-lg font-semibold text-foreground">{capability.usecases?.length || 0}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Solutions</p>
                  <p className="text-lg font-semibold text-foreground">{totalSolutions}</p>
                </div>
              </CardContent>
            </Card>

            {totalSolutions > 0 && <SolutionPieChart data={pieChartData} />}
          </div>
        </div>
      </main>
    </div>
  )
}
