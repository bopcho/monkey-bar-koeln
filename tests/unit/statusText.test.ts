import { describe, it, expect } from 'vitest';
import { statusText } from '../../src/lib/statusText';

describe('statusText', () => {
  it('formats open status in both languages', () => {
    expect(statusText({ state: 'open', closesAt: '02:00', minutesLeft: 30 }, 'de')).toEqual({ main: 'Jetzt geöffnet bis 02:00', sub: 'noch 30 Min.' });
    expect(statusText({ state: 'open', closesAt: '02:00', minutesLeft: 150 }, 'en')).toEqual({ main: 'Open now until 02:00', sub: '2 h left' });
  });
  it('names the next opening day when closed', () => {
    expect(statusText({ state: 'closed-today', nextOpenDay: 6, opensAt: '17:00' }, 'de').sub).toBe('Wieder da: Samstag ab 17:00');
  });
});
