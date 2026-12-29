import { BlockPicture } from "@/components/Pictures";
import { U } from "@/components/T";
import { MenuList, Title } from "@/components/ui";
import { section } from "@/content/menu";

export const metadata = { title: "Hangul bilan tanishuv" };

export default function Page() {
  return (
    <div className="space-y-4">
      <Title ko="한글 안내" uz="Hangul bilan tanishuv" back="/" />
      <section className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-card p-4 sm:flex-nowrap">
        <span className="shrink-0"><BlockPicture cho="ㅎ" jung="ㅏ" jong="ㄴ" layout="right" /></span>
        <div className="space-y-1">
          <p className="text-lg font-bold"><U t="Hangul — harflardan tuzilgan yozuv. Uni tez oʻrganish mumkin." /></p>
          <p><b className="text-cho">ㅎ h</b> + <b className="text-jung">ㅏ a</b> + <b className="text-jong">ㄴ n</b> = <b lang="ko">한</b> han</p>
          <p className="text-sm text-ink-2"><U t="Oʻzbek harflari kabi har bir belgi bitta tovushni bildiradi. Farqi shuki, ikki-toʻrt harf bitta katakka yigʻilib, bir boʻgʻin boʻladi." /></p>
        </div>
      </section>
      <MenuList items={section("/hangul/").items} />
    </div>
  );
}
