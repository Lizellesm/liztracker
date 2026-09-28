import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Apple, Check, Pencil, X } from 'lucide-react';
import { db, DEFAULT_SETTINGS, getSettings, updateDay, updateSettings, type RegularityFood } from '../db';
import { AddOption, IconBubble } from '../ui';

/** Foods that help you stay regular, ticked off for `day` (instead of logging every meal). */
export default function RegularityFoodsCard({ day }: { day: number }) {
  const settings = useLiveQuery(getSettings) ?? DEFAULT_SETTINGS;
  const eaten = useLiveQuery(async () => (await db.days.get(day))?.foodsEaten ?? [], [day]) ?? [];
  const [editing, setEditing] = useState(false);
  const foods = settings.regularityFoods;

  const toggle = (id: string) => updateDay(day, { foodsEaten: eaten.includes(id) ? eaten.filter((x) => x !== id) : [...eaten, id] });

  // "Walnuts, a handful" → name Walnuts, amount "a handful".
  const add = (text: string) => {
    const [name, ...rest] = text.split(',');
    const food: RegularityFood = { id: crypto.randomUUID(), name: name.trim(), amount: rest.join(',').trim() };
    return updateSettings({ regularityFoods: [...foods, food] });
  };

  const remove = (f: RegularityFood) =>
    confirm(`Remove ${f.name} from your list? Days you already ticked keep it.`) &&
    updateSettings({ regularityFoods: foods.filter((x) => x.id !== f.id) });

  return (
    <section className="card">
      <div className="card-head">
        <IconBubble Icon={Apple} tone="food" />
        <span className="card-title">Foods that keep you regular</span>
        {foods.length > 0 && (
          <span className="muted small right">
            {foods.filter((f) => eaten.includes(f.id)).length}/{foods.length}
          </span>
        )}
      </div>

      <ul className="med-list">
        {foods.map((f) => {
          const on = eaten.includes(f.id);
          return (
            <li key={f.id} className={`med-row ${on ? 'taken' : ''}`}>
              <button type="button" className="med-main" onClick={() => toggle(f.id)} aria-pressed={on}>
                <span className="check-circle">{on && <Check size={16} strokeWidth={3} />}</span>
                <span className="med-text">
                  <strong>{f.name}</strong>
                  {f.amount && <span className="muted small">{f.amount}</span>}
                </span>
              </button>
              {editing && (
                <button type="button" className="icon-btn ghost" onClick={() => remove(f)} aria-label={`Remove ${f.name}`}>
                  <X size={17} />
                </button>
              )}
            </li>
          );
        })}
      </ul>

      {editing ? (
        <>
          <AddOption placeholder="Add a food, e.g. Walnuts, a handful" onAdd={add} />
          <button type="button" className="link-btn" onClick={() => setEditing(false)}>
            <Check size={16} /> Done editing
          </button>
        </>
      ) : (
        <button type="button" className="link-btn" onClick={() => setEditing(true)}>
          <Pencil size={16} /> Edit list
        </button>
      )}
    </section>
  );
}
