import { VowelCards } from "@/components/JamoCards";
import { Done } from "@/components/Path";
import { U } from "@/components/T";
import { Title } from "@/components/ui";
import { PATH } from "@/content/menu";

export const metadata = { title: "Unlilar" };

export default function Page() {
  return (
    <div className="space-y-4">
      <Title ko="모음" uz="Unlilar" back="/hangul/" />
      <p><U t="Harfni bossangiz, ovozi eshitiladi. Rasm ogʻizning old tomondan koʻrinishi, oʻq esa ogʻiz shaklining oʻzgarishini bildiradi." /></p>
      <p className="rounded-xl bg-accent-soft px-4 py-3"><U t="Ikki juftlikka alohida eʼtibor bering: {ㅓ} va {ㅗ}, {ㅡ} va {ㅜ}. Ularni ketma-ket bosib, farqini tinglang." /></p>
      <VowelCards />
      <Done path={PATH} at="/hangul/vowels/" />
    </div>
  );
}
