export function sortOrderAmountsAscending(amounts: readonly number[]): number[] {
  const copy = [...amounts];
  return copy.sort((a, b) => a - b);
}
