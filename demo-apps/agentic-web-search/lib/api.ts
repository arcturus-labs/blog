/**
 * API client for the same-origin /api/search route handler (app/api/search/route.ts).
 */

const API_BASE_URL = '/webmcp-home-search/api'

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  bedrooms: number;
  square_feet: number;
  property_type: 'house' | 'condo' | 'apartment' | 'townhouse';
  listing_date: string;
  images: string[];
  neighborhood: string;
  city: string;
}

export interface SearchParams {
  q?: string;
  title?: string;
  description?: string;
  property_type?: string[];
  bedrooms?: string[];
  min_price?: number;
  max_price?: number;
  min_sqft?: number;
  max_sqft?: number;
  sort?: string;
}

export interface Facets {
  property_type: Record<string, number>;
  bedrooms: Record<string, number>;
  price_ranges: Record<string, number>;
  square_feet_ranges: Record<string, number>;
}

export interface SearchResponse {
  results: Property[];
  total: number;
  facets: Facets;
  did_you_mean?: string | null;
  interpreted_query?: InterpretedQuery;
}

export async function searchProperties(params: SearchParams): Promise<SearchResponse> {
  console.log('📡 API: searchProperties() called')
  console.log('  API_BASE_URL:', API_BASE_URL)
  console.log('  Params:', params)
  
  const queryParams = new URLSearchParams();
  
  if (params.q) queryParams.append('q', params.q);
  if (params.title) queryParams.append('title', params.title);
  if (params.description) queryParams.append('description', params.description);
  if (params.property_type?.length) queryParams.append('property_type', params.property_type.join(','));
  if (params.bedrooms?.length) queryParams.append('bedrooms', params.bedrooms.join(','));
  if (params.min_price !== undefined) queryParams.append('min_price', params.min_price.toString());
  if (params.max_price !== undefined) queryParams.append('max_price', params.max_price.toString());
  if (params.min_sqft !== undefined) queryParams.append('min_sqft', params.min_sqft.toString());
  if (params.max_sqft !== undefined) queryParams.append('max_sqft', params.max_sqft.toString());
  if (params.sort) queryParams.append('sort', params.sort);
  
  const url = `${API_BASE_URL}/search?${queryParams.toString()}`;
  console.log('  Fetching URL:', url);
  
  try {
    const response = await fetch(url);
    console.log('  Response status:', response.status, response.statusText);
    
    if (!response.ok) {
      console.error('  ❌ Response not OK:', response.status, response.statusText);
      throw new Error(`Failed to search properties: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('  ✅ Response received:', {
      total: data.total,
      resultsCount: data.results?.length || 0,
      hasFacets: !!data.facets
    });
    return data;
  } catch (error) {
    console.error('  ❌ Fetch error:', error);
    throw error;
  }
}

export interface InterpretedQuery {
  title?: string;
  description?: string;
  property_type?: string[];
  bedrooms?: string[];
  min_price?: number;
  max_price?: number;
  min_sqft?: number;
  max_sqft?: number;
  sort?: string;
}
