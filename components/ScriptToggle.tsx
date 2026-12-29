"use client";

import { setNotes, setScript, useNotes, useScript } from "@/lib/lang";

const OPTIONS = [{ id: "old", text: "Oʻ Gʻ Sh Ch" }, { id: "new", text: "Ö Ğ Ş Ç" }] as const;

/** 우즈벡어 표기 고르기. 보기는 표기를 바꾸지 않고 그대로 보여 준다. */
export function ScriptToggle() {
  const script = useScript();
  return (
    <div role="group" aria-label="우즈벡어 표기 / Yozuv" className="flex rounded-full border border-line bg-paper p-0.5">
      {OPTIONS.map((o) => (
        <button key={o.id} type="button" aria-pressed={script === o.id} onClick={() => setScript(o.id)} className={`min-h-10 rounded-full px-3 text-sm ${script === o.id ? "bg-accent font-bold text-on-accent" : "text-ink-2"}`}>{o.text}</button>
      ))}
    </div>
  );
}

/** 우즈벡어 설명에 한국어 뜻을 함께 보일지 고르기 */
export function NotesToggle() {
  const notes = useNotes();
  return (
    <div role="group" aria-label="한국어 뜻 / Koreyscha izoh" className="flex rounded-full border border-line bg-paper p-0.5">
      {([["on", "보이기"], ["off", "감추기"]] as const).map(([id, text]) => (
        <button key={id} type="button" lang="ko" aria-pressed={notes === id} onClick={() => setNotes(id)} className={`min-h-10 rounded-full px-3 text-sm ${notes === id ? "bg-accent font-bold text-on-accent" : "text-ink-2"}`}>{text}</button>
      ))}
    </div>
  );
}
