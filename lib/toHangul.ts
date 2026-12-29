import { join } from "./hangul.ts";

/**
 * 우즈벡어 이름을 한글로. 우즈벡어의 공식 외래어 표기법은 없으므로 제안일 뿐이다.
 * 외래어 표기법의 관례(러시아어 규정과 우즈벡 인명 용례)를 따라 정했다. 규칙:
 * - 받침으로 쓰는 것은 ㄴ, ㅁ, ㅇ, ㄹ, 그리고 자음 앞의 ㅂ(b, p, v)과 ㄱ(k, q)뿐이다. 나머지 홀로 남은 자음에는 ㅡ를 붙인다.
 * - 모음 앞의 l 은 말머리가 아니면 ㄹㄹ 로 적는다. sh, ch 가 홀로 남으면 시, 치로 적는다.
 */

/** 서류와 지도에서 이미 굳은 이름. 규칙보다 먼저 쓴다. */
export const FIXED: Record<string, string> = {
  toshkent: "타슈켄트", samarqand: "사마르칸트", buxoro: "부하라", xiva: "히바", "fargʻona": "페르가나", andijon: "안디잔", namangan: "나망간",
  nukus: "누쿠스", urganch: "우르겐치", qarshi: "카르시", termiz: "테르메스", "qoʻqon": "코칸트", "oʻzbekiston": "우즈베키스탄",
};

const VOWEL: Record<string, string> = { a: "ㅏ", e: "ㅔ", i: "ㅣ", o: "ㅗ", u: "ㅜ", "oʻ": "ㅗ" };
const Y: Record<string, string> = { a: "ㅑ", e: "ㅖ", i: "ㅣ", o: "ㅛ", u: "ㅠ", "oʻ": "ㅛ" };
const SH: Record<string, string> = { a: "ㅑ", e: "ㅖ", i: "ㅣ", o: "ㅛ", u: "ㅠ", "oʻ": "ㅛ" };
const INITIAL: Record<string, string> = {
  b: "ㅂ", c: "ㅋ", d: "ㄷ", f: "ㅍ", g: "ㄱ", "gʻ": "ㄱ", h: "ㅎ", j: "ㅈ", k: "ㅋ", l: "ㄹ", m: "ㅁ", n: "ㄴ", p: "ㅍ", q: "ㅋ", r: "ㄹ",
  s: "ㅅ", sh: "ㅅ", ch: "ㅊ", t: "ㅌ", v: "ㅂ", x: "ㅎ", z: "ㅈ",
};
const FINAL: Record<string, string> = { n: "ㄴ", m: "ㅁ", l: "ㄹ", ng: "ㅇ" };
/** 자음 앞에서만 받침이 되는 것 */
const STOP: Record<string, string> = { b: "ㅂ", p: "ㅂ", v: "ㅂ", k: "ㄱ", q: "ㄱ" };

/** 키릴 문자로 적은 이름도 받는다 */
const CYRILLIC: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u",
  ф: "f", х: "x", ц: "s", ч: "ch", ш: "sh", щ: "sh", ы: "i", э: "e", ю: "yu", я: "ya", ў: "oʻ", қ: "q", ғ: "gʻ", ҳ: "h",
};

/** 새 표기와 여러 가지 따옴표를 현행 표기 하나로 맞춘다 */
export function normalize(text: string): string {
  return text.normalize("NFC").toLowerCase()
    .replace(/(^|[^а-яёўқғҳ]|[аеёиоуўэюяъь])е/g, "$1ye").replace(/[а-яёўқғҳ]/g, (x) => CYRILLIC[x] ?? "")
    .replace(/ö/g, "oʻ").replace(/[ğ]/g, "gʻ").replace(/ş/g, "sh").replace(/ç/g, "ch").replace(/w/g, "v")
    .replace(/([og])['’‘`´ʼʻ]/g, "$1ʻ").replace(/(?<![og])['’‘`´ʼʻ]/g, "");
}

function letters(word: string): string[] {
  const list = word.match(/oʻ|gʻ|sh|ch|ng|[a-z]/g) ?? [];
  // ng 뒤에 모음이 오면 ㅇ 받침과 ㄱ 으로 나누어 적는다: Mingora → 밍고라
  const open = list.flatMap((x, i) => (x === "ng" && list[i + 1] in VOWEL ? ["ng", "g"] : [x]));
  // 겹친 자음은 하나로 적되, 받침이 되는 m, n, l 은 남긴다
  return open.filter((x, i) => !(x === open[i - 1] && !(x in VOWEL) && !"mnl".includes(x)));
}

export function toHangul(name: string): string {
  return normalize(name).split(/[^a-zʻ]+/).filter(Boolean).map((w) => FIXED[w] ?? word(w)).join("");
}

function word(w: string): string {
  const ls = letters(w);
  const out: { cho: string; jung: string; jong: string }[] = [];
  const add = (cho: string, jung: string) => out.push({ cho, jung, jong: "" });
  const last = () => out[out.length - 1];
  /** 앞 글자에 받침을 붙일 수 있는지 */
  let open = false;
  for (let i = 0; i < ls.length; i++) {
    const x = ls[i];
    const next = ls[i + 1];
    if (x in VOWEL) {
      add("ㅇ", VOWEL[x]);
      open = true;
    } else if (x === "y") {
      if (next in VOWEL) {
        add("ㅇ", Y[next]);
        i++;
      } else if (last()?.jung !== "ㅣ" || !open) add("ㅇ", "ㅣ");
      open = true;
    } else if (next in VOWEL && x !== "ng") {
      if (x === "l" && out.length) {
        if (open) last().jong = "ㄹ";
        else if (!last().jong) last().jong = "ㄹ";
      }
      add(INITIAL[x], x === "sh" ? SH[next] : VOWEL[next]);
      open = true;
      i++;
    } else if (open && (x in FINAL || (x in STOP && next && next !== "y"))) {
      last().jong = FINAL[x] ?? STOP[x];
      open = false;
    } else if (x === "ng") {
      add("ㅇ", "ㅡ");
      last().jong = "ㅇ";
      open = false;
    } else {
      add(x === "v" && !next ? "ㅍ" : INITIAL[x], x === "sh" || x === "ch" ? "ㅣ" : "ㅡ");
      open = false;
    }
  }
  return out.map(join).join("");
}
