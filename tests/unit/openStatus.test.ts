import { describe, it, expect } from 'vitest';
import { getOpenStatus } from '../../src/lib/openStatus';
import { weekly, type SpecialDay } from '../../src/data/hours';

const at = (iso: string) => new Date(iso);
const none: SpecialDay[] = [];

describe('getOpenStatus (Europe/Berlin)', () => {
  it('Saturday 19:00 is open until 02:00', () => {
    expect(getOpenStatus(at('2026-11-28T18:00:00Z'), weekly, none)).toMatchObject({ state: 'open', closesAt: '02:00' });
  });
  it('Sunday 01:30 is still the Saturday session', () => {
    expect(getOpenStatus(at('2026-11-29T00:30:00Z'), weekly, none)).toEqual({ state: 'open', closesAt: '02:00', minutesLeft: 30 });
  });
  it('Monday 01:30 is after the Sunday session closed at 01:00', () => {
    expect(getOpenStatus(at('2026-11-30T00:30:00Z'), weekly, none)).toEqual({ state: 'opens-later', opensAt: '17:00' });
  });
  it('Monday 11:00 opens later at 17:00', () => {
    expect(getOpenStatus(at('2026-11-30T10:00:00Z'), weekly, none)).toEqual({ state: 'opens-later', opensAt: '17:00' });
  });
  it('a closed special day reports the next opening day', () => {
    const special: SpecialDay[] = [{ date: '2026-12-04', schedule: null, note: { de: 'x', en: 'x' } }];
    expect(getOpenStatus(at('2026-12-04T17:00:00Z'), weekly, special)).toEqual({ state: 'closed-today', nextOpenDay: 6, opensAt: '17:00' });
  });
  it('handles the night clocks go back (2026-10-25)', () => {
    expect(getOpenStatus(at('2026-10-24T23:30:00Z'), weekly, none)).toEqual({ state: 'open', closesAt: '02:00', minutesLeft: 30 });
    expect(getOpenStatus(at('2026-10-24T23:59:00Z'), weekly, none)).toEqual({ state: 'open', closesAt: '02:00', minutesLeft: 1 });
  });
  it('a special late night carries its note and runs past midnight', () => {
    const special: SpecialDay[] = [{ date: '2026-12-31', schedule: { open: '18:30', close: '03:00' }, note: { de: 'Silvester: nur mit Ticket', en: 'New Year’s Eve: tickets only' } }];
    expect(getOpenStatus(at('2026-12-31T22:00:00Z'), weekly, special)).toEqual({ state: 'open', closesAt: '03:00', minutesLeft: 240, note: special[0].note });
    expect(getOpenStatus(at('2027-01-01T00:30:00Z'), weekly, special)).toMatchObject({ state: 'open', closesAt: '03:00', note: special[0].note });
  });
  it('ships New Year’s Eve as a special day', async () => {
    const { specialDays } = await import('../../src/data/hours');
    expect(specialDays.find((d) => d.date === '2026-12-31')?.schedule).toEqual({ open: '18:30', close: '03:00' });
  });
  it('handles the night clocks go forward (2027-03-28)', () => {
    expect(getOpenStatus(at('2027-03-27T23:30:00Z'), weekly, none)).toMatchObject({ state: 'open', closesAt: '02:00' });
  });
  it('Sunday 17:30 is open until 01:00', () => {
    expect(getOpenStatus(at('2026-11-29T16:30:00Z'), weekly, none)).toEqual({ state: 'open', closesAt: '01:00', minutesLeft: 450 });
  });
  it('uses Berlin time whatever the device time zone', () => {
    expect(getOpenStatus(at('2026-11-29T00:30:00Z'), weekly, none)).toEqual({ state: 'open', closesAt: '02:00', minutesLeft: 30 });
  });
});
