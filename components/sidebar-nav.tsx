"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, ChevronRight, Home, Layers } from "lucide-react"
import { useState } from "react"
import scmData from "@/lib/scm-data.json"

export function SidebarNav() {
  const pathname = usePathname()
  const [expandedIndustries, setExpandedIndustries] = useState<string[]>(["Consumer Packaged Goods", "Retail", "QSR"])

  const toggleIndustry = (industry: string) => {
    setExpandedIndustries((prev) =>
      prev.includes(industry) ? prev.filter((i) => i !== industry) : [...prev, industry],
    )
  }

  return (
    <aside className="fixed left-0 top-0 h-full w-64 border-r border-sidebar-border bg-sidebar overflow-y-auto">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-sidebar-foreground mb-6">SCM Solution Map</h2>

        <nav className="space-y-1">
          <Link
            href="/"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              pathname === "/"
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            }`}
          >
            <Home className="w-4 h-4" />
            Home
          </Link>

          <div className="pt-4">
            <p className="px-3 text-xs font-semibold text-sidebar-foreground/60 uppercase tracking-wider mb-2">
              Industries
            </p>
            {scmData.data.map((industryData) => {
              const industry = industryData.industry
              const isExpanded = expandedIndustries.includes(industry)
              const hasCapabilities = industryData.capabilities && industryData.capabilities.length > 0

              return (
                <div key={industry} className="mb-1">
                  <div className="flex items-center">
                    <Link
                      href={`/industry/${industry.toLowerCase()}`}
                      className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        pathname === `/industry/${industry.toLowerCase()}`
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                      }`}
                    >
                      <Layers className="w-4 h-4" />
                      {industry}
                    </Link>
                    {hasCapabilities && (
                      <button
                        onClick={() => toggleIndustry(industry)}
                        className="p-2 text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors"
                        aria-label={`${isExpanded ? "Collapse" : "Expand"} ${industry} capabilities`}
                      >
                        {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </button>
                    )}
                  </div>

                  {isExpanded && hasCapabilities && (
                    <div className="ml-6 mt-1 space-y-1 border-l border-sidebar-border pl-3">
                      {industryData.capabilities.map((capability) => (
                        <Link
                          key={capability.capability}
                          href={`/industry/${industry.toLowerCase()}/capability/${encodeURIComponent(
                            capability.capability,
                          )}`}
                          className={`block px-3 py-1.5 rounded-lg text-xs transition-colors ${
                            pathname ===
                            `/industry/${industry.toLowerCase()}/capability/${encodeURIComponent(capability.capability)}`
                              ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                              : "text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                          }`}
                        >
                          {capability.capability}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </nav>
      </div>
    </aside>
  )
}
