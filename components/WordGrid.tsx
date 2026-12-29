"use client";

import { CardDeck, Head, Note, Sound, Word } from "./CardDeck";
import { soundOf } from "@/lib/sound";
import { U } from "./T";

interface Group {
  ko: string;
  uz: string;
  text?: string;
  textKo?: string;
  list: { id?: string; ko: string; uz: string; src?: string; note?: string; noteKo?: string }[];
}

/** 뜻만 붙은 간단한 단어 격자. id 가 있으면 외웠는지 기록한다 */
export function WordGrid({ groups }: { groups: Group[] }) {
  return (
    <CardDeck
      groups={groups}
      idOf={groups[0].list[0].id ? (w) => w.id! : undefined}
      tile={(w, reading) => (
        <>
          <Word ko={w.ko} reading={reading} />
          {w.src && <span lang="ko" className="text-sm leading-tight text-jong">{w.src}</span>}
          <span className="text-sm leading-tight"><U t={w.uz} note="" /></span>
        </>
      )}
      detail={(w) => (
        <>
          <Head ko={w.ko} uz={w.uz} />
          {w.src && <p lang="ko" className="text-xl text-jong">{w.src} → {w.ko}</p>}
          {w.note && <Note><U t={w.note} note={w.noteKo} /></Note>}
          <Sound ko={w.ko} {...soundOf(w)} />
        </>
      )}
    />
  );
}
