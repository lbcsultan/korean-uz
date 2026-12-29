import { Done } from "@/components/Path";
import { U } from "@/components/T";
import { Title } from "@/components/ui";
import { WordGrid } from "@/components/WordGrid";
import { pathFrom } from "@/content/menu";
import { SHORT_GROUPS } from "@/content/short";

export const metadata = { title: "Qisqartirish usullari" };

export default function Page() {
  return (
    <div className="space-y-4">
      <Title ko="줄임말의 원리" uz="Qisqartirish usullari" back="/words/" />
      <p><U t="Koreyslar uzun soʻzlarni koʻp qisqartiradi. Usulini bilsangiz, yangi qisqartmani ham topa olasiz. Soʻzni bosib, toʻliq shaklini koʻring." /></p>
      <WordGrid groups={SHORT_GROUPS} />
      <Done path={pathFrom("/words/short/")} at="/words/short/" />
    </div>
  );
}
