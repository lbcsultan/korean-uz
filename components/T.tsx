"use client";

import { useLang, useNotes, useScript } from "@/lib/lang";
import { noteOf } from "@/lib/notes";
import { pieces, toNew } from "@/lib/uzbek";

function Uz({ t }: { t: string }) {
  const script = useScript();
  return (
    <span lang="uz">
      {pieces(t).map((p, i) => (p.ko ? <b key={i} lang="ko">{p.text}</b> : script === "new" ? toNew(p.text) : p.text))}
    </span>
  );
}

/** 우즈벡어 뒤에 붙이는 한국어 뜻. 긴 설명은 다음 줄에, 짧은 말은 괄호로 이어 적는다. globals.css 가 메뉴에서는 감춘다. */
function KoNote({ ko, long }: { ko: string; long: boolean }) {
  return <span lang="ko" className={`ko-note font-normal opacity-70 ${long ? "block text-[0.85em]" : "text-[0.8em]"}`}>{long ? ko : ` (${ko})`}</span>;
}
const isLong = (t: string) => t.length > 34;

/** 우즈벡어 글. 고른 표기로 보여 준다. {가} 처럼 싼 것은 한국어다. 한국어 뜻은 note 로 받거나 content/ko-notes.ts 에서 찾는다. 낱말의 뜻처럼 필요 없는 곳에는 빈 글을 준다. */
export function U({ t, note = noteOf(t) }: { t: string; note?: string }) {
  return <><Uz t={t} />{useNotes() === "on" && note && <KoNote ko={note} long={isLong(t)} />}</>;
}

/** 메뉴 글. 지금 고른 언어로 보여 준다. */
export function T({ ko, uz }: { ko: string; uz: string }) {
  const lang = useLang();
  const notes = useNotes();
  if (lang === "ko") return <span lang="ko">{ko}</span>;
  return <><Uz t={uz} />{notes === "on" && <KoNote ko={ko} long={isLong(uz)} />}</>;
}

/** 우즈벡어 아래에 한국어를 작게 함께 적는 메뉴 글 */
export function Both({ ko, uz }: { ko: string; uz: string }) {
  const lang = useLang();
  if (lang === "ko") return <span lang="ko">{ko}</span>;
  return <><Uz t={uz} /> <span lang="ko" className="text-sm font-normal text-ink-3">{ko}</span></>;
}
