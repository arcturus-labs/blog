import rawProperties from './mock-properties.json'
import type { Property } from './types'

/**
 * The inventory is a fixed snapshot of the generated mock listings. Listing
 * dates are stored as "days ago" and resolved against the current UTC date, so
 * the inventory always looks recently listed (and the "newest" sort works).
 */
type StoredProperty = Omit<Property, 'listing_date'> & { days_ago: number }

const MS_PER_DAY = 24 * 60 * 60 * 1000

export function getMockProperties(now: Date = new Date()): Property[] {
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  return (rawProperties as StoredProperty[]).map(({ days_ago, ...property }) => ({
    ...property,
    listing_date: new Date(today - days_ago * MS_PER_DAY).toISOString().slice(0, 10),
  }))
}
