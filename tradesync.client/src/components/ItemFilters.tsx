import type { ItemQuery, ItemType } from '../api'

interface ItemFiltersProps {
  query: ItemQuery
  onChange: (query: ItemQuery) => void
}

const typeOptions: { label: string; value: ItemType | null }[] = [
  { label: 'All', value: null },
  { label: 'Materials', value: 'Material' },
  { label: 'Equipment', value: 'Equipment' },
]

// The search box and the filters under it. Each control just updates one field of the query.
export function ItemFilters({ query, onChange }: ItemFiltersProps) {
  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search items by name"
        value={query.search}
        onChange={(e) => onChange({ ...query, search: e.target.value })}
      />

      <div className="filter-row">
        <div className="segmented" role="radiogroup" aria-label="Item type">
          {typeOptions.map((option) => (
            <button
              key={option.label}
              type="button"
              role="radio"
              aria-checked={query.type === option.value}
              className={query.type === option.value ? 'active' : undefined}
              onClick={() => onChange({ ...query, type: option.value })}
            >
              {option.label}
            </button>
          ))}
        </div>

        <label className="checkbox">
          <input
            type="checkbox"
            checked={query.inStockOnly}
            onChange={(e) => onChange({ ...query, inStockOnly: e.target.checked })}
          />
          In stock only
        </label>
      </div>
    </div>
  )
}
