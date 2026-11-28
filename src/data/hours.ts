export type DaySchedule = { open: string; close: string } | null;
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Sunday
export type SpecialDay = { date: string; schedule: DaySchedule; note: { de: string; en: string } };

const late = { open: '17:00', close: '02:00' };
const regular = { open: '17:00', close: '01:00' };

/** Sun–Thu 17:00–01:00, Fri–Sat 17:00–02:00. A close earlier than open means the next day. */
export const weekly: Record<Weekday, DaySchedule> = {
  0: regular, 1: regular, 2: regular, 3: regular, 4: regular, 5: late, 6: late,
};

export const specialDays: SpecialDay[] = [
  // Per Google's listing for this date — confirm with the bar before launch.
  { date: '2026-12-04', schedule: null, note: { de: 'Heute geschlossene Gesellschaft', en: 'Closed for a private event' } },
  // Silvester party "neon 90's" (see events.ts): ticketed, 18:30–03:00. Confirm walk-in policy with the bar.
  { date: '2026-12-31', schedule: { open: '18:30', close: '03:00' }, note: { de: 'Silvester: nur mit Ticket', en: 'New Year’s Eve: tickets only' } },
];

export const policy = { walkInOnly: true, adultsOnlyDays: [5, 6] as Weekday[], minAge: 21, foodUntil: '22:30' };
