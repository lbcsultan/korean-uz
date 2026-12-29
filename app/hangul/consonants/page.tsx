import { ConsonantCards } from "@/components/JamoCards";
import { LatinTable } from "@/components/LatinTable";
import { Say } from "@/components/Say";
import { Done } from "@/components/Path";
import { T, U } from "@/components/T";
import { Title } from "@/components/ui";
import { YouTubeLink } from "@/components/YouTubeLink";
import { PATH } from "@/content/menu";
import { GANADA, GANADA_SONG } from "@/content/songs";
import { join } from "@/lib/hangul";

export const metadata = { title: "Undoshlar" };

const withA = (cho: string) => join({ cho, jung: "ㅏ", jong: "" });
/** 여린 소리, 숨이 센 소리, 목을 조이는 소리 */
const TRIOS = [["ㄱ", "ㅋ", "ㄲ"], ["ㄷ", "ㅌ", "ㄸ"], ["ㅂ", "ㅍ", "ㅃ"], ["ㅈ", "ㅊ", "ㅉ"], ["ㅅ", "", "ㅆ"]];

export default function Page() {
  return (
    <div className="space-y-4">
      <Title ko="자음" uz="Undoshlar" back="/hangul/" />
      <p><U t="Undosh alohida oʻqilmaydi, shuning uchun hammasini {ㅏ} (a) bilan tinglaymiz." /></p>
      <ConsonantCards />
      <section className="space-y-2 rounded-2xl border border-line bg-card p-4">
        <h2 className="text-lg font-bold"><T ko="가나다 노래" uz="“Ganada” qoʻshigʻi" /></h2>
        <p><U t="Koreys bolalari 14 ta undoshni qoʻshiq bilan yodlaydi. Lugʻatda soʻzlar ham shu tartibda turadi." /></p>
        {GANADA.map((line) => (
          <div key={line} className="grid grid-cols-7">
            {[...line].map((ch) => <Say key={ch} text={ch} className="h-11 rounded-lg text-xl font-bold hover:bg-accent-soft"><span lang="ko">{ch}</span></Say>)}
          </div>
        ))}
        <YouTubeLink id={GANADA_SONG} ko="가나다 노래" uz="“Ganada” qoʻshigʻi" cover={GANADA[0]} />
      </section>
      <section>
        <h2 className="mb-2 text-lg font-bold"><T ko="세 가지 소리 비교" uz="Uch xil tovushni taqqoslang" /></h2>
        <p className="mb-2"><U t="Koreys tilida “g, k, qattiq k” kabi uch xil tovush bor. Kaftingizni ogʻzingiz oldiga tutib, nafasni sezing." /></p>
        <table className="w-full table-fixed rounded-2xl border border-line bg-card text-center">
          <thead className="text-sm text-ink-3"><tr><th className="py-2 font-normal"><U t="Kuchsiz nafas" /></th><th className="font-normal"><U t="Kuchli nafas" /></th><th className="font-normal"><U t="Nafassiz, qattiq" /></th></tr></thead>
          <tbody>
            {TRIOS.map((t) => (
              <tr key={t[0]} className="border-t border-line">
                {t.map((c, i) => <td key={i} className="p-1">{c && <Say text={withA(c)} className="h-12 w-full rounded-lg text-2xl font-bold"><span lang="ko">{withA(c)}</span></Say>}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <LatinTable />
      <Done path={PATH} at="/hangul/consonants/" />
    </div>
  );
}
