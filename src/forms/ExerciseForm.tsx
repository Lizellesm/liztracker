import { useState } from 'react';
import { Check, Footprints } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, DEFAULT_SETTINGS, exercisesDone, getSettings, updateSettings, type ExerciseCategory, type ExerciseEntry } from '../db';
import { EXERCISE } from '../constants';
import { routineExercises } from '../exerciseLibrary';
import { Field, TimeField, IconBubble, FormShell } from '../ui';
import ExerciseChecklist from '../components/ExerciseChecklist';
import { formatShortDate, startOfDay } from '../time';
import DayPlan from '../components/DayPlan';

const blank = (at: number): ExerciseEntry => ({
  timestamp: at,
  categories: [],
  minutes: {},
  activity: '',
  exercisesDone: [],
  intensity: 'moderate',
  notes: '',
});

export default function ExerciseForm({ entry, at, inline, onClose }: { entry?: ExerciseEntry; at?: number; inline?: boolean; onClose: () => void }) {
  const [e, setE] = useState<ExerciseEntry>(() => {
    const start = entry ?? blank(at ?? Date.now());
    return { ...start, exercisesDone: exercisesDone(start) };
  });
  const set = <K extends keyof ExerciseEntry>(k: K, v: ExerciseEntry[K]) => setE((prev) => ({ ...prev, [k]: v }));
  const settings = useLiveQuery(getSettings) ?? DEFAULT_SETTINGS;
  const done = e.exercisesDone ?? [];
  // Ticked names no longer in the library (deleted since) still show, so they can be unticked.
  const orphans = done.filter((name) => !settings.exerciseLibrary.some((x) => x.name === name));

  const setMinutes = (c: ExerciseCategory, value: string) =>
    set('minutes', { ...e.minutes, [c]: value ? Number(value) : undefined });

  const save = async () => {
    // Drop minutes / back exercises for categories that were un-ticked.
    const minutes = Object.fromEntries(
      Object.entries(e.minutes).filter(([c, m]) => e.categories.includes(c as ExerciseCategory) && m),
    );
    // Drop exercises that only belong to un-ticked categories (a name can be in two, e.g. Side plank).
    // A ticked category's routines count too (Perfect Posture's Dead bug is in Carry a load).
    const inRoutines = settings.routines
      .filter((r) => e.categories.includes(r.category))
      .flatMap((r) => routineExercises(r, settings.exerciseLibrary, startOfDay(e.timestamp)).map((x) => x.name));
    const inUse = (n: string) =>
      inRoutines.includes(n) || settings.exerciseLibrary.some((x) => x.name === n && e.categories.includes(x.category));
    const unticked = settings.exerciseLibrary.filter((x) => !inUse(x.name)).map((x) => x.name);
    const { backExercisesDone: _old, ...rest } = e;
    const cardio = e.categories.includes('cardio');
    const treadmillProgram = cardio ? e.treadmillProgram : undefined;
    const distanceKm = cardio && e.distanceKm ? e.distanceKm : undefined;
    await db.exercise.put({
      ...rest,
      minutes,
      exercisesDone: done.filter((n) => !unticked.includes(n)),
      treadmillProgram,
      distanceKm,
      activity: e.activity.trim(),
    });
    onClose();
  };

  return (
    <FormShell
      inline={inline}
      title={entry ? 'Edit exercise' : 'Exercise'}
      Icon={Footprints}
      tone="exercise"
      onClose={onClose}
      onSave={save}
      canSave={e.categories.length > 0}
      onDelete={entry?.id ? async () => (await db.exercise.delete(entry.id!), onClose()) : undefined}
    >
      <TimeField value={e.timestamp} onChange={(ts) => set('timestamp', ts)} />

      <DayPlan
        day={startOfDay(e.timestamp)}
        picked={e.categories}
        onPick={(item) => set('categories', [item.category])}
      />

      {/* One type per entry: tapping another swaps it. Log a second exercise as a new entry. */}
      <Field label="What did you do?">
        <div className="category-grid">
          {EXERCISE.map((c) => {
            const on = e.categories.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                className={`category ${c.id} ${on ? 'active' : ''}`}
                onClick={() => set('categories', on ? e.categories.filter((x) => x !== c.id) : [c.id])}
              >
                {c.letter && <span className="letter">{c.letter}</span>}
                <IconBubble Icon={c.Icon} tone={c.id} />
                {c.label}
                {on && <Check className="check" size={18} strokeWidth={3} />}
              </button>
            );
          })}
        </div>
      </Field>

      {e.categories.length > 0 && (
        <Field label="Minutes (optional)">
          <div className="minutes-list">
            {EXERCISE.filter((c) => e.categories.includes(c.id)).map((c) => (
              <label key={c.id} className="minutes-row">
                <span className="minutes-label">
                  <IconBubble Icon={c.Icon} tone={c.id} size="sm" /> {c.label}
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  className="short"
                  value={e.minutes[c.id] ?? ''}
                  onChange={(ev) => setMinutes(c.id, ev.target.value)}
                />
                <span className="muted">min</span>
              </label>
            ))}
          </div>
        </Field>
      )}

      {EXERCISE.filter((c) => e.categories.includes(c.id)).map((c, i) => (
        <ExerciseChecklist
          key={c.id}
          category={c.id}
          label={c.label}
          settings={settings}
          at={e.timestamp}
          extra={i === 0 ? orphans : []}
          done={done}
          onChange={(v) => set('exercisesDone', v)}
        />
      ))}

      {e.categories.includes('cardio') && (
        <>
          <Field label="Aerobic distance (optional)">
            <div className="minutes-row">
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step={0.01}
                className="short"
                value={e.distanceKm ?? ''}
                onChange={(ev) => set('distanceKm', ev.target.value ? Number(ev.target.value) : undefined)}
              />
              <span className="muted">km</span>
              {!!e.distanceKm && !!e.minutes.cardio && (
                <span className="muted small push-right">{speed(e.distanceKm, e.minutes.cardio)}</span>
              )}
            </div>
          </Field>
          <TreadmillField entry={e} onChange={(p) => set('treadmillProgram', p)} />
        </>
      )}

      <Field label="Activity (optional)">
        <input value={e.activity} placeholder="e.g. walk, gym, Pilates" onChange={(ev) => set('activity', ev.target.value)} />
      </Field>


      <Field label="Notes">
        <textarea rows={2} value={e.notes} onChange={(ev) => set('notes', ev.target.value)} />
      </Field>
    </FormShell>
  );
}

/** Average speed and pace, e.g. "6.0 km/h · 10:00 min/km". */
export function speed(km: number, minutes: number) {
  const paceSec = Math.round((minutes * 60) / km);
  const paceText = `${Math.floor(paceSec / 60)}:${String(paceSec % 60).padStart(2, '0')}`;
  return `${((km / minutes) * 60).toFixed(1)} km/h · ${paceText} min/km`;
}

const PROGRAMS = Array.from({ length: 24 }, (_, i) => i + 1);

/**
 * The treadmill's built-in program (P1–P24). Programs done since the last "Clear all" are
 * coloured in, so you can work through all of them; the one done last time is named.
 * "Clear all" remembers which sessions it cleared, so anything saved afterwards counts.
 */
function TreadmillField({ entry, onChange }: { entry: ExerciseEntry; onChange: (p: number | undefined) => void }) {
  const settings = useLiveQuery(getSettings) ?? DEFAULT_SETTINGS;
  const others = useLiveQuery(
    () => db.exercise.filter((x) => x.id !== entry.id && !!x.treadmillProgram).sortBy('timestamp'),
    [entry.id],
  );
  const cleared = settings.treadmillCleared ?? [];
  const counting = others?.filter((x) => !cleared.includes(x.id!)) ?? [];
  const done = new Set(counting.map((x) => x.treadmillProgram));
  const last = others?.filter((x) => x.timestamp < entry.timestamp).at(-1);

  const clearAll = () =>
    confirm('Start a new round? The coloured programs are cleared; your logged sessions stay.') &&
    updateSettings({ treadmillCleared: [...cleared, ...counting.map((x) => x.id!)] });

  return (
    <Field label="Treadmill program (optional)">
      <div className="program-head muted small">
        <span>
          {done.size} of {PROGRAMS.length} done
          {last?.treadmillProgram && (
            <>
              {' '}
              · last time <strong>P{last.treadmillProgram}</strong> on {formatShortDate(last.timestamp)}
            </>
          )}
        </span>
        {done.size > 0 && (
          <button type="button" className="link-btn" onClick={clearAll}>
            Clear all
          </button>
        )}
      </div>
      <div className="program-grid">
        {PROGRAMS.map((p) => (
          <button
            key={p}
            type="button"
            className={`chip ${done.has(p) ? 'done' : ''} ${entry.treadmillProgram === p ? 'active' : ''}`}
            onClick={() => onChange(entry.treadmillProgram === p ? undefined : p)}
            aria-label={`P${p}${done.has(p) ? ', done' : ''}`}
            aria-pressed={entry.treadmillProgram === p}
          >
            P{p}
          </button>
        ))}
      </div>
    </Field>
  );
}
