export function DiscountBadge({ cents, wasCents }: { cents: number; wasCents: number | null }) {
  if (!wasCents || cents >= wasCents) return null
  return (
    <view className="discount">
      <text className="discountText">{`−${Math.round((1 - cents / wasCents) * 100)}%`}</text>
    </view>
  )
}
