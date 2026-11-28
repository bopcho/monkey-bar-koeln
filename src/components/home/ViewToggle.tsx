import { useState } from 'react';
import type { Locale } from '../../i18n';

type Facing = 'dom' | 'colonius';

export default function ViewToggle({ locale, target }: { locale: Locale; target: string }) {
  const [facing, setFacing] = useState<Facing>('dom');
  const labels = locale === 'de'
    ? { group: 'Blickrichtung', dom: 'Richtung Dom', colonius: 'Richtung Colonius' }
    : { group: 'Which way to look', dom: 'Towards the cathedral', colonius: 'Towards the Colonius' };

  const choose = (f: Facing) => {
    setFacing(f);
    const el = document.getElementById(target);
    if (el) el.dataset.facing = f;
  };

  return (
    <div className="toggle" role="group" aria-label={labels.group}>
      {(['dom', 'colonius'] as const).map((f) => (
        <button key={f} type="button" aria-pressed={facing === f} onClick={() => choose(f)}>
          {labels[f]}
        </button>
      ))}
    </div>
  );
}
