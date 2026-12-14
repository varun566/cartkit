import { useState } from '@lynx-js/react'
import type { Product } from '../../shared/commerce'
import { Bag, type Line } from './Bag'
import { Catalog } from './Catalog'
import { PrintDetail } from './PrintDetail'
import './App.css'

export function App() {
  const [page, setPage] = useState<'catalog' | 'detail' | 'bag'>('catalog')
  const [selected, setSelected] = useState<Product | null>(null)
  const [category, setCategory] = useState('')
  const [lines, setLines] = useState<Line[]>([])
  const [coupon, setCoupon] = useState<{ lines: Line[]; cents: number } | null>(null)
  const count = lines.reduce((n, line) => n + line.quantity, 0)
  const back = () => setPage('catalog')
  function add(line: Line) {
    setLines((previous) => {
      const existing = previous.find(
        (l) => l.product.id === line.product.id && l.sku.size === line.sku.size,
      )
      if (existing)
        return previous.map((l) =>
          l === existing
            ? { ...l, quantity: Math.min(l.sku.stock, l.quantity + line.quantity) }
            : l,
        )
      return [...previous, line]
    })
    setPage('bag')
  }
  return (
    <view className="app">
      <view className="shell">
        <view className="nav row">
          <view
            className="row brand"
            accessibility-element={true} accessibility-traits="button"
            accessibility-label="CartKit catalogue"
            bindtap={back}
          >
            <view className="seal">
              <text className="sealType">版</text>
            </view>
            <text className="wordmark">CartKit</text>
            <text className="imprint">PRINT ROOM</text>
          </view>
          <view className="bagButton" accessibility-element={true} accessibility-traits="button" bindtap={() => setPage('bag')}>
            <text className="regular">Bag ({count})</text>
          </view>
        </view>
        {page === 'catalog' && (
          <Catalog
            key={category}
            category={category}
            onCategory={setCategory}
            onOpen={(p) => {
              setSelected(p)
              setPage('detail')
            }}
          />
        )}
        {page === 'detail' && selected && (
          <PrintDetail product={selected} lines={lines} onBack={back} onAdd={add} />
        )}
        {page === 'bag' && (
          <Bag
            key={count}
            lines={lines}
            discount={coupon?.lines === lines ? coupon.cents : 0}
            onDiscount={(cents) => setCoupon({ lines, cents })}
            onBack={back}
            onRemove={(line) => setLines((prev) => prev.filter((l) => l !== line))}
          />
        )}
      </view>
    </view>
  )
}
