import { useEffect, useState } from 'react';
import { getOpenStatus, type OpenStatus } from '../lib/openStatus';
import { statusText } from '../lib/statusText';
import { weekly, specialDays } from '../data/hours';
import type { Locale } from '../i18n';

/**
 * Static HTML carries a neutral hours line (correct without JavaScript).
 * After hydration it shows the live Berlin-time status and refreshes every minute.
 */
export default function StatusBadge({ locale }: { locale: Locale }) {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const tick = () => {
      const s = getOpenStatus(new Date(), weekly, specialDays);
      setStatus(s);
      document.documentElement.dataset.status = s.state;
    };
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const fallback = locale === 'de' ? 'Täglich ab 17:00 geöffnet' : 'Open daily from 17:00';
  const text = status ? statusText(status, locale) : { main: fallback };

  return (
    <p className="status" data-state={status?.state ?? 'unknown'} role="status" aria-live="polite">
      <span className="status__dot" aria-hidden="true" />
      <span className="status__main">{text.main}</span>
      {text.sub && <span className="status__sub">{text.sub}</span>}
      {'note' in text && text.note && <span className="status__note">{text.note}</span>}
    </p>
  );
}
