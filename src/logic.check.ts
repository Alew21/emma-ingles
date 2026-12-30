import assert from 'node:assert';
const Module = require('module');
const orig = Module._load;
Module._load = (r: string, ...a: unknown[]) => {
  if (r === 'react-native') return { Platform: { OS: 'ios' } };
  if (r.startsWith('expo-') || r.includes('async-storage')) return { setNotificationHandler() {}, SchedulableTriggerInputTypes: {}, ExpoSpeechRecognitionModule: {}, useSpeechRecognitionEvent() {}, default: {} };
  return orig(r, ...a);
};
const { INITIAL, schedule, streak, grade, newWords, dayKey, addDays } = require('./store');
const { plan } = require('./notify');
const { buildLesson, isGraded } = require('./lesson');
const { match } = require('./speech');
const { WEEKS } = require('./content');
const s = { ...INITIAL, onboarded: true, notify: true, name: 'Sam' };
for (let off = 0; off < 7; off++) {
  const now = new Date(2027, 0, 4 + off, 7, 0);
  const p = plan(s, now);
  assert(p.length <= 64, `limite ${p.length}`); assert(p.every((x: any) => x.date > now && x.title && !x.body.includes('undefined')));
  assert([...schedule(s, now).values()].every((d: any) => d.getDay() !== 0));
}
console.log('avisos pendientes:', plan(s, new Date(2027, 0, 4, 7)).length);
console.log(plan(s, new Date(2027, 0, 4, 7)).slice(0, 4).map((x: any) => `${x.date.toLocaleString('es')}  ${x.title}  /  ${x.body.replace('\n', ' - ')}`).join('\n'));
WEEKS.forEach((w: any, i: number) => {
  assert.equal(new Set([0,1,2,3,4,5].flatMap((d) => newWords(i, d).map((x: any) => x.id))).size, 18);
  for (let d = 0; d < 6; d++) for (let r = 0; r < 20; r++) {
    const st = buildLesson(i, d); assert(st.filter(isGraded).length >= 5, `${i}-${d}`);
    st.forEach((x: any) => { if (x.t === 'choice') { assert(x.options.includes(x.answer) && new Set(x.options).size === 3, JSON.stringify(x)); } });
  }
});
assert.equal(match("I'm tired.", 'i’m tired').score, 1);
assert.deepEqual(match('She works here', 'she work here').hits, [true, false, true]);
const mon = new Date(2027, 0, 11);
assert.equal(streak({ ...s, active: [dayKey(addDays(mon, -3)), dayKey(addDays(mon, -2)), dayKey(mon)] }, mon), 3);
assert.equal(streak(s, new Date(2027, 0, 10)), 0);
assert.equal(grade({ box: 2, due: '' }, false, mon).box, 0);
console.log('lógica OK');
