import { useState } from '@lynx-js/react'
import { originalPrice, type Product } from '../../shared/commerce'
import type { Line } from './Bag'
import { apiUrl } from './config'
import { PriceTag } from './components/PriceTag'
import { SkuPicker } from './components/SkuPicker'
import { StockBadge } from './components/StockBadge'
import { QuantityStepper } from './components/QuantityStepper'
import { AddToCartButton } from './components/AddToCartButton'

export function PrintDetail({
  product,
  lines,
  onBack,
  onAdd,
}: {
  product: Product
  lines: Line[]
  onBack: () => void
  onAdd: (line: Line) => void
}) {
  const skus = product.skus.map((sku) => {
    const inBag =
      lines.find((l) => l.product.id === product.id && l.sku.size === sku.size)?.quantity ?? 0
    return { ...sku, stock: sku.stock - inBag }
  })
  const [size, setSize] = useState((skus.find((s) => s.stock > 0) ?? skus[0]!).size)
  const [quantity, setQuantity] = useState(1)
  const sku = skus.find((s) => s.size === size)!
  return (
    <scroll-view className="feed" scroll-orientation="vertical">
      <view className="panel">
        <view accessibility-element={true} accessibility-traits="button" className="linkButton" bindtap={onBack}>
          <text className="link">← Catalogue</text>
        </view>
        <view className="detailMat">
          <image className="detailImage" mode="aspectFit" src={apiUrl + product.imagePath} />
        </view>
        <text className="artist">
          {product.artist} · {product.date}
        </text>
        <text className="pageTitle">{product.title}</text>
        <text className="muted">
          {product.category} · Edition {product.edition}
        </text>
        <PriceTag cents={sku.priceCents} wasCents={originalPrice(product, sku)} />
        <text className="field">Print size</text>
        <SkuPicker
          skus={skus}
          selected={size}
          onSelect={(next) => {
            setSize(next)
            setQuantity(1)
          }}
        />
        <view className="row sectionLine">
          <text className="field">Quantity</text>
          <StockBadge stock={sku.stock} />
        </view>
        <QuantityStepper value={sku.stock ? quantity : 0} max={sku.stock} onChange={setQuantity} />
        <AddToCartButton
          totalCents={sku.priceCents * quantity}
          available={sku.stock >= quantity}
          onAdd={() =>
            onAdd({ product, sku: product.skus.find((s) => s.size === size)!, quantity })
          }
        />
      </view>
    </scroll-view>
  )
}
