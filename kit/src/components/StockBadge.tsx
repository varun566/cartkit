export function StockBadge({ stock }: { stock: number }) {
  return (
    <text className={stock > 0 ? 'available' : 'muted'}>
      {stock > 0 ? `${stock} available` : 'Sold out'}
    </text>
  )
}
