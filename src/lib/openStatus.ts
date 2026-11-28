import type { DaySchedule, SpecialDay, Weekday } from '../data/hours';

type Note = { de: string; en: string };
export type OpenStatus =
  | { state: 'open'; closesAt: string; minutesLeft: number; note?: Note }
  | { state: 'opens-later'; opensAt: string; note?: Note }
  | { state: 'closed-today'; nextOpenDay: Weekday; opensAt: string };

export const TZ = 'Europe/Berlin';

type Ymd = { y: number; m: number; d: number };

const fmt = new Intl.DateTimeFormat('en-US', {
  timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

/** Wall-clock parts of an instant in Berlin. */
export function berlinParts(now: Date): Ymd & { hour: number; minute: number } {
  const p = Object.fromEntries(fmt.formatToParts(now).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, hour: +p.hour, minute: +p.minute };
}

const toMin = (hhmm: string) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const iso = ({ y, m, d }: Ymd) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const addDays = ({ y, m, d }: Ymd, n: number): Ymd => {
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
};
const weekdayOf = ({ y, m, d }: Ymd) => new Date(Date.UTC(y, m - 1, d)).getUTCDay() as Weekday;
const spansMidnight = (s: NonNullable<DaySchedule>) => toMin(s.close) <= toMin(s.open);

/**
 * UTC instant of a Berlin wall-clock time.
 * Ambiguous times (the repeated hour when clocks go back) resolve to the EARLIER instant,
 * matching the wall-clock open/closed check. Nonexistent spring-forward times resolve forward.
 */
function berlinToUtc(day: Ymd, hhmm: string): number {
  const [h, mi] = hhmm.split(':').map(Number);
  const guess = Date.UTC(day.y, day.m - 1, day.d, h, mi);
  const offsetAt = (ms: number) => {
    const p = berlinParts(new Date(ms));
    return Date.UTC(p.y, p.m - 1, p.d, p.hour, p.minute) - ms;
  };
  const roundTrips = (t: number) => {
    const p = berlinParts(new Date(t));
    return p.y === day.y && p.m === day.m && p.d === day.d && p.hour === h && p.minute === mi;
  };
  const candidates = [offsetAt(guess - 3 * 3600e3), offsetAt(guess + 3 * 3600e3)].map((o) => guess - o).filter(roundTrips);
  if (candidates.length) return Math.min(...candidates);
  const first = guess - offsetAt(guess);
  return guess - offsetAt(first);
}

function scheduleFor(day: Ymd, weekly: Record<Weekday, DaySchedule>, special: SpecialDay[]): DaySchedule {
  const s = special.find((x) => x.date === iso(day));
  return s ? s.schedule : weekly[weekdayOf(day)];
}
const noteFor = (day: Ymd, special: SpecialDay[]) => special.find((x) => x.date === iso(day))?.note;
const withNote = <T extends object>(o: T, note?: Note): T => (note ? { ...o, note } : o);

export function getOpenStatus(now: Date, weekly: Record<Weekday, DaySchedule>, special: SpecialDay[]): OpenStatus {
  const p = berlinParts(now);
  const today: Ymd = { y: p.y, m: p.m, d: p.d };
  const nowMin = p.hour * 60 + p.minute;
  const open = (closeDay: Ymd, close: string, note?: Note): OpenStatus => withNote({
    state: 'open' as const, closesAt: close, minutesLeft: Math.ceil((berlinToUtc(closeDay, close) - now.getTime()) / 60000),
  }, note);

  // 1. Still inside yesterday's session (after midnight)?
  const yesterday = addDays(today, -1);
  const prev = scheduleFor(yesterday, weekly, special);
  if (prev && spansMidnight(prev) && nowMin < toMin(prev.close)) return open(today, prev.close, noteFor(yesterday, special));

  // 2. Today's session.
  const s = scheduleFor(today, weekly, special);
  const note = noteFor(today, special);
  if (s) {
    if (nowMin < toMin(s.open)) return withNote({ state: 'opens-later' as const, opensAt: s.open }, note);
    if (spansMidnight(s)) return open(addDays(today, 1), s.close, note);
    if (nowMin < toMin(s.close)) return open(today, s.close, note);
  }

  // 3. Closed for the rest of today: find the next day with a session.
  for (let i = 1; i <= 14; i++) {
    const day = addDays(today, i);
    const next = scheduleFor(day, weekly, special);
    if (next) return { state: 'closed-today', nextOpenDay: weekdayOf(day), opensAt: next.open };
  }
  return { state: 'closed-today', nextOpenDay: weekdayOf(addDays(today, 1)), opensAt: '17:00' };
}

export function todayWeekday(now: Date): Weekday {
  const p = berlinParts(now);
  return weekdayOf({ y: p.y, m: p.m, d: p.d });
}
