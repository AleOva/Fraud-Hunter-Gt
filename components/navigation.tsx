"use client"

export interface NavigationProps {
  currentPage: "analyzer" | "results" | "dashboard"
  onNavigate: (page: "analyzer" | "results" | "dashboard") => void
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-900 dark:to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold">🔍</div>
            <h1 className="text-lg sm:text-xl font-bold">Fraud Hunter GT</h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => onNavigate("analyzer")}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors ${
                currentPage === "analyzer" ? "bg-white text-blue-600" : "text-white hover:bg-blue-500"
              }`}
            >
              Analizador
            </button>
            <button
              onClick={() => onNavigate("dashboard")}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors ${
                currentPage === "dashboard" ? "bg-white text-blue-600" : "text-white hover:bg-blue-500"
              }`}
            >
              Estadísticas
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
