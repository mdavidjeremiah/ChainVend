export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
}

export function createShortCode(seed: string) {
  const normalized = seed || Date.now().toString();
  let hash = 0;

  for (let index = 0; index < normalized.length; index += 1) {
    hash = (hash << 5) - hash + normalized.charCodeAt(index);
    hash |= 0;
  }

  return `${Math.abs(hash).toString(36).slice(0, 4)}${Date.now()
    .toString(36)
    .slice(-3)}`;
}
