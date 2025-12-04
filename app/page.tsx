"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { AnalyzerPage } from "@/components/pages/analyzer-page"
import { ResultsPage } from "@/components/pages/results-page"
import { DashboardPage } from "@/components/pages/dashboard-page"

type Page = "analyzer" | "results" | "dashboard"

interface AnalysisResult {
  fraudScore: number
  message: string
  phones: { number: string; reports: number }[]
  urls: { url: string; type: string; daysOld: number }[]
  patterns: string[]
  location: { zone: string; city: string; activity: number }
}

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>("analyzer")
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)

  const handleAnalysis = (result: AnalysisResult) => {
    setAnalysisResult(result)
    setCurrentPage("results")
  }

  const handleNavigate = (page: Page) => {
    if (page === "results" && !analysisResult) {
      setCurrentPage("analyzer")
    } else {
      setCurrentPage(page)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />

      <div className="max-w-7xl mx-auto">
        {currentPage === "analyzer" && <AnalyzerPage onAnalysis={handleAnalysis} />}
        {currentPage === "results" && analysisResult && (
          <ResultsPage result={analysisResult} onBack={() => setCurrentPage("analyzer")} />
        )}
        {currentPage === "dashboard" && <DashboardPage />}
      </div>
    </main>
  )
}
