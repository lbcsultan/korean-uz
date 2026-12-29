"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { setLang, useLang } from "@/lib/lang";
import { T } from "./T";

export function LangToggle() {
  const lang = useLang();
  return (
    <div role="group" aria-label="메뉴 언어 / Menyu tili" className="grid grid-cols-2 rounded-full border border-line bg-paper p-0.5">
      {(["uz", "ko"] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l === "ko" ? "ko" : "uz"}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`min-h-10 rounded-full px-2.5 text-center text-sm ${lang === l ? "bg-accent font-bold text-on-accent" : "text-ink-2"}`}
        >
          {l === "ko" ? "한국어" : "Oʻzbek"}
        </button>
      ))}
    </div>
  );
}

const FLAGS = [{ file: "kr.svg", width: 36 }, { file: "uz.svg", width: 48 }];

/** 앱 이름. 로고처럼 바탕색을 넣고 두 나라의 국기를 나란히 둔다. 고유한 이름이므로 메뉴 언어를 바꾸어도 그대로 둔다. */
export const Brand = () => (
  <span lang="ko" className="block rounded-xl bg-accent px-3 py-2 text-center leading-tight whitespace-nowrap text-on-accent">
    <span className="mb-1.5 flex justify-center gap-1.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {FLAGS.map((f) => <img key={f.file} src={`/images/flags/${f.file}`} alt="" width={f.width} height={24} className="rounded-xs" />)}
    </span>
    <span className="block text-lg font-bold">한국어 첫걸음</span>
    <span className="block text-sm">우즈벡어로 배우기</span>
  </span>
);

export function Header() {
  return (
    <header className="lg:hidden border-b border-line bg-card">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-2">
        <Link href="/" className="rounded-xl"><Brand /></Link>
        <LangToggle />
      </div>
    </header>
  );
}

/** 단어 찾기와 문장 풀이는 단어가 쌓이면 여기에 더한다 */
const TABS = [
  { href: "/", ko: "홈", uz: "Bosh sahifa" },
  { href: "/review/", ko: "복습", uz: "Takrorlash" },
  { href: "/settings/", ko: "설정", uz: "Sozlamalar" },
];

const isOn = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href.slice(0, -1)));

interface Entry {
  ko: string;
  uz: string;
  href: string;
}

/** 넓은 화면의 왼쪽 메뉴. 지금 있는 단계는 하위 메뉴까지 펼쳐 둔다. */
export function SideNav({ menu }: { menu: (Entry & { items: Entry[] })[] }) {
  const path = usePathname();
  const link = (on: boolean) => `block rounded-lg px-3 ${on ? "bg-accent-soft font-bold text-accent" : "hover:bg-paper"}`;
  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-(--side) flex-col gap-3 overflow-y-auto border-r border-line bg-card p-3 lg:flex">
      <Link href="/" className="rounded-xl"><Brand /></Link>
      <div><LangToggle /></div>
      <nav className="grow">
        <ol className="space-y-0.5">
          {menu.map((s, i) => {
            const open = isOn(path, s.href) || s.items.some((x) => path === x.href);
            return (
              <li key={s.href}>
                <Link href={s.href} aria-current={path === s.href ? "page" : undefined} className={`${link(path === s.href)} py-1.5 font-bold`}><span className="mr-2 text-accent">{i + 1}</span><T ko={s.ko} uz={s.uz} /></Link>
                {open && (
                  <ul className="mb-2 ml-5 border-l border-line pl-1">
                    {s.items.map((x) => <li key={x.href}><Link href={x.href} aria-current={isOn(path, x.href) ? "page" : undefined} className={`${link(isOn(path, x.href))} py-1 text-sm`}><T ko={x.ko} uz={x.uz} /></Link></li>)}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <ul className="border-t border-line pt-2">
        {TABS.slice(1).map((t) => <li key={t.href}><Link href={t.href} aria-current={isOn(path, t.href) ? "page" : undefined} className={`${link(isOn(path, t.href))} py-1.5`}><T ko={t.ko} uz={t.uz} /></Link></li>)}
      </ul>
    </aside>
  );
}

export function BottomNav() {
  const path = usePathname();
  return (
    <nav className="lg:hidden fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto grid h-14 max-w-2xl grid-cols-3">
        {TABS.map((t) => {
          const on = isOn(path, t.href);
          return (
            <Link key={t.href} href={t.href} aria-current={on ? "page" : undefined} className={`flex items-center justify-center text-sm ${on ? "font-bold text-accent" : "text-ink-2"}`}>
              <T ko={t.ko} uz={t.uz} />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
