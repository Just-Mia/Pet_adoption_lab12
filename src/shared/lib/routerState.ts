export function getFromSearch(state: unknown): string {
  if (typeof state === 'object' && state !== null && 'fromSearch' in state) {
    const { fromSearch } = state as { fromSearch: unknown };
    if (typeof fromSearch === 'string' && (fromSearch === '' || fromSearch.startsWith('?'))) {
      return fromSearch;
    }
  }
  return '';
}
