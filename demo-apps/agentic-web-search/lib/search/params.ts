import type { SearchRequestParams } from './types'

export interface ValidationError {
  type: string
  loc: [string, string]
  msg: string
  input: string
  ctx?: { ge: number }
}

export type ParsedParams =
  | { ok: true; params: SearchRequestParams }
  | { ok: false; errors: ValidationError[] }

const STRING_FIELDS = ['q', 'title', 'description', 'property_type', 'bedrooms'] as const
const INTEGER_FIELDS = ['min_price', 'max_price', 'min_sqft', 'max_sqft'] as const

// Whitespace as defined by Python's str.strip()/str.split() (differs slightly from JS \s).
export const PYTHON_WHITESPACE = '\\t\\n\\v\\f\\r \\x1c-\\x1f\\x85\\xa0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000'
const WHITESPACE_RUN = new RegExp(`[${PYTHON_WHITESPACE}]+`)
const WHITESPACE_EDGES = new RegExp(`^[${PYTHON_WHITESPACE}]+|[${PYTHON_WHITESPACE}]+$`, 'g')

// Integer syntax accepted for query values: optional sign, digits with single underscores
// between them, and an optional all-zero fraction ("12.0").
const INTEGER_PATTERN = /^[+-]?\d+(?:_\d+)*(?:\.0+)?$/

export function splitWords(text: string): string[] {
  return text.split(WHITESPACE_RUN).filter((word) => word !== '')
}

function parseInteger(raw: string): number | null {
  const text = raw.replace(WHITESPACE_EDGES, '')
  if (!INTEGER_PATTERN.test(text)) return null
  const value = Number(text.replace(/_/g, ''))
  return Number.isFinite(value) ? Math.trunc(value) : null
}

/**
 * Validate and default the query string for /api/search. When a key repeats the last
 * value wins; unknown keys are ignored. Errors mirror the shape of the original
 * FastAPI/pydantic 422 response body ({"detail": [...]}).
 */
export function parseSearchParams(searchParams: URLSearchParams): ParsedParams {
  const last = (key: string): string | null => {
    const values = searchParams.getAll(key)
    return values.length ? values[values.length - 1] : null
  }

  const params: SearchRequestParams = {
    q: null, title: null, description: null, property_type: null, bedrooms: null,
    min_price: null, max_price: null, min_sqft: null, max_sqft: null, sort: 'relevance',
  }
  const errors: ValidationError[] = []

  for (const key of STRING_FIELDS) params[key] = last(key)
  const sort = last('sort')
  if (sort !== null) params.sort = sort

  for (const key of INTEGER_FIELDS) {
    const raw = last(key)
    if (raw === null) continue
    const value = parseInteger(raw)
    if (value === null) {
      errors.push({ type: 'int_parsing', loc: ['query', key], msg: 'Input should be a valid integer, unable to parse string as an integer', input: raw })
    } else if (value < 0) {
      errors.push({ type: 'greater_than_equal', loc: ['query', key], msg: 'Input should be greater than or equal to 0', input: raw, ctx: { ge: 0 } })
    } else {
      params[key] = value
    }
  }

  return errors.length ? { ok: false, errors } : { ok: true, params }
}
