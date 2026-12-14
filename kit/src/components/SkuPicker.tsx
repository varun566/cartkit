import type { Sku } from '../../../shared/commerce'

export function SkuPicker({
  skus,
  selected,
  onSelect,
}: {
  skus: Sku[]
  selected: string
  onSelect: (size: string) => void
}) {
  return (
    <view className="row">
      {skus.map((sku) => (
        <view
          key={sku.size}
          accessibility-element={true} accessibility-traits="button"
          accessibility-label={sku.stock ? sku.size : `${sku.size}, sold out`}
          className={`choice ${selected === sku.size ? 'active' : ''} ${sku.stock ? '' : 'disabled'}`}
          bindtap={() => {
            if (sku.stock > 0) onSelect(sku.size)
          }}
        >
          <text className={selected === sku.size ? 'light' : 'regular'}>{sku.size}</text>
        </view>
      ))}
    </view>
  )
}
