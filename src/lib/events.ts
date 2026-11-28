import type { BarEvent } from '../data/events';

export function getUpcomingEvents(now: Date, events: BarEvent[]): BarEvent[] {
  return events
    .filter((e) => new Date(e.end).getTime() > now.getTime())
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
}
