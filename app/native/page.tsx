import { SectionPage } from "@/components/Section";
import { section } from "@/content/menu";

const HREF = "/native/";
export const metadata = { title: section(HREF).uz };

export default function Page() {
  return <SectionPage href={HREF} />;
}
