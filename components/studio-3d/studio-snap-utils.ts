import { PlacedItem } from "./studio-catalog";

export function checkItemCollision(target: PlacedItem, allItems: PlacedItem[]): boolean {
  if (target.name.includes("سجادة")) return false;
  return allItems.some((other) => {
    if (other.uid === target.uid || other.name.includes("سجادة")) return false;
    return (
      target.x < other.x + other.w &&
      target.x + target.w > other.x &&
      target.y < other.y + other.d &&
      target.y + target.d > other.y
    );
  });
}

export function calculateSmartSnap(
  uid: string,
  rawX: number,
  rawY: number,
  items: PlacedItem[],
  roomLengthCm: number,
  roomWidthCm: number,
  snapEnabled: boolean
): { x: number; y: number } {
  if (!snapEnabled) return { x: Math.round(rawX), y: Math.round(rawY) };

  const gridStep = 5;
  let x = Math.round(rawX / gridStep) * gridStep;
  let y = Math.round(rawY / gridStep) * gridStep;

  const current = items.find((i) => i.uid === uid);
  if (!current) return { x, y };

  const snapThreshold = 6;
  if (Math.abs(x) <= snapThreshold) x = 0;
  if (Math.abs(y) <= snapThreshold) y = 0;
  if (Math.abs(x + current.w - roomLengthCm) <= snapThreshold) x = roomLengthCm - current.w;
  if (Math.abs(y + current.d - roomWidthCm) <= snapThreshold) y = roomWidthCm - current.d;

  for (const other of items) {
    if (other.uid === uid) continue;
    if (Math.abs(x - (other.x + other.w)) <= snapThreshold) x = other.x + other.w;
    if (Math.abs(x + current.w - other.x) <= snapThreshold) x = other.x - current.w;
    if (Math.abs(y - (other.y + other.d)) <= snapThreshold) y = other.y + other.d;
    if (Math.abs(y + current.d - other.y) <= snapThreshold) y = other.y - current.d;
  }

  return {
    x: Math.max(0, Math.min(roomLengthCm - current.w, x)),
    y: Math.max(0, Math.min(roomWidthCm - current.d, y)),
  };
}