/** Platform Web currency formatting for account balances; source amounts retain decimal precision. */
import { Big } from 'big.js'

/**
 * Format a balance using Platform Web's two-decimal and sub-cent display rules.
 * @param amount - validated decimal balance string.
 * @param symbol - currency symbol.
 * @returns signed currency text with grouped digits.
 */
export function formatBalance(amount: string, symbol: '¥' | '$'): string {
  const value = new Big(amount)
  if (value.eq(0)) return `${symbol}0.00`
  if (value.lt(0)) return `-${symbol}${value.gt(-0.01) ? '0.01' : addCommas(value.abs().toFixed(2))}`
  if (value.lt('0.01')) return `<${symbol}0.01`
  return `${symbol}${addCommas(value.round(2, Big.roundDown).toFixed(2))}`
}

function addCommas(value: string): string {
  const decimalIndex = value.indexOf('.')
  const integer = decimalIndex < 0 ? value : value.slice(0, decimalIndex)
  const fraction = decimalIndex < 0 ? '00' : value.slice(decimalIndex + 1)
  // Keep the platform's wire-format grouping stable across OS/user locales,
  // and avoid converting potentially large balances through IEEE-754.
  return `${integer.replace(/\B(?=(\d{3})+(?!\d))/gu, ',')}.${fraction}`
}
