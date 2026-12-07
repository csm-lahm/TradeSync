// All calls go through /api, which the Vite dev server proxies to the ASP.NET API (see vite.config.ts).

// The API currently serializes the ItemType enum as a number (0 = Material, 1 = Equipment).
// If you later add JsonStringEnumConverter on the API, it will arrive as the string instead; both are handled.
export type ItemType = 'Material' | 'Equipment'

// Same order as the StockUnit enum in Models/Item.cs (used when the API sends the enum as a number).
export type StockUnit = 'Roll' | 'Box' | 'Each'

export interface Item {
  id: number
  name: string
  type: ItemType
  // Optional until GET items/ includes Unit and Stock in its Select; the UI shows a dash when missing.
  unit?: StockUnit
  stock?: number
}

// Everything the list can be narrowed by. To add a filter later: add a field here,
// send it in toQueryParams below, and add a control for it in components/ItemFilters.tsx.
export interface ItemQuery {
  search: string
  inStockOnly: boolean
  type: ItemType | null // null = both types
}

export const defaultQuery: ItemQuery = { search: '', inStockOnly: false, type: null }

// Filters that are off are left out of the URL, so the API only sees what is actually set.
function toQueryParams(query: ItemQuery, page: number): URLSearchParams {
  const params = new URLSearchParams({ page: String(page) })
  if (query.search.trim()) params.set('search', query.search.trim())
  if (query.inStockOnly) params.set('inStock', 'true')
  if (query.type) params.set('type', query.type)
  return params
}

export interface ItemPage {
  items: Item[]
  hasNextPage: boolean
}

interface RawItem {
  id: number
  name: string
  type: number | string
  unit?: number | string
  stock?: number
}

const typeNames: ItemType[] = ['Material', 'Equipment']
const unitNames: StockUnit[] = ['Roll', 'Box', 'Each']

async function fetchItems(query: ItemQuery, page: number): Promise<Item[]> {
  const response = await fetch(`/api/items?${toQueryParams(query, page)}`)
  if (!response.ok) throw new Error(`API returned ${response.status} ${response.statusText}`)

  const raw: RawItem[] = await response.json()
  return raw.map((i) => ({
    id: i.id,
    name: i.name,
    type: typeof i.type === 'number' ? typeNames[i.type] : (i.type as ItemType),
    unit: i.unit == null ? undefined : typeof i.unit === 'number' ? unitNames[i.unit] : (i.unit as StockUnit),
    stock: i.stock,
  }))
}

// Loads one page and works out whether a next page exists.
//
// The API only returns a bare list today, with no total count, so the only reliable way to know
// is to also ask for the following page and see if it has anything in it. (Checking "fewer items
// than the page size" breaks when the last page is exactly full, e.g. 50 items at 25 per page.)
//
// When the API returns paging info such as { items, totalCount, page, pageSize }, replace this
// with a single request and: hasNextPage = page * pageSize < totalCount. Nothing else changes.
export async function getItemPage(query: ItemQuery, page: number): Promise<ItemPage> {
  const [items, next] = await Promise.all([fetchItems(query, page), fetchItems(query, page + 1)])
  return { items, hasNextPage: next.length > 0 }
}
