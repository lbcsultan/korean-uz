import { KO_NOTES } from "../content/ko-notes.ts";

/** 우즈벡어 설명의 한국어 뜻. 쉼표로 이은 규칙 이름은 하나씩 찾는다. 없으면 undefined */
export function noteOf(uz: string): string | undefined {
  if (KO_NOTES[uz]) return KO_NOTES[uz];
  const form = uz.match(/^Gapda: \{(.+)\}$/);
  if (form) return `문장에서는 ${form[1]}`;
  const parts = uz.split(", ").map((x) => KO_NOTES[x]);
  return parts.length > 1 && parts.every(Boolean) ? parts.join(", ") : undefined;
}
