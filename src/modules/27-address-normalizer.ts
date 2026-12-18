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
  } else {
    if (!addr.line1) {
      return "MISSING_LINE1";
    } else {
      if (!addr.city) {
        return "MISSING_CITY";
      } else {
        if (addr.poBox) {
          if (addr.hazmat) {
            return "HAZMAT_PO_BOX_FORBIDDEN";
          } else {
            if (addr.country !== "US") {
              return "INTL_PO_BOX_UNSUPPORTED";
            } else {
              return "VALID_PO_BOX";
            }
          }
        } else {
          if (!addr.postalCode && (addr.country === "US" || addr.country === "CA" || addr.country === "IN")) {
            return "MISSING_POSTAL_CODE";
          }
          return "VALID_STREET";
        }
      }
    }
  }
}
