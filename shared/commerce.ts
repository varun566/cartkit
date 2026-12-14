export interface Sku {
  size: string
  wasCents?: number | null
  priceCents: number
  stock: number
}

export interface Product {
  id: string
  title: string
  artist: string
  date: string
  category: string
  imagePath: string
  edition: number
  skus: Sku[]
  wasCents: number | null
}

// Older catalog responses carry an original price only for the first size.
export function originalPrice(product: Product, sku: Sku) {
  if (sku.wasCents !== undefined) return sku.wasCents
  return sku.size === product.skus[0]?.size ? product.wasCents : null
}

export interface CatalogPage {
  items: Product[]
  next: number | null
  total: number
}
