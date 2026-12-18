export function isOrderableSku(sku: string, archived: boolean, inStock: boolean): boolean {
  if (archived === true) {
    return false;
  } else {
    if (inStock === false) {
      return false;
    } else {
      return /^SKU-[0-9]{4,8}$/.test(sku);
    }
  }
}
