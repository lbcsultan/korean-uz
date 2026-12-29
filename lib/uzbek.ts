/**
 * 우즈벡어 표기 바꾸기. 원고는 모두 지금 표기(oʻ gʻ sh ch)로 쓰고, 새 표기(ö ğ ş ç)는 여기서 만든다.
 * 2026-10-21 에 서명된 개정법: sh→ş, ch→ç, oʻ→ö, gʻ→ğ
 */
const PAIRS: [RegExp, string][] = [
  [/oʻ/g, "ö"], [/Oʻ/g, "Ö"], [/gʻ/g, "ğ"], [/Gʻ/g, "Ğ"],
  [/sh/g, "ş"], [/S[hH]/g, "Ş"], [/ch/g, "ç"], [/C[hH]/g, "Ç"],
];
/** 표기를 바꾸면 안 되는 이름 */
const KEEP = /(Chrome|Edge|Safari|Telegram|Instagram|Facebook|Windows)/;

const convert = (text: string) => PAIRS.reduce((t, [from, to]) => t.replace(from, to), text);
export const toNew = (text: string) => text.split(KEEP).map((t, i) => (i % 2 ? t : convert(t))).join("");

/** 설명 속의 한국어는 {가} 처럼 중괄호로 싼다. 한국어 조각은 표기를 바꾸지 않는다. */
export function pieces(text: string): { text: string; ko: boolean }[] {
  return text.split(/\{([^{}]*)\}/).map((t, i) => ({ text: t, ko: i % 2 === 1 })).filter((p) => p.text);
}
