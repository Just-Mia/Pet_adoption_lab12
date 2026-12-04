export function formatAge(months: number): string {
  if (months < 12) return `${months} міс.`;

  const years = Math.floor(months / 12);
  const rest = months % 12;

  return rest === 0 ? `${years} р.` : `${years} р. ${rest} міс.`;
}

export function formatDate(iso: string): string {
  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) return 'Невідомо';

  return date.toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' });
}
