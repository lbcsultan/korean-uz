import { WordGrid } from "@/components/WordGrid";
import { Done } from "@/components/Path";
import { U } from "@/components/T";
import { Title } from "@/components/ui";
import { PATH } from "@/content/menu";
import { START_WORDS } from "@/content/start-words";

export const metadata = { title: "Oʻqib koʻramiz" };

export default function Page() {
  return (
    <div className="space-y-4">
      <Title ko="읽어 보기" uz="Oʻqib koʻramiz" back="/hangul/" />
      <p><U t="Avval oʻzingiz oʻqing, keyin soʻzni bosing. Soʻz avval boʻgʻinlab sekin, keyin tez oʻqiladi." /></p>
      <WordGrid
        groups={[
          { ko: "받침 없는 단어", uz: "Patchimsiz soʻzlar", list: START_WORDS.open },
          { ko: "받침 있는 단어", uz: "Patchimli soʻzlar", list: START_WORDS.closed },
        ]}
      />
      <Done path={PATH} at="/hangul/read/" />
    </div>
  );
}
