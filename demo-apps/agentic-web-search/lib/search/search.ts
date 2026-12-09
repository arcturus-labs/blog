import { splitWords } from './params'
import type {
  Facets,
  Property,
  PropertyFilters,
  ScoredProperty,
  SearchRequestParams,
  SearchResponse,
} from './types'

const MAX_RESULTS = 30
const MAX_VISIBLE = 10

/** Score = number of query words found among the title words plus the description words. */
export function scoreTitleAndDescription(
  properties: Property[],
  title?: string | null,
  description?: string | null,
): ScoredProperty[] {
  const titleWords = title ? splitWords(title).map((w) => w.toLowerCase()) : []
  const descriptionWords = description ? splitWords(description).map((w) => w.toLowerCase()) : []

  return properties.map((property) => {
    let score = 0
    if (title) {
      const propertyWords = splitWords(property.title).map((w) => w.toLowerCase())
      score += titleWords.filter((word) => propertyWords.includes(word)).length
    }
    if (description) {
      const propertyWords = splitWords(property.description).map((w) => w.toLowerCase())
      score += descriptionWords.filter((word) => propertyWords.includes(word)).length
    }
    return { ...property, score }
  })
}

function bedroomNumbers(bedrooms: string[]): number[] {
  return bedrooms.filter((b) => /^[0-9]+$/.test(b)).map((b) => parseInt(b, 10))
}

/** Keep properties that matched the text query; with no match at all, fall back to everything. */
function applyTextRelevance(
  properties: ScoredProperty[],
  title?: string | null,
  description?: string | null,
): ScoredProperty[] {
  if (!title && !description) return properties
  const matching = properties.filter((p) => p.score > 0)
  return matching.length === 0 ? properties : matching
}

function applyFilters(
  properties: ScoredProperty[],
  filters: PropertyFilters,
  skip: { propertyType?: boolean; bedrooms?: boolean; price?: boolean; sqft?: boolean } = {},
): ScoredProperty[] {
  let filtered = properties
  const { property_type, bedrooms, min_price, max_price, min_sqft, max_sqft } = filters

  if (property_type?.length && !skip.propertyType) {
    filtered = filtered.filter((p) => property_type.includes(p.property_type))
  }
  if (bedrooms?.length && !skip.bedrooms) {
    const counts = bedroomNumbers(bedrooms)
    filtered = filtered.filter((p) => counts.includes(p.bedrooms))
  }
  if (min_price != null && !skip.price) filtered = filtered.filter((p) => p.price >= min_price)
  if (max_price != null && !skip.price) filtered = filtered.filter((p) => p.price <= max_price)
  if (min_sqft != null && !skip.sqft) filtered = filtered.filter((p) => p.square_feet >= min_sqft)
  if (max_sqft != null && !skip.sqft) filtered = filtered.filter((p) => p.square_feet <= max_sqft)
  return filtered
}

export function filterProperties(properties: ScoredProperty[], filters: PropertyFilters): ScoredProperty[] {
  return applyFilters(applyTextRelevance(properties, filters.title, filters.description), filters)
}

export function calculateFacets(properties: Property[]): Facets {
  const facets: Facets = {
    property_type: {},
    bedrooms: {},
    price_ranges: {
      '0-500000': 0,
      '500000-750000': 0,
      '750000-1000000': 0,
      '1000000-1500000': 0,
      '1500000-999999999': 0,
    },
    square_feet_ranges: {
      '0-800': 0,
      '800-1200': 0,
      '1200-1800': 0,
      '1800-2500': 0,
      '2500-999999': 0,
    },
  }

  for (const property of properties) {
    facets.property_type[property.property_type] = (facets.property_type[property.property_type] ?? 0) + 1
    const bedroomKey = String(property.bedrooms)
    facets.bedrooms[bedroomKey] = (facets.bedrooms[bedroomKey] ?? 0) + 1

    const { price, square_feet: sqft } = property
    if (price < 500000) facets.price_ranges['0-500000']++
    else if (price < 750000) facets.price_ranges['500000-750000']++
    else if (price < 1000000) facets.price_ranges['750000-1000000']++
    else if (price < 1500000) facets.price_ranges['1000000-1500000']++
    else facets.price_ranges['1500000-999999999']++

    if (sqft < 800) facets.square_feet_ranges['0-800']++
    else if (sqft < 1200) facets.square_feet_ranges['800-1200']++
    else if (sqft < 1800) facets.square_feet_ranges['1200-1800']++
    else if (sqft < 2500) facets.square_feet_ranges['1800-2500']++
    else facets.square_feet_ranges['2500-999999']++
  }
  return facets
}

/** Facet counts over the text matches with every filter applied except the excluded groups'. */
export function calculateFacetsExcludingFilter(
  properties: ScoredProperty[],
  exclude: { propertyType?: boolean; bedrooms?: boolean; price?: boolean; sqft?: boolean },
  filters: PropertyFilters,
): Facets {
  const textMatches = applyTextRelevance(properties, filters.title, filters.description)
  return calculateFacets(applyFilters(textMatches, filters, exclude))
}

export function sortProperties(properties: ScoredProperty[], sortBy: string | null): ScoredProperty[] {
  const sorted = [...properties] // Array.prototype.sort is stable, like Python's sorted()
  switch (sortBy) {
    case 'price_asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price_desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'newest':
      return sorted.sort((a, b) => (a.listing_date < b.listing_date ? 1 : a.listing_date > b.listing_date ? -1 : 0))
    default:
      return sorted.sort((a, b) => b.score - a.score)
  }
}

export function searchProperties(params: SearchRequestParams, properties: Property[]): SearchResponse {
  const { q, title, description, min_price, max_price, min_sqft, max_sqft, sort } = params

  // q stands in for title/description when those are not given.
  const effectiveTitle = title ?? q
  const effectiveDescription = description ?? q
  const filters: PropertyFilters = {
    title: effectiveTitle,
    description: effectiveDescription,
    property_type: params.property_type ? params.property_type.split(',') : null,
    bedrooms: params.bedrooms ? params.bedrooms.split(',') : null,
    min_price, max_price, min_sqft, max_sqft,
  }

  const scored = scoreTitleAndDescription(properties, effectiveTitle, effectiveDescription)
  const sorted = sortProperties(filterProperties(scored, filters), sort)
  const results = sorted.slice(0, MAX_RESULTS)

  return {
    results,
    visible_count: Math.min(MAX_VISIBLE, results.length),
    applied_search: { q, title, description, property_type: params.property_type, bedrooms: params.bedrooms, min_price, max_price, min_sqft, max_sqft, sort },
    total: sorted.length,
    facets: {
      property_type: calculateFacetsExcludingFilter(scored, { propertyType: true }, filters).property_type,
      bedrooms: calculateFacetsExcludingFilter(scored, { bedrooms: true }, filters).bedrooms,
      price_ranges: calculateFacetsExcludingFilter(scored, { price: true }, filters).price_ranges,
      square_feet_ranges: calculateFacetsExcludingFilter(scored, { sqft: true }, filters).square_feet_ranges,
    },
  }
}
