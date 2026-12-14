export interface Sku {
  size: string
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

export interface CatalogPage {
  items: Product[]
  next: number | null
  total: number
}
