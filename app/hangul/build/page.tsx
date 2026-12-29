import { Builder } from "@/components/Builder";
import { NoVoice } from "@/components/Say";
import { Done } from "@/components/Path";
import { U } from "@/components/T";
import { Title } from "@/components/ui";
import { PATH } from "@/content/menu";

export const metadata = { title: "Boʻgʻin yasash" };

export default function Page() {
  return (
    <div className="space-y-4">
      <Title ko="글자 조립" uz="Boʻgʻin yasash" back="/hangul/" />
      <ul className="list-disc space-y-1 pl-5">
        <li><U t="Tik unlilar ({ㅏ ㅓ ㅣ}) undoshning oʻng tomoniga yoziladi: {가}" /></li>
        <li><U t="Yotiq unlilar ({ㅗ ㅜ ㅡ}) undoshning ostiga yoziladi: {고}" /></li>
        <li><U t="Boʻgʻin oxiridagi undosh “patchim” deyiladi va eng pastga yoziladi: {각, 곡}" /></li>
        <li><U t="Boʻgʻin unli bilan boshlansa, oldiga oʻqilmaydigan {ㅇ} qoʻyiladi: {아}" /></li>
      </ul>
      <NoVoice />
      <Builder />
      <Done path={PATH} at="/hangul/build/" />
    </div>
  );
}
