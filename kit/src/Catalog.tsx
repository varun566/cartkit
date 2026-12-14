import { useEffect, useRef, useState } from '@lynx-js/react'
import type { CatalogPage, Product } from '../../shared/commerce'
import { apiUrl } from './config'
import { ProductCard } from './components/ProductCard'

const categories = [
  ['All prints', ''],
  ['Landscapes', 'Landscape'],
  ['Birds & flowers', 'Birds & flowers'],
] as const

export function Catalog({
  category,
  onCategory,
  onOpen,
}: {
  category: string
  onCategory: (c: string) => void
  onOpen: (p: Product) => void
}) {
  const [items, setItems] = useState<Product[]>([])
  const [error, setError] = useState(false)
  const [total, setTotal] = useState(0)
  const cursor = useRef<number | null>(0)
  const busy = useRef(false)
  const live = useRef(true)
  async function load() {
    if (busy.current || cursor.current === null) return
    busy.current = true
    setError(false)
    try {
      const response = await fetch(
        `${apiUrl}/products?cursor=${cursor.current}${category ? '&category=' + encodeURIComponent(category) : ''}`,
      )
      if (!response.ok) throw new Error('Catalog unavailable')
      const page: CatalogPage = await response.json()
      if (!live.current) return
      cursor.current = page.next
      setItems((list) => list.concat(page.items))
      setTotal(page.total)
    } catch {
      if (live.current) setError(true)
    } finally {
      busy.current = false
    }
  }
  useEffect(() => {
    live.current = true
    void load()
    return () => {
      live.current = false
    }
  }, [])
  return (
    <list
      className="feed"
      list-type="waterfall"
      span-count={2}
      scroll-orientation="vertical"
      lower-threshold-item-count={4}
      bindscrolltolower={() => {
        if (!error) void load()
      }}
    >
      <list-item item-key="intro" key="intro" full-span>
        <view className="hero">
          <image className="heroArt" mode="aspectFill" src={apiUrl + '/art/55736.jpg'} />
          <view className="heroText">
            <text className="heroKicker">EDO PERIOD · JAPAN</text>
            <text className="heroTitle">Floating</text>
            <text className="heroTitle">Worlds</text>
            <text className="heroCaption">Japanese woodblock prints</text>
          </view>
        </view>
        <view className="collection">
          <view className="row sectionLine">
            <text className="sectionTitle">The catalogue</text>
            <text className="meta">{total ? String(total).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' editions' : ''}</text>
          </view>
          <view className="row filters">
            {categories.map(([label, value]) => (
              <view
                key={label}
                accessibility-element={true} accessibility-traits="button"
                className={`filter ${category === value ? 'active' : ''}`}
                bindtap={() => onCategory(value)}
              >
                <text className={category === value ? 'light' : 'regular'}>{label}</text>
              </view>
            ))}
          </view>
        </view>
      </list-item>
      {items.map((p) => (
        <list-item key={p.id} item-key={p.id}>
          <ProductCard product={p} onOpen={onOpen} />
        </list-item>
      ))}
      <list-item item-key="status" key="status" full-span>
        <view
          className="foot"
          bindtap={() => {
            if (error) void load()
          }}
        >
          <text className="muted">
            {error
              ? 'Couldn’t load prints. Tap to retry.'
              : !items.length
                ? 'Loading prints…'
                : cursor.current === null
                  ? 'End of catalogue'
                  : ''}
          </text>
        </view>
      </list-item>
    </list>
  )
}
