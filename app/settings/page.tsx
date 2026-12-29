import { Install } from "@/components/Install";
import { LangToggle } from "@/components/Nav";
import { NotesToggle, ScriptToggle } from "@/components/ScriptToggle";
import { T, U } from "@/components/T";
import { Title } from "@/components/ui";
import { VoiceTest } from "@/components/VoiceTest";

export const metadata = { title: "Sozlamalar" };

export default function Page() {
  return (
    <div className="space-y-6">
      <Title ko="설정" uz="Sozlamalar" />
      <section className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold"><T ko="메뉴 언어" uz="Menyu tili" /></h2>
        <LangToggle />
      </section>
      <section className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold"><T ko="우즈벡어 표기" uz="Oʻzbek yozuvi" /></h2>
          <ScriptToggle />
        </div>
        <p className="text-sm text-ink-2"><U t="Hozirgi yoki yangi lotin alifbosini tanlang. Tushuntirishlar tanlangan yozuvda koʻrinadi." /></p>
      </section>
      <section className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 lang="ko" className="text-lg font-bold">우즈벡어 설명에 한국어 뜻 함께 보기</h2>
          <NotesToggle />
        </div>
        <p lang="ko" className="text-sm text-ink-2">앱을 만드는 동안 내용을 확인하기 위한 기능입니다. 완성되면 없앱니다.</p>
      </section>
      <section id="install" className="scroll-mt-4 space-y-3">
        <h2 className="text-lg font-bold"><T ko="앱으로 설치" uz="Ilova qilib oʻrnatish" /></h2>
        <Install />
      </section>
      <section className="space-y-3">
        <h2 className="text-lg font-bold"><T ko="발음 시험" uz="Koreyscha ovozni tekshirish" /></h2>
        <VoiceTest />
      </section>
    </div>
  );
}
