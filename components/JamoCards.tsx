"use client";

import { CHO_TIP, JUNG_TIP } from "@/content/jamo";
import { join } from "@/lib/hangul";
import { BASIC_CHO, BASIC_JUNG, CHO_ROMAN, JUNG_ROMAN, MORE_JUNG, TENSE_CHO } from "@/lib/table";
import { CardDeck } from "./CardDeck";
import { Mouth } from "./Pictures";
import { U } from "./T";

const cards = (list: string[]) => list.map((ko) => ({ ko }));
const VOWELS = [
  { ko: "기본 모음 10개", uz: "10 ta asosiy unli", list: cards(BASIC_JUNG) },
  { ko: "합쳐진 모음 11개", uz: "11 ta qoʻshma unli", list: cards(MORE_JUNG) },
];
const CONSONANTS = [
  { ko: "기본 자음 14개", uz: "14 ta asosiy undosh", list: cards(BASIC_CHO) },
  { ko: "된소리 5개", uz: "5 ta qattiq undosh", list: cards(TENSE_CHO) },
];
const withA = (cho: string) => join({ cho, jung: "ㅏ", jong: "" });
const roman = "text-xl font-bold text-ink-2";

/** 모음 격자. 입 모양은 칸에, 발음 요령은 설명에 보여 준다. */
export function VowelCards() {
  return (
    <CardDeck
      groups={VOWELS}
      rounds={1}
      soundOf={(v) => ({ text: join({ cho: "ㅇ", jung: v.ko, jong: "" }) })}
      tile={(v) => (
        <>
          <span className="flex items-baseline gap-2"><b lang="ko" className="text-3xl leading-tight text-jung">{v.ko}</b><span className={roman}>{JUNG_ROMAN[v.ko]}</span></span>
          <Mouth vowel={v.ko} className="h-8" />
        </>
      )}
      detail={(v) => (
        <>
          <p className="flex items-center gap-3"><b lang="ko" className="text-4xl leading-tight text-jung">{v.ko}</b><span className={roman}>{JUNG_ROMAN[v.ko]}</span><Mouth vowel={v.ko} /></p>
          <p><U t={JUNG_TIP[v.ko]} /></p>
        </>
      )}
    />
  );
}

/** 자음 격자. ㅏ를 붙인 소리로 들려준다. */
export function ConsonantCards() {
  return (
    <CardDeck
      groups={CONSONANTS}
      rounds={1}
      soundOf={(c) => ({ text: withA(c.ko) })}
      tile={(c) => (
        <>
          <span className="flex items-baseline gap-2"><b lang="ko" className="text-3xl leading-tight text-cho">{c.ko}</b><span className={roman}>{CHO_ROMAN[c.ko] || "–"}</span></span>
          <span><span lang="ko" className="text-xl font-bold">{withA(c.ko)}</span> {CHO_ROMAN[c.ko]}a</span>
        </>
      )}
      detail={(c) => (
        <>
          <p className="flex items-baseline gap-3"><b lang="ko" className="text-4xl leading-tight text-cho">{c.ko}</b><span className={roman}>{CHO_ROMAN[c.ko] || "–"}</span><span className="text-xl"><b lang="ko">{withA(c.ko)}</b> {CHO_ROMAN[c.ko]}a</span></p>
          <p><U t={CHO_TIP[c.ko]} /></p>
        </>
      )}
    />
  );
}
