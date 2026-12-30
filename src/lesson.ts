import { WEEKS, WORDS, type Choice, type Line, type Pair, type Word } from './content';
import { newWords } from './store';

export type Step =
  | { t: 'say'; title: string; text: string; examples?: Pair[] }
  | { t: 'word'; word: Word }
  | { t: 'choice'; ask: string; prompt?: string; audio?: string; options: string[]; answer: string; why?: string; en: boolean }
  | { t: 'order'; en: string; es: string; dictation: boolean }
  | { t: 'speak'; en: string; es: string }
  | { t: 'dialogue'; title: string; lines: Line[]; hidden: boolean }
  | { t: 'talk'; title: string; lines: Line[] };
export const isGraded = (s: Step) => s.t === 'choice' || s.t === 'order' || s.t === 'speak';

export const shuffle = <T,>(a: readonly T[]): T[] => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
};
const others = (pool: Word[], w: Word, f: (x: Word) => string) =>
  shuffle([...new Set(pool.filter((x) => x.id !== w.id).map(f))].filter((v) => v !== f(w))).slice(0, 2);

const meaning = (w: Word, pool: Word[]): Step => ({ t: 'choice', ask: `¿Cómo se dice "${w.es}"?`, options: shuffle([w.en, ...others(pool, w, (x) => x.en)]), answer: w.en, why: w.ex, en: true });
const heard = (w: Word, pool: Word[]): Step => ({ t: 'choice', ask: 'Escucha. ¿Qué significa?', audio: w.en, options: shuffle([w.es, ...others(pool, w, (x) => x.es)]), answer: w.es, why: `${w.en}: ${w.es}`, en: false });
export const grammarStep = (c: Choice): Step => ({ t: 'choice', ask: 'Completa la frase', prompt: c.prompt, options: shuffle(c.options), answer: c.answer, why: c.why, en: !/significa/.test(c.prompt) });
const order = (p: Pair, dictation = false): Step => ({ t: 'order', en: p.en, es: p.es, dictation });
const wordPair = (w: Word): Pair => ({ en: w.ex, es: w.exEs });
const sentences = (ws: Word[]) => ws.filter((w) => { const n = w.ex.split(' ').length; return n >= 3 && n <= 8; }).map(wordPair);

export function buildLesson(week: number, day: number): Step[] {
  const w = WEEKS[week], fresh = newWords(week, day), pool = w.words;
  const intro: Step[] = fresh.map((word) => ({ t: 'word', word }));
  const old = week > 0 ? shuffle(WORDS.filter((x) => x.week < week)).slice(0, 2) : [];
  switch (day) {
    case 0: return [
      { t: 'say', title: w.title, text: `Esta semana vas a aprender a: ${w.goal.charAt(0).toLowerCase()}${w.goal.slice(1)} Empezamos con seis palabras. Escúchalas y repítelas en voz alta conmigo.` },
      ...intro, ...shuffle(fresh).map((x, i) => (i % 2 ? heard(x, pool) : meaning(x, pool))),
      ...shuffle(sentences(fresh)).slice(0, 3).map((p) => order(p)),
      ...old.map((x) => meaning(x, WORDS)),
    ];
    case 1: return [
      ...intro, ...fresh.slice(0, 2).map((x) => meaning(x, pool)),
      ...w.grammar.slides.map((s): Step => ({ t: 'say', ...s })),
      ...w.grammar.exercises.map(grammarStep),
      ...sentences(pool).slice(0, 2).map((p) => order(p)),
    ];
    case 2: return [
      ...intro, ...fresh.slice(0, 2).map((x) => heard(x, pool)),
      { t: 'dialogue', title: w.dialogue.title, lines: w.dialogue.lines, hidden: true },
      ...w.dialogue.questions.map((q): Step => ({ t: 'choice', ask: q.prompt, options: shuffle(q.options), answer: q.answer, en: false })),
      { t: 'dialogue', title: 'Ahora con el texto', lines: w.dialogue.lines, hidden: false },
      ...shuffle(sentences(pool)).slice(0, 3).map((p) => order(p, true)),
    ];
    case 3: return [
      ...intro, { t: 'say', title: w.sound.title, text: w.sound.tip, examples: w.sound.pairs },
      ...w.sound.pairs.filter((p) => !/['.]/.test(p.en)).slice(0, 2).map((p): Step => ({ t: 'speak', ...p })),
      ...fresh.map((x): Step => ({ t: 'speak', ...wordPair(x) })),
      ...shuffle(sentences(pool.slice(0, 12))).slice(0, 2).map((p): Step => ({ t: 'speak', ...p })),
    ];
    case 4: {
      const mine = w.dialogue.lines.filter((l) => l.who === 'B');
      return [
        ...intro, ...fresh.slice(0, 2).map((x) => meaning(x, pool)),
        { t: 'dialogue', title: w.dialogue.title, lines: w.dialogue.lines, hidden: false },
        ...mine.map((l, i): Step => ({ t: 'choice', ask: 'Emma dice esto. ¿Qué respondes?', prompt: w.dialogue.lines[i * 2].en, audio: w.dialogue.lines[i * 2].en, options: shuffle(mine.map((m) => m.en)), answer: l.en, why: l.es, en: true })),
        { t: 'talk', title: w.dialogue.title, lines: w.dialogue.lines },
      ];
    }
    default: {
      const ws = shuffle(pool);
      return [
        { t: 'say', title: 'Examen de la semana', text: 'Sin apuntes y sin prisa. Necesitas setenta por ciento para aprobar. Si no llegas, repasamos juntos y lo repites. *Good luck!*' },
        ...ws.slice(0, 3).map((x) => meaning(x, pool)), ...ws.slice(3, 6).map((x) => heard(x, pool)),
        ...shuffle(w.grammar.exercises).slice(0, 5).map(grammarStep),
        ...shuffle(sentences(ws.slice(6))).slice(0, 3).map((p, i) => order(p, i === 0)),
      ];
    }
  }
}
export const PASS = 70;
