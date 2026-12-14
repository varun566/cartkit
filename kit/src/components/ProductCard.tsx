import { originalPrice, type Product } from '../../../shared/commerce'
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
  const featured = product.skus.find((sku) => sku.stock > 0) ?? product.skus[0]!
  const cents = featured.priceCents
  const original = originalPrice(product, featured)
  return (
    <view
      className="card"
      accessibility-element={true} accessibility-traits="button"
      accessibility-label={`View ${product.title}, edition ${product.edition}`}
      bindtap={() => onOpen(product)}
    >
      <view className="mat">
        <image className="printImage" mode="aspectFit" src={apiUrl + product.imagePath} />
        <DiscountBadge cents={cents} wasCents={original} />
      </view>
      <text className="artist">
        {product.artist} · Ed. {product.edition}
      </text>
      <text className="cardTitle">{product.title}</text>
      <text className="meta">{featured.size} print</text>
      <PriceTag cents={cents} wasCents={original} />
      {product.skus.every((sku) => sku.stock === 0) && <text className="muted">Sold out</text>}
    </view>
  )
}
