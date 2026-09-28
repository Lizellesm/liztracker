import { useState } from 'react';
import { Activity } from 'lucide-react';
import { db, type BowelEntry } from '../db';
import { STOOLS, stoolOf } from '../constants';
import { Field, FormShell, TimeField } from '../ui';

const blank = (at: number): BowelEntry => ({
  timestamp: at,
  bristol: 4,
  color: 'brown',
  amount: 'medium',
  urgency: 0,
  pain: 0,
  straining: false,
  incomplete: false,
  blood: false,
  mucus: false,
  notes: '',
});

/** A movement: when, and too hard / regular / too soft. Anything else goes in the notes. */
export default function BowelForm({ entry, at, inline, onClose }: { entry?: BowelEntry; at?: number; inline?: boolean; onClose: () => void }) {
  const [e, setE] = useState<BowelEntry>(entry ?? blank(at ?? Date.now()));
  const set = <K extends keyof BowelEntry>(k: K, v: BowelEntry[K]) => setE((prev) => ({ ...prev, [k]: v }));
  const current = stoolOf(e.bristol);

  const save = async () => {
    await db.bowel.put({ ...e, notes: e.notes.trim() });
    onClose();
  };

  return (
    <FormShell
      inline={inline}
      title={entry ? 'Edit bowel movement' : 'Bowel movement'}
      Icon={Activity}
      tone="bowel"
      onClose={onClose}
      onSave={save}
      onDelete={entry?.id ? async () => (await db.bowel.delete(entry.id!), onClose()) : undefined}
    >
      <div className={inline ? 'stack' : 'panel'}>
        <TimeField value={e.timestamp} onChange={(ts) => set('timestamp', ts)} />

        <Field label="How was it?">
          <div className="stool-options">
            {STOOLS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`stool-option tone-${s.tone} ${current.id === s.id ? 'active' : ''}`}
                // Keep an older, more exact type if it already falls in this option.
                onClick={() => current.id !== s.id && set('bristol', s.bristol)}
                aria-pressed={current.id === s.id}
              >
                {s.label}
              </button>
            ))}
          </div>
        </Field>

        <Field label="Notes">
          <textarea rows={3} value={e.notes} placeholder="Anything else worth remembering?" onChange={(ev) => set('notes', ev.target.value)} />
        </Field>
      </div>
    </FormShell>
  );
}
