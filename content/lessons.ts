import { COMPOUND } from "./compound.ts";
import { GRAMMAR } from "./grammar.ts";
import { KOREA } from "./korea.ts";
import type { Lesson } from "./lesson.ts";
import { LIFE } from "./life.ts";
import { LOAN } from "./loan.ts";
import { POLITE } from "./polite.ts";
import { SENTENCES } from "./sentences.ts";
import { SINO } from "./sino.ts";
import { TOPIK } from "./topik.ts";
import { WORK } from "./work.ts";

/** 주소의 첫 칸마다의 단원. 주소는 /칸/slug/ */
export const LESSONS: Record<string, Lesson[]> = {
  grammar: GRAMMAR, polite: POLITE, loan: LOAN, sino: SINO, words: COMPOUND, sentences: SENTENCES, life: LIFE, work: WORK, korea: KOREA, topik: TOPIK,
};
/** 학습 기록에 쓰는 이름 */
export const wordId = (base: string, slug: string, ko: string) => `${base}:${slug}:${ko}`;
/** 단원 속 단어. 복습 화면이 쓴다 */
export const LESSON_WORDS = Object.entries(LESSONS).flatMap(([base, list]) =>
  list.flatMap(({ slug, words = [] }) => words.flatMap((g) => g.list.map((w) => ({ id: wordId(base, slug, w.ko), ko: w.ko, uz: w.uz, href: `/${base}/${slug}/#${w.ko}` })))),
);
