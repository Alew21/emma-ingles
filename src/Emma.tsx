import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import Svg, { Circle, Ellipse, G, Path } from 'react-native-svg';
import { useSpeaking } from './speech';

export type Mood = 'calm' | 'happy' | 'think';
const MOUTHS = ['M88 121 Q100 125 112 121 Q100 129 88 121Z', 'M88 119 Q100 121 112 119 Q109 133 100 133 Q91 133 88 119Z', 'M92 118 Q100 115 108 118 Q109 131 100 131 Q91 131 92 118Z'];

/** La profesora. Mueve la boca mientras habla y parpadea. */
export function Emma({ size = 200, mood = 'calm' }: { size?: number; mood?: Mood }) {
  const speaking = useSpeaking();
  const [still, setStill] = useState(false);
  const [mouth, setMouth] = useState(0);
  const [blink, setBlink] = useState(false);
  useEffect(() => { AccessibilityInfo.isReduceMotionEnabled().then(setStill).catch(() => {}); }, []);
  useEffect(() => {
    if (!speaking || still) return;
    const t = setInterval(() => setMouth((m) => (m + 1 + Math.floor(Math.random() * 2)) % 3), 120);
    return () => clearInterval(t);
  }, [speaking, still]);
  useEffect(() => {
    if (still) return;
    let b: ReturnType<typeof setTimeout>;
    const t = setInterval(() => { setBlink(true); b = setTimeout(() => setBlink(false), 130); }, 3600);
    return () => { clearInterval(t); clearTimeout(b); };
  }, [still]);

  const hair = '#2B1A16', skin = '#C98A62', shade = '#B27350';
  const brow = mood === 'think' ? ['M72 80 Q80 74 89 79', 'M111 74 Q120 69 129 76'] : mood === 'happy' ? ['M71 78 Q80 71 89 77', 'M111 77 Q120 71 129 78'] : ['M72 81 Q80 76 89 80', 'M111 80 Q120 76 128 81'];
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200" accessibilityLabel="Emma, tu profesora" accessible>
      {/* cabello atrás */}
      <Path d="M100 22 C58 20 44 52 47 82 C48 104 36 116 42 138 C48 158 72 160 82 150 L118 150 C130 160 154 157 158 137 C163 116 152 104 153 82 C156 50 142 22 100 22Z" fill={hair} />
      {/* saco */}
      <Path d="M22 200 C24 172 46 162 76 156 L124 156 C154 162 176 172 178 200Z" fill="#1B5FD9" />
      <Path d="M78 155 L100 188 L122 155 L116 150 L84 150Z" fill="#FFFFFF" />
      <Path d="M76 156 L66 176 L82 180 L92 200 L100 200 L100 188Z" fill="#164DB2" />
      <Path d="M124 156 L134 176 L118 180 L108 200 L100 200 L100 188Z" fill="#164DB2" />
      {/* cuello */}
      <Path d="M86 128 L86 154 Q100 172 114 154 L114 128Z" fill={shade} />
      {/* cara */}
      <Path d="M62 82 C62 54 78 44 100 44 C122 44 138 54 138 82 C138 118 120 143 100 143 C80 143 62 118 62 82Z" fill={skin} />
      <Ellipse cx={61} cy={95} rx={6} ry={10} fill={skin} /><Ellipse cx={139} cy={95} rx={6} ry={10} fill={skin} />
      <Circle cx={60} cy={109} r={4} fill="#FFFFFF" /><Circle cx={140} cy={109} r={4} fill="#FFFFFF" />
      {/* flequillo */}
      <Path d="M58 92 C54 60 70 36 102 36 C132 36 147 58 142 92 C140 74 130 64 116 58 C100 74 74 72 64 76 C61 80 59 86 58 92Z" fill={hair} />
      <Path d="M112 42 C126 46 135 55 138 68" stroke="#513128" strokeWidth={3} strokeLinecap="round" fill="none" />
      {brow.map((d) => <Path key={d} d={d} stroke={hair} strokeWidth={3.4} strokeLinecap="round" fill="none" />)}
      {blink
        ? <G stroke={hair} strokeWidth={3} strokeLinecap="round" fill="none"><Path d="M73 94 Q80 98 87 94" /><Path d="M113 94 Q120 98 127 94" /></G>
        : <G>
          <Ellipse cx={80} cy={93} rx={7.5} ry={6.8} fill="#FFFFFF" /><Ellipse cx={120} cy={93} rx={7.5} ry={6.8} fill="#FFFFFF" />
          <Circle cx={mood === 'think' ? 82 : 80.5} cy={mood === 'think' ? 91 : 93} r={4.6} fill="#2A1712" /><Circle cx={mood === 'think' ? 122 : 119.5} cy={mood === 'think' ? 91 : 93} r={4.6} fill="#2A1712" />
          <Circle cx={82} cy={91} r={1.5} fill="#FFFFFF" /><Circle cx={121} cy={91} r={1.5} fill="#FFFFFF" />
          <Path d="M72 90 Q80 83 88 90" stroke={hair} strokeWidth={2.6} strokeLinecap="round" fill="none" /><Path d="M112 90 Q120 83 128 90" stroke={hair} strokeWidth={2.6} strokeLinecap="round" fill="none" />
        </G>}
      <Path d="M99 94 Q95 107 98 109 Q101 111 104 108.5" stroke={shade} strokeWidth={2.8} strokeLinecap="round" fill="none" />
      <Ellipse cx={74} cy={111} rx={7} ry={4} fill="#D9795F" opacity={0.45} /><Ellipse cx={126} cy={111} rx={7} ry={4} fill="#D9795F" opacity={0.45} />
      {speaking && !still
        ? <Path d={MOUTHS[mouth]} fill="#7A2430" />
        : mood === 'happy'
          ? <G><Path d="M85 117 Q100 122 115 117 Q111 133 100 133 Q89 133 85 117Z" fill="#7A2430" /><Path d="M87 119 Q100 123 113 119 L111.500 124 Q100 127 88.500 124Z" fill="#FFFFFF" /></G>
          : <Path d={mood === 'think' ? 'M91 123 Q100 121 109 123' : 'M87 120 Q100 130 113 120'} stroke="#7A2430" strokeWidth={3.6} strokeLinecap="round" fill="none" />}
    </Svg>
  );
}
