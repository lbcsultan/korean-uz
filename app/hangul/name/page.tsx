import { NameWriter } from "@/components/NameWriter";
import { Done } from "@/components/Path";
import { Quiz } from "@/components/Quiz";
import { U } from "@/components/T";
import { Title } from "@/components/ui";
import { WordGrid } from "@/components/WordGrid";
import { PATH } from "@/content/menu";
import { CITIES, NAMES, NAME_QUIZ, NAME_RULES } from "@/content/names";

export const metadata = { title: "Ismim hangulda" };

export default function Page() {
  return (
    <div className="space-y-5">
      <Title ko="내 이름을 한글로" uz="Ismim hangulda" back="/hangul/" />
      <p><U t="Oʻzbekcha ismni hangulda yozish uchun alohida rasmiy qoida yoʻq. Shuning uchun bir ism bir necha xil yozilishi mumkin." /></p>
      <NameWriter />
      <p className="rounded-2xl bg-accent-soft px-4 py-3"><U t="Hujjatingizda (chet ellik ID kartasi, oʻqish yoki ish joyi hujjati) koreyscha ism allaqachon yozilgan boʻlsa, doim oʻshani ishlating. Hamma joyda bir xil yozilishi muhim." /></p>
      <section className="space-y-2 rounded-2xl border border-line bg-card p-4">
        <h2 className="text-lg font-bold"><U t="Qanday yoziladi?" /></h2>
        <ul className="space-y-3">
          {NAME_RULES.map((r) => (
            <li key={r.ex}>
              <U t={r.uz} />
              <b lang="ko" className="block text-accent">{r.ex}</b>
            </li>
          ))}
        </ul>
      </section>
      <WordGrid
        groups={[
          { ko: "이름", uz: "Ismlar", list: NAMES },
          { ko: "우즈베키스탄의 도시", uz: "Oʻzbekiston shaharlari", text: "Shahar nomlarining yozilishi odat boʻlib qolgan, baʼzilari ruscha nomdan olingan: Toshkent → Tashkent → {타슈켄트}. Shuning uchun ularni shundayligicha yodlang.", list: CITIES },
        ]}
      />
      <Quiz list={NAME_QUIZ} />
      <Done path={PATH} at="/hangul/name/" />
    </div>
  );
}
