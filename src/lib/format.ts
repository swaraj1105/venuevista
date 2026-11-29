import { isValidISODate } from '@/lib/ist';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const longDateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}

export function formatDateLong(isoDate: string): string {
  if (!isValidISODate(isoDate)) {
    return isoDate;
  }

  const [yearStr, monthStr, dayStr] = isoDate.split('-');
  const utcDate = new Date(
    Date.UTC(Number(yearStr), Number(monthStr) - 1, Number(dayStr)),
  );

  return longDateFormatter.format(utcDate);
}