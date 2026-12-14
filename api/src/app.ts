import express from 'express'
import cors from 'cors'
import { fileURLToPath } from 'node:url'
import { products } from './data'

export const app = express()
app.use(cors())
app.use(express.json({ limit: '8kb' }))
app.use('/art', express.static(fileURLToPath(new URL('../art/', import.meta.url))))

app.get('/products', (req, res) => {
  const cursor = req.query.cursor ?? '0'
  if (
    typeof cursor !== 'string' ||
    !/^(0|[1-9]\d*)$/.test(cursor) ||
    !Number.isSafeInteger(Number(cursor))
  ) {
    return res.status(400).json({ error: 'invalid_cursor' })
  }
  const category = req.query.category
  if (category !== undefined && category !== 'Landscape' && category !== 'Birds & flowers') {
    return res.status(400).json({ error: 'invalid_category' })
  }
  const catalog = category ? products.filter((p) => p.category === category) : products
  const start = Number(cursor)
  const end = start + 20
  return res.json({
    items: catalog.slice(start, end),
    next: end < catalog.length ? end : null,
    total: catalog.length,
  })
})

const coupons = new Map([
  ['SAVE10', { minimum: 2500, discount: 1000, expiresAt: Date.UTC(2099, 0, 1) }],
  ['ARCHIVE', { minimum: 0, discount: 500, expiresAt: Date.UTC(2020, 0, 1) }],
])

app.post('/coupons/apply', (req, res) => {
  const { code, subtotalCents } = req.body ?? {}
  if (typeof code !== 'string' || !Number.isSafeInteger(subtotalCents) || subtotalCents < 0) {
    return res.status(400).json({ error: 'invalid_request' })
  }
  const coupon = coupons.get(code.trim().toUpperCase())
  if (!coupon || Date.now() >= coupon.expiresAt)
    return res.status(404).json({ error: 'invalid_coupon' })
  if (subtotalCents < coupon.minimum) return res.status(422).json({ error: 'min_spend_not_met' })
  return res.json({ discountCents: Math.min(subtotalCents, coupon.discount) })
})
