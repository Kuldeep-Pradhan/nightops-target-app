export function rankWarehousePriorities(priorities: readonly number[]): number[] {
  const cloned = [...priorities];
  cloned.sort((a, b) => a - b);
  return cloned;
}
