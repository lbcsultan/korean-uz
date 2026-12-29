"use client";

import { useState } from "react";
import type { Question } from "@/content/lesson";
import { mixed, sayOf } from "@/lib/quiz";
import { speak } from "@/lib/speech";
import { T, U } from "./T";

const korean = (x: string) => /[가-힣]/.test(x);

/** 골라 맞히기. 고르면 바로 맞았는지와 까닭을 보여 주고, 맞힌 문장을 읽어 준다. */
export function Quiz({ list }: { list: Question[] }) {
  const [seed, setSeed] = useState(0);
  const [picks, setPicks] = useState<Record<number, string>>({});
  const right = list.filter((x, i) => picks[i] === x.options[0]).length;
  const all = Object.keys(picks).length === list.length;
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold"><T ko="골라 보세요" uz="Tanlang" /></h2>
      <ol className="space-y-3">
        {list.map((x, i) => {
          const pick = picks[i];
          const answer = x.options[0];
          return (
            <li key={x.q + i} className="space-y-2 rounded-2xl border border-line bg-card p-4">
              <p lang={korean(x.q) ? "ko" : "uz"} className="text-xl font-bold">
                {x.q.split("___").map((part, k) => <span key={k}>{k > 0 && <span className={pick ? "text-accent" : "text-ink-3"}>{pick ? answer : " ____ "}</span>}{korean(x.q) ? part : <U t={part} />}</span>)}
              </p>
              {x.uz && <p className="text-sm text-ink-2"><U t={x.uz} note={x.ko} /></p>}
              {x.say && (
                <>
                  <button type="button" aria-label="듣기 / Tinglash" onClick={() => void speak(x.say!)} className="min-h-12 rounded-xl border border-line bg-accent-soft px-4 font-bold">🔊 <T ko="듣기" uz="Tinglash" /></button>
                  {pick && <p lang="ko" className="font-bold">{x.say}</p>}
                </>
              )}
              <div className="flex flex-wrap gap-2">
                {mixed(x.options, seed * 31 + i).map((o) => (
                  <button
                    key={o}
                    type="button"
                    disabled={!!pick}
                    onClick={() => {
                      setPicks({ ...picks, [i]: o });
                      if (sayOf(x)) void speak(sayOf(x));
                    }}
                    className={`min-h-11 rounded-xl border px-4 py-1.5 text-left text-lg font-bold ${pick && o === answer ? "border-accent bg-accent-soft" : pick === o ? "border-jong text-jong" : "border-line bg-paper"} ${pick && o !== answer && pick !== o ? "opacity-50" : ""}`}
                  >
                    {pick && o === answer && "✓ "}{pick === o && o !== answer && "✕ "}
                    {korean(o) ? <span lang="ko">{o.trim()}</span> : <U t={o} />}
                  </button>
                ))}
              </div>
              {pick && (
                <div aria-live="polite" className="flex flex-wrap items-start gap-2 text-sm">
                  {sayOf(x) && <button type="button" aria-label="듣기 / Tinglash" onClick={() => void speak(sayOf(x))} className="min-h-11 rounded-xl border border-line px-3">🔊</button>}
                  <p className="min-w-0 grow basis-40 self-center"><b>{pick === answer ? <T ko="맞았어요" uz="Toʻgʻri" /> : <T ko="다시 보세요" uz="Notoʻgʻri" />}</b>{x.why && <> · <U t={x.why[0]} note={x.why[1]} /></>}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {all && (
        <div className="flex items-center justify-between rounded-2xl bg-accent-soft px-4 py-3">
          <b className="text-lg">{right} / {list.length}</b>
          <button type="button" onClick={() => { setPicks({}); setSeed(seed + 1); }} className="min-h-11 rounded-xl border border-line bg-card px-4 font-bold"><T ko="다시 풀기" uz="Qaytadan" /></button>
        </div>
      )}
    </section>
  );
}
