import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Activity, Footprints, Plus, type LucideIcon } from 'lucide-react';
import { db } from '../db';
import { addDays, formatDay, formatTime, startOfDay } from '../time';
import { DoneSheet, IconBubble } from '../ui';
import type { Editing } from '../App';
import BowelForm from '../forms/BowelForm';
import ExerciseForm from '../forms/ExerciseForm';
import DayNote from './DayNote';
import DayPlan from './DayPlan';
import EntrySummary from './EntrySummary';
import WeightCard from './WeightCard';
import RegularityFoodsCard from './RegularityFoodsCard';
import SupplementsCard from './SupplementsCard';
import WaterCard from './WaterCard';

type Kind = Editing['kind'];

const SECTIONS: Record<'exercise' | 'bowel', { kind: Kind; title: string; add: string; Icon: LucideIcon }> = {
  exercise: { kind: 'exercise', title: 'Exercise', add: 'Add exercise', Icon: Footprints },
  bowel: { kind: 'bowel', title: 'Bowel movements', add: 'Add movement', Icon: Activity },
};

/** Home's two areas: gut health (food, movements, supplements, how you feel) and exercise. */
export type LogPart = 'health' | 'exercise';

const TITLES: Record<LogPart | 'all', string> = { health: 'My health', exercise: 'My exercise', all: 'Log' };

/**
 * One day on a single scrolling page; each card saves as you go. `part` shows only the
 * health or exercise side (from Home); without it, everything (from History).
 */
export default function DayLogSheet({ day, part, onClose }: { day: number; part?: LogPart; onClose: () => void }) {
  // Only one inline form open at a time across the page.
  const [editing, setEditing] = useState<Editing | null>(null);
  const isToday = day === startOfDay(Date.now());
  const defaultTime = () => (isToday ? Date.now() : day + (Date.now() - startOfDay(Date.now())));
  const show = (p: LogPart) => !part || part === p;
  const section = (k: 'exercise' | 'bowel') => (
    <EntrySection
      {...SECTIONS[k]}
      day={day}
      editing={editing?.kind === k ? editing : null}
      onEdit={setEditing}
      defaultTime={defaultTime}
    />
  );

  const title = TITLES[part ?? 'all'];
  return (
    <DoneSheet title={isToday && part ? title : `${title} · ${formatDay(day)}`} onClose={onClose}>
      {!part && <WaterCard day={day} />}
      {show('health') && (
        <RegularityFoodsCard day={day} />
      )}
      {show('exercise') && section('exercise')}
      {show('health') && (
        <>
          {section('bowel')}
          <DayNote key={day} day={day} />
          <SupplementsCard day={day} />
          <WeightCard day={day} />
        </>
      )}
    </DoneSheet>
  );
}

function EntrySection({
  kind,
  title,
  add,
  Icon,
  day,
  editing,
  onEdit,
  defaultTime,
}: {
  kind: Kind;
  title: string;
  add: string;
  Icon: LucideIcon;
  day: number;
  editing: Editing | null;
  onEdit: (e: Editing | null) => void;
  defaultTime: () => number;
}) {
  const items = useLiveQuery(async () => {
    const rows = await db[kind].where('timestamp').between(day, addDays(day, 1), true, false).sortBy('timestamp');
    return rows.map((entry) => ({ kind, entry }) as Editing);
  }, [kind, day]);

  const close = () => onEdit(null);
  const form = (e: Editing) => {
    const key = e.entry?.id ?? 'new';
    const props = { inline: true, at: defaultTime(), onClose: close };
    if (e.kind === 'exercise') return <ExerciseForm key={key} {...props} entry={e.entry} />;
    if (e.kind === 'bowel') return <BowelForm key={key} {...props} entry={e.entry} />;
    return null; // meals aren't logged here any more
  };

  return (
    <section className="card">
      <div className="card-head">
        <IconBubble Icon={Icon} tone={kind} />
        <span className="card-title">{title}</span>
        {!!items?.length && <span className="muted small right">{items.length}</span>}
      </div>

      {/* The open form shows the plan itself (tap to pick), so only one shows at a time. */}
      {kind === 'exercise' && !editing && <DayPlan day={day} />}

      {!!items?.length && (
        <ul className="log-list">
          {items.map((item) =>
            editing && editing.entry?.id === item.entry!.id ? (
              <li key={item.entry!.id}>{form(editing)}</li>
            ) : (
              <li key={item.entry!.id}>
                <button type="button" className="log-row" onClick={() => onEdit(item)}>
                  <time>{formatTime(item.entry!.timestamp)}</time>
                  <EntrySummary item={item} />
                </button>
              </li>
            ),
          )}
        </ul>
      )}

      {editing && !editing.entry ? (
        form(editing)
      ) : (
        <button type="button" className="btn outline add-btn" onClick={() => onEdit({ kind })}>
          <Plus size={18} /> {add}
        </button>
      )}
    </section>
  );
}
