export function CouponBanner({
  message,
  busy,
  applied,
  onApply,
}: {
  message: string
  busy: boolean
  applied: boolean
  onApply: () => void
}) {
  return (
    <view className="coupon">
      <text className="kicker">SAVE10</text>
      <text className="regular">Take $10 off a bag of $25 or more.</text>
      <view
        className="linkButton"
        accessibility-element={true} accessibility-traits="button"
        bindtap={() => {
          if (!busy && !applied) onApply()
        }}
      >
        <text className="link">
          {applied ? 'Coupon applied' : busy ? 'Applying…' : 'Apply coupon'}
        </text>
      </view>
      {message && <text className="notice">{message}</text>}
    </view>
  )
}
