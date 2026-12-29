"use client";

import { useState } from "react";
import { FINAL_GROUPS, FINAL_WORDS } from "@/content/finals";
import { join, split } from "@/lib/hangul";
import { pronounce } from "@/lib/pronounce";
import { speak } from "@/lib/speech";
import { BASIC_CHO, BASIC_JUNG, MORE_JUNG, TENSE_CHO, layoutOf, roman } from "@/lib/table";
import { BlockPicture } from "./Pictures";
import { T, U } from "./T";

/** 받침은 일곱 소리로만 나므로, 한 글자를 읽을 때의 소리로 바꾼다 */
const heard = (ch: string) => pronounce(ch).sound;

/** 자음, 모음, 받침을 골라 글자를 만든다 */
export function Builder() {
  const [part, setPart] = useState({ cho: "ㅎ", jung: "ㅏ", jong: "ㄴ" });
  const ch = join(part);
  function pick(next: Partial<typeof part>) {
    const p = { ...part, ...next };
    setPart(p);
    void speak(heard(join(p)));
  }
  const groups = [
    { key: "cho", ko: "자음", uz: "Undosh", list: [...BASIC_CHO, ...TENSE_CHO], on: "bg-cho text-card" },
    { key: "jung", ko: "모음", uz: "Unli", list: [...BASIC_JUNG, ...MORE_JUNG], on: "bg-jung text-card" },
  ] as const;

  return (
    <div className="space-y-4">
      <div className="sticky top-2 z-10 rounded-2xl border border-line bg-card p-4">
        <div className="flex items-center justify-center gap-5">
          <BlockPicture {...part} layout={layoutOf(part.jung)} />
        <span className="text-2xl text-ink-3">=</span>
        <button type="button" onClick={() => void speak(heard(ch))} className="text-center" aria-label={`${ch} 듣기`}>
          <span lang="ko" className="block text-7xl font-bold leading-tight">{ch}</span>
          <span className="text-lg text-ink-2">{roman(heard(ch))} 🔊</span>
        </button>
        </div>
        {part.jong && <FinalNote jong={part.jong} />}
      </div>
      {groups.map((g) => (
        <section key={g.key}>
          <h2 className="mb-1 font-bold"><T ko={g.ko} uz={g.uz} /></h2>
          <Keys list={g.list} value={part[g.key]} on={g.on} onPick={(j) => pick({ [g.key]: j })} />
        </section>
      ))}
      <section className="space-y-2">
        <h2 className="font-bold"><T ko="받침" uz="Patchim" /></h2>
        <Keys list={[""]} value={part.jong} on={JONG_ON} onPick={(j) => pick({ jong: j })} />
        {FINAL_GROUPS.map((g) => (
          <div key={g.ko}>
            <h3 className="mb-1 text-sm text-ink-2"><T ko={g.ko} uz={g.uz} /></h3>
            <Keys list={g.list} value={part.jong} on={JONG_ON} onPick={(j) => pick({ jong: j })} />
          </div>
        ))}
        <p className="text-sm text-ink-2"><U t="Qoʻsh patchimda ikkita harf yoziladi, lekin odatda bittasi oʻqiladi. Keyingi boʻgʻin unli bilan boshlansa, koʻpincha ikkinchi harf oʻsha boʻgʻinga oʻtadi: {닭 → 닥}, {닭이 → 달기}." /></p>
      </section>
    </div>
  );
}

const JONG_ON = "bg-jong text-card";

function Keys({ list, value, on, onPick }: { list: readonly string[]; value: string; on: string; onPick: (j: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {list.map((j) => (
        <button key={j} type="button" lang="ko" aria-pressed={value === j} onClick={() => onPick(j)} className={`h-11 min-w-11 rounded-lg border border-line px-2 text-xl font-bold ${value === j ? on : "bg-card"}`}>
          {j || <span className="text-sm font-normal"><T ko="없음" uz="yoʻq" /></span>}
        </button>
      ))}
    </div>
  );
}

/** 고른 받침이 어떤 소리로 나는지와 그 받침을 쓰는 말 */
function FinalNote({ jong }: { jong: string }) {
  const word = FINAL_WORDS[jong];
  const sound = pronounce(word.ko).sound;
  return (
    <p className="mt-2 flex flex-wrap items-baseline justify-center gap-x-3 border-t border-line pt-2">
      <span><T ko="받침" uz="Patchim" /> <b lang="ko" className="text-jong">{jong}</b> → <b lang="ko" className="text-jong">[{split(heard(join({ cho: "ㅇ", jung: "ㅏ", jong }))).jong}]</b></span>
      <button type="button" onClick={() => void speak(word.ko)} className="min-h-11 rounded-lg px-1 hover:bg-accent-soft">
        <b lang="ko" className="text-lg">{word.ko}</b>{sound !== word.ko && <span lang="ko" className="text-ink-2"> [{sound}]</span>} 🔊
      </button>
      <span className="text-ink-2"><U t={word.uz} /></span>
    </p>
  );
}
