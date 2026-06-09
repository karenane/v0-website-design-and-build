import { NextResponse } from 'next/server'

export const revalidate = 3600

type Article = {
  title: string
  link: string
  pubDate: string
  description: string
  categories: string[]
}

const MEDIUM_FEED = 'https://medium.com/feed/@kareniyakoregha'

function decode(input: string) {
  return input
    .replace(/<!\[CDATA\[/g, '')
    .replace(/\]\]>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
}

function stripHtml(input: string) {
  return decode(input)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function tag(block: string, name: string) {
  const match = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))
  return match ? match[1] : ''
}

export async function GET() {
  try {
    const res = await fetch(MEDIUM_FEED, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      next: { revalidate: 3600 },
    })

    if (!res.ok) {
      return NextResponse.json({ articles: [] satisfies Article[] })
    }

    const xml = await res.text()
    const items = xml.split('<item>').slice(1)

    const articles: Article[] = items.map((item) => {
      const raw = tag(item, 'content:encoded') || tag(item, 'description')
      const categories = [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)]
        .map((m) => decode(m[1]).trim())
        .filter(Boolean)
        .slice(0, 3)

      return {
        title: decode(tag(item, 'title')).trim(),
        link: decode(tag(item, 'link')).trim(),
        pubDate: tag(item, 'pubDate').trim(),
        description: stripHtml(raw).slice(0, 180),
        categories,
      }
    })

    return NextResponse.json({ articles })
  } catch {
    return NextResponse.json({ articles: [] satisfies Article[] })
  }
}
