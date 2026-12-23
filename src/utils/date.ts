/** "2027-01-06" as "6 January 2027", without shifting the day between time zones. */
export function longDate(day: string): string {
  return new Date(`${day}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
