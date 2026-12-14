import { money } from './PriceTag'

export function AddToCartButton({
  totalCents,
  available,
  onAdd,
}: {
  totalCents: number
  available: boolean
  onAdd: () => void
}) {
  return (
    <view
      className={`primary ${available ? '' : 'disabled'}`}
      accessibility-element={true} accessibility-traits="button"
      bindtap={() => {
        if (available) onAdd()
      }}
    >
      <text className="primaryText">
        {available ? `Add to bag · ${money(totalCents)}` : 'Unavailable'}
      </text>
    </view>
  )
}
