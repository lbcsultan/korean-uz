import { RULES } from "../content/rules.ts";
import { IRREGULAR } from "../content/sounds.ts";
import { pronounce } from "./pronounce.ts";

/** 단어의 실제 소리와 까닭. 띄어 쓴 말은 어절마다 구한다. */
export function soundOf({ ko }: { ko: string }) {
  const parts = ko.split(" ").map((x) => {
    const p = pronounce(x);
    return IRREGULAR.get(x) ?? { sound: p.sound, why: p.changes.map((c) => RULES[c.rule].name).join(", ") };
  });
  return { sound: parts.map((p) => p.sound).join(" "), why: [...new Set(parts.flatMap((p) => p.why || []))].join(", ") };
}
