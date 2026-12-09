import { getMockProperties } from '@/lib/search/mockData'
import { parseSearchParams } from '@/lib/search/params'
import { searchProperties } from '@/lib/search/search'

// Results depend on the query string and on today's date (listing dates), so never cache.
export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const parsed = parseSearchParams(new URL(request.url).searchParams)
  if (!parsed.ok) {
    return Response.json({ detail: parsed.errors }, { status: 422 })
  }
  return Response.json(searchProperties(parsed.params, getMockProperties()))
}
