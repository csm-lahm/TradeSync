import type { Item } from '../api'
import { formatStock } from '../format'

interface ItemDetailsProps {
  item: Item | null
}

// Shows the selected item. Only Id, Name and Type come from the API today;
// the picture, price history and locations sections are placeholders until those endpoints exist.
export function ItemDetails({ item }: ItemDetailsProps) {
  if (!item) {
    return (
      <div className="details-empty">
        <p>Select an item from the list to see its details.</p>
      </div>
    )
  }

  return (
    <article className="details">
      <div className="details-top">
        <div className="picture placeholder-box" aria-label="Item picture">
          <span>No picture yet</span>
        </div>

        <div className="details-summary">
          <span className={`tag tag-${item.type.toLowerCase()}`}>{item.type}</span>
          <h2>{item.name}</h2>
          <dl className="facts">
            <div>
              <dt>Item ID</dt>
              <dd>{item.id}</dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{item.type}</dd>
            </div>
            <div>
              <dt>In stock</dt>
              <dd className={item.stock === 0 ? 'out-of-stock' : undefined}>{formatStock(item)}</dd>
            </div>
            <div>
              <dt>Stock unit</dt>
              <dd>{item.unit ?? '—'}</dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="details-section">
        <h3>Price history</h3>
        <Placeholder text="Price per stock unit over time will show here once the API provides it." />
      </section>

      <section className="details-section">
        <h3>Locations</h3>
        <Placeholder text="Current stock at each storage location will show here once the API provides it." />
      </section>
    </article>
  )
}

function Placeholder({ text }: { text: string }) {
  return <div className="placeholder-box placeholder-text">{text}</div>
}
