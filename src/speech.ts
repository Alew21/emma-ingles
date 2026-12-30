import * as Speech from 'expo-speech';
import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from 'expo-speech-recognition';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

/* ---------- Voz de Emma ---------- */
let speaking = false;
const subs = new Set<() => void>();
const setSpeaking = (v: boolean) => { if (v !== speaking) { speaking = v; subs.forEach((f) => f()); } };
export const useSpeaking = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => speaking, () => false);

let voices: { en?: string; es?: string } = {};
export async function loadVoices() {
  try {
    const all = await Speech.getAvailableVoicesAsync();
    const pick = (langs: string[], names: string[]) =>
      all.filter((v) => langs.some((l) => v.language.replace('_', '-').startsWith(l)))
        .map((v) => ({
          v, p: (v.quality === Speech.VoiceQuality.Enhanced ? 100 : 0)
            + (names.some((n) => v.name.includes(n)) ? 40 : 0)
            - langs.findIndex((l) => v.language.replace('_', '-').startsWith(l)) * 10
            - (/eloquence|speech\.synthesis\.voice/i.test(v.identifier) ? 200 : 0),
        }))
        .sort((a, b) => b.p - a.p)[0]?.v.identifier;
    voices = {
      en: pick(['en-US', 'en'], ['Ava', 'Zoe', 'Samantha', 'Allison']),
      es: pick(['es-MX', 'es-US', 'es-CO', 'es'], ['Paulina', 'Angelica', 'Soledad', 'Mónica']),
    };
  } catch { /* usa la voz por defecto del sistema */ }
}

let run = 0;
let rate = 0.9;
export const setRate = (r: number) => { rate = r; };
export function stopSpeaking() { run++; setSpeaking(false); Speech.stop().catch(() => {}); }

/** El iPhone debe volver a modo altavoz después de usar el micrófono. */
function playbackMode() {
  if (Platform.OS !== 'ios') return;
  try {
    ExpoSpeechRecognitionModule.setCategoryIOS({ category: 'playback', categoryOptions: ['duckOthers'], mode: 'default' });
  } catch { /* sin efecto si el módulo no está */ }
}

type Seg = { text: string; en: boolean };
const say = (seg: Seg, slow: boolean) => new Promise<void>((resolve) => {
  Speech.speak(seg.text, {
    language: seg.en ? 'en-US' : 'es-MX', voice: seg.en ? voices.en : voices.es,
    rate: seg.en ? (slow ? 0.55 : rate) : 1,
    onDone: () => resolve(), onStopped: () => resolve(), onError: () => resolve(),
  });
});
async function play(segs: Seg[], slow = false) {
  const id = ++run;
  await Speech.stop().catch(() => {});
  if (id !== run) return;
  playbackMode();
  setSpeaking(true);
  for (const seg of segs) {
    if (id !== run) return;
    if (/[\p{L}\d]/u.test(seg.text)) await say(seg, slow);
  }
  if (id === run) setSpeaking(false);
}
export const speakEn = (text: string, slow = false) => play([{ text: text.replace(/___/g, '...'), en: true }], slow);
/** Explicación en español; lo que va entre *asteriscos* se lee con voz inglesa. */
export const explain = (text: string, examples: string[] = []) => play([
  ...text.split('*').map((t, i) => ({ text: t.trim(), en: i % 2 === 1 })),
  ...examples.map((t) => ({ text: t, en: true })),
]);
export const speakLines = (lines: string[]) => play(lines.map((text) => ({ text, en: true })));

/* ---------- Micrófono ---------- */
const NUM: Record<string, string> = { '2': 'two', '3': 'three', '5': 'five', '6': 'six', '7': 'seven', '10': 'ten' };
export const norm = (t: string) => t.toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean).map((w) => NUM[w] ?? w);
/** Marca qué palabras de la frase se reconocieron, respetando el orden. */
export function match(target: string, heard: string) {
  const a = norm(target), b = norm(heard);
  const L = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const hits = a.map(() => false);
  for (let i = 0, j = 0; i < a.length && j < b.length;) {
    if (a[i] === b[j]) { hits[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  return { words: a, hits, score: a.length ? hits.filter(Boolean).length / a.length : 0 };
}

export type MicState = 'idle' | 'listening' | 'blocked' | 'silent';
export function useMic(target: string, onResult: (heard: string) => void) {
  const [state, setState] = useState<MicState>('idle');
  const [live, setLive] = useState('');
  const mine = useRef(false), best = useRef(''), cb = useRef(onResult);
  useEffect(() => { cb.current = onResult; });

  useSpeechRecognitionEvent('result', (e) => {
    if (!mine.current) return;
    // Entre las alternativas, quédate con la más cercana a la frase.
    const t = e.results.map((r) => r.transcript).sort((x, y) => match(target, y).score - match(target, x).score)[0] ?? '';
    best.current = t; setLive(t);
  });
  useSpeechRecognitionEvent('end', () => {
    if (!mine.current) return;
    mine.current = false;
    if (best.current) { setState('idle'); cb.current(best.current); } else setState((p) => (p === 'blocked' ? p : 'silent'));
  });
  useSpeechRecognitionEvent('error', (e) => {
    if (!mine.current) return;
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'language-not-supported') { mine.current = false; setState('blocked'); }
    else if (!best.current) setState('silent');
  });
  useEffect(() => () => { if (mine.current) { mine.current = false; try { ExpoSpeechRecognitionModule.abort(); } catch { /* ya cerrado */ } } }, []);

  const start = useCallback(async () => {
    stopSpeaking(); best.current = ''; setLive('');
    try {
      const p = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
      if (!p.granted) { setState('blocked'); return; }
      mine.current = true; setState('listening');
      ExpoSpeechRecognitionModule.start({ lang: 'en-US', interimResults: true, maxAlternatives: 3, contextualStrings: [target] });
    } catch { mine.current = false; setState('blocked'); }
  }, [target]);
  const stop = useCallback(() => { try { ExpoSpeechRecognitionModule.stop(); } catch { /* ya cerrado */ } }, []);
  return { state, live, start, stop };
}
