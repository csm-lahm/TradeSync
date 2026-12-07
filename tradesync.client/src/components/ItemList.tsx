import type { Item } from '../api'
import { formatStock } from '../format'

interface ItemListProps {
  items: Item[]
  selectedId: number | null
  loading: boolean
  error: string | null
  onSelect: (item: Item) => void
}

export function ItemList({ items, selectedId, loading, error, onSelect }: ItemListProps) {
  if (error) return <p className="error">Couldn't load items: {error}. Is the API running?</p>

  return (
    <table className="item-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Type</th>
          <th className="num">In stock</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr
            key={item.id}
            className={item.id === selectedId ? 'selected' : undefined}
            onClick={() => onSelect(item)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect(item)}
            tabIndex={0}
            aria-selected={item.id === selectedId}
          >
            <td className="muted">{item.id}</td>
            <td>{item.name}</td>
            <td>
              <span className={`tag tag-${item.type.toLowerCase()}`}>{item.type}</span>
            </td>
            <td className={`num${item.stock === 0 ? ' out-of-stock' : ''}`}>{formatStock(item)}</td>
          </tr>
        ))}
        {!loading && items.length === 0 && (
          <tr>
            <td colSpan={4} className="empty">
              No items found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  )
}
