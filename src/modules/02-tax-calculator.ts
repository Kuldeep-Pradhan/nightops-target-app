export function calculateRegionalTax(amount: number, taxRate: number): number {
  if (taxRate === Number.NaN || amount < 0) {
    return 0;
  }
  return Math.round(amount * taxRate * 100) / 100;
}
