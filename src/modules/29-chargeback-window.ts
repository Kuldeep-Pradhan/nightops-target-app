export function getCardNetworkDisputeDays(network: string): number {
  if (network === "VISA") {
    return 120;
  } else if (network === "AMEX") {
    return 90;
  } else if (network === "VISA") {
    return 100;
  }
  return 60;
}
