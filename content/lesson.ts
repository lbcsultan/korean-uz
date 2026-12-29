/** 조사와 어미, 존댓말, 문장 단원이 함께 쓰는 틀. 설명은 [우즈벡어, 한국어 뜻] 으로 적는다. */
export type Text = [uz: string, ko: string];
export interface Point {
  /** 한국어 표제 */
  head: string;
  /** 표제의 뜻. 문법 이름처럼 옮길 것이 없으면 비운다 */
  uz?: string;
  text?: Text;
  /** [한국어, 우즈벡어] */
  ex: [ko: string, uz: string][];
}
export interface Question {
  /** 빈칸은 ___ */
  q: string;
  /** 뜻이나 상황. 상황이면 한국어 뜻을 ko 나 content/ko-notes.ts 에 적는다 */
  uz: string;
  /** uz 가 상황 설명일 때의 한국어 뜻 */
  ko?: string;
  /** 듣기 문제에서 들려줄 말. 고른 뒤에 글로 보여 준다 */
  say?: string;
  /** 첫째가 정답. 화면에서는 차례를 섞는다 */
  options: string[];
  why?: Text;
}
export interface LessonWord {
  ko: string;
  uz: string;
  /** 어디에서 온 말인지, 무엇과 무엇을 이은 말인지 */
  src?: string;
  note?: string;
  noteKo?: string;
}
export interface WordGroup {
  head: string;
  uz: string;
  text?: Text;
  list: LessonWord[];
}
export interface Lesson {
  slug: string;
  intro: Text;
  words?: WordGroup[];
  points: Point[];
  /** 더 볼 곳: 이름, 주소 */
  links?: [name: string, url: string][];
  quiz: Question[];
}

/* 내용을 짧게 적는 함수 */
export const p = (head: string, uz: string, text: Text | null, ...ex: [string, string][]): Point => ({ head, uz: uz || undefined, text: text ?? undefined, ex });
/** 상황 설명은 [우즈벡어, 한국어] 로 적는다 */
export const q = (question: string, uz: string | Text, options: string[], why?: Text): Question =>
  typeof uz === "string" ? { q: question, uz, options, why } : { q: question, uz: uz[0], ko: uz[1], options, why };
/** 듣고 고르기 */
export const listen = (say: string, question: string, uz: string, options: string[], why?: Text): Question => ({ ...q(question, uz, options, why), say });
/** 한 줄에 한국어 = 우즈벡어 = 어디에서 온 말 = 덧붙임 = 덧붙임의 한국어 뜻. 뒤는 비워도 된다 */
export const words = (head: string, uz: string, text: Text | null, lines: string): WordGroup => ({
  head, uz, text: text ?? undefined,
  list: lines.trim().split("\n").map((line) => {
    const [ko, m, src, note, noteKo] = line.split("=").map((x) => x.trim() || undefined);
    return { ko: ko!, uz: m!, src, note, noteKo };
  }),
});
