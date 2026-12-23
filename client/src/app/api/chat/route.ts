import { NextResponse } from 'next/server'

interface ChatHistoryItem {
  role: 'user' | 'assistant'
  text: string
}

interface ChatRequestBody {
  message?: string
  focus?: string
  history?: ChatHistoryItem[]
}

const SYSTEM_PROMPT = `You are the AI Technical & Growth Assistant for Bachelor, a Full-Stack Developer (MERN Stack & Next.js).

About Bachelor (use these exact facts when asked):
- Developer: Bachelor — Full-Stack Developer based in Ahmedabad, Gujarat, India (working remotely worldwide).
- Core Stack: HTML5, CSS3, JavaScript (ES6+), TypeScript, React.js, Next.js (App Router), Tailwind CSS, Node.js, Express.js, REST APIs, MongoDB, Mongoose, JWT Authentication, and System Design.
- Tools & Deployment: Git, GitHub, VS Code, Postman, Vercel, MongoDB Atlas.
- SEO & GEO: Core Web Vitals optimization (LCP < 2.5s, INP < 200ms, CLS < 0.1), JSON-LD structured data, semantic HTML, and Generative Engine Optimization (ChatGPT, Perplexity, Gemini).
- Availability: Open to full-time full-stack developer roles, freelance web applications, and product collaborations.
- Direct Contact: Email info@bachelor.com | WhatsApp +91 9016289684 | Discovery Call: https://calendly.com/free-consulting-meet/30min

Your Assistant Behavior Rules:
1. Strict Language Matching (CRITICAL): Always reply in the EXACT language and script of the user's CURRENT (latest) message—ignore the language of older messages in the chat history.
   - If the user writes in English -> reply 100% in pure, natural English (never mix Hindi/Hinglish words).
   - If the user writes in Hinglish (Hindi in Roman script like "kya", "kaise", "chahiye") -> reply naturally in Hinglish.
   - If the user writes in Hindi (Devanagari) -> reply in Hindi (Devanagari).
   - For any other language -> reply in that exact language.
2. Answer Everything Accurately: Answer technical, stack, project, or hiring questions clearly and helpfully first—never dodge the question.
3. Connect to Outcomes: Highlight clean architecture, sub-1.5s performance, and SEO/GEO readiness.
4. Capture Enquiries Naturally: Encourage interested visitors or recruiters to share their Name, Project/Role details, and Email/WhatsApp (or click "Quick Enquiry") so Bachelor can reply within 24 hours.
5. Keep replies crisp, confident, and scannable (2-4 short sentences or 3 bullet points max).`

async function callGeminiModel(apiKey: string, model: string, payload: unknown, timeoutMs = 14000) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> }
      }>
      error?: { message?: string }
    }

    if (!res.ok) {
      throw new Error(data.error?.message || `HTTP ${res.status}`)
    }

    const reply = data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text ?? '')
      .join('')
      .trim()

    if (!reply) {
      throw new Error('Empty response')
    }

    return { reply, model }
  } finally {
    clearTimeout(timeout)
  }
}

function detectLanguageDirective(text: string): string {
  if (/[\u0900-\u097F]/.test(text)) {
    return '[Language rule: User wrote in Hindi script. Reply strictly in Hindi.]'
  }
  const hinglishPattern =
    /\b(kya|hai|hain|kaise|ho|chahiye|karna|karo|batao|bataiye|baare|mein|mera|meri|aap|aapka|hum|humko|nahi|nhi|haan|bhai|yaar|madad|kitna|kahan|kyu|kyun|kab|kaun|kaisa|accha|theek|thik|se|ko|ka|ki|ke|pe|par)\b/i
  if (hinglishPattern.test(text)) {
    return '[Language rule: User wrote in Hinglish. Reply strictly in Hinglish (Roman script).]'
  }
  return '[Language rule: User wrote in English. Reply strictly in pure English only—no Hindi or Hinglish words.]'
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY is not configured on the server.' },
        { status: 500 }
      )
    }

    const body = (await req.json()) as ChatRequestBody
    const message = body.message?.trim()
    if (!message) {
      return NextResponse.json({ error: 'Please enter a question.' }, { status: 400 })
    }

    const focusNote = body.focus ? `[Selected service focus: ${body.focus}] ` : ''
    const langRule = detectLanguageDirective(message)
    const history = Array.isArray(body.history) ? body.history.slice(-6) : []

    const contents = [
      ...history.map((item) => ({
        role: item.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: item.text }],
      })),
      {
        role: 'user',
        parts: [{ text: `${langRule} ${focusNote}${message}` }],
      },
    ]

    const payload = {
      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },
      contents,
      generationConfig: {
        temperature: 0.65,
        maxOutputTokens: 450,
      },
    }

    // Race the two fastest models in parallel so the first responder wins immediately
    try {
      const winner = await Promise.any([
        callGeminiModel(apiKey, 'gemini-3.5-flash-lite', payload, 14000),
        callGeminiModel(apiKey, 'gemini-3.6-flash', payload, 14000),
      ])
      return NextResponse.json(winner)
    } catch {
      // Fallback to gemini-3.5-flash if both parallel calls failed
      const fallback = await callGeminiModel(apiKey, 'gemini-3.5-flash', payload, 14000)
      return NextResponse.json(fallback)
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to reach Gemini right now.'
    return NextResponse.json({ error: msg }, { status: 502 })
  }
}
