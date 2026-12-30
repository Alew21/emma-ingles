import { A1 } from './a1';
import { A2 } from './a2';
import { B1 } from './b1';
import { B2 } from './b2';

export type Word = { id: string; en: string; es: string; ex: string; exEs: string; week: number };
export type Pair = { en: string; es: string };
export type Choice = { prompt: string; answer: string; options: string[]; why?: string };
export type Line = { who: 'A' | 'B'; en: string; es: string };

const pair = (s: string): Pair => { const [en, es] = s.split('|'); return { en, es }; };
const choice = (s: string): Choice => {
  const [prompt, answer, b, c, why] = s.split('|');
  return { prompt, answer, options: [answer, b, c], why };
};

export const STAGES = [
  { code: 'A1', name: 'Bases', desc: 'Presentarte, tu día y lo cotidiano' },
  { code: 'A2', name: 'Cotidiano', desc: 'Pasado, futuro, viajes e historias' },
  { code: 'B1', name: 'Independencia', desc: 'Trabajo, opiniones y situaciones imaginarias' },
  { code: 'B2', name: 'Soltura', desc: 'Matices, inglés profesional y habla real' },
] as const;

export const WEEKS = [...A1, ...A2, ...B1, ...B2].map((w, i) => ({
  index: i,
  stage: Math.floor(i / 6),
  title: w.title,
  goal: w.goal,
  words: w.words.split('\n').map((l, j): Word => {
    const [en, es, ex, exEs] = l.split('|');
    return { id: `${i}-${j}`, en, es, ex, exEs, week: i };
  }),
  grammar: {
    title: w.grammar.title,
    slides: w.grammar.slides.map((s) => ({ title: s.t, text: s.p, examples: s.x.map(pair) })),
    exercises: w.grammar.ex.split('\n').map(choice),
  },
  dialogue: {
    title: w.dialogue.title,
    lines: w.dialogue.lines.split('\n').map((l): Line => { const [who, en, es] = l.split('|'); return { who: who as 'A' | 'B', en, es }; }),
    questions: w.dialogue.q.split('\n').map(choice),
  },
  sound: { title: w.sound.title, tip: w.sound.tip, pairs: w.sound.pairs.map(pair) },
}));
export type Week = (typeof WEEKS)[number];
export const WORDS = WEEKS.flatMap((w) => w.words);
export const wordById = new Map(WORDS.map((w) => [w.id, w]));
export const WORDS_PER_DAY = 3;

/** Lunes a sábado: una clase distinta. El día 7 es descanso con repaso opcional. */
export const DAYS = [
  { kind: 'vocab', name: 'Palabras', what: 'Vocabulario de la semana' },
  { kind: 'grammar', name: 'Gramática', what: 'La regla, explicada paso a paso' },
  { kind: 'listen', name: 'Escuchar', what: 'Diálogo y comprensión' },
  { kind: 'speak', name: 'Pronunciar', what: 'Un sonido y frases en voz alta' },
  { kind: 'talk', name: 'Conversar', what: 'Tú hablas, Emma responde' },
  { kind: 'exam', name: 'Examen', what: 'Todo lo de la semana' },
] as const;
export type Kind = (typeof DAYS)[number]['kind'];
export const TOTAL_LESSONS = WEEKS.length * DAYS.length;
