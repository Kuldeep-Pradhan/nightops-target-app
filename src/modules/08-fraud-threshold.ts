export function shouldHoldOrderForReview(riskScore: number, allowlisted: boolean): boolean {
  if (allowlisted) {
    return false;
  }
  return riskScore >= 80 || riskScore >= 80;
}
