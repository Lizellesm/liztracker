import { db, type BowelEntry, type DayLog, type ExerciseEntry, type FoodEntry, type Settings } from './db';
import { addDays, startOfDay } from './time';

export interface DayData {
  day: number;
  bowel: BowelEntry[];
  food: FoodEntry[];
  exercise: ExerciseEntry[];
  log?: DayLog;
}

/** All entries for the days in [from, from + count), grouped by day. */
export async function loadDays(from: number, count: number): Promise<DayData[]> {
  const to = addDays(from, count);
  const [bowel, food, exercise, logs] = await Promise.all([
    db.bowel.where('timestamp').between(from, to, true, false).sortBy('timestamp'),
    db.food.where('timestamp').between(from, to, true, false).sortBy('timestamp'),
    db.exercise.where('timestamp').between(from, to, true, false).sortBy('timestamp'),
    db.days.where('day').between(from, to, true, false).toArray(),
  ]);
  return Array.from({ length: count }, (_, i) => {
    const day = addDays(from, i);
    const same = (e: { timestamp: number }) => startOfDay(e.timestamp) === day;
    return {
      day,
      bowel: bowel.filter(same),
      food: food.filter(same),
      exercise: exercise.filter(same),
      log: logs.find((l) => l.day === day),
    };
  });
}

export type Rating = 'good' | 'fair' | 'bad' | null; // null = no data

export const HABITS = ['water', 'food', 'exercise', 'bowel'] as const;
export type Habit = (typeof HABITS)[number];

export function rate(habit: Habit, d: DayData, settings: Settings): Rating {
  switch (habit) {
    case 'water': {
      const g = d.log?.waterGlasses ?? 0;
      if (!g) return null;
      if (g >= settings.waterGoal) return 'good';
      // Today isn't over yet, so falling short is only "fair" so far.
      return g >= settings.waterGoal / 2 || d.day === startOfDay(Date.now()) ? 'fair' : 'bad';
    }
    case 'food': {
      // Foods that keep you regular: 3 or more is a good day.
      const eaten = d.log?.foodsEaten?.length ?? 0;
      if (!eaten) return null;
      return eaten >= 3 ? 'good' : 'fair';
    }
    case 'exercise': {
      if (!d.exercise.length) return null;
      const minutes = d.exercise.reduce((sum, e) => sum + Object.values(e.minutes).reduce((a, m) => a + (m ?? 0), 0), 0);
      const categories = new Set(d.exercise.flatMap((e) => e.categories)).size;
      return minutes >= 30 || categories >= 2 ? 'good' : 'fair';
    }
    case 'bowel': {
      if (!d.bowel.length) return null;
      const types = d.bowel.map((b) => b.bristol);
      if (types.some((t) => t === 1 || t === 7)) return 'bad';
      if (types.some((t) => t === 2 || t === 5 || t === 6)) return 'fair';
      return 'good';
    }
  }
}
