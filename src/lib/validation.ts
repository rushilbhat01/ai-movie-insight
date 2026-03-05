export function isValidImdbId(id: string): boolean {
  return /^tt\d+$/.test(id);
}
