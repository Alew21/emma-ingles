import { Overpass_600SemiBold } from '@expo-google-fonts/overpass/600SemiBold';
import { Overpass_700Bold } from '@expo-google-fonts/overpass/700Bold';
import { Overpass_900Black } from '@expo-google-fonts/overpass/900Black';
import Ionicons from '@expo/vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DarkTheme, DefaultTheme, NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import type { Routes } from './src/nav';
import { onOpen, syncNotifications } from './src/notify';
import Lesson from './src/screens/Lesson';
import Onboarding from './src/screens/Onboarding';
import Plan, { WeekScreen } from './src/screens/Plan';
import Settings from './src/screens/Settings';
import Today from './src/screens/Today';
import Words, { Review, WordScreen } from './src/screens/Words';
import { loadVoices, setRate } from './src/speech';
import { StoreProvider, lessonAt, useStore } from './src/store';
import { useTheme } from './src/theme';
import { Icon, type IconName } from './src/ui';

SplashScreen.preventAutoHideAsync().catch(() => {});
const Stack = createNativeStackNavigator<Routes>();
const Tabs = createBottomTabNavigator();
const ref = createNavigationContainerRef<Routes>();

const TABS: [string, IconName, () => React.JSX.Element][] = [['Hoy', 'sunny', Today], ['Plan', 'map', Plan], ['Palabras', 'book', Words], ['Ajustes', 'settings', Settings]];
function Main() {
  const c = useTheme();
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: c.ink, tabBarInactiveTintColor: c.soft, tabBarStyle: { backgroundColor: c.bg, borderTopColor: c.line } }}>
      {TABS.map(([name, icon, C]) => <Tabs.Screen key={name} name={name} component={C} options={{ tabBarIcon: ({ color, focused, size }) => <Icon name={focused ? icon : (`${icon}-outline` as IconName)} color={color} size={size} /> }} />)}
    </Tabs.Navigator>
  );
}

function Root() {
  const { s } = useStore(), c = useTheme();
  const latest = useRef(s);
  useEffect(() => { latest.current = s; }, [s]);
  const [navReady, setNavReady] = useState(false);
  useEffect(() => { loadVoices(); }, []);
  useEffect(() => { setRate(s.rate); }, [s.rate]);
  // Reprograma los avisos cuando cambia el progreso o el horario, y al volver a la app.
  useEffect(() => { const t = setTimeout(() => syncNotifications(s), 600); return () => clearTimeout(t); }, [s.onboarded, s.notify, s.classTime, s.wordTimes, s.startWeek, s.done, s.name]);
  useEffect(() => { const a = AppState.addEventListener('change', (x) => { if (x === 'active') syncNotifications(latest.current); }); return () => a.remove(); }, []);
  useEffect(() => {
    if (!navReady || !s.onboarded) return;
    return onOpen((d) => {
      if (d.word) ref.navigate('Word', { id: d.word });
      else if (d.lesson) ref.navigate('Lesson', lessonAt(Number(d.lesson)));
      else if (d.review) ref.navigate('Review');
    });
  }, [navReady, s.onboarded]);

  const base = c.dark ? DarkTheme : DefaultTheme;
  if (!s.onboarded) return <><StatusBar style="dark" /><Onboarding /></>;
  return (
    <NavigationContainer ref={ref} onReady={() => setNavReady(true)} documentTitle={{ enabled: false }} theme={{ ...base, colors: { ...base.colors, primary: c.ink, background: c.bg, card: c.bg, text: c.ink, border: c.line } }}>
      <StatusBar style="auto" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={Main} />
        <Stack.Screen name="Week" component={WeekScreen} options={{ headerShown: true, title: '', headerBackTitle: 'Plan', headerShadowVisible: false }} />
        <Stack.Screen name="Word" component={WordScreen} options={{ presentation: 'modal' }} />
        <Stack.Screen name="Review" component={Review} options={{ presentation: 'fullScreenModal' }} />
        <Stack.Screen name="Lesson" component={Lesson} options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const [fonts, err] = useFonts({ Overpass_600SemiBold, Overpass_700Bold, Overpass_900Black, ...Ionicons.font });
  const [data, setData] = useState(false);
  const ok = (fonts || !!err) && data;
  useEffect(() => { if (ok) SplashScreen.hideAsync().catch(() => {}); }, [ok]);
  return <SafeAreaProvider><StoreProvider onReady={() => setData(true)}>{fonts || err ? <Root /> : null}</StoreProvider></SafeAreaProvider>;
}
