import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Activity, ChevronLeft, ChevronRight, Footprints, type LucideIcon } from 'lucide-react';
import { db, getSettings, isDue } from '../db';
import { EXERCISE } from '../constants';
import { planFor } from '../exerciseLibrary';
import { daysSince } from '../stats';
import { addDays, formatDay, formatLongDate, formatShortDate, startOfDay } from '../time';
import { IconBubble } from '../ui';
import WaterCard from '../components/WaterCard';
import AppHeader from '../components/AppHeader';
import DayLogSheet, { type LogPart } from '../components/DayLogSheet';

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export default function Today() {
  const [day, setDay] = useState(() => startOfDay(Date.now()));
  const isToday = day === startOfDay(Date.now());
  const [open, setOpen] = useState<LogPart | null>(null);

  // One-line summaries for the two buttons.
  const data = useLiveQuery(async () => {
    const next = addDays(day, 1);
    const [bowel, exercise, log, settings, last] = await Promise.all([
      db.bowel.where('timestamp').between(day, next, true, false).count(),
      db.exercise.where('timestamp').between(day, next, true, false).toArray(),
      db.days.get(day),
      getSettings(),
      db.bowel.where('timestamp').below(next).last(),
    ]);

    const due = settings.medications.filter((m) => isDue(m, day));
    const since = daysSince(last, day);
    const health = [
      bowel ? plural(bowel, 'movement') : since ? `No movement for ${plural(since, 'day')}` : 'No movement yet',
      settings.regularityFoods.length > 0 &&
        `Foods ${settings.regularityFoods.filter((f) => log?.foodsEaten?.includes(f.id)).length}/${settings.regularityFoods.length}`,
      due.length > 0 && `Supplements ${due.filter((m) => log?.medsTaken?.includes(m.id)).length}/${due.length}`,
    ];

    const plan = planFor(settings.weekPlan, day);
    const doneCats = new Set(exercise.flatMap((e) => e.categories));
    // Exercise outside the plan counts towards it too, e.g. "Plan 2 of 4 done · Aerobic extra".
    const extras = EXERCISE.filter((c) => doneCats.has(c.id) && !plan.some((p) => p.category === c.id));
    const minutes = exercise.reduce((sum, e) => sum + Object.values(e.minutes).reduce((a, m) => a + (m ?? 0), 0), 0);
    const exerciseText = [
      plan.length
        ? `Plan ${Math.min(plan.filter((p) => doneCats.has(p.category)).length + extras.length, plan.length)} of ${plan.length} done`
        : plural(exercise.length, 'session'),
      plan.length > 0 && extras.length > 0 && `${extras.map((c) => c.label).join(', ')} extra`,
      minutes > 0 && `${minutes} min`,
    ];

    return {
      health: health.filter(Boolean).join(' · '),
      exercise: exerciseText.filter(Boolean).join(' · '),
    };
  }, [day]);

  return (
    <>
      <AppHeader label={isToday ? 'Today' : formatShortDate(day)} onToday={() => setDay(startOfDay(Date.now()))} />

      <div className="screen">
        <div className="day-nav">
          <button className="chev" onClick={() => setDay(addDays(day, -1))} aria-label="Previous day">
            <ChevronLeft size={24} />
          </button>
          <div className="day-title">
            <h1>{formatDay(day)}</h1>
            <div className="muted">{formatLongDate(day)}</div>
          </div>
          <button className="chev" onClick={() => setDay(addDays(day, 1))} disabled={isToday} aria-label="Next day">
            <ChevronRight size={24} />
          </button>
        </div>

        <WaterCard day={day} />

        <AreaButton Icon={Activity} tone="bowel" title="My health" summary={data?.health} onClick={() => setOpen('health')} />
        <AreaButton Icon={Footprints} tone="exercise" title="My exercise" summary={data?.exercise} onClick={() => setOpen('exercise')} />
      </div>

      {open && <DayLogSheet day={day} part={open} onClose={() => setOpen(null)} />}
    </>
  );
}

function AreaButton({
  Icon,
  tone,
  title,
  summary,
  onClick,
}: {
  Icon: LucideIcon;
  tone: string;
  title: string;
  summary?: string;
  onClick: () => void;
}) {
  return (
    <button type="button" className={`area-btn ${tone}`} onClick={onClick}>
      <IconBubble Icon={Icon} tone={tone} size="lg" />
      <span className="area-text">
        <strong>{title}</strong>
        <span className="muted small">{summary ?? ' '}</span>
      </span>
      <ChevronRight size={22} className="area-chevron" />
    </button>
  );
}
