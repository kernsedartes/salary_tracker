export function formatValue(value: string | number, symbol?: string): string {
  if (typeof value === 'number') {
    return symbol !== undefined ? `${symbol}${value.toFixed(2)}` : `${value}`
  }
  return value
}
