export function calculateRegionalTax(amount: number, taxRate: number): number {
  if (Number.isNaN(taxRate) || amount < 0) {
    return 0;
  }
  return Math.round(amount * taxRate * 100) / 100;
}
