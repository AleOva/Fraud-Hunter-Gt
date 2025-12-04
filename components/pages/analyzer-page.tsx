"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { analyzeFraudMessage } from "@/lib/fraud-analyzer"

interface AnalyzerPageProps {
  onAnalysis: (result: any) => void
}

type MessageType = "SMS" | "WhatsApp" | "Facebook" | "Correo" | "Instagram"

export function AnalyzerPage({ onAnalysis }: AnalyzerPageProps) {
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState<MessageType>("SMS")
  const [loading, setLoading] = useState(false)

  const handleAnalyze = async () => {
    if (!message.trim()) {
      alert("Por favor ingresa un mensaje para analizar")
      return
    }

    setLoading(true)
    try {
      // Simulate API delay for more realistic UX
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const result = analyzeFraudMessage(message, messageType)
      onAnalysis(result)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
            🔍 Analizador Forense de Mensajes
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-balance">
            Pega cualquier mensaje sospechoso (SMS, WhatsApp, Email) para analizarlo
          </p>
        </div>

        <Card className="border-blue-200 dark:border-blue-900 shadow-lg">
          <CardHeader>
            <CardTitle className="text-blue-600 dark:text-blue-400">Análisis de Seguridad</CardTitle>
            <CardDescription>Tu mensaje se analiza localmente, no se almacena en nuestros servidores</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Message Type Selector */}
            <div className="space-y-2">
              <label className="block text-sm font-medium">Tipo de mensaje:</label>
              <select
                value={messageType}
                onChange={(e) => setMessageType(e.target.value as MessageType)}
                className="w-full px-4 py-2 border-2 border-blue-200 dark:border-blue-900 rounded-lg bg-white dark:bg-slate-800 focus:border-blue-500 focus:outline-none transition-colors"
              >
                <option>SMS</option>
                <option>WhatsApp</option>
                <option>Facebook</option>
                <option>Correo</option>
                <option>Instagram</option>
              </select>
            </div>

            {/* Message Input */}
            <div className="space-y-2">
              <label className="block text-sm font-medium">Contenido del mensaje:</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Pega aquí el mensaje sospechoso..."
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-slate-800 focus:border-blue-500 focus:outline-none transition-colors resize-none"
                rows={6}
              />
              <p className="text-xs text-gray-500 dark:text-gray-400">Máximo 5000 caracteres</p>
            </div>

            {/* Analyze Button */}
            <Button
              onClick={handleAnalyze}
              disabled={loading || !message.trim()}
              className="w-full bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="inline-block animate-spin">⏳</span>
                  Analizando...
                </span>
              ) : (
                <span>🔬 ANALIZAR MENSAJE</span>
              )}
            </Button>

            {/* Privacy Notice */}
            <div className="bg-blue-50 dark:bg-blue-950 border-l-4 border-blue-500 p-4 rounded">
              <p className="text-xs text-gray-700 dark:text-gray-300">
                <span className="font-semibold">🔒 Privacidad:</span> Tu mensaje se analiza localmente en tu navegador y
                no se envía a ningún servidor. Mantemos tu información completamente privada y segura.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
