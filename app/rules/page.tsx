import { Done } from "@/components/Path";
import { Both, U } from "@/components/T";
import { Title } from "@/components/ui";
import { PATH } from "@/content/menu";
import { JONG_TIP } from "@/content/jamo";
import { RULES } from "@/content/rules";
import { pronounce } from "@/lib/pronounce";

export const metadata = { title: "Talaffuz qoidalari" };

export default function Page() {
  return (
    <div className="space-y-6">
      <Title ko="발음 규칙" uz="Talaffuz qoidalari" back="/hangul/" />
      <section>
        <h2 className="mb-2 text-lg font-bold"><U t="Yetti xil patchim" /></h2>
        <dl className="divide-y divide-line rounded-2xl border border-line bg-card px-4">
          {Object.entries(JONG_TIP).map(([jamo, tip]) => (
            <div key={jamo} className="flex items-center gap-4 py-2">
              <dt lang="ko" className="w-8 shrink-0 text-2xl font-bold text-jong">{jamo}</dt>
              <dd><U t={tip} /></dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2 className="mb-2 text-lg font-bold"><U t="Qoʻshib oʻqiganda oʻzgarish" /></h2>
        <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
        {Object.values(RULES).filter((r) => r.examples.length).map((r) => (
          <div key={r.ko} className="rounded-2xl border border-line bg-card p-4">
            <h3 className="font-bold"><Both ko={r.ko} uz={r.name} /></h3>
            <p><U t={r.text} /></p>
            <ul lang="ko" className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-lg">
              {r.examples.map((e) => <li key={e}>{e} <b className="text-accent">[{pronounce(e).sound}]</b></li>)}
            </ul>
          </div>
        ))}
        </div>
      </section>
      <Done path={PATH} at="/rules/" />
    </div>
  );
}
