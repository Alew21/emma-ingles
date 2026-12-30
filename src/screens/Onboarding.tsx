import { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { STAGES, WEEKS } from '../content';
import { Emma } from '../Emma';
import { shuffle } from '../lesson';
import { askPermission } from '../notify';
import { explain, stopSpeaking } from '../speech';
import { clock, longDate, schedule, useStore } from '../store';
import { F, INK, YELLOW, useTheme } from '../theme';
import { Badge, Bubble, Button, IconButton, Rich, Row, T, tap } from '../ui';
import { Stepper } from './Settings';

const GOALS = [['trabajo', 'Trabajo'], ['viajes', 'Viajes'], ['estudio', 'Estudio'], ['vivir', 'Vivir en otro país'], ['gusto', 'Por gusto']];
type Stage = 'hi' | 'goal' | 'level' | 'test' | 'time' | 'plan';

export default function Onboarding() {
  const { s, set } = useStore(), c = useTheme(), ins = useSafeAreaInsets();
  const [step, setStep] = useState<Stage>('hi');
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('trabajo');
  const [start, setStart] = useState(0);
  const [time, setTime] = useState(s.classTime);
  const [notify, setNotify] = useState(false);

  // Tres preguntas por etapa; se detiene cuando fallas dos en la misma.
  const test = useMemo(() => STAGES.map((_, i) => [1, 3, 5].map((k) => {
    const q = WEEKS[i * 6 + k].grammar.exercises[0];
    return { ...q, options: shuffle(q.options) };
  })), []);
  const [pos, setPos] = useState({ stage: 0, q: 0, miss: 0 });

  const end = useMemo(() => [...schedule({ ...s, startWeek: start }).values()].pop()!, [s, start]);
  const go = (x: Stage) => { stopSpeaking(); setStep(x); };
  const who = name.trim();
  const says: Record<Stage, string> = {
    hi: '*Hi!* Soy Emma y voy a ser tu profesora de inglés. Te explico todo en español y practicamos en inglés. ¿Cómo te llamas?',
    goal: `*Nice to meet you,* ${who}. ¿Para qué quieres aprender inglés?`,
    level: '¿Has estudiado antes? Si ya sabes algo, una prueba corta me dice desde dónde empezar.',
    test: 'Elige la palabra que completa la frase. Si no la sabes, no pasa nada.',
    time: 'Una clase al día, unos quince minutos, de lunes a sábado. ¿A qué hora nos vemos?',
    plan: start === 0 ? `Listo, ${who}. Este es tu cronograma. Empezamos desde la base, sin saltarnos nada.` : `Muy bien, ${who}. Ya dominas parte del camino, así que empezamos en ${STAGES[Math.floor(start / 6)].code}.`,
  };

  const answer = (o: string) => {
    tap();
    const q = test[pos.stage][pos.q], miss = pos.miss + (o === q.answer ? 0 : 1);
    if (miss >= 2) { setStart(pos.stage * 6); return go('time'); }
    if (pos.q < 2) return setPos({ ...pos, q: pos.q + 1, miss });
    if (pos.stage < 3) return setPos({ stage: pos.stage + 1, q: 0, miss: 0 });
    setStart(18); go('time');
  };

  const q = test[pos.stage][pos.q];

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: c.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={{ backgroundColor: YELLOW, paddingTop: ins.top + 12, paddingHorizontal: 20 }}>
        <Row style={{ alignItems: 'flex-end', gap: 6 }}>
          <Bubble tail="right" style={{ flex: 1, marginBottom: 20 }}><Rich text={says[step]} /></Bubble>
          <View style={{ marginRight: -16 }}>
            <Emma size={150} mood={step === 'plan' || step === 'hi' ? 'happy' : 'calm'} />
            <View style={{ position: 'absolute', right: 12, top: -8 }}><IconButton name="volume-high" label="Escuchar a Emma" onPress={() => explain(says[step])} color={INK} /></View>
          </View>
        </Row>
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, gap: 12, flexGrow: 1 }}>
        {step === 'hi' && <>
          <TextInput value={name} onChangeText={setName} placeholder="Tu nombre" placeholderTextColor={c.soft} autoComplete="given-name" autoCapitalize="words" maxLength={30} returnKeyType="next" accessibilityLabel="Tu nombre"
            onSubmitEditing={() => who && go('goal')} style={{ fontFamily: F.bold, fontSize: 24, color: c.ink, borderWidth: 2, borderColor: c.line, borderRadius: 16, paddingHorizontal: 18, height: 64 }} />
        </>}
        {step === 'goal' && GOALS.map(([k, l]) => <Option key={k} label={l} on={goal === k} onPress={() => setGoal(k)} />)}
        {step === 'level' && <>
          <Option label="Empezar desde cero" onPress={() => { setStart(0); go('time'); }} />
          <Option label="Hacer la prueba de nivel (3 minutos)" onPress={() => go('test')} />
        </>}
        {step === 'test' && <>
          <T v="title" style={{ marginVertical: 14 }}>{q.prompt.replace('___', '_____')}</T>
          {q.options.map((o) => <Option key={o} label={o} onPress={() => answer(o)} />)}
          <Option label="No la sé" onPress={() => answer('')} />
        </>}
        {step === 'time' && <>
          <Stepper label="Hora de tu clase" value={time} onChange={setTime} />
          <View style={{ height: 8 }} />
          <T v="h">Palabras del día</T>
          <T soft>{`Cada día te aviso a las ${s.wordTimes.map(clock).join(', ').replace(/, ([^,]*)$/, ' y $1')} con una palabra para aprender. Puedes cambiar las horas después.`}</T>
          <Button kind="plain" icon={notify ? 'checkmark-circle' : 'notifications-outline'} label={notify ? 'Avisos activados' : 'Activar avisos'} onPress={async () => { if (Platform.OS === 'web') setNotify(true); else setNotify(await askPermission()); }} />
        </>}
        {step === 'plan' && <>
          <T v="title">Terminas el {longDate(end)}</T>
          <View style={{ marginTop: 8 }}>
            {STAGES.map((g, i) => {
              const off = i * 6 < start;
              return (
                <Row key={g.code} style={{ gap: 14, alignItems: 'stretch', opacity: off ? 0.45 : 1 }}>
                  <View style={{ width: 22, alignItems: 'center' }}>
                    <View style={{ position: 'absolute', top: i ? 0 : 14, bottom: i === 3 ? undefined : 0, height: i === 3 ? 14 : undefined, width: 6, backgroundColor: c.stages[i] }} />
                    <View style={{ marginTop: 4, width: 22, height: 22, borderRadius: 11, borderWidth: 5, borderColor: c.stages[i], backgroundColor: c.bg }} />
                  </View>
                  <View style={{ flex: 1, paddingBottom: 22, gap: 3 }}>
                    <Row style={{ gap: 9 }}><Badge code={g.code} color={c.stages[i]} /><T v="h">{g.name}</T></Row>
                    <T soft>{off ? 'Ya lo dominas' : `${g.desc}. 6 semanas.`}</T>
                  </View>
                </Row>
              );
            })}
          </View>
        </>}
      </ScrollView>
      {(step === 'hi' || step === 'goal' || step === 'time' || step === 'plan') && (
        <View style={{ padding: 20, paddingBottom: ins.bottom + 12 }}>
          <Button disabled={step === 'hi' && !who} label={step === 'plan' ? 'Empezar el curso' : 'Continuar'}
            onPress={() => { if (step === 'hi') go('goal'); else if (step === 'goal') go('level'); else if (step === 'time') go('plan'); else { stopSpeaking(); set({ onboarded: true, name: who, goal, startWeek: start, classTime: time, notify }); } }} />
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const Option = ({ label, on, onPress }: { label: string; on?: boolean; onPress: () => void }) => {
  const c = useTheme();
  return (
  <Pressable accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => { tap(); onPress(); }}
    style={({ pressed }) => ({ minHeight: 54, justifyContent: 'center', paddingHorizontal: 18, paddingVertical: 12, borderRadius: 16, borderWidth: 2, borderColor: on ? c.ink : c.line, backgroundColor: pressed ? c.card : c.bg })}>
    <T v="strong">{label}</T>
  </Pressable>
  );
};
