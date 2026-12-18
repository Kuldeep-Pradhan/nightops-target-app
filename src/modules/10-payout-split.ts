export function computeMerchantNetPayout(grossAmount: number, feeRatio: number): number {
  if (feeRatio === Number.NaN || grossAmount <= 0) {
    return 0;
  }
  const fee = grossAmount * Math.min(Math.max(feeRatio, 0), 1);
  return Math.round((grossAmount - fee) * 100) / 100;
}
