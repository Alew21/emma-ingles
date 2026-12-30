import { useColorScheme } from 'react-native';
export const YELLOW = '#FFC629', INK = '#17171A';
const light = { bg: '#FFFFFF', card: '#F3F3F1', ink: INK, soft: '#5B5B60', line: '#DEDEDA', btn: INK, btnInk: '#FFFFFF', ok: '#0A7A4F', okBg: '#DDF3E8', bad: '#B3261E', badBg: '#FBE4E1', stages: ['#CF2439', '#1B5FD9', '#0B7F55', '#7B3FB5'] };
const dark: typeof light = { bg: '#121214', card: '#1F1F23', ink: '#F5F5F2', soft: '#AEAEB4', line: '#35353A', btn: YELLOW, btnInk: INK, ok: '#63D6A3', okBg: '#12362A', bad: '#FF9C92', badBg: '#40201D', stages: ['#FF7383', '#7DAAFF', '#4FCB9B', '#C39AEE'] };
export type Theme = typeof light & { dark: boolean };
export const useTheme = (): Theme => { const d = useColorScheme() === 'dark'; return { ...(d ? dark : light), dark: d }; };
export const F = { black: 'Overpass_900Black', bold: 'Overpass_700Bold', semi: 'Overpass_600SemiBold' };
