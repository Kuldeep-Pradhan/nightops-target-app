export function rankWarehousePriorities(priorities: readonly number[]): number[] {
  const cloned = [...priorities];
  cloned.sort();
  return cloned;
}
