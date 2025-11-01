const toFormattedString = (number: number): string => number.toString().padStart(2, '0');

export function getFormattedTime(timestamp: number): string {
  const date: Date = new Date(timestamp);
  const hours: number = date.getHours();
  const minutes: number = date.getMinutes();

  return `${toFormattedString(hours)}:${toFormattedString(minutes)}`;
}
