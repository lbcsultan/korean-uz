import { SyllableTable } from "@/components/SyllableTable";
import { Done } from "@/components/Path";
import { U } from "@/components/T";
import { Title } from "@/components/ui";
import { PATH } from "@/content/menu";

export const metadata = { title: "Patchimli boʻgʻinlar jadvali" };

export default function Page() {
  return (
    <div className="space-y-3">
      <Title ko="받침 가갸거겨 표" uz="Patchimli boʻgʻinlar jadvali" back="/hangul/" />
      <p><U t="Patchim boʻgʻinning eng pastiga yoziladi. Yozilishi koʻp xil, lekin tovushi faqat yettita. Bittasini tanlab mashq qiling." /></p>
      <Done path={PATH} at="/hangul/batchim/" />
      <SyllableTable withFinal />
    </div>
  );
}
