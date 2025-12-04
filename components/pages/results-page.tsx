"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface AnalysisResult {
  fraudScore: number
  message: string
  phones: { number: string; reports: number }[]
  urls: { url: string; type: string; daysOld: number }[]
  patterns: string[]
  location: { zone: string; city: string; activity: number }
}

interface ResultsPageProps {
  result: AnalysisResult
  onBack: () => void
}

export function ResultsPage({ result, onBack }: ResultsPageProps) {
  const isHighRisk = result.fraudScore > 70
  const isMediumRisk = result.fraudScore > 40
  const isLowRisk = result.fraudScore <= 40

  const getRiskColor = () => {
    if (isHighRisk) return "bg-red-100 dark:bg-red-950 border-red-300 dark:border-red-900"
    if (isMediumRisk) return "bg-orange-100 dark:bg-orange-950 border-orange-300 dark:border-orange-900"
    return "bg-green-100 dark:bg-green-950 border-green-300 dark:border-green-900"
  }

  const getRiskTextColor = () => {
    if (isHighRisk) return "text-red-700 dark:text-red-200"
    if (isMediumRisk) return "text-orange-700 dark:text-orange-200"
    return "text-green-700 dark:text-green-200"
  }

  return (
    <div className="py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium flex items-center gap-2 mb-4"
        >
          ← Volver al analizador
        </button>

        {/* Risk Alert */}
        {isHighRisk && (
          <Card className={`${getRiskColor()} border-2 shadow-lg`}>
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="text-4xl">⚠️</div>
                <div className="flex-1">
                  <h3 className={`text-2xl font-bold ${getRiskTextColor()} mb-2`}>ALTO RIESGO DE FRAUDE DETECTADO</h3>
                  <p className={`${getRiskTextColor()} font-semibold text-lg`}>
                    Puntuación de riesgo: {result.fraudScore}%
                  </p>
                  <p className={getRiskTextColor()}>
                    Este mensaje presenta características muy sospechosas de una estafa potencial. Se recomienda no
                    interactuar con él.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {isMediumRisk && !isHighRisk && (
          <Card className={`${getRiskColor()} border-2 shadow-lg`}>
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="text-4xl">⚠️</div>
                <div className="flex-1">
                  <h3 className={`text-xl font-bold ${getRiskTextColor()} mb-2`}>RIESGO MODERADO DE FRAUDE</h3>
                  <p className={`${getRiskTextColor()} font-semibold`}>Puntuación de riesgo: {result.fraudScore}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {isLowRisk && (
          <Card className={`${getRiskColor()} border-2 shadow-lg`}>
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="text-4xl">✓</div>
                <div className="flex-1">
                  <h3 className={`text-xl font-bold ${getRiskTextColor()} mb-2`}>RIESGO BAJO</h3>
                  <p className={`${getRiskTextColor()} font-semibold`}>Puntuación de riesgo: {result.fraudScore}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Phones Found */}
        {result.phones.length > 0 && (
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-red-600 dark:text-red-400 flex items-center gap-2">
                📱 Números de Teléfono Encontrados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {result.phones.map((phone, idx) => (
                  <div key={idx} className="bg-red-50 dark:bg-red-950/30 border-l-4 border-red-500 p-4 rounded">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-red-700 dark:text-red-300">{phone.number}</p>
                        <p className="text-sm text-red-600 dark:text-red-400">Reportado {phone.reports} veces</p>
                      </div>
                      <div className="text-2xl">📍</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* URLs Found */}
        {result.urls.length > 0 && (
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-orange-600 dark:text-orange-400 flex items-center gap-2">
                🔗 URLs/Enlaces Detectados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {result.urls.map((urlItem, idx) => (
                  <div
                    key={idx}
                    className="bg-orange-50 dark:bg-orange-950/30 border-l-4 border-orange-500 p-4 rounded"
                  >
                    <p className="font-mono text-sm text-orange-700 dark:text-orange-300 break-all">{urlItem.url}</p>
                    <p className="text-sm text-orange-600 dark:text-orange-400 mt-2">
                      {urlItem.type} • Creado hace {urlItem.daysOld} días
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Fraud Patterns */}
        {result.patterns.length > 0 && (
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-green-600 dark:text-green-400 flex items-center gap-2">
                🎯 Patrones de Estafa Identificados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {result.patterns.map((pattern, idx) => (
                  <div
                    key={idx}
                    className="bg-green-100 dark:bg-green-950 border border-green-500 text-green-700 dark:text-green-200 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {pattern}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Location Map */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">🗺️ Mapa de Actividad en Guatemala</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-100 dark:bg-slate-800 rounded-lg p-8 text-center">
              <div className="text-6xl mb-4">🗺️</div>
              <p className="font-semibold mb-2">Actividad reportada principalmente en:</p>
              <p className="text-lg text-gray-700 dark:text-gray-300 font-bold">
                {result.location.zone}, {result.location.city}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                {result.location.activity} reportes en esta zona
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button className="flex-1 bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600 text-white font-semibold py-3">
            📄 Generar Reporte Forense (PDF)
          </Button>
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white font-semibold py-3">
            🚨 Reportar a Autoridades
          </Button>
          <Button
            onClick={onBack}
            className="flex-1 bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 text-white font-semibold py-3"
          >
            🔄 Analizar Otro Mensaje
          </Button>
        </div>
      </div>
    </div>
  )
}
