import { useEffect, useState } from 'react'
import { defaultQuery, getItemPage, type Item, type ItemQuery } from './api'
import { ItemDetails } from './components/ItemDetails'
import { GearIcon, OptionsDialog } from './components/OptionsDialog'
import { ItemFilters } from './components/ItemFilters'
import { ItemList } from './components/ItemList'
import { useApplyTheme, useSettings } from './settings/settings'

function App() {
  const [settings, updateSettings] = useSettings()
  const [optionsOpen, setOptionsOpen] = useState(false)
  useApplyTheme(settings.theme)

  const [query, setQuery] = useState<ItemQuery>(defaultQuery)
  const [page, setPage] = useState(1)
  const [items, setItems] = useState<Item[]>([])
  const [hasNextPage, setHasNextPage] = useState(false)
  const [selected, setSelected] = useState<Item | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    // Small delay so typing in the search box doesn't fire a request per keystroke.
    const timer = setTimeout(() => {
      setLoading(true)
      getItemPage(query, page)
        .then((result) => {
          if (!cancelled) {
            setItems(result.items)
            setHasNextPage(result.hasNextPage)
            setError(null)
          }
        })
        .catch((e: Error) => !cancelled && setError(e.message))
        .finally(() => !cancelled && setLoading(false))
    }, 250)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [query, page])

  return (
    <div className="app">
      <aside className="list-pane">
        <header className="list-header">
          <h1>TradeSync</h1>
          <ItemFilters
            query={query}
            onChange={(next) => {
              setQuery(next)
              setPage(1) // a different filter means a different result set, so start from the top
            }}
          />
        </header>

        <div className="list-scroll">
          <ItemList
            items={items}
            selectedId={selected?.id ?? null}
            loading={loading}
            error={error}
            onSelect={setSelected}
          />
        </div>

        <nav className="pager">
          <button onClick={() => setPage((p) => p - 1)} disabled={page === 1 || loading}>
            Previous
          </button>
          <span>Page {page}</span>
          <button onClick={() => setPage((p) => p + 1)} disabled={!hasNextPage || loading}>
            Next
          </button>
        </nav>
      </aside>

      <main className="details-pane">
        <ItemDetails item={selected} />
      </main>

      <button type="button" className="options-button" onClick={() => setOptionsOpen(true)} aria-label="Options" title="Options">
        <GearIcon />
      </button>
      <OptionsDialog
        open={optionsOpen}
        onClose={() => setOptionsOpen(false)}
        settings={settings}
        update={updateSettings}
      />
    </div>
  )
}

export default App
