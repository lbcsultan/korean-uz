import { LessonPage } from "@/components/Lesson";
import { LESSONS } from "@/content/lessons";
import { item } from "@/content/menu";

const BASE = "sentences";
interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => LESSONS[BASE].map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => ({ title: item(`/${BASE}/${(await params).slug}/`).uz });

export default async function Page({ params }: Props) {
  return <LessonPage base={BASE} slug={(await params).slug} />;
}
