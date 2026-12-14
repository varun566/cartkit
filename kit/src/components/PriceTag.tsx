export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`

export function PriceTag({ cents, wasCents }: { cents: number; wasCents?: number | null }) {
  return (
    <view className="row price">
      <text className="amount">{money(cents)}</text>
      {wasCents != null && wasCents > cents && <text className="previous">{money(wasCents)}</text>}
    </view>
  )
}
