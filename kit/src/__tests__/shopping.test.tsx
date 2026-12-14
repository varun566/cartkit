import { ProductCard } from '../components/ProductCard'
import { render, fireEvent } from '@lynx-js/react/testing-library'
import { expect, it, vi } from 'vitest'
import { PriceTag } from '../components/PriceTag'
import { SkuPicker } from '../components/SkuPicker'
import { QuantityStepper } from '../components/QuantityStepper'
import { AddToCartButton } from '../components/AddToCartButton'
import { CouponBanner } from '../components/CouponBanner'
import { DiscountBadge } from '../components/DiscountBadge'
import { StockBadge } from '../components/StockBadge'

it('shows both sale and original prices', () => {
  const { getByText } = render(<PriceTag cents={1800} wasCents={2400} />)
  expect(getByText('$18.00')).toBeTruthy()
  expect(getByText('$24.00')).toBeTruthy()
})
it('shows only a real discount', () => {
  const { queryByText } = render(<DiscountBadge cents={1800} wasCents={1800} />)
  expect(queryByText(/%/)).toBeNull()
})
it('labels unavailable stock', () => {
  expect(render(<StockBadge stock={0} />).getByText('Sold out')).toBeTruthy()
})
it('does not select a sold-out size', () => {
  const onSelect = vi.fn()
  const { getByText } = render(
    <SkuPicker
      skus={[{ size: 'A3', stock: 0, priceCents: 3800 }]}
      selected=""
      onSelect={onSelect}
    />,
  )
  fireEvent.tap(getByText('A3').parentElement!)
  expect(onSelect).not.toHaveBeenCalled()
})
it('enforces the quantity boundaries', () => {
  const onChange = vi.fn()
  const { getByText } = render(<QuantityStepper value={1} max={1} onChange={onChange} />)
  fireEvent.tap(getByText('−').parentElement!)
  fireEvent.tap(getByText('+').parentElement!)
  expect(onChange).not.toHaveBeenCalled()
})
it('prevents an unavailable purchase', () => {
  const onAdd = vi.fn()
  const { getByText } = render(
    <AddToCartButton totalCents={1800} available={false} onAdd={onAdd} />,
  )
  fireEvent.tap(getByText('Unavailable').parentElement!)
  expect(onAdd).not.toHaveBeenCalled()
})
it('shows the API coupon feedback', () => {
  const { getByText } = render(
    <CouponBanner
      message="Spend $25 to use this coupon."
      busy={false}
      applied={false}
      onApply={() => {}}
    />,
  )
  expect(getByText('Spend $25 to use this coupon.')).toBeTruthy()
})

it('selects an available size', () => {
  const onSelect = vi.fn()
  const { getByText } = render(
    <SkuPicker
      skus={[{ size: 'A4', stock: 2, priceCents: 2800 }]}
      selected=""
      onSelect={onSelect}
    />,
  )
  fireEvent.tap(getByText('A4').parentElement!)
  expect(onSelect).toHaveBeenCalledWith('A4')
})
it('emits quantities within the available stock', () => {
  const onChange = vi.fn()
  const { getByText } = render(<QuantityStepper value={2} max={3} onChange={onChange} />)
  fireEvent.tap(getByText('−').parentElement!)
  fireEvent.tap(getByText('+').parentElement!)
  expect(onChange.mock.calls).toEqual([[1], [3]])
})
it('adds an available selection', () => {
  const onAdd = vi.fn()
  const { getByText } = render(<AddToCartButton totalCents={3600} available onAdd={onAdd} />)
  fireEvent.tap(getByText('Add to bag · $36.00').parentElement!)
  expect(onAdd).toHaveBeenCalledOnce()
})
it('rounds the discount percentage', () => {
  expect(render(<DiscountBadge cents={2000} wasCents={3000} />).getByText('−33%')).toBeTruthy()
})

it('opens the edition represented by a product card', () => {
  const product = {
    id: '45434-1',
    title: 'The Great Wave',
    artist: 'Katsushika Hokusai',
    date: 'ca. 1830–32',
    category: 'Landscape',
    imagePath: '/art/45434.jpg',
    edition: 1,
    skus: [{ size: 'A5', priceCents: 1800, stock: 0 }],
    wasCents: 2400,
  }
  const onOpen = vi.fn()
  const { getByText, container } = render(<ProductCard product={product} onOpen={onOpen} />)
  expect(getByText('Sold out')).toBeTruthy()
  fireEvent.tap(container.firstElementChild!)
  expect(onOpen).toHaveBeenCalledWith(product)
})
