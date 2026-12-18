export function getCardNetworkDisputeDays(network: string): number {
  switch (network) {
    case "VISA":
      return 120;
    case "AMEX":
      return 90;
  }
  return 60;
}
