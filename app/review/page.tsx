import { Review } from "@/components/Review";
import { Title } from "@/components/ui";
import { LESSON_WORDS } from "@/content/lessons";
import { NATIVE } from "@/content/native";
import { SHORT_GROUPS } from "@/content/short";
import { START_WORDS } from "@/content/start-words";

export const metadata = { title: "Takrorlash" };

export default function Page() {
  return (
    <div className="space-y-4">
      <Title ko="복습" uz="Takrorlash" />
      <Review
        items={[
          ...[...START_WORDS.open, ...START_WORDS.closed].map(({ id, ko, uz }) => ({ id, ko, uz, href: `/hangul/read/#${ko}` })),
          ...SHORT_GROUPS.flatMap((g) => g.list).map(({ id, ko, uz }) => ({ id, ko, uz, href: `/words/short/#${ko}` })),
          ...NATIVE.flatMap((d) => d.list.map(({ id, ko, uz }) => ({ id, ko, uz, href: `/native/${d.slug}/#${ko}` }))),
          ...LESSON_WORDS,
        ]}
      />
    </div>
  );
}
