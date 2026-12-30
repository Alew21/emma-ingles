import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import type { ComponentProps, ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from 'react-native';
import { speakEn } from './speech';
import { F, useTheme } from './theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];
export const Icon = Ionicons;
export const tap = () => { if (Platform.OS === 'ios') Haptics.selectionAsync().catch(() => {}); };
export const buzz = (ok: boolean) => { if (Platform.OS === 'ios') Haptics.notificationAsync(ok ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error).catch(() => {}); };

const sizes: Record<string, TextStyle> = {
  hero: { fontFamily: F.black, fontSize: 34, lineHeight: 37, letterSpacing: -0.6 },
  title: { fontFamily: F.black, fontSize: 26, lineHeight: 30, letterSpacing: -0.3 },
  h: { fontFamily: F.bold, fontSize: 20, lineHeight: 25 },
  strong: { fontFamily: F.bold, fontSize: 17, lineHeight: 22 },
  body: { fontSize: 17, lineHeight: 24 },
  small: { fontSize: 15, lineHeight: 20 },
};
export function T({ v = 'body', soft, color, style, ...p }: TextProps & { v?: keyof typeof sizes; soft?: boolean; color?: string }) {
  const c = useTheme();
  return <Text maxFontSizeMultiplier={1.5} {...p} style={[sizes[v], { color: color ?? (soft ? c.soft : c.ink) }, style]} />;
}
/** Texto de Emma: *inglés* en negrita. */
export function Rich({ text, v = 'body', color, style }: { text: string; v?: keyof typeof sizes; color?: string; style?: StyleProp<TextStyle> }) {
  return <T v={v} color={color} style={style}>{text.split('*').map((t, i) => (i % 2 ? <Text key={i} style={{ fontFamily: F.bold }}>{t}</Text> : t))}</T>;
}

export function Button({ label, onPress, kind = 'main', disabled, icon, style, color }: { label: string; onPress: () => void; kind?: 'main' | 'plain' | 'ghost'; disabled?: boolean; icon?: IconName; style?: StyleProp<ViewStyle>; color?: { bg: string; ink: string } }) {
  const c = useTheme();
  const ink = color?.ink ?? (kind === 'main' ? c.btnInk : c.ink);
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled: !!disabled }} disabled={disabled} onPress={() => { tap(); onPress(); }}
      style={({ pressed }) => [st.btn, { backgroundColor: color?.bg ?? (kind === 'main' ? c.btn : kind === 'plain' ? c.card : 'transparent'), opacity: disabled ? 0.35 : pressed ? 0.8 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }, style]}>
      {icon && <Icon name={icon} size={20} color={ink} />}
      <T v="strong" color={ink} style={{ textAlign: 'center', flexShrink: 1 }}>{label}</T>
    </Pressable>
  );
}
export function IconButton({ name, label, onPress, size = 24, color, bg }: { name: IconName; label: string; onPress: () => void; size?: number; color?: string; bg?: string }) {
  const c = useTheme();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={() => { tap(); onPress(); }}
      style={({ pressed }) => [st.icon, { backgroundColor: bg ?? 'transparent', opacity: pressed ? 0.5 : 1 }]}>
      <Icon name={name} size={size} color={color ?? c.ink} />
    </Pressable>
  );
}
export const Say = ({ text, slow, color, bg }: { text: string; slow?: boolean; color?: string; bg?: string }) => {
  const c = useTheme();
  return <IconButton name={slow ? 'hourglass-outline' : 'volume-high'} label={slow ? `Escuchar despacio: ${text}` : `Escuchar: ${text}`} onPress={() => speakEn(text, slow)} color={color} bg={bg ?? c.card} size={21} />;
};
export function Bubble({ children, tail = 'none', style }: { children: ReactNode; tail?: 'none' | 'right'; style?: StyleProp<ViewStyle> }) {
  const c = useTheme();
  const bg = c.dark ? '#26262B' : '#FFFFFF';
  return (
    <View style={[{ backgroundColor: bg, borderRadius: 20, padding: 16 }, style]}>
      {tail === 'right' && <View style={{ position: 'absolute', right: -6, bottom: 30, width: 18, height: 18, borderRadius: 3, backgroundColor: bg, transform: [{ rotate: '45deg' }] }} />}
      {children}
    </View>
  );
}
export const Row = ({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) => <View style={[{ flexDirection: 'row', alignItems: 'center' }, style]}>{children}</View>;
export const Badge = ({ code, color }: { code: string; color: string }) => {
  const c = useTheme();
  return <View style={{ backgroundColor: color, borderRadius: 7, paddingHorizontal: 9, paddingTop: 5, paddingBottom: 3 }}><T v="strong" color={c.dark ? '#121214' : '#fff'} style={{ fontSize: 15, lineHeight: 18 }}>{code}</T></View>;
};
const st = StyleSheet.create({
  btn: { minHeight: 54, borderRadius: 16, paddingHorizontal: 20, paddingVertical: 13, flexDirection: 'row', gap: 9, alignItems: 'center', justifyContent: 'center' },
  icon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
});
