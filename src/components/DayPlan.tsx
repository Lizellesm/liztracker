import { useLiveQuery } from 'dexie-react-hooks';
import { Check, Target } from 'lucide-react';
import { db, DEFAULT_SETTINGS, getSettings, type ExerciseCategory, type PlanItem } from '../db';
import { EXERCISE } from '../constants';
import { planFor } from '../exerciseLibrary';
import { addDays, startOfDay } from '../time';

export const planItemText = (item: PlanItem) => [item.groups?.join(' + '), item.note].filter(Boolean).join(' · ');

/**
 * The weekly plan's focus for one day, each ticked once any exercise logged that day covers
 * its category (morning or afternoon). With `onPick`, tapping an item picks that category.
 * Anything logged that isn't on the plan is listed underneath as "Extra".
 */
export default function DayPlan({
  day,
  picked,
  onPick,
}: {
  day: number;
  picked?: ExerciseCategory[]; // categories ticked in the open form, counted as done too
  onPick?: (item: PlanItem) => void;
}) {
  const settings = useLiveQuery(getSettings) ?? DEFAULT_SETTINGS;
  const logged = useLiveQuery(async () => {
    const rows = await db.exercise.where('timestamp').between(day, addDays(day, 1), true, false).toArray();
    return new Set(rows.flatMap((e) => e.categories));
  }, [day]);
  const items = planFor(settings.weekPlan, day);
  const isDone = (c: ExerciseCategory) => !!logged?.has(c) || !!picked?.includes(c);
  const extras = EXERCISE.filter((c) => isDone(c.id) && !items.some((i) => i.category === c.id));
  if (!items.length && !extras.length) return null;
  // Extras count towards the day too, so doing something else still brings "to go" down.
  const left = Math.max(0, items.filter((i) => !isDone(i.category)).length - extras.length);

  return (
    <div className="day-plan">
      <div className="day-plan-head">
        <Target size={18} />
        <strong>{day === startOfDay(Date.now()) ? "Today's plan" : 'Plan for this day'}</strong>
        {items.length > 0 && <span className="muted small right">{left ? `${left} to go` : 'All done ✓'}</span>}
      </div>
      <ul>
        {items.map((item, i) => {
          const c = EXERCISE.find((x) => x.id === item.category)!;
          const done = isDone(item.category);
          const body = (
            <>
              <span className={`plan-badge ${c.id}`}>{c.letter ?? <c.Icon size={15} />}</span>
              <span className="plan-text">
                <strong>{c.label}</strong>
                {planItemText(item) && <span className="muted small">{planItemText(item)}</span>}
              </span>
              {done && <Check size={18} className="plan-check" />}
            </>
          );
          return (
            <li key={i} className={done ? 'done' : ''}>
              {onPick ? (
                <button type="button" className="plan-row" onClick={() => onPick(item)}>
                  {body}
                </button>
              ) : (
                <div className="plan-row">{body}</div>
              )}
            </li>
          );
        })}
        {extras.map((c) => (
          <li key={c.id} className="done extra">
            <div className="plan-row">
              <span className={`plan-badge ${c.id}`}>{c.letter ?? <c.Icon size={15} />}</span>
              <span className="plan-text">
                <strong>{c.label}</strong>
                <span className="muted small">Extra · not on the plan</span>
              </span>
              <Check size={18} className="plan-check" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
