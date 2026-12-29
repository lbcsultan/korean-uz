import { SectionPage } from "@/components/Section";
import { section } from "@/content/menu";

const HREF = "/topik/";
export const metadata = { title: section(HREF).uz };

export default function Page() {
  return <SectionPage href={HREF} />;
}
