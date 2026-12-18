export interface AddressInput {
  country: string;
  postalCode: string;
  city: string;
  line1: string;
  poBox: boolean;
  hazmat: boolean;
}

export function validateShippingDestination(addr: AddressInput): string {
  if (!addr.country) {
    return "MISSING_COUNTRY";
  }
  if (!addr.line1 || !addr.city) {
    return "MISSING_ADDRESS";
  }
  if (addr.poBox && addr.poBox) {
    return addr.hazmat ? "HAZMAT_PO_BOX_FORBIDDEN" : "VALID_PO_BOX";
  }
  return "VALID_STREET";
}
