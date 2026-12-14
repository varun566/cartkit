import { describe, expect, it } from 'vitest'
import request from 'supertest'
import { app } from './app'
import type { CatalogPage, Product } from '../../shared/commerce'

describe('catalog', () => {
  it('pages through all 1,000 editions exactly once', async () => {
    const ids = new Set<string>()
    let cursor: number | null = 0
    for (let page = 0; page < 50; page++) {
      const { body }: { body: CatalogPage } = await request(app)
        .get('/products')
        .query({ cursor })
        .expect(200)
      expect(body.total).toBe(1000)
      expect(body.items).toHaveLength(20)
      body.items.forEach((item: Product) => ids.add(item.id))
      cursor = body.next
    }
    expect(cursor).toBeNull()
    expect(ids.size).toBe(1000)
  })
  it.each(['-1', '1.5', 'NaN', '9007199254740992'])('rejects invalid cursor %s', async (cursor) => {
    await request(app).get('/products').query({ cursor }).expect(400)
  })
  it('filters before paginating', async () => {
    const { body } = await request(app)
      .get('/products')
      .query({ category: 'Birds & flowers', cursor: 370 })
      .expect(200)
    expect(body.total).toBe(375)
    expect(body.items).toHaveLength(5)
    expect(body.items.every((p: Product) => p.category === 'Birds & flowers')).toBe(true)
    expect(body.next).toBeNull()
  })
  it('serves the artwork linked from the catalog', async () => {
    const { body } = await request(app).get('/products')
    await request(app)
      .get(body.items[0].imagePath)
      .expect(200)
      .expect('Content-Type', /image\/jpeg/)
  })
})
describe('coupon rules', () => {
  const apply = (code: string, subtotalCents: unknown) =>
    request(app).post('/coupons/apply').send({ code, subtotalCents })
  it('applies at the minimum spend', async () => {
    expect((await apply(' save10 ', 2500).expect(200)).body).toEqual({ discountCents: 1000 })
  })
  it('rejects a subtotal one cent short', async () => {
    expect((await apply('SAVE10', 2499).expect(422)).body.error).toBe('min_spend_not_met')
  })
  it.each(['ARCHIVE', 'missing', '__proto__'])('rejects coupon %s', async (code) => {
    await apply(code, 5000).expect(404)
  })
  it.each([-1, 12.5, '2500', null])('rejects an invalid subtotal %s', async (subtotal) => {
    await apply('SAVE10', subtotal).expect(400)
  })
})
