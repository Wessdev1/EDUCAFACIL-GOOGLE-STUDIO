import type { Lang } from "@/lib/i18n";

export type SubjectId = "port" | "mat" | "cie" | "his" | "geo" | "art" | "ing";

export type QuestionType = "mcq" | "fill" | "match" | "draw" | "open";

export interface LocalizedText {
  pt: string;
  es: string;
  en: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  statement: LocalizedText;
  options?: LocalizedText[];
  answer: LocalizedText;
  teacherNote: LocalizedText;
  visualHint: string; // english prompt seed for image gen
  emoji: string;
  source: string; // real reference (BNCC code, PNLD, MEC, Common Core...)
}

export function pick<T>(arr: T[], n: number, seed: number): T[] {
  const a = [...arr];
  let s = seed || 1;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, Math.min(n, a.length));
}

export function localize(text: LocalizedText, lang: Lang): string {
  return text[lang] ?? text.pt;
}
