"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"

interface Provider {
  name: string
  product: string
  persona?: string
  prodcutURL?: string
  productURL?: string
  validated?: string
  marketplaceURL?: string
  regions?: string[]
}

interface Solution {
  type: string
  providers?: Provider[]
}

interface Usecase {
  usecase: string
  alchemyURL?: string
  solutionsLibraryURL?: string
  solutions?: Solution[]
}

interface UsecaseCardProps {
  usecase: Usecase
  usecaseIndex: number
}

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
}

function sectionId(usecaseIndex: number, solutionType: string) {
  return `uc-${usecaseIndex}-${slugify(solutionType)}`
}

export function UsecaseCard({ usecase, usecaseIndex }: UsecaseCardProps) {
  const hasSolutions = usecase.solutions && usecase.solutions.length > 0

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{usecase.usecase}</CardTitle>
        {hasSolutions && (
          <CardDescription>
            {usecase.solutions!.length} solution type{usecase.solutions!.length !== 1 ? "s" : ""} available
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Clickable solution type badges — scroll to the matching section */}
        {hasSolutions && (
          <div className="flex flex-wrap gap-2">
            {usecase.solutions!.map((solution, sIndex) => (
              <a
                key={sIndex}
                href={`#${sectionId(usecaseIndex, solution.type)}`}
                onClick={(e) => {
                  e.preventDefault()
                  const el = document.getElementById(sectionId(usecaseIndex, solution.type))
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                }}
                className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold
                  bg-secondary text-secondary-foreground border-transparent
                  hover:bg-secondary/80 hover:underline cursor-pointer transition-colors"
              >
                {solution.type}
              </a>
            ))}
          </div>
        )}

        {/* Solution type sections with anchor ids */}
        {usecase.solutions?.map(
          (solution, sIndex) =>
            solution.providers && solution.providers.length > 0 && (
              <div
                key={sIndex}
                id={sectionId(usecaseIndex, solution.type)}
                className="space-y-3 mt-4 scroll-mt-6"
              >
                <h4 className="text-sm font-semibold text-muted-foreground">
                  {solution.type} Providers:
                </h4>
                {solution.providers.map((provider, pIndex) => (
                  <div key={pIndex} className="border border-border rounded-lg p-4 bg-card">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h5 className="font-semibold text-foreground">{provider.name}</h5>
                        <p className="text-sm text-muted-foreground">{provider.product}</p>
                        {provider.persona && (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Persona: {provider.persona}
                          </p>
                        )}
                      </div>
                      {provider.validated === "Yes" && (
                        <Badge variant="default" className="bg-green-600">
                          Validated
                        </Badge>
                      )}
                    </div>

                    {provider.regions && provider.regions.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {provider.regions.map((region, rIndex) => (
                          <Badge key={rIndex} variant="outline">
                            {region}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <div className="flex gap-2 mt-3">
                      {/* support both spellings: prodcutURL (legacy) and productURL (new) */}
                      {(provider.productURL || provider.prodcutURL) &&
                        (provider.productURL || provider.prodcutURL) !== "TBD" && (
                          <a
                            href={provider.productURL ?? provider.prodcutURL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                          >
                            Product <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      {provider.marketplaceURL && provider.marketplaceURL !== "TBD" && (
                        <a
                          href={provider.marketplaceURL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                        >
                          Marketplace <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ),
        )}

        {(usecase.alchemyURL || usecase.solutionsLibraryURL) &&
          usecase.alchemyURL !== "TBD" &&
          usecase.solutionsLibraryURL !== "TBD" && (
            <div className="flex flex-wrap gap-3 pt-2 border-t border-border">
              {usecase.alchemyURL && usecase.alchemyURL !== "TBD" && (
                <a
                  href={usecase.alchemyURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                >
                  Alchemy <ExternalLink className="h-3 w-3" />
                </a>
              )}
              {usecase.solutionsLibraryURL && usecase.solutionsLibraryURL !== "TBD" && (
                <a
                  href={usecase.solutionsLibraryURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                >
                  Solutions Library <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          )}
      </CardContent>
    </Card>
  )
}
