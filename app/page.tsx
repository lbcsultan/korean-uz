import Link from "next/link";
import { InstallNotice } from "@/components/Install";
import { Start } from "@/components/Path";
import { Both, T } from "@/components/T";
import { GROUPS, MENU, PATH, section } from "@/content/menu";

/** 조금 아는 사람에게 권하는 곳. 내용이 있는 화면만 넣는다. */
const PICKS = [
  section("/hangul/").items.find((x) => x.href === "/hangul/structure/")!,
  section("/words/").items.find((x) => x.href === "/words/short/")!,
  section("/korea/").items[0],
  section("/topik/").items[0],
].map(({ ko, uz, sample, href }) => ({ ko, uz, sample, href: href! }));

export default function Page() {
  return (
    <div data-wide className="space-y-6">
      <h1 className="text-2xl font-bold"><T ko="한글부터 한 걸음씩" uz="Hanguldan boshlab, qadam-baqadam" /></h1>
      <Start path={PATH} picks={PICKS} />
      {GROUPS.map((g) => (
        <section key={g.id} className="space-y-2">
          <h2 className="text-lg font-bold"><Both ko={g.ko} uz={g.uz} /></h2>
          <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {MENU.map((s, i) => s.group === g.id && (
              <li key={s.href}>
                <Link href={s.href} className="block h-full rounded-2xl border border-line bg-card px-4 py-3 hover:border-accent">
                  <span className="block text-lg font-bold"><span className="mr-2 text-accent">{i + 1}</span><Both ko={s.ko} uz={s.uz} /></span>
                  <span lang="ko" className="text-ink-2">{s.sample}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <InstallNotice />
    </div>
  );
}
