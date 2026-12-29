"use client";

import { useState } from "react";
import { toHangul } from "@/lib/toHangul";
import { NoVoice, Say } from "./Say";
import { T, U } from "./T";

const FIELDS = [
  { id: "family", ko: "성", uz: "Familiya", hint: "Karimova" },
  { id: "given", ko: "이름", uz: "Ism", hint: "Aziza" },
] as const;

/** 우즈벡어 이름을 넣으면 한글로 적어 준다. 적은 이름은 저장하거나 보내지 않는다. */
export function NameWriter() {
  const [name, setName] = useState({ family: "", given: "" });
  const family = toHangul(name.family || (name.given ? "" : FIELDS[0].hint));
  const given = toHangul(name.given || (name.family ? "" : FIELDS[1].hint));
  const full = family + given;
  return (
    <section className="space-y-3 rounded-2xl border border-line bg-card p-4">
      <div className="grid gap-2 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <label key={f.id} className="block">
            <span className="text-sm font-bold"><T ko={f.ko} uz={f.uz} /></span>
            <input
              value={name[f.id]}
              onChange={(e) => setName({ ...name, [f.id]: e.target.value })}
              placeholder={f.hint}
              maxLength={40}
              autoComplete="off"
              autoCapitalize="words"
              spellCheck={false}
              className="min-h-12 w-full rounded-xl border border-line bg-paper px-3 text-lg"
            />
          </label>
        ))}
      </div>
      <NoVoice />
      {full ? (
        <Say text={full} className="block w-full rounded-xl bg-accent-soft px-3 py-4 text-center">
          <b lang="ko" aria-live="polite" className="block text-4xl leading-tight [overflow-wrap:anywhere]"><span className="inline-block text-cho">{family}</span><span className="inline-block">{given}</span></b>
          <span className="text-sm text-ink-2">🔊 <T ko="듣기" uz="Tinglash" /></span>
        </Say>
      ) : (
        <p><U t="Ismni lotin yoki kirill harflarida yozing." /></p>
      )}
      <p className="text-sm text-ink-2"><U t="Bu faqat taklif. Yozgan ismingiz hech qayerga yuborilmaydi va saqlanmaydi." /></p>
    </section>
  );
}
