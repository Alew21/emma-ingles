import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Animated, Pressable, ScrollView, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DAYS, WEEKS } from '../content';
import { Emma, type Mood } from '../Emma';
import { PASS, buildLesson, isGraded, shuffle, type Step } from '../lesson';
import type { Nav, Routes } from '../nav';
import { explain, match, speakEn, speakLines, stopSpeaking, useMic } from '../speech';
import { newWords, useStore } from '../store';
import { F, INK, YELLOW, useTheme } from '../theme';
import { Button, Icon, IconButton, Rich, Row, Say, T, buzz, tap } from '../ui';

type Verdict = { ok: boolean; title: string; note?: string; en?: string };
const PRAISE = ['Exacto.', 'Muy bien.', 'Eso es.', 'Perfecto.', 'Bien visto.'];
const RETRY = ['Casi. Mira:', 'Todavía no. Mira:', 'Sin problema, así se aprende:'];
const pickOne = (a: string[]) => a[Math.floor(Math.random() * a.length)];

export default function Lesson() {
  const { week, day } = useRoute<RouteProp<Routes, 'Lesson'>>().params;
  const { s, finishLesson } = useStore(), c = useTheme(), ins = useSafeAreaInsets(), nav = useNavigation<Nav>();
  const [round, setRound] = useState(0);
  const base = useMemo(() => buildLesson(week, day), [week, day, round]);
  const [extra, setExtra] = useState<Step[]>([]);
  const [i, setI] = useState(0);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [right, setRight] = useState(0);
  const [skipped, setSkipped] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const saved = useRef(false);
  const steps = [...base, ...extra], step = steps[i], exam = day === 5;
  const total = base.filter(isGraded).length - skipped, score = total ? Math.round((right / total) * 100) : 100;
  const passed = !exam || score >= PASS;
  useEffect(() => () => stopSpeaking(), []);
  useEffect(() => { if (!step && passed && !saved.current) { saved.current = true; finishLesson(week, day, score); buzz(true); } }, [step, passed, finishLesson, week, day, score]);

  const next = () => { stopSpeaking(); setVerdict(null); setI((x) => x + 1); };
  const skip = () => { if (i < base.length) setSkipped((x) => x + 1); next(); };
  const judge = (v: Verdict) => {
    buzz(v.ok); setVerdict(v);
    if (v.ok && i < base.length) setRight((x) => x + 1);
    if (!v.ok && !exam && i < base.length) setExtra((x) => [...x, step]); // lo fallado vuelve una vez al final
  };
  const close = () => { if (!step || i === 0) nav.goBack(); else setLeaving(true); };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: ins.top }}>
      <Row style={{ paddingLeft: 8, paddingRight: 20, gap: 8 }}>
        <IconButton name="close" label="Salir de la clase" onPress={close} />
        <Progress value={i / steps.length} color={c.stages[WEEKS[week].stage]} />
      </Row>
      {leaving && (
        <View style={{ margin: 20, marginTop: 6, gap: 12, padding: 16, borderRadius: 16, backgroundColor: c.card }}>
          <T v="strong">Si sales ahora, esta clase empieza de nuevo la próxima vez.</T>
          <Row style={{ gap: 10 }}><Button kind="ghost" label="Salir" onPress={() => nav.goBack()} style={{ flex: 1 }} /><Button label="Seguir" onPress={() => setLeaving(false)} style={{ flex: 1 }} /></Row>
        </View>
      )}
      {step
        ? <StepView key={`${round}-${i}`} step={step} verdict={verdict} judge={judge} next={next} skip={skip} again={i >= base.length} name={s.name} />
        : <End spoke={total > 0} score={score} passed={passed} exam={exam} week={week} day={day} onClose={() => nav.goBack()} onRetry={() => { setRound((r) => r + 1); setExtra([]); setI(0); setRight(0); setSkipped(0); setVerdict(null); }} />}
      {verdict && (
        <View accessibilityLiveRegion="polite" style={{ backgroundColor: verdict.ok ? c.okBg : c.badBg, paddingHorizontal: 20, paddingTop: 16, paddingBottom: ins.bottom + 14, gap: 12 }}>
          <Row style={{ gap: 12, alignItems: 'flex-end' }}>
            <View style={{ marginBottom: -12 }}><Emma size={84} mood={verdict.ok ? 'happy' : 'think'} /></View>
            <View style={{ flex: 1, gap: 2, alignSelf: 'center' }}>
              <T v="h" color={verdict.ok ? c.ok : c.bad}>{verdict.title}</T>
              {verdict.en && <T v="strong">{verdict.en}</T>}
              {verdict.note && <T v="small">{verdict.note}</T>}
            </View>
          </Row>
          <Button label="Continuar" onPress={next} />
        </View>
      )}
    </View>
  );
}

function Progress({ value, color }: { value: number; color: string }) {
  const c = useTheme();
  const [a] = useState(() => new Animated.Value(value));
  useEffect(() => { Animated.timing(a, { toValue: value, duration: 260, useNativeDriver: false }).start(); }, [a, value]);
  return (
    <View accessibilityRole="progressbar" accessibilityValue={{ now: Math.round(value * 100), min: 0, max: 100 }} style={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: c.line, overflow: 'hidden' }}>
      <Animated.View style={{ height: 8, borderRadius: 4, backgroundColor: color, width: a.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }} />
    </View>
  );
}

type P = { verdict: Verdict | null; judge: (v: Verdict) => void; next: () => void; skip: () => void; again: boolean; name: string };
function StepView({ step, ...p }: P & { step: Step }) {
  switch (step.t) {
    case 'say': return <SayStep step={step} next={p.next} />;
    case 'word': return <WordStep step={step} next={p.next} />;
    case 'choice': return <ChoiceStep step={step} {...p} />;
    case 'order': return <OrderStep step={step} {...p} />;
    case 'speak': return <SpeakStep step={step} {...p} />;
    case 'dialogue': return <DialogueStep step={step} next={p.next} />;
    case 'talk': return <TalkStep step={step} next={p.next} name={p.name} />;
  }
}
type Of<K extends Step['t']> = Extract<Step, { t: K }>;

function Page({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  const ins = useSafeAreaInsets();
  return <>
    <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 16, gap: 16, flexGrow: 1 }} keyboardShouldPersistTaps="handled">{children}</ScrollView>
    {footer && <View style={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: ins.bottom + 14, gap: 10 }}>{footer}</View>}
  </>;
}

function SayStep({ step, next }: { step: Of<'say'>; next: () => void }) {
  const c = useTheme();
  const read = () => explain(step.text, step.examples?.map((e) => e.en));
  useEffect(() => { const t = setTimeout(read, 350); return () => clearTimeout(t); }, []);
  return (
    <>
      <View style={{ backgroundColor: YELLOW, marginTop: 8, alignItems: 'center', height: 200, justifyContent: 'flex-end' }}>
        <Emma size={196} />
        <View style={{ position: 'absolute', right: 14, bottom: 14 }}><IconButton name="refresh" label="Que Emma lo repita" onPress={read} color={INK} bg="#FFFFFF" /></View>
      </View>
      <Page footer={<Button label="Entendido" onPress={next} />}>
        <T v="title">{step.title}</T>
        <Rich text={step.text} />
        {step.examples && <View>{step.examples.map((e) => (
          <Row key={e.en} style={{ gap: 10, paddingVertical: 10, borderTopWidth: 1, borderColor: c.line }}><View style={{ flex: 1 }}><T v="strong">{e.en}</T><T soft>{e.es}</T></View><Say text={e.en} /></Row>
        ))}</View>}
      </Page>
    </>
  );
}

function WordStep({ step, next }: { step: Of<'word'>; next: () => void }) {
  const w = step.word;
  useEffect(() => { const t = setTimeout(() => speakLines([w.en, w.ex]), 350); return () => clearTimeout(t); }, [w]);
  return (
    <Page footer={<Button label="La tengo" onPress={next} />}>
      <T soft>Palabra nueva</T>
      <View style={{ flex: 1, justifyContent: 'center', gap: 12, paddingBottom: 30 }}>
        <T v="hero" style={{ fontSize: 48, lineHeight: 52 }}>{w.en}</T>
        <T v="title">{w.es}</T>
        <Row style={{ gap: 10 }}><Say text={w.en} /><Say text={w.en} slow /></Row>
        <Row style={{ marginTop: 22, gap: 12 }}><View style={{ flex: 1, gap: 2 }}><T v="h">{w.ex}</T><T soft>{w.exEs}</T></View><Say text={w.ex} /></Row>
      </View>
    </Page>
  );
}

function ChoiceStep({ step, verdict, judge, again }: P & { step: Of<'choice'> }) {
  const c = useTheme();
  const [sel, setSel] = useState('');
  useEffect(() => { if (!step.audio) return; const t = setTimeout(() => speakEn(step.audio!), 350); return () => clearTimeout(t); }, [step]);
  const full = step.prompt?.includes('___') ? step.prompt.replace('___', step.answer) : undefined;
  const check = () => {
    const ok = sel === step.answer;
    judge({ ok, title: ok ? pickOne(PRAISE) : pickOne(RETRY), en: full ?? (ok ? undefined : step.answer), note: step.why });
    if (step.en && !/significa/.test(step.prompt ?? '')) speakEn(full ?? step.answer);
  };
  return (
    <Page footer={!verdict && <Button label="Comprobar" disabled={!sel} onPress={check} />}>
      {again && <T soft>Otra vez, esta la fallaste antes</T>}
      <T v="title">{step.ask}</T>
      {step.audio && !step.prompt && <Row style={{ gap: 12, paddingVertical: 14 }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Escuchar" onPress={() => speakEn(step.audio!)} style={{ width: 88, height: 88, borderRadius: 44, backgroundColor: YELLOW, alignItems: 'center', justifyContent: 'center' }}><Icon name="volume-high" size={40} color={INK} /></Pressable>
        <Say text={step.audio} slow />
      </Row>}
      {step.prompt && <Row style={{ gap: 10, marginBottom: 8 }}><T v="h" style={{ flex: 1, fontSize: 22, lineHeight: 30 }}>{step.prompt.replace('___', '_____')}</T>{step.audio && <Say text={step.audio} />}</Row>}
      <View style={{ gap: 10 }} accessibilityRole="radiogroup">
        {step.options.map((o) => {
          const on = sel === o, good = verdict && o === step.answer, bad = verdict && on && !good;
          return (
            <Pressable key={o} accessibilityRole="radio" accessibilityState={{ checked: on, disabled: !!verdict }} disabled={!!verdict} onPress={() => { tap(); setSel(o); }}
              style={{ minHeight: 56, borderRadius: 16, borderWidth: 2, paddingHorizontal: 18, paddingVertical: 13, flexDirection: 'row', alignItems: 'center', gap: 10, borderColor: good ? c.ok : bad ? c.bad : on ? c.ink : c.line, backgroundColor: good ? c.okBg : bad ? c.badBg : c.bg }}>
              <T v="strong" style={{ flex: 1 }}>{o}</T>{(good || bad) && <Icon name={good ? 'checkmark-circle' : 'close-circle'} size={22} color={good ? c.ok : c.bad} />}
            </Pressable>
          );
        })}
      </View>
    </Page>
  );
}

function OrderStep({ step, verdict, judge }: P & { step: Of<'order'> }) {
  const c = useTheme();
  const words = useMemo(() => step.en.split(' '), [step]);
  const bank = useMemo(() => {
    const ids = words.map((_, i) => i);
    let r = shuffle(ids);
    for (let k = 0; k < 5 && r.every((x, i) => x === i); k++) r = shuffle(ids);
    return r;
  }, [words]);
  const [picked, setPicked] = useState<number[]>([]);
  useEffect(() => { if (!step.dictation) return; const t = setTimeout(() => speakEn(step.en), 350); return () => clearTimeout(t); }, [step]);
  const check = () => {
    const ok = picked.map((i) => words[i]).join(' ') === step.en;
    judge({ ok, title: ok ? pickOne(PRAISE) : pickOne(RETRY), en: step.en, note: step.es });
    speakEn(step.en);
  };
  return (
    <Page footer={!verdict && <Button label="Comprobar" disabled={picked.length !== words.length} onPress={check} />}>
      <T v="title">{step.dictation ? 'Arma lo que escuchas' : 'Dilo en inglés'}</T>
      {step.dictation
        ? <Row style={{ gap: 12 }}><Pressable accessibilityRole="button" accessibilityLabel="Escuchar la frase" onPress={() => speakEn(step.en)} style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: YELLOW, alignItems: 'center', justifyContent: 'center' }}><Icon name="volume-high" size={32} color={INK} /></Pressable><Say text={step.en} slow /></Row>
        : <T v="h">{step.es}</T>}
      <View style={{ minHeight: 118, borderRadius: 16, borderWidth: 2, borderColor: c.line, padding: 10, flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignContent: 'flex-start' }}>
        {picked.map((i, k) => <Chip key={i} word={words[i]} disabled={!!verdict} onPress={() => setPicked(picked.filter((_, x) => x !== k))} />)}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {bank.map((i) => <Chip key={i} word={words[i]} disabled={!!verdict} used={picked.includes(i)} onPress={() => setPicked([...picked, i])} />)}
      </View>
    </Page>
  );
}

function Chip({ word, used, disabled, onPress }: { word: string; used?: boolean; disabled: boolean; onPress: () => void }) {
  const c = useTheme();
  return (
    <Pressable accessibilityRole="button" disabled={used || disabled} onPress={() => { tap(); onPress(); }}
      style={{ minHeight: 46, justifyContent: 'center', borderRadius: 13, paddingHorizontal: 15, backgroundColor: used ? 'transparent' : c.card, borderWidth: 2, borderColor: used ? c.line : c.card }}>
      <T v="strong" style={{ opacity: used ? 0 : 1 }}>{word}</T>
    </Pressable>
  );
}

/** Botón de micrófono con respaldo cuando no hay permiso o conexión. */
function Mic({ target, onScore, onSkip }: { target: string; onScore: (m: ReturnType<typeof match>, heard: string) => void; onSkip: () => void }) {
  const c = useTheme();
  const mic = useMic(target, (h) => onScore(match(target, h), h));
  const on = mic.state === 'listening';
  if (mic.state === 'blocked') return (
    <View style={{ gap: 10 }}>
      <T soft>No puedo usar el micrófono. Actívalo en Ajustes del iPhone, o dilo en voz alta y sigue.</T>
      <Button label="Ya lo dije en voz alta" onPress={onSkip} />
    </View>
  );
  return (
    <View style={{ alignItems: 'center', gap: 8 }}>
      <T soft style={{ textAlign: 'center' }}>{on ? mic.live || 'Te escucho...' : mic.state === 'silent' ? 'No te oí. Acércate al teléfono e intenta otra vez.' : 'Toca y habla'}</T>
      <Pressable accessibilityRole="button" accessibilityLabel={on ? 'Terminar de hablar' : 'Hablar'} onPress={() => { tap(); if (on) mic.stop(); else mic.start(); }}
        style={({ pressed }) => ({ width: 84, height: 84, borderRadius: 42, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? c.bad : YELLOW, transform: [{ scale: pressed ? 0.95 : 1 }] })}>
        <Icon name={on ? 'stop' : 'mic'} size={36} color={on ? c.bg : INK} />
      </Pressable>
      <Button kind="ghost" label="Ahora no puedo hablar" onPress={onSkip} />
    </View>
  );
}

function SpeakStep({ step, verdict, judge, skip }: P & { step: Of<'speak'> }) {
  const c = useTheme();
  const [m, setM] = useState<ReturnType<typeof match> | null>(null);
  const [tries, setTries] = useState(0);
  useEffect(() => { const t = setTimeout(() => speakEn(step.en), 350); return () => clearTimeout(t); }, [step]);
  const score = (r: ReturnType<typeof match>) => {
    setM(r); setTries(tries + 1);
    if (r.score >= 0.75) judge({ ok: true, title: r.score === 1 ? 'Se entendió todo.' : 'Muy claro.', note: r.score === 1 ? undefined : 'Practica una vez más las palabras en rojo.' });
    else if (tries >= 2) judge({ ok: false, title: 'Volvemos a esta al final.', en: step.en, note: 'Escúchala despacio y copia el ritmo, no solo las letras.' });
  };
  const shown = step.en.split(' ');
  return (
    <Page footer={!verdict && <Mic target={step.en} onScore={score} onSkip={skip} />}>
      <T v="title">Repite después de Emma</T>
      <View style={{ flex: 1, justifyContent: 'center', gap: 10 }}>
        <T v="hero">{shown.map((w, i) => <T key={i} v="hero" color={m && m.words.length === shown.length ? (m.hits[i] ? c.ok : c.bad) : c.ink}>{w}{i < shown.length - 1 ? ' ' : ''}</T>)}</T>
        <T soft>{step.es}</T>
        <Row style={{ gap: 10 }}><Say text={step.en} /><Say text={step.en} slow /></Row>
        {m && !verdict && <T color={c.bad}>Las palabras en rojo no se entendieron. Escucha otra vez e intenta de nuevo.</T>}
      </View>
    </Page>
  );
}

function DialogueStep({ step, next }: { step: Of<'dialogue'>; next: () => void }) {
  const c = useTheme();
  const [heard, setHeard] = useState(false);
  const all = () => { setHeard(true); speakLines(step.lines.map((l) => l.en)); };
  return (
    <Page footer={<><Button kind={heard ? 'plain' : 'main'} icon="play" label={heard ? 'Escuchar otra vez' : 'Escuchar el diálogo'} onPress={all} />{(heard || !step.hidden) && <Button label="Continuar" onPress={next} kind={heard ? 'main' : 'plain'} />}</>}>
      <T v="title">{step.title}</T>
      {step.hidden
        ? <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 }}><Emma size={200} /><T soft style={{ textAlign: 'center' }}>Escucha sin leer. No tienes que entender cada palabra, busca la idea general.</T></View>
        : step.lines.map((l, i) => (
          <Row key={i} style={{ gap: 8, alignSelf: l.who === 'A' ? 'flex-start' : 'flex-end', maxWidth: '92%' }}>
            <View style={{ flexShrink: 1, backgroundColor: l.who === 'A' ? c.card : YELLOW, borderRadius: 18, paddingHorizontal: 15, paddingVertical: 11, gap: 2 }}><T v="strong" color={l.who === 'A' ? c.ink : INK}>{l.en}</T><T v="small" color={l.who === 'A' ? c.soft : '#4A3A05'}>{l.es}</T></View>
            <Say text={l.en} bg="transparent" />
          </Row>
        ))}
    </Page>
  );
}

function TalkStep({ step, next, name }: { step: Of<'talk'>; next: () => void; name: string }) {
  const c = useTheme();
  const [i, setI] = useState(0);
  const [hint, setHint] = useState(false);
  const [low, setLow] = useState('');
  const scroll = useRef<ScrollViewInstance>(null);
  const ins = useSafeAreaInsets();
  const line = step.lines[i], done = !line;
  useEffect(() => {
    if (line?.who !== 'A') return;
    const t = setTimeout(async () => { await speakEn(line.en); }, 400);
    const u = setTimeout(() => setI((x) => x + 1), 500);
    return () => { clearTimeout(u); if (step.lines[i + 1] === undefined) clearTimeout(t); };
  }, [line, i, step]);
  const go = () => { setHint(false); setLow(''); setI((x) => x + 1); };
  return (
    <>
      <View style={{ backgroundColor: YELLOW, marginTop: 8, height: 150, alignItems: 'center', justifyContent: 'flex-end' }}><Emma size={150} mood={done ? 'happy' : 'calm'} /></View>
      <ScrollView ref={scroll} onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })} contentContainerStyle={{ padding: 20, gap: 12 }}>
        {step.lines.slice(0, done ? undefined : line.who === 'A' ? i + 1 : i).map((l, k) => (
          <View key={k} style={{ alignSelf: l.who === 'A' ? 'flex-start' : 'flex-end', maxWidth: '86%', backgroundColor: l.who === 'A' ? c.card : YELLOW, borderRadius: 18, paddingHorizontal: 15, paddingVertical: 11 }}><T v="strong" color={l.who === 'A' ? c.ink : INK}>{l.en}</T></View>
        ))}
        {done && <T soft>Conversación completa. Bien hecho, {name}.</T>}
      </ScrollView>
      <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: ins.bottom + 10, gap: 10 }}>
        {done ? <Button label="Continuar" onPress={next} /> : line.who === 'B' && <>
          <View style={{ gap: 4 }}>
            <T soft>Responde en inglés:</T><T v="h">{line.es}</T>
            {hint ? <Row style={{ gap: 8 }}><T style={{ flex: 1 }}>{line.en}</T><Say text={line.en} /></Row>
              : <Pressable accessibilityRole="button" onPress={() => { tap(); setHint(true); }} style={{ minHeight: 44, justifyContent: 'center' }}><T style={{ fontFamily: F.bold, textDecorationLine: 'underline' }}>Ver la frase</T></Pressable>}
            {!!low && <T color={c.bad}>{low}</T>}
          </View>
          <Mic key={i} target={line.en} onSkip={go} onScore={(m, h) => { if (m.score >= 0.6) { buzz(true); go(); } else { buzz(false); setHint(true); setLow(`Entendí: "${h}". Léela e intenta otra vez.`); } }} />
        </>}
      </View>
    </>
  );
}

function End({ spoke, score, passed, exam, week, day, onClose, onRetry }: { spoke: boolean; score: number; passed: boolean; exam: boolean; week: number; day: number; onClose: () => void; onRetry: () => void }) {
  const mood: Mood = passed ? 'happy' : 'think', ws = newWords(week, day);
  const text = !passed ? `Sacaste ${score}%. Para aprobar necesitas ${PASS}%. Repasa la gramática de esta semana y lo repetimos.`
    : exam ? `Aprobaste la semana con ${score}%. *I'm proud of you.*`
      : !spoke ? 'Hoy no hablaste en voz alta. Cuando puedas, repite esta clase desde el plan: hablar es lo que más te hace avanzar.'
        : score >= 90 ? `${score}% de aciertos. *Excellent work.*` : `${score}% de aciertos. Las palabras de hoy vuelven en tus repasos para que no se te olviden.`;
  const c = useTheme();
  useEffect(() => { const t = setTimeout(() => explain(text), 400); return () => clearTimeout(t); }, []);
  return (
    <>
      <View style={{ backgroundColor: YELLOW, marginTop: 8, height: 230, alignItems: 'center', justifyContent: 'flex-end' }}><Emma size={226} mood={mood} /></View>
      <Page footer={passed ? <Button label="Terminar" onPress={onClose} /> : <><Button label="Repetir el examen" onPress={onRetry} /><Button kind="ghost" label="Lo hago después" onPress={onClose} /></>}>
        <T v="hero">{passed ? (exam ? 'Semana aprobada' : 'Clase terminada') : 'Todavía no'}</T>
        <Rich text={text} />
        {passed && ws.length > 0 && <View><T v="h" style={{ marginTop: 8 }}>Palabras de esta clase</T>{ws.map((w) => <Row key={w.id} style={{ paddingVertical: 9, borderBottomWidth: 1, borderColor: c.line }}><T v="strong" style={{ flex: 1 }}>{w.en}</T><T soft>{w.es}</T></Row>)}</View>}
        {passed && !exam && <T soft>Siguiente: {DAYS[day + 1].name}.</T>}
      </Page>
    </>
  );
}
