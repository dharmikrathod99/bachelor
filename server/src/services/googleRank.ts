export const DEFAULT_TRACKED_KEYWORDS = [
  'Ranu Patel Web Expert',
  'Local SEO consultant Ahmedabad',
  'Google Business Profile expert India',
  'Website strategy consultant',
  'AI search visibility consultant',
]

export interface GoogleRankResult {
  keyword: string
  rankedUrl: string
  pagePath: string
  pageTitle: string
  position: number | null
  snippet: string
  source: 'google-api'
}

export async function checkGoogleRankForKeyword(
  keyword: string,
  domain: string,
  apiKey: string,
  cx: string
): Promise<GoogleRankResult> {
  const cleanDomain = domain.replace(/^https?:\/\//i, '').replace(/\/+$/, '').toLowerCase()

  // Check top 20 results (2 pages of 10) via official Google Custom Search JSON API
  for (let start = 1; start <= 11; start += 10) {
    const url = `https://www.googleapis.com/customsearch/v1?key=${encodeURIComponent(apiKey)}&cx=${encodeURIComponent(cx)}&q=${encodeURIComponent(keyword)}&start=${start}&num=10`
    const res = await fetch(url)
    if (!res.ok) {
      const errBody = await res.text()
      throw new Error(`Google Search API error (${res.status}): ${errBody.slice(0, 180)}`)
    }

    const data = (await res.json()) as {
      items?: Array<{
        link?: string
        title?: string
        snippet?: string
      }>
    }

    const items = data.items ?? []
    for (let idx = 0; idx < items.length; idx++) {
      const item = items[idx]
      const link = item.link || ''
      if (link.toLowerCase().includes(cleanDomain)) {
        let pagePath = '/'
        try {
          pagePath = new URL(link).pathname || '/'
        } catch {
          pagePath = '/'
        }
        return {
          keyword,
          rankedUrl: link,
          pagePath,
          pageTitle: item.title || cleanDomain,
          position: start + idx,
          snippet: item.snippet || '',
          source: 'google-api',
        }
      }
    }

    if (items.length < 10) break
  }

  return {
    keyword,
    rankedUrl: '',
    pagePath: 'Not in top 20',
    pageTitle: '',
    position: null,
    snippet: `No page from ${cleanDomain} appeared in the top 20 Google results for this keyword.`,
    source: 'google-api',
  }
}
