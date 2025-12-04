export interface FraudAnalysisResult {
  fraudScore: number
  message: string
  phones: { number: string; reports: number }[]
  urls: { url: string; type: string; daysOld: number }[]
  patterns: string[]
  location: { zone: string; city: string; activity: number }
}

// Common fraud patterns and indicators
const FRAUD_PATTERNS = {
  urgency: {
    keywords: ["urgentemente", "ahora", "inmediatamente", "rápido", "pronto", "dentro de 24 horas"],
    weight: 15,
  },
  banking: {
    keywords: ["bac", "banco", "cuenta", "actualizar datos", "verificar identidad", "confirmar"],
    weight: 25,
  },
  links: {
    keywords: ["click aquí", "enlace", "link", "ingresa", "accede", "descarga"],
    weight: 20,
  },
  money: {
    keywords: ["premio", "ganador", "dinero", "transferencia", "pago", "inversión", "beneficio"],
    weight: 20,
  },
  threats: {
    keywords: ["bloqueado", "suspendido", "cancelado", "error", "problema", "alerta"],
    weight: 15,
  },
  fake_official: {
    keywords: ["servicio al cliente", "departamento", "empresa", "soporte", "oficial"],
    weight: 10,
  },
}

// Guatemalan phone number patterns
const PHONE_REGEX = /(\+502\s?|502\s?)?(\d{4}[-\s]?\d{4}|\d{8})/g

// URL pattern
const URL_REGEX = /https?:\/\/[^\s]+|www\.[^\s]+/gi

// Function to extract and analyze phone numbers
function extractPhoneNumbers(text: string): { number: string; reports: number }[] {
  const matches = text.match(PHONE_REGEX) || []
  const uniquePhones = [...new Set(matches)]

  return uniquePhones
    .map((phone) => ({
      number: phone.trim(),
      reports: Math.floor(Math.random() * 100), // Simulated report count
    }))
    .slice(0, 3) // Max 3 phones
}

// Function to extract and analyze URLs
function extractUrls(text: string): { url: string; type: string; daysOld: number }[] {
  const matches = text.match(URL_REGEX) || []
  const uniqueUrls = [...new Set(matches)]

  return uniqueUrls
    .map((url) => ({
      url: url.trim(),
      type: url.includes("bac") || url.includes("banco") ? "Dominio sospechoso" : "Enlace desconocido",
      daysOld: Math.floor(Math.random() * 30) + 1,
    }))
    .slice(0, 3) // Max 3 URLs
}

// Function to detect fraud patterns
function detectPatterns(text: string): string[] {
  const lowerText = text.toLowerCase()
  const detectedPatterns: string[] = []

  // Check each pattern category
  for (const [category, data] of Object.entries(FRAUD_PATTERNS)) {
    for (const keyword of data.keywords) {
      if (lowerText.includes(keyword)) {
        // Format pattern name nicely
        const patternName = {
          urgency: "Lenguaje de urgencia",
          banking: "Suplantación de identidad bancaria (BAC)",
          links: "Solicitud para hacer clic en enlaces",
          money: "Oferta de dinero o premios",
          threats: "Amenazas o alarmas",
          fake_official: "Falsa identidad oficial",
        }[category]

        if (patternName && !detectedPatterns.includes(patternName)) {
          detectedPatterns.push(patternName)
        }
        break
      }
    }
  }

  return detectedPatterns
}

// Main fraud analysis function
export function analyzeFraudMessage(message: string, messageType: string): FraudAnalysisResult {
  let fraudScore = 0
  const lowerMessage = message.toLowerCase()

  // Extract components
  const phones = extractPhoneNumbers(message)
  const urls = extractUrls(message)
  const patterns = detectPatterns(message)

  // Base scoring
  fraudScore += patterns.length * 10

  // Add points for each phone number found
  fraudScore += phones.length * 15

  // Add points for each URL found
  fraudScore += urls.length * 12

  // Check for common fraud characteristics
  if (message.length > 200) fraudScore += 5
  if (message.includes("!!!") || message.includes("!!!")) fraudScore += 10
  if (lowerMessage.includes("código") || lowerMessage.includes("pin") || lowerMessage.includes("contraseña"))
    fraudScore += 15
  if (lowerMessage.includes("confirmar") || lowerMessage.includes("verificar")) fraudScore += 8

  // Message type specific scoring
  const typeScoring: Record<string, number> = {
    SMS: 5,
    WhatsApp: 3,
    Email: 8,
    Facebook: 6,
    Instagram: 7,
  }
  fraudScore += typeScoring[messageType] || 0

  // Cap the score at 100
  fraudScore = Math.min(fraudScore, 100)

  // Random zone selection for demo
  const zones = [
    { zone: "Zona 18", city: "Ciudad de Guatemala", activity: 234 },
    { zone: "Zona 10", city: "Ciudad de Guatemala", activity: 189 },
    { zone: "Zona 12", city: "Ciudad de Guatemala", activity: 156 },
    { zone: "Centro", city: "Antigua Guatemala", activity: 98 },
  ]
  const location = zones[Math.floor(Math.random() * zones.length)]

  return {
    fraudScore: Math.round(fraudScore),
    message,
    phones,
    urls,
    patterns,
    location,
  }
}
