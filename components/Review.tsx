"use client";

import Link from "next/link";
import { useProgress } from "@/lib/progress";
import { U } from "./T";
import { LIST, LIST_ITEM } from "./ui";

export function Review({ items }: { items: { id: string; ko: string; uz: string; href: string }[] }) {
  const progress = useProgress();
  const again = items.filter((it) => progress[it.id] === "again");
  if (!again.length) return <p className="text-ink-2"><U t="Hozircha takrorlaydigan soʻz yoʻq. Oʻrganayotganda “Yana mashq” tugmasini bossangiz, soʻz shu yerda paydo boʻladi." /></p>;
  return (
    <ul className={LIST}>
      {again.map((it) => (
        <li key={it.id} className={LIST_ITEM}>
          <Link href={it.href} className="block px-4 py-3">
            <span lang="ko" className="block text-xl font-bold">{it.ko}</span>
            <span className="text-sm text-ink-2"><U t={it.uz} /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
