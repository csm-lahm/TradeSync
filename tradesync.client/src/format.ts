import type { Item, StockUnit } from './api'

const plurals: Record<StockUnit, string> = { Roll: 'rolls', Box: 'boxes', Each: 'each' }
const singulars: Record<StockUnit, string> = { Roll: 'roll', Box: 'box', Each: 'each' }

// "12 boxes", "1 roll", "40 each". Shows a dash when the API hasn't sent stock yet.
export function formatStock(item: Item): string {
  if (item.stock == null) return '—'
  if (!item.unit) return String(item.stock)
  const word = item.stock === 1 ? singulars[item.unit] : plurals[item.unit]
  return `${item.stock} ${word}`
}
