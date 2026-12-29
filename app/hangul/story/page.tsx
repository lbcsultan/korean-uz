import { Done } from "@/components/Path";
import { Nature, OldVowel, OrganPicture, Strokes } from "@/components/StoryPictures";
import { T, U } from "@/components/T";
import { Title } from "@/components/ui";
import { PATH } from "@/content/menu";
import { FIVE_SOUNDS, PHOTOS, type Photo, PREFACE, SOURCES, TIMELINE } from "@/content/story";

export const metadata = { title: "Hangul tarixi" };

const card = "rounded-2xl border border-line bg-card p-4";

export default function Page() {
  return (
    <div className="space-y-8">
      <Title ko="한글 이야기" uz="Hangul tarixi" back="/hangul/" />

      <section className="space-y-3">
        <H ko="왜 만들었을까" uz="Nega yangi yozuv kerak boʻldi?" />
        <p><U t="Ilgari koreyslar koreyscha gapirar, lekin xitoy ieroglifi bilan yozar edi. Uni oʻrganish qiyin boʻlgani uchun koʻpchilik yoza olmasdi. Podsho Sejong kitobning soʻzboshisida shunday degan:" /></p>
        <blockquote className={`${card} text-lg`}><U t={PREFACE} /></blockquote>
        <Photos at="preface" />
      </section>

      <section className="space-y-3">
        <H ko="걸어온 길" uz="Hangul bosib oʻtgan yoʻl" />
        <ol className="ml-2 border-l-2 border-line">
          {TIMELINE.map((t) => (
            <li key={t.year} className="relative pb-4 pl-5 last:pb-0">
              <span className="absolute -left-[7px] top-2 size-3 rounded-full bg-accent" />
              <b className="text-lg text-accent">{t.year}</b>
              <p><U t={t.text} /></p>
            </li>
          ))}
        </ol>
        <Photos at="history" />
        <p><U t="{한글} nomi 20-asr boshidan ishlatila boshlagan." /></p>
      </section>

      <section className="space-y-3">
        <H ko="자음: 소리 나는 곳을 본떴다" uz="Undoshlar: tovush chiqadigan joy shakli" />
        <p><U t="Sejong beshta asosiy harfni til, lab, tish va tomoq shakliga qarab yaratgan. Tovush kuchaysa, harfga yana bitta chiziq qoʻshiladi:" /></p>
        <Photos at="consonants" />
        <ul className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
          {FIVE_SOUNDS.map((s) => (
            <li key={s.name} className={card}>
              <div className="flex items-center gap-4">
                <div className="w-36 shrink-0"><OrganPicture letter={s.base} label={s.base} /></div>
                <div>
                  <h3 className="text-xl font-bold"><U t={s.name} /></h3>
                  <p className="text-ink-2"><U t={s.uz} /></p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-2 border-t border-line pt-3">
                {s.steps.map((l, i) => (
                  <span key={l} className="flex items-center gap-1">
                    {i > 0 && <span className="text-ink-3">→</span>}
                    <Strokes letter={l} />
                  </span>
                ))}
                {s.odd && (
                  <span className="ml-auto flex items-center gap-1 rounded-xl border border-dashed border-line px-2">
                    <Strokes letter={s.odd.letter} className="size-10" />
                    <span className="max-w-28 text-xs text-ink-2"><U t={s.odd.uz} /></span>
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p><U t="Qattiq undoshlar {ㄲ ㄸ ㅃ ㅆ ㅉ} da chiziq qoʻshilmaydi, bitta harf ikki marta yonma-yon yoziladi." /></p>
      </section>

      <section className="space-y-3">
        <H ko="모음: 하늘, 땅, 사람" uz="Unlilar: osmon, yer va inson" />
        <div className="grid grid-cols-3 gap-2 text-center">
          {([["sky", "ㆍ", "Osmon: yumaloq"], ["earth", "ㅡ", "Yer: yassi"], ["human", "ㅣ", "Inson: tik turadi"]] as const).map(([k, l, text]) => (
            <div key={k} className="rounded-2xl border border-line bg-card p-2">
              <Nature kind={k} />
              <OldVowel letter={l} className="mx-auto size-14" />
              <p className="text-sm"><U t={text} /></p>
            </div>
          ))}
        </div>
        <p><U t="Nuqta (osmon) yotiq chiziq (yer) yoki tik chiziq (inson) yoniga qoʻyilsa, boshqa unlilar hosil boʻladi. Keyinchalik nuqta kalta chiziqqa aylangan. Ikki nuqta oldiga “y” qoʻshilishini bildiradi." /></p>
        <div className="grid grid-cols-4 gap-2">
          {[..."ㅗㅏㅜㅓㅛㅑㅠㅕ"].map((v) => (
            <div key={v} className="flex flex-col items-center rounded-xl border border-line bg-card py-2">
              <OldVowel letter={v} className="size-12" />
              <span className="text-sm text-ink-3">↓</span>
              <span lang="ko" className="text-3xl font-bold">{v}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <H ko="28자에서 24자로" uz="28 harfdan 24 harfga" />
        <p><U t="Dastlab 17 undosh va 11 unli, jami 28 harf boʻlgan. {ㆍ ㅿ ㆁ ㆆ} keyinchalik ishlatilmay qoldi. Hozir asosiy harflar 24 ta: 14 undosh va 10 unli." /></p>
      </section>

      <Done path={PATH} at="/hangul/story/" />

      <section className="text-sm text-ink-3">
        <p><T ko="참고한 자료" uz="Manbalar" /></p>
        <ul lang="ko">{SOURCES.map((s) => <li key={s.url}><a href={s.url} className="underline">{s.name}</a></li>)}</ul>
      </section>
    </div>
  );
}

function H({ ko, uz }: { ko: string; uz: string }) {
  return <h2 className="text-xl font-bold"><T ko={ko} uz={uz} /></h2>;
}

function Photos({ at }: { at: Photo["at"] }) {
  return PHOTOS.filter((p) => p.at === at).map((p) => (
    <figure key={p.file}>
      {/* 정적 배포라 이미지 변환 서버가 없다 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/hunminjeongeum/${p.file}`} alt="훈민정음" width={p.width} height={p.height} loading="lazy" className={`mx-auto h-auto rounded-lg border border-line ${p.height > p.width ? "w-3/4 max-w-xs" : "w-full"}`} />
      <figcaption className="mt-2 text-sm text-ink-2"><U t={p.uz} /> <a href={p.url} className="text-ink-3 underline">{p.credit}</a></figcaption>
    </figure>
  ));
}
