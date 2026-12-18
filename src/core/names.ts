import { species } from 'fantastical';

export function generateMoveTitle(existingTitles: string[]): string {
  const taken = new Set(existingTitles.map((t) => t.trim().toLowerCase()));

  const generate = () => species.demon();

  for (let attempt = 0; attempt < 99; attempt++) {
    const title = generate();
    if (!taken.has(title.toLowerCase())) return title;
  }
  return generate();
}
