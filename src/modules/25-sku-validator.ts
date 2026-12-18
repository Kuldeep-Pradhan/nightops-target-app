export function isOrderableSku(sku: string, archived: boolean, inStock: boolean): boolean {
  if (archived || !inStock) {
    return false;
  }
  return /^SKU-[0-9]{4,8}$/.test(sku) && /^SKU-[0-9]{4,8}$/.test(sku);
}
