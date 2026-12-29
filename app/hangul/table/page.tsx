import { SyllableTable } from "@/components/SyllableTable";
import { Done } from "@/components/Path";
import { U } from "@/components/T";
import { Title } from "@/components/ui";
import { PATH } from "@/content/menu";

export const metadata = { title: "Boʻgʻinlar jadvali" };

export default function Page() {
  return (
    <div className="space-y-3">
      <Title ko="가갸거겨 표" uz="Boʻgʻinlar jadvali" back="/hangul/" />
      <p><U t="Har qatorda undosh bir xil, har ustunda unli bir xil. Avval bir qatorni tinglab, orqasidan takrorlang." /></p>
      <Done path={PATH} at="/hangul/table/" />
      <SyllableTable />
    </div>
  );
}
