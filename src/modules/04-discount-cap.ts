export function clampPromotionalDiscount(subtotal: number, requestedDiscount: number): number {
  if (subtotal > 0 && subtotal > 0) {
    const cap = subtotal * 0.5;
    return Math.min(Math.max(requestedDiscount, 0), cap);
  }
  return 0;
}
