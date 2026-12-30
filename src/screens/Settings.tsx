import { useState } from 'react';
import { Linking, Platform, Pressable, ScrollView, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { askPermission, sendTest } from '../notify';
import { setRate, speakEn } from '../speech';
import { STAGES } from '../content';
import { clock, knownWords, streak, useStore } from '../store';
import { YELLOW, useTheme } from '../theme';
import { Button, IconButton, Row, T, tap } from '../ui';

export function Stepper({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  const c = useTheme();
  const move = (d: number) => onChange((value + d + 1440) % 1440);
  return (
    <Row style={{ minHeight: 54, gap: 4 }}>
      <T style={{ flex: 1 }}>{label}</T>
      <IconButton name="remove" label={`${label}: 30 minutos antes`} onPress={() => move(-30)} bg={c.card} />
      <T v="strong" style={{ width: 92, textAlign: 'center', fontVariant: ['tabular-nums'] }}>{clock(value)}</T>
      <IconButton name="add" label={`${label}: 30 minutos después`} onPress={() => move(30)} bg={c.card} />
    </Row>
  );
}

export default function Settings() {
  const { s, set, reset } = useStore(), c = useTheme(), ins = useSafeAreaInsets();
  const [msg, setMsg] = useState('');
  const [sure, setSure] = useState(false);
  const toggle = async (on: boolean) => {
    setMsg('');
    if (on && Platform.OS !== 'web' && !(await askPermission())) { setMsg('Los avisos están bloqueados. Actívalos en Ajustes del iPhone, Notificaciones.'); return; }
    set({ notify: on });
  };
  const n = streak(s);
  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={{ padding: 20, paddingTop: ins.top + 16, gap: 10, paddingBottom: 40 }}>
      <T v="hero">{s.name}</T>
      <T soft>{`${Object.keys(s.done).length} clases hechas, ${knownWords(s).length} palabras aprendidas, racha de ${n} ${n === 1 ? 'día' : 'días'}.`}</T>

      <T v="h" style={{ marginTop: 22 }}>Avisos</T>
      <Row style={{ minHeight: 54 }}><T style={{ flex: 1 }}>Palabras y recordatorio de clase</T><Switch accessibilityLabel="Avisos" value={s.notify} onValueChange={toggle} trackColor={{ true: c.ok }} /></Row>
      {s.notify && <>
        <Stepper label="Clase" value={s.classTime} onChange={(v) => set({ classTime: v })} />
        {s.wordTimes.map((t, i) => <Stepper key={i} label={`Palabra ${i + 1}`} value={t} onChange={(v) => set({ wordTimes: s.wordTimes.map((x, j) => (j === i ? v : x)) })} />)}
        <Button kind="plain" icon="notifications-outline" label="Enviar un aviso de prueba" onPress={async () => setMsg((await sendTest(s)) ? 'Llega en 5 segundos.' : 'Los avisos solo funcionan en la app instalada y con permiso activado.')} />
        <T v="small" soft>El iPhone guarda avisos para 14 días. Se renuevan cada vez que abres la app.</T>
      </>}
      {!!msg && <Row style={{ gap: 8 }}><T v="small" style={{ flex: 1 }}>{msg}</T>{msg.startsWith('Los avisos están') && <Button kind="plain" label="Abrir Ajustes" onPress={() => Linking.openSettings()} />}</Row>}

      <T v="h" style={{ marginTop: 22 }}>Voz de Emma</T>
      <Row style={{ gap: 8 }}>
        {([[0.7, 'Lenta'], [0.9, 'Normal'], [1.05, 'Rápida']] as const).map(([r, l]) => {
          const on = s.rate === r;
          return <Pressable key={l} accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => { tap(); set({ rate: r }); setRate(r); speakEn('This is how I sound.'); }}
            style={{ flex: 1, minHeight: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? YELLOW : c.card }}><T v="strong" color={on ? '#17171A' : c.ink}>{l}</T></Pressable>;
        })}
      </Row>
      <T v="small" soft>Para una voz más humana, descarga una voz mejorada en Ajustes del iPhone, Accesibilidad, Contenido leído, Voces.</T>

      <T v="h" style={{ marginTop: 22 }}>Punto de partida</T>
      <Row style={{ gap: 8 }}>
        {STAGES.map((g, i) => {
          const on = Math.floor(s.startWeek / 6) === i;
          return <Pressable key={g.code} accessibilityRole="button" accessibilityLabel={`Empezar en ${g.code}`} accessibilityState={{ selected: on }} onPress={() => { tap(); set({ startWeek: i * 6 }); }}
            style={{ flex: 1, minHeight: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? YELLOW : c.card }}><T v="strong" color={on ? '#17171A' : c.ink}>{g.code}</T></Pressable>;
        })}
      </Row>
      <T v="small" soft>Si lo cambias, el cronograma se recalcula y conservas lo que ya hiciste.</T>

      <View style={{ height: 22 }} />
      {sure
        ? <View style={{ gap: 10 }}><T>Se borran tus clases, palabras y racha. No se puede deshacer.</T><Row style={{ gap: 10 }}><Button kind="plain" label="Cancelar" onPress={() => setSure(false)} style={{ flex: 1 }} /><Button label="Borrar todo" color={{ bg: c.badBg, ink: c.bad }} onPress={reset} style={{ flex: 1 }} /></Row></View>
        : <Button kind="ghost" label="Empezar el curso de nuevo" onPress={() => setSure(true)} />}
    </ScrollView>
  );
}
