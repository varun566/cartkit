import { useRef, useState } from '@lynx-js/react'
import type { Product, Sku } from '../../shared/commerce'
import { apiUrl } from './config'
import { CouponBanner } from './components/CouponBanner'
import { money } from './components/PriceTag'

export interface Line {
  product: Product
  sku: Sku
  quantity: number
}

export function Bag({
  lines,
  discount,
  onDiscount,
  onRemove,
  onBack,
}: {
  discount: number
  onDiscount: (n: number) => void
  lines: Line[]
  onRemove: (line: Line) => void
  onBack: () => void
}) {
  const subtotal = lines.reduce((sum, line) => sum + line.quantity * line.sku.priceCents, 0)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const pending = useRef(false)
  async function apply() {
    if (pending.current || discount > 0) return
    pending.current = true
    setBusy(true)
    try {
      const res = await fetch(apiUrl + '/coupons/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: 'SAVE10', subtotalCents: subtotal }),
      })
      const result = await res.json()
      if (res.ok) {
        onDiscount(result.discountCents)
        setMessage('')
      } else
        setMessage(
          result.error === 'min_spend_not_met'
            ? 'Spend $25 to use this coupon.'
            : 'Coupon unavailable.',
        )
    } catch {
      setMessage('Couldn’t apply the coupon. Try again.')
    } finally {
      pending.current = false
      setBusy(false)
    }
  }
  return (
    <scroll-view className="feed" scroll-orientation="vertical">
      <view className="panel">
        <view accessibility-element={true} accessibility-traits="button" className="linkButton" bindtap={onBack}>
          <text className="link">← Catalogue</text>
        </view>
        <text className="pageTitle">Your bag</text>
        {!lines.length && <text className="regular">Your bag is empty.</text>}
        {lines.map((line) => (
          <view className="row bagLine" key={line.product.id + line.sku.size}>
            <image className="thumb" mode="aspectFit" src={apiUrl + line.product.imagePath} />
            <view className="lineCopy">
              <text className="cardTitle">{line.product.title}</text>
              <text className="muted">
                Ed. {line.product.edition} · {line.sku.size} · Qty {line.quantity}
              </text>
              <view
                accessibility-element={true} accessibility-traits="button"
                className="linkButton"
                bindtap={() => onRemove(line)}
              >
                <text className="link">Remove</text>
              </view>
            </view>
            <text className="amount">{money(line.quantity * line.sku.priceCents)}</text>
          </view>
        ))}
        <CouponBanner message={message} busy={busy} applied={discount > 0} onApply={apply} />
        <view className="row sectionLine">
          <text className="regular">Subtotal</text>
          <text className="regular">{money(subtotal)}</text>
        </view>
        {discount > 0 && (
          <view className="row sectionLine">
            <text className="regular">SAVE10</text>
            <text className="regular">−{money(discount)}</text>
          </view>
        )}
        <view className="row sectionLine total">
          <text className="sectionTitle">Total</text>
          <text className="sectionTitle">{money(subtotal - discount)}</text>
        </view>
      </view>
    </scroll-view>
  )
}
