const POOL = ['🔥', '💧', '⚡', '🌪️', '🗡️', '🛡️', '💀', '🐉', '🧚‍♀️', '☀️', '🧜‍♂️', '🧨', '🧟‍♂️', '🦂', '🐺', '🦅'];

export function pickMoveEmoji(existingEmojis: string[]): string {
  const taken = new Set(existingEmojis);
  const free = POOL.filter((e) => !taken.has(e));
  const source = free.length > 0 ? free : POOL;
  return source[Math.floor(Math.random() * source.length)];
}