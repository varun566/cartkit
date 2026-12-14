import type { Product } from '../../../shared/commerce'
import { apiUrl } from '../config'
import { DiscountBadge } from './DiscountBadge'
import { PriceTag } from './PriceTag'

export function ProductCard({
  product,
  onOpen,
}: {
  product: Product
  onOpen: (p: Product) => void
}) {
  const cents = product.skus[0]!.priceCents
  return (
    <view
      className="card"
      accessibility-role="button"
      accessibility-label={`View ${product.title}, edition ${product.edition}`}
      bindtap={() => onOpen(product)}
    >
      <view className="mat">
        <image className="printImage" mode="aspectFit" src={apiUrl + product.imagePath} />
        <DiscountBadge cents={cents} wasCents={product.wasCents} />
      </view>
      <text className="artist">
        {product.artist} · Ed. {product.edition}
      </text>
      <text className="cardTitle">{product.title}</text>
      <PriceTag cents={cents} wasCents={product.wasCents} />
      {product.skus.every((sku) => sku.stock === 0) && <text className="muted">Sold out</text>}
    </view>
  )
}
