import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DAYS, STAGES, WEEKS } from '../content';
import type { Nav, Routes } from '../nav';
import { longDate, remainingLessons, schedule, shortDate, useStore } from '../store';
import { useTheme } from '../theme';
import { Badge, Icon, Row, Say, T, tap } from '../ui';

export default function Plan() {
  const { s } = useStore(), c = useTheme(), ins = useSafeAreaInsets(), nav = useNavigation<Nav>();
  const dates = schedule(s), end = [...dates.values()].pop();
  const cur = Math.floor((remainingLessons(s)[0] ?? 999) / 6);
  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={{ padding: 20, paddingTop: ins.top + 16, paddingBottom: 40 }}>
      <T v="hero">Cronograma</T>
      <T soft style={{ marginTop: 4, marginBottom: 20 }}>{end ? `Una clase al día, de lunes a sábado. A este ritmo terminas el ${longDate(end)}.` : 'Terminaste todas las clases.'}</T>
      {STAGES.map((g, gi) => (
        <View key={g.code} style={{ marginBottom: 14 }}>
          <Row style={{ gap: 10, marginBottom: 12 }}><Badge code={g.code} color={c.stages[gi]} /><T v="h">{g.name}</T></Row>
          {WEEKS.slice(gi * 6, gi * 6 + 6).map((w, i) => {
            const n = DAYS.filter((_, d) => s.done[`${w.index}-${d}`]).length, full = n === 6, on = w.index === cur;
            const first = DAYS.map((_, d) => dates.get(w.index * 6 + d)).find(Boolean);
            const skipped = w.index < s.startWeek && !n;
            return (
              <Pressable key={w.index} accessibilityRole="button" onPress={() => { tap(); nav.navigate('Week', { week: w.index }); }}
                style={({ pressed }) => ({ flexDirection: 'row', gap: 14, opacity: pressed ? 0.6 : 1 })}>
                <View style={{ width: 28, alignItems: 'center' }}>
                  <View style={{ position: 'absolute', width: 6, backgroundColor: c.stages[gi], top: i ? 0 : 14, ...(i === 5 ? { height: 14 } : { bottom: 0 }) }} />
                  <View style={{ width: 28, height: 28, borderRadius: 14, borderWidth: on ? 8 : 5, borderColor: c.stages[gi], backgroundColor: full ? c.stages[gi] : c.bg, alignItems: 'center', justifyContent: 'center' }}>{full && <Icon name="checkmark" size={16} color={c.bg} />}</View>
                </View>
                <View style={{ flex: 1, paddingBottom: 22 }}>
                  <T v="strong" style={{ lineHeight: 28 }}>{w.title}</T>
                  <T v="small" soft>{w.goal}</T>
                  <T v="small" soft={!on} style={{ marginTop: 2 }}>{full ? 'Completada' : skipped ? 'Opcional, según tu nivel' : `${on ? 'Vas aquí. ' : ''}${n ? `${n} de 6 clases` : first ? `Empieza ${shortDate(first)}` : ''}`}</T>
                </View>
                <Icon name="chevron-forward" size={18} color={c.soft} style={{ marginTop: 5 }} />
              </Pressable>
            );
          })}
        </View>
      ))}
    </ScrollView>
  );
}

export function WeekScreen() {
  const { s } = useStore(), c = useTheme(), nav = useNavigation<Nav>();
  const w = WEEKS[useRoute<RouteProp<Routes, 'Week'>>().params.week];
  const dates = schedule(s), color = c.stages[w.stage];
  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={{ padding: 20, paddingBottom: 48 }}>
      <Row style={{ gap: 10, marginBottom: 8 }}><Badge code={STAGES[w.stage].code} color={color} /><T soft>Semana {w.index + 1}</T></Row>
      <T v="hero">{w.title}</T>
      <T soft style={{ marginTop: 4, marginBottom: 20 }}>{w.goal}</T>
      {DAYS.map((d, i) => {
        const id = `${w.index}-${i}`, done = !!s.done[id], date = dates.get(w.index * 6 + i);
        const what = [d.what, w.grammar.title, w.dialogue.title, w.sound.title, w.dialogue.title, d.what][i];
        return (
          <Pressable key={d.kind} accessibilityRole="button" onPress={() => { tap(); nav.navigate('Lesson', { week: w.index, day: i }); }}
            style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 13, borderBottomWidth: 1, borderColor: c.line, opacity: pressed ? 0.6 : 1 })}>
            <View style={{ width: 28, height: 28, borderRadius: 14, borderWidth: 5, borderColor: color, backgroundColor: done ? color : c.bg, alignItems: 'center', justifyContent: 'center' }}>{done && <Icon name="checkmark" size={16} color={c.bg} />}</View>
            <View style={{ flex: 1 }}><T v="strong">{d.name}</T><T v="small" soft>{what}</T></View>
            <T v="small" soft>{done ? `${s.scores[id]}%` : date ? shortDate(date) : ''}</T>
          </Pressable>
        );
      })}
      <T v="h" style={{ marginTop: 28, marginBottom: 4 }}>Las 18 palabras</T>
      {w.words.map((x) => (
        <Row key={x.id} style={{ borderBottomWidth: 1, borderColor: c.line, gap: 10, minHeight: 56 }}>
          <Pressable accessibilityRole="button" onPress={() => { tap(); nav.navigate('Word', { id: x.id }); }} style={{ flex: 1, paddingVertical: 8 }}><T v="strong">{x.en}</T><T v="small" soft>{x.es}</T></Pressable>
          <Say text={x.en} />
        </Row>
      ))}
    </ScrollView>
  );
}
