import { useNavigation } from '@react-navigation/native';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DAYS, STAGES, WEEKS } from '../content';
import { Emma } from '../Emma';
import type { Nav } from '../nav';
import { explain, stopSpeaking, useSpeaking } from '../speech';
import { dayKey, dueWords, isRest, lessonAt, remainingLessons, schedule, shortDate, streak, useStore, wordsForDate } from '../store';
import { INK, YELLOW, useTheme } from '../theme';
import { Badge, Bubble, Button, Icon, Rich, Row, Say, T, tap } from '../ui';

const INTRO = [
  'Hoy abrimos semana con palabras nuevas. Son la base de todo lo que sigue.',
  'Hoy te explico la regla de la semana, con ejemplos y sin enredos.',
  'Hoy entrenas el oído. Primero escuchas sin leer, y luego lo vemos juntos.',
  'Hoy hablas tú. Vamos a trabajar un sonido que no existe igual en español.',
  'Hoy conversamos tú y yo. Yo empiezo y tú respondes.',
  'Hoy toca examen. Si estudiaste esta semana, te va a ir bien.',
];

export default function Today() {
  const { s } = useStore(), c = useTheme(), ins = useSafeAreaInsets(), nav = useNavigation<Nav>();
  const speaking = useSpeaking();
  const now = new Date(), key = dayKey(now), dates = schedule(s, now);
  const next = remainingLessons(s)[0];
  const doneToday = Object.values(s.done).includes(key);
  const rest = isRest(now) && !doneToday;
  const n = streak(s), due = dueWords(s), words = wordsForDate(s, now, dates);
  const hi = now.getHours() < 12 ? 'Good morning' : now.getHours() < 18 ? 'Good afternoon' : 'Good evening';

  const at = next === undefined ? null : lessonAt(next);
  const week = at ? WEEKS[at.week] : null;
  const line = week ? c.stages[week.stage] : c.ink;
  const text = !at ? `*Congratulations,* ${s.name}. Terminaste el curso completo. Sigue con tus repasos y no dejes de hablar.`
    : doneToday ? `*Well done,* ${s.name}. Clase de hoy terminada. Mañana seguimos.`
      : rest ? `*${hi},* ${s.name}. Hoy es domingo y descansas. Si quieres, repasa tus palabras.`
        : `*${hi},* ${s.name}. ${INTRO[at.day]}`;

  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={{ paddingBottom: 36 }} bounces={false}>
      <View style={{ backgroundColor: YELLOW, paddingTop: ins.top + 14, paddingHorizontal: 20 }}>
        <Row>
          <T v="hero" color={INK} style={{ flex: 1 }}>Hoy</T>
          <T v="strong" color={INK}>{n > 0 ? `Racha: ${n} ${n === 1 ? 'día' : 'días'}` : 'Empieza tu racha hoy'}</T>
        </Row>
        <Row style={{ alignItems: 'flex-end', gap: 4, marginTop: 10 }}>
          <Bubble tail="right" style={{ flex: 1, marginBottom: 22 }}>
            <Rich text={text} />
            <Pressable accessibilityRole="button" onPress={() => { tap(); if (speaking) stopSpeaking(); else explain(text); }} style={{ minHeight: 44, marginBottom: -12, justifyContent: 'center' }}>
              <Row style={{ gap: 7 }}><Icon name={speaking ? 'stop-circle' : 'volume-high'} size={20} color={c.ink} /><T v="strong">{speaking ? 'Detener' : 'Escuchar'}</T></Row>
            </Pressable>
          </Bubble>
          <View style={{ marginRight: -20 }}><Emma size={178} mood={doneToday || !at ? 'happy' : 'calm'} /></View>
        </Row>
      </View>

      <View style={{ padding: 20, gap: 32 }}>
        {week && at && (
          <View style={{ gap: 14 }}>
            <Row style={{ gap: 10 }}><Badge code={STAGES[week.stage].code} color={line} /><T soft style={{ flex: 1 }}>{`Semana ${week.index + 1}: ${week.title}`}</T></Row>
            <View><T v="title">{doneToday ? `Mañana: ${DAYS[at.day].name}` : DAYS[at.day].name}</T><T soft>{DAYS[at.day].what}. Unos 15 minutos.</T></View>
            <Week week={week.index} current={at.day} color={line} dates={dates} />
            <Button kind={doneToday || rest ? 'plain' : 'main'} label={doneToday || rest ? 'Adelantar esta clase' : 'Empezar clase'} onPress={() => nav.navigate('Lesson', at)} />
          </View>
        )}

        <View>
          <T v="h" style={{ marginBottom: 6 }}>Palabras de hoy</T>
          {words.map((w) => (
            <Row key={w.id} style={{ borderBottomWidth: 1, borderColor: c.line, gap: 10 }}>
              <Pressable accessibilityRole="button" onPress={() => { tap(); nav.navigate('Word', { id: w.id }); }} style={{ flex: 1, paddingVertical: 11 }}>
                <T v="strong">{w.en}</T><T soft>{w.es}</T>
              </Pressable>
              <Say text={w.en} />
            </Row>
          ))}
        </View>

        {due.length > 0 && (
          <Row style={{ gap: 14 }}>
            <View style={{ flex: 1 }}><T v="h">Repaso</T><T soft>{due.length === 1 ? 'Hay 1 palabra' : `Hay ${due.length} palabras`} a punto de olvidarse.</T></View>
            <Button kind="plain" label="Repasar" onPress={() => nav.navigate('Review')} />
          </Row>
        )}
      </View>
    </ScrollView>
  );
}

/** La semana como línea de metro: seis estaciones con su fecha. */
function Week({ week, current, color, dates }: { week: number; current: number; color: string; dates: Map<number, Date> }) {
  const { s } = useStore(), c = useTheme();
  return (
    <Row style={{ alignItems: 'flex-start', marginVertical: 4 }}>
      {DAYS.map((d, i) => {
        const done = !!s.done[`${week}-${i}`], on = i === current, date = dates.get(week * 6 + i);
        return (
          <View key={d.kind} accessible accessibilityLabel={`${d.name}: ${done ? 'hecha' : on ? 'siguiente' : 'pendiente'}`} style={{ flex: 1, alignItems: 'center' }}>
            <View style={{ position: 'absolute', top: 11, height: 6, left: i ? 0 : '50%', right: i === 5 ? '50%' : 0, backgroundColor: color }} />
            <View style={{ width: 28, height: 28, borderRadius: 14, borderWidth: on ? 7 : 5, borderColor: color, backgroundColor: done ? color : c.bg, alignItems: 'center', justifyContent: 'center' }}>{done && <Icon name="checkmark" size={16} color={c.bg} />}</View>
            <T v="small" soft={!on} style={{ fontSize: 13, marginTop: 5 }}>{done ? 'hecha' : date ? shortDate(date).split(' ').slice(0, 2).join(' ') : ''}</T>
          </View>
        );
      })}
    </Row>
  );
}
