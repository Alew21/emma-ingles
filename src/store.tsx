import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { DAYS, TOTAL_LESSONS, WEEKS, WORDS_PER_DAY, wordById, type Word } from './content';

export type Srs = { box: number; due: string };
export type State = {
  onboarded: boolean; name: string; goal: string; startWeek: number;
  notify: boolean; classTime: number; wordTimes: number[]; rate: number;
  done: Record<string, string>; scores: Record<string, number>;
  srs: Record<string, Srs>; active: string[];
};
export const INITIAL: State = {
  onboarded: false, name: '', goal: 'trabajo', startWeek: 0,
  notify: false, classTime: 19 * 60, wordTimes: [8 * 60, 13 * 60, 17 * 60 + 30], rate: 0.9,
  done: {}, scores: {}, srs: {}, active: [],
};
const KEY = 'emma.v1';

export const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const isRest = (d: Date) => d.getDay() === 0;

export const lessonId = (n: number) => `${Math.floor(n / DAYS.length)}-${n % DAYS.length}`;
export const lessonAt = (n: number) => ({ week: Math.floor(n / DAYS.length), day: n % DAYS.length });

/** Palabras nuevas de cada clase: 6 el primer día, 3 del segundo al quinto, ninguna en el examen. */
export function newWords(week: number, day: number): Word[] {
  const w = WEEKS[week].words;
  if (day === 0) return w.slice(0, 6);
  if (day === 5) return [];
  return w.slice(6 + (day - 1) * 3, 6 + day * 3);
}

export function remainingLessons(s: State) {
  const out: number[] = [];
  for (let n = s.startWeek * DAYS.length; n < TOTAL_LESSONS; n++) if (!s.done[lessonId(n)]) out.push(n);
  return out;
}

/** El cronograma se recalcula solo: una clase por día desde hoy, domingos libres. */
export function schedule(s: State, today = new Date()) {
  const dates = new Map<number, Date>();
  const doneToday = Object.values(s.done).includes(dayKey(today));
  let d = doneToday ? addDays(today, 1) : addDays(today, 0);
  for (const n of remainingLessons(s)) {
    while (isRest(d)) d = addDays(d, 1);
    dates.set(n, d);
    d = addDays(d, 1);
  }
  return dates;
}

export function streak(s: State, today = new Date()) {
  const set = new Set(s.active);
  let d = addDays(today, 0), n = 0;
  if (!set.has(dayKey(d))) d = addDays(d, -1);
  for (;;) {
    if (set.has(dayKey(d))) n++;
    else if (!isRest(d)) break; // el domingo libre no rompe la racha
    d = addDays(d, -1);
    if (n === 0 && !set.has(dayKey(d))) break;
  }
  return n;
}

export const knownWords = (s: State) => Object.keys(s.srs).map((id) => wordById.get(id)!).filter(Boolean);
export const dueWords = (s: State, today = new Date()) => {
  const k = dayKey(today);
  return knownWords(s).filter((w) => s.srs[w.id].due <= k);
};

/** Las 3 palabras de una fecha: las nuevas de la clase, o un repaso rotativo. */
export function wordsForDate(s: State, date: Date, dates = schedule(s)): Word[] {
  const k = dayKey(date);
  for (const [n, d] of dates) {
    if (dayKey(d) !== k) continue;
    const { week, day } = lessonAt(n);
    const w = newWords(week, day);
    if (w.length) return w.slice(0, WORDS_PER_DAY);
    return WEEKS[week].words.slice(3, 3 + WORDS_PER_DAY); // las otras tres del lunes
  }
  // Hoy ya hubo clase: muestra las palabras de esa clase.
  const today = Object.keys(s.done).filter((id) => s.done[id] === k);
  for (const id of today) {
    const [w, d] = id.split('-').map(Number);
    const nw = newWords(w, d);
    if (nw.length) return nw.slice(0, WORDS_PER_DAY);
  }
  const known = knownWords(s);
  const pool = known.length >= WORDS_PER_DAY ? known : WEEKS[s.startWeek].words;
  const seed = Math.floor(date.getTime() / 864e5) * WORDS_PER_DAY;
  return Array.from({ length: WORDS_PER_DAY }, (_, i) => pool[(seed + i) % pool.length]);
}

const GAPS = [1, 2, 4, 8, 16, 35];
export function grade(prev: Srs | undefined, ok: boolean, today = new Date()): Srs {
  const box = ok ? Math.min((prev?.box ?? -1) + 1, GAPS.length - 1) : 0;
  return { box, due: dayKey(addDays(today, GAPS[box])) };
}

type Ctx = {
  s: State; set: (p: Partial<State>) => void;
  finishLesson: (week: number, day: number, score: number) => void;
  gradeWord: (id: string, ok: boolean) => void; reset: () => void;
};
const C = createContext<Ctx | null>(null);
export const useStore = () => useContext(C)!;

export function StoreProvider({ children, onReady }: { children: ReactNode; onReady: () => void }) {
  const [s, setS] = useState<State | null>(null);
  const ready = useRef(onReady);
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((v) => setS({ ...INITIAL, ...(v ? JSON.parse(v) : {}) }))
      .catch(() => setS(INITIAL))
      .finally(() => ready.current());
  }, []);
  useEffect(() => { if (s) AsyncStorage.setItem(KEY, JSON.stringify(s)).catch(() => {}); }, [s]);

  const update = useCallback((f: (p: State) => State) => setS((p) => (p ? f(p) : p)), []);
  const value = useMemo<Ctx | null>(() => s && {
    s,
    set: (p) => update((x) => ({ ...x, ...p })),
    finishLesson: (week, day, score) => update((x) => {
      const id = `${week}-${day}`, k = dayKey(new Date());
      const srs = { ...x.srs };
      newWords(week, day).forEach((w) => { srs[w.id] ??= grade(undefined, true); });
      return {
        ...x, srs,
        done: x.done[id] ? x.done : { ...x.done, [id]: k },
        scores: { ...x.scores, [id]: Math.max(score, x.scores[id] ?? 0) },
        active: x.active.includes(k) ? x.active : [...x.active, k],
      };
    }),
    gradeWord: (id, ok) => update((x) => {
      const k = dayKey(new Date());
      return { ...x, srs: { ...x.srs, [id]: grade(x.srs[id], ok) }, active: x.active.includes(k) ? x.active : [...x.active, k] };
    }),
    reset: () => update(() => INITIAL),
  }, [s, update]);
  return value ? <C.Provider value={value}>{children}</C.Provider> : null;
}

const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export const WEEKDAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
export const longDate = (d: Date) => `${d.getDate()} de ${MONTHS[d.getMonth()]}${d.getFullYear() !== new Date().getFullYear() ? ` de ${d.getFullYear()}` : ''}`;
export const shortDate = (d: Date) => `${WEEKDAYS[d.getDay()].slice(0, 3)} ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`;
export const clock = (m: number) => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'a. m.' : 'p. m.'}`;
