import Link from "next/link";
import { Both, T } from "./T";

export interface Label {
  ko: string;
  uz: string;
}

export function Title({ ko, uz, back }: Label & { back?: string }) {
  return (
    <div>
      {back && <Link href={back} className="inline-block py-1 text-sm text-accent lg:hidden">← <T ko="뒤로" uz="Orqaga" /></Link>}
      <h1 className="text-2xl font-bold"><Both ko={ko} uz={uz} /></h1>
    </div>
  );
}

/** 목록. 휴대폰에서는 줄을 이어 붙이고 넓은 화면에서는 두 칸으로 나눈다. */
export const LIST = "divide-y divide-line rounded-2xl border border-line bg-card lg:grid lg:grid-cols-2 lg:gap-2 lg:divide-y-0 lg:border-0 lg:bg-transparent";
export const LIST_ITEM = "lg:rounded-2xl lg:border lg:border-line lg:bg-card";

/** 하위 메뉴. 주소가 없는 것은 아직 준비 중인 메뉴다. */
export function MenuList({ items }: { items: (Label & { href?: string; sample: string })[] }) {
  return (
    <ol className={LIST}>
      {items.map((m, i) => {
        const row = (
          <>
            <span className={`w-6 shrink-0 text-center font-bold ${m.href ? "text-accent" : "text-ink-3"}`}>{i + 1}</span>
            <span className="grow">
              <span className="block text-lg font-bold"><Both ko={m.ko} uz={m.uz} /></span>
              <span lang="ko" className="text-sm text-ink-2">{m.sample}</span>
            </span>
            {!m.href && <span className="shrink-0 rounded-full border border-line px-2.5 text-xs text-ink-3"><T ko="준비 중" uz="Tez orada" /></span>}
          </>
        );
        return (
          <li key={m.ko} className={LIST_ITEM}>
            {m.href ? <Link href={m.href} className="flex items-center gap-3 px-4 py-3">{row}</Link> : <div className="flex items-center gap-3 px-4 py-3">{row}</div>}
          </li>
        );
      })}
    </ol>
  );
}
