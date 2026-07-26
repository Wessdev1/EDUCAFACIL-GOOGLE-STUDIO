import type { Question, SubjectId } from "./types";
import { getPortugues } from "./portugues";
import { getMatematica } from "./matematica";
import { getCiencias } from "./ciencias";
import { getHistoria } from "./historia";
import { getGeografia } from "./geografia";
import { getArtes } from "./artes";
import { getIngles } from "./ingles";
import { DIVERSE_POOL } from "./diverse";

const BASE: Record<SubjectId, (year: number) => Question[]> = {
  port: getPortugues,
  mat: getMatematica,
  cie: getCiencias,
  his: getHistoria,
  geo: getGeografia,
  art: getArtes,
  ing: getIngles,
};

/**
 * Junta a base BNCC de cada matéria com o pool diverso (temas variados)
 * para garantir uma variedade real de conteúdo por matéria.
 */
export function getQuestions(subject: SubjectId, year: number): Question[] {
  const base = BASE[subject](year);
  const diverse = (DIVERSE_POOL[subject] ?? []).map((t, i) => ({
    ...t,
    id: `${subject}-${year}-div-${i + 1}`,
  }));
  // Deduplicate by id
  const seen = new Set<string>();
  const combined: Question[] = [];
  for (const q of [...base, ...diverse]) {
    if (seen.has(q.id)) continue;
    seen.add(q.id);
    combined.push(q);
  }
  return combined;
}

/** Mistura conteúdos de várias matérias (para atividade "misturar matérias"). */
export function getMixedQuestions(subjects: SubjectId[], year: number): Question[] {
  const all: Question[] = [];
  for (const s of subjects) all.push(...getQuestions(s, year));
  // shuffle
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all;
}

/** Matérias que exigem plano Pro para desbloquear. */
export const LOCKED_SUBJECTS: SubjectId[] = ["cie", "his", "geo", "ing"];

/** @deprecated substituído pelo upgrade Pro simulado. Mantido para compat. */
export function computeUnlockCode(email: string): string {
  const e = email.trim().toLowerCase();
  if (e.length < 5) return "";
  return e.slice(0, 3) + e.slice(-2);
}

export type { Question, SubjectId };
