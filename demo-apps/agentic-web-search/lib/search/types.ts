export type PropertyType = 'house' | 'condo' | 'apartment' | 'townhouse'

export interface Property {
  id: string
  title: string
  description: string
  price: number
  bedrooms: number
  square_feet: number
  property_type: PropertyType
  listing_date: string
  images: string[]
  neighborhood: string
  city: string
}

export interface ScoredProperty extends Property {
  score: number
}

/** Validated query-string parameters for /api/search. */
export interface SearchRequestParams {
  q: string | null
  title: string | null
  description: string | null
  property_type: string | null
  bedrooms: string | null
  min_price: number | null
  max_price: number | null
  min_sqft: number | null
  max_sqft: number | null
  sort: string | null
}

export interface Facets {
  property_type: Record<string, number>
  bedrooms: Record<string, number>
  price_ranges: Record<string, number>
  square_feet_ranges: Record<string, number>
}

export interface SearchResponse {
  results: ScoredProperty[]
  visible_count: number
  applied_search: SearchRequestParams
  total: number
  facets: Facets
}

/** Filters shared by filterProperties and calculateFacetsExcludingFilter. */
export interface PropertyFilters {
  title?: string | null
  description?: string | null
  property_type?: string[] | null
  bedrooms?: string[] | null
  min_price?: number | null
  max_price?: number | null
  min_sqft?: number | null
  max_sqft?: number | null
}
