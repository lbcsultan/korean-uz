import { LATIN } from "@/content/latin";
import { Say } from "./Say";
import { T, U } from "./T";

/** 로마자와 한글 대응표. 보기 낱말을 누르면 읽어 준다. */
export function LatinTable() {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold"><T ko="알파벳과 한글" uz="Lotin harflari va hangul" /></h2>
      <p><U t="Lotin harfiga eng yaqin hangul harfini toping. Ismingizni hangulda yozishga ham yordam beradi. Soʻzni bosib tinglang." /></p>
      <p className="flex flex-wrap gap-x-4 text-sm">
        <span><b className="text-cho">■</b> <T ko="자음" uz="Undosh" /></span>
        <span><b className="text-jung">■</b> <T ko="모음" uz="Unli" /></span>
        <span><b>≈</b> <U t="koreys tilida bunday tovush yoʻq, eng yaqin harf" /></span>
      </p>
      {LATIN.map((g) => (
        <div key={g.ko}>
          <h3 className="mb-1 font-bold"><T ko={g.ko} uz={g.uz} /></h3>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {g.list.map((x) => (
              <li key={x.letter} className="bg-card px-3 py-2">
                <p className="flex items-baseline justify-between gap-1">
                  <span className="whitespace-nowrap text-lg font-bold"><U t={x.letter} /></span>
                  <span className={`whitespace-nowrap text-xl font-bold ${x.vowel ? "text-jung" : "text-cho"}`}>{x.near && <span className="text-ink-3">≈ </span>}<span lang="ko">{x.ko.join(" ")}</span></span>
                </p>
                <Say text={x.ex} className="min-h-11 w-full rounded-lg text-left hover:bg-accent-soft"><b lang="ko">{x.ex}</b> <span className="text-sm text-ink-2"><U t={x.uz} /></span></Say>
              </li>
            ))}
            <Blank n={g.list.length} />
          </ul>
        </div>
      ))}
      <ul className="list-disc space-y-1 pl-5 text-sm text-ink-2">
        <li><U t="Harfma-harf emas, eshitilishiga qarab yozing. Undosh yolgʻiz qolsa, {ㅡ} qoʻshiladi: drama → {드라마}." /></li>
        <li><U t="{ㅅ} dan keyin {ㅣ, ㅑ, ㅠ} kelsa, “sh” ga yaqin eshitiladi: {시, 샤, 슈}." /></li>
        <li><U t="{ㅓ, ㅡ} va qattiq undoshlar {ㄲ, ㄸ, ㅃ, ㅆ, ㅉ} uchun lotin alifbosida alohida harf yoʻq." /></li>
      </ul>
    </section>
  );
}

/** 마지막 줄의 빈칸을 칸과 같은 색으로 채운다 */
function Blank({ n }: { n: number }) {
  return (
    <>
      {n % 2 > 0 && <li aria-hidden className="bg-card sm:hidden" />}
      {Array.from({ length: (3 - (n % 3)) % 3 }, (_, i) => <li key={i} aria-hidden className="hidden bg-card sm:block" />)}
    </>
  );
}
