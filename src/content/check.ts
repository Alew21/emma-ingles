import { WEEKS } from './index';
let bad = 0; const e = (m: string) => { bad++; console.log(m); };
const ok = (s?: string) => typeof s === 'string' && s.trim().length > 0;
if (WEEKS.length !== 24) e('weeks ' + WEEKS.length);
for (const w of WEEKS) {
  const n = `S${w.index + 1}`;
  if (w.words.length !== 18) e(n + ' words ' + w.words.length);
  w.words.forEach((x) => { if (![x.en, x.es, x.ex, x.exEs].every(ok)) e(n + ' ' + x.en); });
  if (new Set(w.words.map((x) => x.es)).size !== 18) e(n + ' dup es');
  if (w.grammar.exercises.length !== 6) e(n + ' ex');
  w.grammar.exercises.forEach((x) => { if (!x.options.every(ok) || !ok(x.why) || new Set(x.options).size !== 3 || !x.prompt.includes('___')) e(n + ' ' + x.prompt); });
  w.grammar.slides.forEach((s) => { if ((s.text.split('*').length - 1) % 2) e(n + ' asterisks ' + s.title); s.examples.forEach((p) => { if (!ok(p.es)) e(n + p.en); }); });
  if (w.dialogue.lines.length !== 6 || w.dialogue.lines.some((l, i) => l.who !== 'AB'[i % 2] || !ok(l.es))) e(n + ' dialogue');
  if (w.dialogue.questions.length !== 2 || w.dialogue.questions.some((q) => !q.options.every(ok))) e(n + ' q');
  if (w.sound.pairs.length !== 4 || w.sound.pairs.some((p) => !ok(p.es))) e(n + ' sound');
}
console.log(bad ? `${bad} problemas` : `OK: ${WEEKS.length} semanas, ${WEEKS.length * 18} palabras`);
