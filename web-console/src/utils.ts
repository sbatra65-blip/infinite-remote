export function matches(query: string, values: (string | undefined)[]) {
  const q = query.trim().toLowerCase()
  return !q || values.some((v) => v?.toLowerCase().includes(q))
}
