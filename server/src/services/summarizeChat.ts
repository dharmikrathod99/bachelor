import type { IChatSummary } from '../models/ChatSession.js'

interface RawMsg {
  role: 'user' | 'assistant'
  text: string
}

export async function summarizeConversation(
  messages: RawMsg[]
): Promise<IChatSummary> {
  const userText = messages
    .filter((m) => m.role === 'user')
    .map((m) => m.text)
    .join(' | ')

  const fallback: IChatSummary = {
    clientNeed: userText.slice(0, 240) || 'General inquiry via chatbot',
    finalResult:
      messages[messages.length - 1]?.text.slice(0, 240) || 'Conversation completed.',
    recommendedService: 'Local SEO & Website Strategy',
    leadIntent: messages.length >= 4 ? 'High' : 'Medium',
    language: 'English',
    city: '',
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey || messages.length === 0) return fallback

  const transcript = messages
    .map((m) => `${m.role === 'user' ? 'Client' : 'Assistant'}: ${m.text}`)
    .join('\n')

  const prompt = `Analyze this completed website chatbot conversation and return ONLY valid JSON (no markdown fences) with these exact keys:
{
  "clientNeed": "1-2 sentence exact summary of what the client needs or asked for",
  "finalResult": "1-2 sentence summary of the final outcome/conclusion of the conversation",
  "recommendedService": "Best matching service (Local SEO | Google Business Profile | Website Strategy & Development | AI Search Visibility | Google Ads | Meta Ads | General Consultation)",
  "leadIntent": "High | Medium | Low",
  "language": "English | Hindi | Hinglish | Other",
  "city": "City or location if mentioned, else empty string"
}

Transcript:
${transcript}`

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 12000)

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 320 },
      }),
      signal: controller.signal,
    })

    if (!res.ok) return fallback

    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>
    }
    const raw = data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text ?? '')
      .join('')
      .trim()

    if (!raw) return fallback

    const cleaned = raw.replace(/^```json\s*/i, '').replace(/```$/i, '').trim()
    const parsed = JSON.parse(cleaned) as Partial<IChatSummary>

    return {
      clientNeed: parsed.clientNeed || fallback.clientNeed,
      finalResult: parsed.finalResult || fallback.finalResult,
      recommendedService: parsed.recommendedService || fallback.recommendedService,
      leadIntent:
        parsed.leadIntent === 'High' ||
        parsed.leadIntent === 'Medium' ||
        parsed.leadIntent === 'Low'
          ? parsed.leadIntent
          : fallback.leadIntent,
      language: parsed.language || fallback.language,
      city: parsed.city || '',
    }
  } catch {
    return fallback
  } finally {
    clearTimeout(timeout)
  }
}
