import Link from "next/link";
import { Done } from "@/components/Path";
import { NoVoice, Say } from "@/components/Say";
import { T, U } from "@/components/T";
import { Title } from "@/components/ui";
import { PATH } from "@/content/menu";
import { BY_FINAL, ENDINGS, HONOR_WORDS, LEVELS, ORDER, PARTICLES, VERBS } from "@/content/structure";

export const metadata = { title: "Koreys tilining tuzilishi" };

const card = "rounded-2xl border border-line bg-card p-4";
/** 문장 조각의 색. 우즈벡어와 한국어에서 같은 일을 하는 조각은 같은 색이다. */
const COLORS = ["text-cho", "text-jong", "text-jung", "text-accent"];
const korean = "rounded-lg px-1 text-left text-xl font-bold hover:bg-accent-soft";

export default function Page() {
  return (
    <div className="space-y-8">
      <Title ko="한국어의 짜임" uz="Koreys tilining tuzilishi" back="/hangul/" />
      <NoVoice />

      <section className="space-y-3">
        <H ko="어순" uz="Soʻz tartibi" />
        <p><U t="Yaxshi xabar: koreys tilida ham feʼl gap oxirida keladi. Oʻzbekcha tartibda oʻylasangiz, koʻp gaplar toʻgʻri chiqadi." /></p>
        <div className={`${card} grid grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] gap-2 text-center`}>
          {ORDER.map((x, i) => (
            <div key={x.ko}>
              <span className={`block text-lg font-bold ${COLORS[i]}`}><U t={x.uz} /></span>
              <Say text={x.ko} className={`rounded-lg px-1 text-2xl font-bold ${COLORS[i]}`}><span lang="ko">{x.ko}</span></Say>
              <span className="block text-sm text-ink-3"><U t={x.role} />?</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <H ko="조사" uz="Otga qoʻshiladigan qoʻshimchalar" />
        <p><U t="Oʻzbekcha -ni, -ga, -da, -dan kabi qoʻshimchalar koreys tilida ham otdan keyin keladi. Baʼzi oʻzbekcha qoʻshimchaga koreys tilida ikki-uch xil javob bor." /></p>
        <ul className="grid gap-2 lg:grid-cols-2">
          {PARTICLES.map((p) => (
            <li key={p.uz + p.ko + p.exKo} className={card}>
              <p className="flex items-baseline gap-2 text-lg font-bold">
                <span className="text-ink-2">{p.uz || <U t="(oʻzbek tilida yoʻq)" />}</span>→<span lang="ko" className="whitespace-nowrap text-2xl text-jung">{p.ko}</span>
              </p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-3"><U t={p.exUz} /><Say text={p.exKo} className={korean}><Marked text={p.exKo} mark={p.mark} /></Say></p>
              <p className="text-sm text-ink-2"><U t={p.note} /></p>
            </li>
          ))}
        </ul>
        <div className={card}>
          <h3 className="font-bold"><U t="Nega ikki xil: {이/가, 은/는, 을/를}?" /></h3>
          <p><U t="Oldidagi soʻzda patchim bor-yoʻqligiga qarab tanlanadi." /></p>
          <table className="mt-2 w-full text-center">
            <thead className="text-sm text-ink-3"><tr><th /><th className="font-normal"><U t="patchim bor" /></th><th className="font-normal"><U t="patchim yoʻq" /></th></tr></thead>
            <tbody lang="ko" className="text-lg">
              {BY_FINAL.map((x) => <tr key={x.ko} className="border-t border-line"><th className="py-1.5 whitespace-nowrap">{x.ko}</th><td>{x.closed}</td><td>{x.open}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <H ko="어미" uz="Feʼl qoʻshimchalari" />
        <p><U t="Lugʻatda feʼl {다} bilan tugaydi. {다} olib tashlanadi va oʻrniga qoʻshimcha qoʻyiladi. Zamon va munosabat shu qoʻshimcha bilan bildiriladi." /></p>
        <div className={`${card} overflow-x-auto`}>
          <table className="w-full text-center">
            <thead><tr><th />{VERBS.map((v) => <th key={v} lang="ko" className="pb-1 text-xl">{v}</th>)}</tr></thead>
            <tbody>
              {ENDINGS.map((e) => (
                <tr key={e.ko} className="border-t border-line">
                  <th className="py-1.5 pr-1 text-left text-sm font-normal text-ink-2"><U t={e.uz} /></th>
                  {e.forms.map((f) => <td key={f}><Say text={f} className="rounded-lg px-0.5 font-bold hover:bg-accent-soft sm:text-lg"><span lang="ko">{f}</span></Say></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="rounded-xl bg-accent-soft px-4 py-3"><U t="Oʻzbek tilidan osonroq joyi: feʼl shaxsga qarab oʻzgarmaydi. {저는 가요} — men boraman, {친구가 가요} — doʻstim boradi." /></p>
      </section>

      <section className="space-y-3">
        <H ko="존댓말" uz="Hurmat bilan gapirish" />
        <p><U t="Oʻzbek tilida “sen” va “siz” bor. Koreys tilida ham shunday, lekin farq feʼlning oxirida koʻrinadi. Quyidagi toʻrtta gapning maʼnosi bir xil: “Ovqatlandingizmi?”" /></p>
        <ol className="space-y-2">
          {LEVELS.map((l) => (
            <li key={l.ko} className={`${card} py-3`}>
              <p className="text-sm text-ink-2"><U t={l.who} /> · <span lang="ko">{l.name}</span></p>
              <Say text={l.ko} className={korean}><span lang="ko">{l.ko}</span></Say>
            </li>
          ))}
        </ol>
        <p><U t="Yangi tanishgan odamga {-요} bilan gapiring. Shunda xato qilmaysiz." /></p>
        <div className={card}>
          <h3 className="font-bold"><U t="Baʼzi soʻzlarning alohida hurmat shakli bor" /></h3>
          <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
            {HONOR_WORDS.map((w) => (
              <li key={w.plain} className="flex items-baseline gap-2 border-t border-line py-1.5">
                <span lang="ko" className="text-lg">{w.plain} → <b className="text-accent">{w.high}</b></span><span className="text-sm text-ink-2"><U t={w.uz} /></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Done path={PATH} at="/hangul/structure/" />
      <p className="text-center"><Link href="/grammar/" className="font-bold text-accent underline"><T ko="조사와 어미 더 보기" uz="Qoʻshimchalar boʻlimiga oʻtish" /></Link></p>
    </div>
  );
}

function H({ ko, uz }: { ko: string; uz: string }) {
  return <h2 className="text-xl font-bold"><T ko={ko} uz={uz} /></h2>;
}

/** 예문에서 조사만 색으로 보인다 */
function Marked({ text, mark }: { text: string; mark: string }) {
  const at = text.indexOf(mark, 1);
  return <span lang="ko">{text.slice(0, at)}<span className="text-jung">{mark}</span>{text.slice(at + mark.length)}</span>;
}
