import { Coffee, Cookie, CupSoda, Dumbbell, Flower2, HeartPulse, Moon, PersonStanding, Scale, Sun, type LucideIcon } from 'lucide-react';
import type { ExerciseCategory, Meal } from './db';

export type Stool = 'hard' | 'regular' | 'soft';

/**
 * The three options a movement is logged as. Stored as a Bristol type (`bristol`) so older,
 * more detailed entries still fit: 1–2 too hard, 3–4 regular, 5–7 too soft.
 */
export const STOOLS: { id: Stool; label: string; bristol: number; tone: string }[] = [
  { id: 'hard', label: 'Too hard', bristol: 2, tone: 'hard' },
  { id: 'regular', label: 'Regular', bristol: 4, tone: 'good' },
  { id: 'soft', label: 'Too soft', bristol: 6, tone: 'warn' },
];

export const stoolOf = (bristol: number) => STOOLS.find((x) => x.id === (bristol <= 2 ? 'hard' : bristol <= 4 ? 'regular' : 'soft'))!;

// In the order of the day. Quick-add shows the first four, like the original app.
export const MEALS: { id: Meal; label: string; Icon: LucideIcon }[] = [
  { id: 'breakfast', label: 'Breakfast', Icon: Coffee },
  { id: 'lunch', label: 'Lunch', Icon: Sun },
  { id: 'snack', label: 'Snack', Icon: Cookie },
  { id: 'dinner', label: 'Dinner', Icon: Moon },
  { id: 'drink', label: 'Drink', Icon: CupSoda },
];

export function guessMeal(ts: number): Meal {
  const h = new Date(ts).getHours();
  if (h < 11) return 'breakfast';
  if (h < 15) return 'lunch';
  if (h >= 17 && h < 21) return 'dinner';
  return 'snack';
}

// F.A.C.E. order (Vonda Wright), then back & posture work.
export const EXERCISE: { id: ExerciseCategory; label: string; letter?: string; Icon: LucideIcon }[] = [
  { id: 'stretching', label: 'Flexibility', letter: 'F', Icon: Flower2 },
  { id: 'cardio', label: 'Aerobic', letter: 'A', Icon: HeartPulse },
  { id: 'strength', label: 'Carrying load', letter: 'C', Icon: Dumbbell },
  { id: 'balance', label: 'Equilibrium', letter: 'E', Icon: Scale },
  { id: 'back', label: 'Back & posture', Icon: PersonStanding },
];
