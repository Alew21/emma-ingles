export type Slide = { t: string; p: string; x: string[] };
export type RawWeek = {
  title: string; goal: string; words: string;
  grammar: { title: string; slides: Slide[]; ex: string };
  dialogue: { title: string; lines: string; q: string };
  sound: { title: string; tip: string; pairs: string[] };
};
