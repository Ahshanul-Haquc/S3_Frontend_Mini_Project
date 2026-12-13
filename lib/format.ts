export const formatTaka = (amount: number): string => `৳${amount.toLocaleString('en-US')}`;

// Backend sends YYYY-MM-DD. Adding a time avoids timezone shifting the day.
export const formatDate = (isoDate: string): string =>
  new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
