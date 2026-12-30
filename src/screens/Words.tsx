import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WEEKS, WORDS, wordById } from '../content';
import { Emma } from '../Emma';
import { shuffle } from '../lesson';
import type { Nav, Routes } from '../nav';
import { speakEn, stopSpeaking } from '../speech';
import { dueWords, knownWords, useStore } from '../store';
import { INK, YELLOW, useTheme } from '../theme';
import { Button, IconButton, Row, Say, T, buzz, tap } from '../ui';

const plain = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export default function Words() {
  const { s } = useStore(), c = useTheme(), ins = useSafeAreaInsets(), nav = useNavigation<Nav>();
  const [q, setQ] = useState('');
  const [all, setAll] = useState(false);
  const known = useMemo(() => knownWords(s), [s]);
  const due = dueWords(s).length;
  const list = (all ? WORDS : known).filter((w) => plain(`${w.en} ${w.es}`).includes(plain(q.trim())));
  return (
    <FlatList data={list} keyExtractor={(w) => w.id} keyboardShouldPersistTaps="handled" style={{ backgroundColor: c.bg }} contentContainerStyle={{ padding: 20, paddingTop: ins.top + 16, paddingBottom: 40 }}
      ListHeaderComponent={
        <View style={{ gap: 14, marginBottom: 10 }}>
          <View><T v="hero">Palabras</T><T soft>{`Conoces ${known.length} de ${WORDS.length}.`}</T></View>
          {due > 0 && <Button icon="refresh" label={`Repasar ${due} ${due === 1 ? 'palabra' : 'palabras'}`} onPress={() => nav.navigate('Review')} />}
          <TextInput value={q} onChangeText={setQ} placeholder="Buscar en inglés o español" placeholderTextColor={c.soft} accessibilityLabel="Buscar palabras" autoCapitalize="none" autoCorrect={false} clearButtonMode="while-editing"
            style={{ backgroundColor: c.card, color: c.ink, borderRadius: 14, height: 48, paddingHorizontal: 16, fontSize: 17 }} />
          <Row style={{ backgroundColor: c.card, borderRadius: 14, padding: 4 }}>
            {([[false, 'Aprendidas'], [true, 'Todo el curso']] as const).map(([v, l]) => (
              <Pressable key={l} accessibilityRole="button" accessibilityState={{ selected: all === v }} onPress={() => { tap(); setAll(v); }} style={{ flex: 1, minHeight: 44, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: all === v ? c.bg : 'transparent' }}><T v="strong" soft={all !== v}>{l}</T></Pressable>
            ))}
          </Row>
        </View>}
      ListEmptyComponent={<View style={{ paddingVertical: 24, gap: 6 }}><T v="h">{q ? 'No encontré esa palabra' : 'Aún no hay palabras'}</T><T soft>{q ? 'Prueba con otra o busca en todo el curso.' : 'Las que aprendas en clase quedan guardadas aquí.'}</T></View>}
      renderItem={({ item: w }) => (
        <Row style={{ borderBottomWidth: 1, borderColor: c.line, gap: 10 }}>
          <Pressable accessibilityRole="button" onPress={() => { tap(); nav.navigate('Word', { id: w.id }); }} style={{ flex: 1, paddingVertical: 11 }}><T v="strong">{w.en}</T><T v="small" soft>{w.es}</T></Pressable>
          <Say text={w.en} />
        </Row>
      )} />
  );
}

export function WordScreen() {
  const { s } = useStore(), c = useTheme(), nav = useNavigation<Nav>();
  const w = wordById.get(useRoute<RouteProp<Routes, 'Word'>>().params.id) ?? WORDS[0];
  useEffect(() => () => stopSpeaking(), []);
  const box = s.srs[w.id]?.box;
  return (
    <ScrollView style={{ backgroundColor: c.bg }}>
      <View style={{ backgroundColor: YELLOW, padding: 24, paddingTop: 20, paddingRight: 10 }}>
        <Row><View style={{ flex: 1 }} /><IconButton name="close" label="Cerrar" onPress={() => nav.goBack()} color={INK} /></Row>
        <T v="hero" color={INK} style={{ fontSize: 44, lineHeight: 48 }}>{w.en}</T>
        <T v="h" color={INK} style={{ marginTop: 4 }}>{w.es}</T>
      </View>
      <View style={{ padding: 24, gap: 24 }}>
        <Row style={{ gap: 10 }}><Button icon="volume-high" label="Escuchar" onPress={() => speakEn(w.en)} style={{ flex: 1 }} /><Button kind="plain" label="Despacio" onPress={() => speakEn(w.en, true)} style={{ flex: 1 }} /></Row>
        <Row style={{ gap: 12, alignItems: 'flex-start' }}><View style={{ flex: 1, gap: 4 }}><T v="h">{w.ex}</T><T soft>{w.exEs}</T></View><Say text={w.ex} /></Row>
        <T soft>{`Semana ${w.week + 1}: ${WEEKS[w.week].title}. ${box === undefined ? 'Todavía no la has visto en clase.' : box >= 4 ? 'Ya la dominas.' : 'La estás aprendiendo.'}`}</T>
      </View>
    </ScrollView>
  );
}

export function Review() {
  const { s, gradeWord } = useStore(), c = useTheme(), ins = useSafeAreaInsets(), nav = useNavigation<Nav>();
  const [cards, setCards] = useState(() => shuffle(dueWords(s)).slice(0, 20));
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => () => stopSpeaking(), []);
  const w = cards[i];
  const answer = (ok: boolean) => {
    buzz(ok); stopSpeaking(); gradeWord(w.id, ok);
    if (!ok) setCards((x) => [...x, w]); // vuelve al final hasta que la sepas
    setOpen(false); setI(i + 1);
  };
  return (
    <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: ins.top + 6, paddingBottom: ins.bottom + 12, paddingHorizontal: 20 }}>
      <Row><T v="strong" style={{ flex: 1 }}>{w ? `Repaso: ${i + 1} de ${cards.length}` : 'Repaso'}</T><IconButton name="close" label="Cerrar" onPress={() => nav.goBack()} /></Row>
      {w ? <>
        <View style={{ flex: 1, justifyContent: 'center', gap: 14 }}>
          <T v="hero" style={{ fontSize: 44, lineHeight: 48 }}>{w.en}</T>
          <Row style={{ gap: 10 }}><Say text={w.en} /><Say text={w.en} slow /></Row>
          {open && <View style={{ gap: 14, marginTop: 10 }}><T v="title">{w.es}</T><View><T>{w.ex}</T><T soft>{w.exEs}</T></View></View>}
        </View>
        {open
          ? <Row style={{ gap: 10 }}><Button label="No la sabía" color={{ bg: c.badBg, ink: c.bad }} onPress={() => answer(false)} style={{ flex: 1 }} /><Button label="La sabía" color={{ bg: c.okBg, ink: c.ok }} onPress={() => answer(true)} style={{ flex: 1 }} /></Row>
          : <Button label="Ver significado" onPress={() => { setOpen(true); speakEn(w.ex); }} />}
      </> : <>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 }}><Emma size={200} mood="happy" /><T v="title">Repaso al día</T><T soft style={{ textAlign: 'center' }}>Cada palabra vuelve justo antes de que la olvides.</T></View>
        <Button label="Listo" onPress={() => nav.goBack()} />
      </>}
    </View>
  );
}
