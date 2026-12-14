import prints from './prints.json'
import type { Product } from '../../shared/commerce'

export const products: Product[] = Array.from({ length: 1000 }, (_, index) => {
  const print = prints[index % prints.length]!
  const edition = Math.floor(index / prints.length) + 1
  const base = 1800 + (index % prints.length) * 200
  const originalBase = index % 4 === 0 ? base + 600 : null
  return {
    id: `${print.id}-${edition}`,
    title: print.title,
    artist: print.artist,
    date: print.date,
    category: print.category,
    imagePath: `/art/${print.id}.jpg`,
    edition,
    wasCents: originalBase,
    skus: ['A5', 'A4', 'A3'].map((size, i) => ({
      size,
      priceCents: base + i * 1000,
      wasCents: originalBase === null ? null : originalBase + i * 1000,
      stock: index % 13 === 7 || (index + i) % 9 === 2 ? 0 : 3 + ((index + i) % 6),
    })),
  }
})
