import type { DaySchedule, SpecialDay, Weekday } from '../data/hours';

export type OpenStatus =
  | { state: 'open'; closesAt: string; minutesLeft: number }
  | { state: 'opens-later'; opensAt: string }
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

/** UTC instant of a Berlin wall-clock time (nonexistent spring-forward times resolve forward). */
function berlinToUtc(day: Ymd, hhmm: string): number {
  const [h, mi] = hhmm.split(':').map(Number);
  const guess = Date.UTC(day.y, day.m - 1, day.d, h, mi);
  const offsetAt = (ms: number) => {
    const p = berlinParts(new Date(ms));
    return Date.UTC(p.y, p.m - 1, p.d, p.hour, p.minute) - ms;
  };
  const first = guess - offsetAt(guess);
  return guess - offsetAt(first);
}

function scheduleFor(day: Ymd, weekly: Record<Weekday, DaySchedule>, special: SpecialDay[]): DaySchedule {
  const s = special.find((x) => x.date === iso(day));
  return s ? s.schedule : weekly[weekdayOf(day)];
}

export function getOpenStatus(now: Date, weekly: Record<Weekday, DaySchedule>, special: SpecialDay[]): OpenStatus {
  const p = berlinParts(now);
  const today: Ymd = { y: p.y, m: p.m, d: p.d };
  const nowMin = p.hour * 60 + p.minute;
  const open = (closeDay: Ymd, close: string): OpenStatus => ({
    state: 'open', closesAt: close, minutesLeft: Math.round((berlinToUtc(closeDay, close) - now.getTime()) / 60000),
  });

  // 1. Still inside yesterday's session (after midnight)?
  const prev = scheduleFor(addDays(today, -1), weekly, special);
  if (prev && spansMidnight(prev) && nowMin < toMin(prev.close)) return open(today, prev.close);

  // 2. Today's session.
  const s = scheduleFor(today, weekly, special);
  if (s) {
    if (nowMin < toMin(s.open)) return { state: 'opens-later', opensAt: s.open };
    if (spansMidnight(s)) return open(addDays(today, 1), s.close);
    if (nowMin < toMin(s.close)) return open(today, s.close);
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
