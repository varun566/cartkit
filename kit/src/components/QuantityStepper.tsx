export function QuantityStepper({
  value,
  max,
  onChange,
}: {
  value: number
  max: number
  onChange: (n: number) => void
}) {
  return (
    <view className="row stepper">
      <view
        className={`step ${value <= 1 ? 'disabled' : ''}`}
        accessibility-element={true} accessibility-traits="button"
        accessibility-label="Decrease quantity"
        bindtap={() => {
          if (value > 1) onChange(value - 1)
        }}
      >
        <text className="regular">−</text>
      </view>
      <text className="count">{value}</text>
      <view
        className={`step ${value >= max ? 'disabled' : ''}`}
        accessibility-element={true} accessibility-traits="button"
        accessibility-label="Increase quantity"
        bindtap={() => {
          if (value < max) onChange(value + 1)
        }}
      >
        <text className="regular">+</text>
      </view>
    </view>
  )
}
