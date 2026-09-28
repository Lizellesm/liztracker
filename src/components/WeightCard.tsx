import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Minus, Plus, Scale } from 'lucide-react';
import { db, updateDay } from '../db';
import { IconBubble } from '../ui';

/** The day's weight, nudged in 0.1 kg steps from the last value logged. Saves on tap or when typing ends. */
export default function WeightCard({ day }: { day: number }) {
  const log = useLiveQuery(() => db.days.get(day), [day]);
  // Starts from the most recent earlier entry so you only nudge it.
  const lastWeight = useLiveQuery(async () => {
    const earlier = await db.days.where('day').below(day).reverse().filter((d) => d.weightKg !== undefined).first();
    return earlier?.weightKg;
  }, [day]);
  const value = log?.weightKg;
  const shown = value ?? lastWeight ?? 65;
  const save = (kg: number) => updateDay(day, { weightKg: Math.round(kg * 10) / 10 });
  // While typing, keep the raw text; save when the field loses focus.
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <section className="card">
      <div className="card-head">
        <IconBubble Icon={Scale} tone="brand" />
        <span className="card-title">Weight</span>
        <span className="muted small right">{value === undefined ? 'Not logged' : 'Saved'}</span>
      </div>
      <div className="weight">
        <button type="button" className="weight-btn" onClick={() => save(shown - 0.1)} aria-label="Less">
          <Minus size={20} />
        </button>
        <input
          type="number"
          inputMode="decimal"
          step="0.1"
          className={value === undefined ? 'unset' : ''}
          value={draft ?? shown.toFixed(1)}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => {
            if (draft && Number(draft) > 0) save(Number(draft));
            setDraft(null);
          }}
          aria-label="Weight in kg"
        />
        <span className="muted small">kg</span>
        <button type="button" className="weight-btn" onClick={() => save(shown + 0.1)} aria-label="More">
          <Plus size={20} />
        </button>
      </div>
    </section>
  );
}
