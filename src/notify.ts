import * as N from 'expo-notifications';
import { Platform } from 'react-native';
import { DAYS, WEEKS } from './content';
import { addDays, dayKey, isRest, lessonAt, schedule, wordsForDate, type State } from './store';

const native = Platform.OS !== 'web';
/** iOS guarda máximo 64 avisos pendientes: 14 días x (3 palabras + 1 clase) = 56, más uno de cierre. */
const HORIZON = 14;

if (native) N.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }),
});

export async function askPermission() {
  if (!native) return false;
  const now = await N.getPermissionsAsync();
  if (now.granted) return true;
  return (await N.requestPermissionsAsync()).granted;
}

export type Planned = { date: Date; title: string; body: string; data: Record<string, string> };
export function plan(s: State, now = new Date()): Planned[] {
  const out: Planned[] = [];
  const dates = schedule(s, now);
  const byDay = new Map([...dates].map(([n, d]) => [dayKey(d), n]));
  const at = (d: Date, m: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(m / 60), m % 60);
  for (let i = 0; i < HORIZON; i++) {
    const d = addDays(now, i);
    wordsForDate(s, d, dates).forEach((w, j) => out.push({
      date: at(d, s.wordTimes[j]), title: `${w.en}: ${w.es}`, body: `${w.ex}\n${w.exEs}`, data: { word: w.id },
    }));
    const n = byDay.get(dayKey(d));
    if (n !== undefined) {
      const { week, day } = lessonAt(n), w = WEEKS[week];
      const topic = day === 1 ? w.grammar.title : day === 2 || day === 4 ? w.dialogue.title : day === 3 ? w.sound.title : w.title;
      out.push({ date: at(d, s.classTime), title: `${s.name}, es hora de tu clase`, body: `Hoy: ${DAYS[day].name}. ${topic}. Te espero. Emma`, data: { lesson: String(n) } });
    } else if (isRest(d)) {
      out.push({ date: at(d, s.classTime), title: 'Hoy descansas', body: 'Si tienes cinco minutos, repasa tus palabras. Emma', data: { review: '1' } });
    }
  }
  const end = addDays(now, HORIZON);
  out.push({ date: at(end, s.classTime), title: `${s.name}, te extraño en clase`, body: 'Abre la app y seguimos donde quedamos. Emma', data: {} });
  return out.filter((x) => x.date.getTime() > now.getTime() + 5000);
}

let queue: Promise<void> = Promise.resolve();
export function syncNotifications(s: State) {
  if (!native) return;
  queue = queue.then(async () => {
    await N.cancelAllScheduledNotificationsAsync();
    if (!s.notify || !s.onboarded) return;
    for (const p of plan(s)) {
      await N.scheduleNotificationAsync({
        content: { title: p.title, body: p.body, data: p.data, sound: true },
        trigger: { type: N.SchedulableTriggerInputTypes.DATE, date: p.date },
      });
    }
  }).catch(() => {});
}
export async function sendTest(s: State) {
  if (!native) return false;
  if (!(await askPermission())) return false;
  const w = wordsForDate(s, new Date())[0];
  await N.scheduleNotificationAsync({
    content: { title: `${w.en}: ${w.es}`, body: `${w.ex}\n${w.exEs}`, data: { word: w.id }, sound: true },
    trigger: { type: N.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 5 },
  });
  return true;
}
export function onOpen(f: (data: Record<string, string>) => void) {
  if (!native) return () => {};
  const last = N.getLastNotificationResponse();
  if (last) { f(last.notification.request.content.data as Record<string, string>); N.clearLastNotificationResponse(); }
  const sub = N.addNotificationResponseReceivedListener((r) => f(r.notification.request.content.data as Record<string, string>));
  return () => sub.remove();
}
