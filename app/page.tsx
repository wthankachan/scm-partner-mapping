import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import scmData from "@/lib/scm-data.json"
import Image from "next/image"

export default function Home() {
  const industries = scmData.data

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground">Supply Chain Management Solutions</h1>
          <p className="text-muted-foreground mt-2">Explore capabilities across industries</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="mb-12 flex justify-center bg-white rounded-lg p-6 shadow-sm border border-border">
          <Image
            src="/supply-chain-landscape.svg"
            alt="Supply Chain Landscape Diagram"
            width={767}
            height={480}
            className="w-full max-w-4xl h-auto"
            priority
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => {
            const capabilityCount = industry.capabilities?.length || 0

            return (
              <Link
                key={industry.industry}
                href={`/industry/${industry.industry.toLowerCase()}`}
                className="transition-transform hover:scale-105"
              >
                <Card className="h-full cursor-pointer hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-2xl">{industry.industry}</CardTitle>
                    <CardDescription>
                      {capabilityCount > 0 ? `${capabilityCount} capabilities available` : "Coming soon"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {capabilityCount > 0 && (
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">
                          {industry.capabilities?.filter((c) => c.type === "Horizontal").length || 0} Horizontal
                        </Badge>
                        <Badge variant="outline">
                          {industry.capabilities?.filter((c) => c.type === "Vertical").length || 0} Vertical
                        </Badge>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </main>
    </div>
  )
}
