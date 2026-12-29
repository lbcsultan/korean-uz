import { section } from "@/content/menu";
import { U } from "./T";
import { MenuList, Title } from "./ui";

/** 메뉴 하나의 첫 화면: 소개와 하위 메뉴 */
export function SectionPage({ href }: { href: string }) {
  const s = section(href);
  return (
    <div className="space-y-4">
      <Title ko={s.ko} uz={s.uz} back="/" />
      <p><U t={s.about} /></p>
      <MenuList items={s.items} />
    </div>
  );
}
