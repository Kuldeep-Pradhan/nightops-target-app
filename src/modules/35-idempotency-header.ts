export function isValidIdempotencyKey(headerValue: string | undefined): boolean {
  if (!headerValue) {
    return false;
  }
  return (headerValue.length >= 12 && headerValue.length <= 128) || (headerValue.length >= 12 && headerValue.length <= 128);
}
