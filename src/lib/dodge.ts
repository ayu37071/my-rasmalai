/**
 * Picks where the playful "NO" button jumps to.
 * Rules: always stay fully inside the viewport, never land on (or near) the YES button,
 * and move clearly away from the pointer/finger.
 */
export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface DodgeInput {
  viewport: { width: number; height: number };
  button: { width: number; height: number };
  current: Point;
  avoid?: Box | undefined;
  pointer?: Point | undefined;
  random?: () => number;
  margin?: number;
}

/** Extra breathing room kept around the YES button. */
export const YES_SAFE_GAP = 28;
/** The NO button never lands closer than this to the pointer. */
export const POINTER_SAFE_GAP = 90;

export function overlaps(a: Box, b: Box) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

export function inflate(b: Box, by: number): Box {
  return { x: b.x - by, y: b.y - by, width: b.width + by * 2, height: b.height + by * 2 };
}

export function distanceToPoint(b: Box, p: Point) {
  const dx = Math.max(b.x - p.x, 0, p.x - (b.x + b.width));
  const dy = Math.max(b.y - p.y, 0, p.y - (b.y + b.height));
  return Math.hypot(dx, dy);
}

export function clampToViewport(
  pos: Point,
  button: { width: number; height: number },
  viewport: { width: number; height: number },
  margin = 16,
): Point {
  const maxX = Math.max(margin, viewport.width - button.width - margin);
  const maxY = Math.max(margin, viewport.height - button.height - margin);
  return {
    x: Math.min(Math.max(pos.x, margin), maxX),
    y: Math.min(Math.max(pos.y, margin), maxY),
  };
}

export function pickDodgePosition({
  viewport,
  button,
  current,
  avoid,
  pointer,
  random = Math.random,
  margin = 16,
}: DodgeInput): Point {
  const minX = margin;
  const minY = margin;
  const maxX = Math.max(minX, viewport.width - button.width - margin);
  const maxY = Math.max(minY, viewport.height - button.height - margin);
  const safeZone = avoid ? inflate(avoid, YES_SAFE_GAP) : undefined;
  const minJump = Math.min(160, Math.min(viewport.width, viewport.height) * 0.3);

  const toBox = (x: number, y: number): Box => ({ x, y, width: button.width, height: button.height });
  const isSafe = (c: Box) =>
    (!safeZone || !overlaps(c, safeZone)) &&
    (!pointer || distanceToPoint(c, pointer) > POINTER_SAFE_GAP);

  for (let i = 0; i < 40; i++) {
    const c = toBox(minX + random() * (maxX - minX), minY + random() * (maxY - minY));
    if (!isSafe(c)) continue;
    if (Math.hypot(c.x - current.x, c.y - current.y) < minJump) continue;
    return { x: Math.round(c.x), y: Math.round(c.y) };
  }

  // Fallback: the safe corner farthest from the pointer (or current spot).
  const from = pointer ?? current;
  const corners = [
    toBox(minX, minY),
    toBox(maxX, minY),
    toBox(minX, maxY),
    toBox(maxX, maxY),
  ].sort((a, b) => Math.hypot(b.x - from.x, b.y - from.y) - Math.hypot(a.x - from.x, a.y - from.y));
  const corner =
    corners.find(isSafe) ??
    corners.find((c) => !safeZone || !overlaps(c, safeZone)) ??
    toBox(minX, minY);
  return { x: Math.round(corner.x), y: Math.round(corner.y) };
}
