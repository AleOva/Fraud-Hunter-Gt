"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface StatCard {
  title: string
  value: string
  color: "blue" | "red" | "green" | "orange"
  icon: string
}

export function DashboardPage() {
  const stats: StatCard[] = [
    {
      title: "Mensajes Analizados Hoy",
      value: "1,247",
      color: "blue",
      icon: "📊",
    },
    {
      title: "Fraudes Detectados",
      value: "843 (68%)",
      color: "red",
      icon: "⚠️",
    },
    {
      title: "Método Más Común",
      value: "Suplantación BAC",
      color: "green",
      icon: "🎯",
    },
    {
      title: "Top Zona de Actividad",
      value: "Zona 18, CDGT",
      color: "orange",
      icon: "🗺️",
    },
  ]

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; text: string }> = {
      blue: {
        bg: "bg-blue-50 dark:bg-blue-950/30",
        border: "border-blue-200 dark:border-blue-900",
        text: "text-blue-700 dark:text-blue-300",
      },
      red: {
        bg: "bg-red-50 dark:bg-red-950/30",
        border: "border-red-200 dark:border-red-900",
        text: "text-red-700 dark:text-red-300",
      },
      green: {
        bg: "bg-green-50 dark:bg-green-950/30",
        border: "border-green-200 dark:border-green-900",
        text: "text-green-700 dark:text-green-300",
      },
      orange: {
        bg: "bg-orange-50 dark:bg-orange-950/30",
        border: "border-orange-200 dark:border-orange-900",
        text: "text-orange-700 dark:text-orange-300",
      },
    }
    return colors[color]
  }

  const recentReports = [
    {
      id: 1,
      type: "SMS",
      riskScore: 92,
      pattern: "Suplantación BAC",
      time: "Hace 2 min",
      status: "high",
    },
    {
      id: 2,
      type: "WhatsApp",
      riskScore: 65,
      pattern: "Fake Premium",
      time: "Hace 5 min",
      status: "medium",
    },
    {
      id: 3,
      type: "Email",
      riskScore: 78,
      pattern: "Phishing",
      time: "Hace 12 min",
      status: "high",
    },
    {
      id: 4,
      type: "SMS",
      riskScore: 32,
      pattern: "Marketing",
      time: "Hace 15 min",
      status: "low",
    },
    {
      id: 5,
      type: "Instagram",
      riskScore: 88,
      pattern: "Suplantación",
      time: "Hace 20 min",
      status: "high",
    },
  ]

  return (
    <div className="py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
            📊 Estadísticas de Fraude en Guatemala
          </h2>
          <p className="text-gray-600 dark:text-gray-400">Análisis en tiempo real de actividad fraudulenta</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => {
            const colors = getColorClasses(stat.color)
            return (
              <Card key={idx} className={`${colors.bg} border ${colors.border} shadow-md`}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.title}</p>
                      <p className={`text-2xl font-bold ${colors.text}`}>{stat.value}</p>
                    </div>
                    <div className="text-3xl">{stat.icon}</div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Recent Reports */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">📋 Reportes Recientes</CardTitle>
            <CardDescription>Últimos 5 mensajes analizados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-1 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Tipo</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Patrón</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Riesgo</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Tiempo</th>
                  </tr>
                </thead>
                <tbody>
                  {recentReports.map((report, idx) => (
                    <tr
                      key={idx}
                      className={`border-b border-gray-100 dark:border-gray-800 ${
                        idx % 2 === 0 ? "bg-gray-50 dark:bg-slate-800/50" : "bg-white dark:bg-slate-900/50"
                      } hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors`}
                    >
                      <td className="py-3 px-4">
                        <span className="font-medium text-gray-900 dark:text-white">{report.type}</span>
                      </td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{report.pattern}</td>
                      <td className="py-3 px-4 text-center">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                            report.status === "high"
                              ? "bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-200"
                              : report.status === "medium"
                                ? "bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-200"
                                : "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-200"
                          }`}
                        >
                          {report.riskScore}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{report.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
