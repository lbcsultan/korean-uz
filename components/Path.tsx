"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type Level, setLevel, useLevel } from "@/lib/lang";
import { mark, useProgress } from "@/lib/progress";
import { T } from "./T";

interface Step {
  ko: string;
  uz: string;
  href: string;
}
const stepId = (href: string) => `page:${href}`;

/** 한글 안내의 화면 끝에 두는 버튼. 마쳤다고 적고 다음 화면으로 간다. */
export function Done({ path, at }: { path: Step[]; at: string }) {
  const router = useRouter();
  const next = path[path.findIndex((s) => s.href === at) + 1];
  return (
    <button
      type="button"
      onClick={() => {
        mark(stepId(at), "ok");
        router.push(next?.href ?? "/");
      }}
      className="min-h-12 w-full rounded-xl bg-accent px-4 py-2 font-bold text-on-accent"
    >
      {next ? <><T ko="다음" uz="Keyingisi" />: <T ko={next.ko} uz={next.uz} /> →</> : <T ko="다 배웠어요" uz="Hammasini tugatdim" />}
    </button>
  );
}

const LEVELS: { id: Level; ko: string; uz: string }[] = [
  { id: "first", ko: "처음이에요", uz: "Endi boshlayapman" },
  { id: "some", ko: "조금 알아요", uz: "Biroz bilaman" },
];

/** 첫 화면의 시작점. 처음 배우는 사람에게는 할 일 하나만, 조금 아는 사람에게는 갈 곳 몇 군데를 보여 준다. */
export function Start({ path, picks }: { path: Step[]; picks: (Step & { sample: string })[] }) {
  const level = useLevel();
  const progress = useProgress();
  const done = path.filter((s) => progress[stepId(s.href)] === "ok").length;
  const next = path.find((s) => progress[stepId(s.href)] !== "ok");
  return (
    <section className="space-y-3 rounded-2xl border border-line bg-card p-4">
      <div role="group" aria-label="나의 수준 / Darajam" className="grid grid-cols-2 gap-1 rounded-xl bg-accent-soft p-1">
        {LEVELS.map((l) => (
          <button key={l.id} type="button" aria-pressed={level === l.id} onClick={() => setLevel(l.id)} className={`min-h-11 rounded-lg px-2 ${level === l.id ? "bg-card font-bold" : "text-ink-2"}`}>
            <T ko={l.ko} uz={l.uz} />
          </button>
        ))}
      </div>
      {level === "first" ? (
        <>
          <p className="text-sm text-ink-2"><T ko="오늘 할 것" uz="Bugungi qadam" /> · {done}/{path.length}</p>
          <Link href={next?.href ?? "/words/short/"} className="block rounded-xl bg-accent px-4 py-3 text-lg font-bold text-on-accent">
            {next ? <T ko={next.ko} uz={next.uz} /> : <T ko="이제 줄임말로" uz="Endi qisqartirish usullariga" />} →
          </Link>
        </>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2">
          {picks.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="block h-full rounded-xl border border-line px-4 py-2 hover:border-accent">
                <span className="block font-bold"><T ko={p.ko} uz={p.uz} /></span>
                <span lang="ko" className="text-sm text-ink-2">{p.sample}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
