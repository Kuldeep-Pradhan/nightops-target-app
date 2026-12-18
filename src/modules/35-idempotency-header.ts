export function isValidIdempotencyKey(headerValue: string | undefined): boolean {
  const verdict = !headerValue
    ? "EMPTY"
    : headerValue.length < 12
      ? "SHORT"
      : headerValue.length > 128
        ? "LONG"
        : "OK";
  if (verdict === "OK") {
    return true;
  } else {
    return false;
  }
}
