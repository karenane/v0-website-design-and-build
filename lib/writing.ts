// lib/writing.ts
// Server-side data layer for /writing. Articles come from Karen's Medium RSS
// feed (via rss2json) and are filtered to an approved list — nothing else from
// the feed is published on the site.

const FEED_URL =
  'https://api.rss2json.com/v1/api.json?rss_url=' +
  encodeURIComponent('https://medium.com/feed/@karenane')

export const MEDIUM_PROFILE_URL = 'https://medium.com/@karenane'

// Only Medium posts whose URL contains one of these fragments are shown.
// Categories and the featured flag are editorial, curated per essay.
// Note: Medium RSS only serves the 10 most recent posts, so an approved essay
// older than that window won't appear until Medium's feed includes it again.
const APPROVED: { match: string; categories: string[]; featured?: boolean }[] = [
  {
    match: 'worrying-about-artificial-intelligence-is-a-waste-of-time',
    categories: ['Thoughts'],
    featured: true,
  },
  {
    match: 'defining-the-term-developed-for-africa-by-africans',
    categories: ['Thoughts', 'Building'],
  },
  {
    match: 'change-is-possible-if-you-dont-believe-do-nothing-f64b1d0d50e5',
    categories: ['Thoughts'],
  },
  {
    match:
      'reevaluating-the-term-developed-in-relation-to-countries-the-future-of-africa-ad2a0d885de8',
    categories: ['Thoughts', 'Building'],
  },
  {
    match:
      'market-and-product-positioning-strategies-for-targeting-a-new-user-segment-cc56c47d3599',
    categories: ['Product'],
  },
  {
    match:
      'how-to-inspire-users-to-take-action-when-your-job-is-fully-digital-6395fb027ae8',
    categories: ['Product'],
  },
]

export interface Article {
  slug: string
  title: string
  link: string // canonical Medium URL, tracking params stripped
  date: string // "February 2026" — index cards
  fullDate: string // "February 28, 2026" — article byline
  isoDate: string
  readTime: string
  categories: string[]
  excerpt: string
  featured: boolean
  content: string // cleaned Medium HTML
}

// What the index page passes to the client — everything but the heavy HTML.
export type ArticleSummary = Omit<Article, 'content'>

interface FeedItem {
  title?: string
  pubDate?: string
  link?: string
  content?: string
}

function decodeEntities(input: string) {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
}

function stripTags(html: string) {
  return decodeEntities(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
}

// Drop Medium's RSS tracking pixel and anything executable; keep the prose.
function cleanContent(html: string) {
  return html
    .replace(/<img[^>]*medium\.com\/_\/stat[^>]*>/g, '')
    .replace(/<(script|style|iframe|object|embed)[\s\S]*?<\/\1>/gi, '')
    .trim()
}

function canonicalLink(link: string) {
  return link.split('?')[0]
}

function slugFromLink(link: string) {
  const segment = canonicalLink(link).split('/').filter(Boolean).pop() ?? ''
  // Medium appends a hex post id; the site uses the readable part as the slug.
  return segment.replace(/-[0-9a-f]{8,}$/, '')
}

function excerptFrom(html: string, title: string) {
  // Figures contribute captions like "Image from unsplash.com" — not excerpt
  // material. Same for a first line that just repeats the title.
  let text = stripTags(html.replace(/<figure[\s\S]*?<\/figure>/gi, ' '))
  // Medium titles use hair spaces around em-dashes; stripTags collapsed the
  // body's whitespace already, so normalize the title the same way to compare.
  const plainTitle = title.replace(/\s+/g, ' ').trim().toLowerCase()
  if (plainTitle && text.toLowerCase().startsWith(plainTitle)) {
    text = text.slice(plainTitle.length).trim()
  }
  if (text.length <= 190) return text
  const cut = text.slice(0, 190)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

function readTimeFrom(html: string) {
  const words = stripTags(html).split(' ').length
  return `${Math.max(1, Math.round(words / 200))} min read`
}

export async function getArticles(): Promise<Article[]> {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 3600 } })
    if (!res.ok) return []
    const data = (await res.json()) as { status?: string; items?: FeedItem[] }
    if (data.status !== 'ok' || !Array.isArray(data.items)) return []

    const articles: Article[] = []
    for (const item of data.items) {
      const link = canonicalLink(item.link ?? '')
      const approved = APPROVED.find((entry) => link.includes(entry.match))
      if (!approved || !item.content) continue

      // rss2json dates look like "2026-02-28 19:37:47"; keep just the day so
      // formatting is stable regardless of server timezone.
      const published = new Date(`${(item.pubDate ?? '').slice(0, 10)}T00:00:00Z`)
      if (Number.isNaN(published.getTime())) continue

      const content = cleanContent(item.content)
      const title = decodeEntities(item.title ?? '').trim()
      articles.push({
        slug: slugFromLink(link),
        title,
        link,
        date: published.toLocaleDateString('en-US', {
          month: 'long',
          year: 'numeric',
          timeZone: 'UTC',
        }),
        fullDate: published.toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
          timeZone: 'UTC',
        }),
        isoDate: published.toISOString(),
        readTime: readTimeFrom(content),
        categories: approved.categories,
        excerpt: excerptFrom(content, title),
        featured: Boolean(approved.featured),
        content,
      })
    }

    return articles.sort((a, b) => b.isoDate.localeCompare(a.isoDate))
  } catch {
    return []
  }
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  return (await getArticles()).find((article) => article.slug === slug)
}
