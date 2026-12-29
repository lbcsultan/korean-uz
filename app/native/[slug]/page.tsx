import { Done } from "@/components/Path";
import { Title } from "@/components/ui";
import { WordGrid } from "@/components/WordGrid";
import { item, pathFrom } from "@/content/menu";
import { NATIVE, nativeDeck } from "@/content/native";

const BASE = "/native/";
interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => NATIVE.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => ({ title: item(`${BASE}${(await params).slug}/`).uz });

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const href = `${BASE}${slug}/`;
  const { ko, uz } = item(href);
  return (
    <div className="space-y-4">
      <Title ko={ko} uz={uz} back={BASE} />
      <WordGrid groups={[{ ko: "", uz: "", list: nativeDeck(slug).list }]} />
      <Done path={pathFrom(href)} at={href} />
    </div>
  );
}
