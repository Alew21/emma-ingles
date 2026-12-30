import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
export type Routes = { Main: undefined; Lesson: { week: number; day: number }; Week: { week: number }; Word: { id: string }; Review: undefined };
export type Nav = NativeStackNavigationProp<Routes>;
