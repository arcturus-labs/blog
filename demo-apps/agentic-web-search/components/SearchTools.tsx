'use client'

import { useEffect, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useWebMCP } from 'use-webmcp-tool'
import { searchProperties, SearchParams, SearchResponse } from '@/lib/api'
import { toTitleCase } from '@/lib/searchUtils'

// llms.txt is served under the app's base path (see next.config.js).
const INSTRUCTIONS_URL = '/webmcp-home-search/llms.txt'

const schema = {
  type: 'object' as const,
  properties: {
    query: { type: 'string', description: 'Literal keywords, not a natural-language request.' },
    property_type: { type: 'array', items: { type: 'string', enum: ['house', 'condo', 'apartment', 'townhouse'] } },
    bedrooms: { type: 'array', items: { type: 'string', enum: ['0', '1', '2', '3', '4', '5'] } },
    min_price: { type: 'integer', minimum: 0 }, max_price: { type: 'integer', minimum: 0 },
    min_sqft: { type: 'integer', minimum: 0 }, max_sqft: { type: 'integer', minimum: 0 },
    sort: { type: 'string', enum: ['relevance', 'price_asc', 'price_desc', 'newest'] },
    update_page: { type: 'boolean', description: 'True to show this search to the user; false for background research.' },
  }, required: ['update_page'], additionalProperties: false,
}
type Args = SearchParams & { query?: string; update_page: boolean }
type Props = { query: string; setQuery: (q: string) => void; results: SearchResponse | null; loadedUrl: string | null; loading: boolean; error: string | null }

function paramsFromUrl(url: URLSearchParams): SearchParams {
  const number = (key: string) => url.has(key) ? Number(url.get(key)) : undefined
  return { q: url.get('q') || undefined, title: url.get('title') || undefined, description: url.get('description') || undefined,
    property_type: url.get('property_type')?.split(','), bedrooms: url.get('bedrooms')?.split(','),
    min_price: number('min_price'), max_price: number('max_price'), min_sqft: number('min_sqft'), max_sqft: number('max_sqft'), sort: url.get('sort') || 'relevance' }
}

export default function SearchTools({ query, setQuery, results, loadedUrl, loading, error }: Props) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const url = searchParams.toString()
  const baseline = useRef<string | null>(null)
  const dirtyFlag = useRef(true)
  const previous = useRef(JSON.stringify([url, query]))
  const current = useRef({ url, query, results, loading, error })
  current.current = { url, query, results, loading, error }
  const pending = useRef<{ url: string; resolve: () => void; reject: (e: Error) => void; timer: ReturnType<typeof setTimeout> } | null>(null)
  useEffect(() => {
    const signature = JSON.stringify([url, query])
    if (signature !== previous.current && !pending.current) dirtyFlag.current = true
    previous.current = signature
    const p = pending.current
    if (p && url === p.url && query === (searchParams.get('q') || '') && !loading) {
      if (error) { clearTimeout(p.timer); pending.current = null; p.reject(new Error('Search could not be displayed. Check the backend and try again.')); return }
      if (results && loadedUrl === url) { clearTimeout(p.timer); pending.current = null; baseline.current = JSON.stringify([url, query]); dirtyFlag.current = false; p.resolve() }
    }
  }, [url, query, results, loadedUrl, loading, error, searchParams])
  useEffect(() => () => { if (pending.current) { clearTimeout(pending.current.timer); pending.current.reject(new Error('Search page was closed.')); pending.current = null } }, [])

  useWebMCP({
    name: 'search_properties',
    description: 'Search the inventory with keywords and filters. Return up to 30 listings and full-search facets; optionally update the user’s page.',
    inputSchema: schema,
    annotations: { untrustedContentHint: true },
    async execute(args: Args) {
      const { query: text, update_page, ...filters } = args
      if (typeof update_page !== 'boolean') throw new Error('Choose update_page true or false.')
      if ((filters.min_price ?? 0) > (filters.max_price ?? Infinity) || (filters.min_sqft ?? 0) > (filters.max_sqft ?? Infinity)) throw new Error('Minimum values cannot exceed maximum values.')
      const q = text?.trim().toLowerCase() || undefined
      const params: SearchParams = { ...filters, q, title: q ? toTitleCase(q) : undefined, description: q }
      const response = await searchProperties(params)
      if (update_page) {
        if (pending.current) throw new Error('Another page update is in progress. Try again.')
        const next = new URLSearchParams()
        for (const [key, value] of Object.entries(params)) if (value !== undefined && value !== null && value !== '' && (!Array.isArray(value) || value.length)) next.set(key, Array.isArray(value) ? value.join(',') : String(value))
        const target = next.toString()
        setQuery(q || '')
        if (target === current.current.url && current.current.query === (q || '') && !current.current.loading && current.current.results && !current.current.error) {
          baseline.current = JSON.stringify([target, q || '']); dirtyFlag.current = false
        } else {
          await new Promise<void>((resolve, reject) => {
            const timer = setTimeout(() => { pending.current = null; reject(new Error('Page update timed out; check the page before retrying.')) }, 15000)
            pending.current = { url: target, resolve, reject, timer }
            router.push(target ? `/?${target}` : '/')
          })
        }
      }
      return { ...response, visible_count: Math.min(10, response.results.length), applied_search: params, page_updated: update_page }
    },
  })
  useWebMCP({
    name: 'get_instructions',
    description: 'REQUIRED FIRST STEP: call this before any other tool, at the start of every session. Returns the site\'s agent guide (llms.txt), which explains how this website works and the behaviors you must follow, including when and how to use search_properties and is_dirty, and where to open this page. Do not use the other tools or reply about this site until you have read it.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    async execute() {
      const response = await fetch(INSTRUCTIONS_URL)
      if (!response.ok) throw new Error(`Could not load instructions (HTTP ${response.status}).`)
      return { instructions: await response.text() }
    },
  })
  useWebMCP({
    name: 'is_dirty',
    description: 'Check whether the user changed the search page since the agent last updated it. When changed, return the current search and results.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, untrustedContentHint: true },
    async execute() {
      const state = current.current
      const dirty = dirtyFlag.current || baseline.current === null || baseline.current !== JSON.stringify([state.url, state.query])
      if (!dirty) return { dirty: false }
      const params = paramsFromUrl(new URLSearchParams(state.url))
      const response = await searchProperties(params)
      return { dirty: true, state: { search_text: state.query, submitted_search: params, results: response.results, total: response.total, visible_count: Math.min(10, response.results.length), facets: response.facets } }
    },
  })
  return null
}
