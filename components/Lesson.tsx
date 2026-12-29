import { LESSONS, wordId } from "@/content/lessons";
import { item, pathFrom } from "@/content/menu";
import { Done } from "./Path";
import { Quiz } from "./Quiz";
import { NoVoice, Say } from "./Say";
import { Both, T, U } from "./T";
import { Title } from "./ui";
import { WordGrid } from "./WordGrid";

/** 단원의 화면: 소개, 단어, 설명과 예문, 골라 맞히기 */
export function LessonPage({ base, slug }: { base: string; slug: string }) {
  const lesson = LESSONS[base].find((x) => x.slug === slug)!;
  const href = `/${base}/${slug}/`;
  const { ko, uz } = item(href);
  return (
    <div className="space-y-5">
      <Title ko={ko} uz={uz} back={`/${base}/`} />
      <p><U t={lesson.intro[0]} note={lesson.intro[1]} /></p>
      {lesson.words ? (
        <WordGrid groups={lesson.words.map((g) => ({ ko: g.head, uz: g.uz, text: g.text?.[0], textKo: g.text?.[1], list: g.list.map((w) => ({ ...w, id: wordId(base, slug, w.ko) })) }))} />
      ) : <NoVoice />}
      {lesson.points.map((p) => (
        <section key={p.head} className="space-y-2 rounded-2xl border border-line bg-card p-4">
          <h2 className="text-xl font-bold">{p.uz ? <Both ko={p.head} uz={p.uz} /> : <span lang="ko" className="text-accent">{p.head}</span>}</h2>
          {p.text && <p><U t={p.text[0]} note={p.text[1]} /></p>}
          {p.ex.length > 0 && <ul className="divide-y divide-line">
            {p.ex.map(([exKo, exUz]) => (
              <li key={exKo}>
                <Say text={exKo.split(/ [→=] /).at(-1)!} className="flex min-h-12 w-full items-center gap-3 rounded-lg px-1 py-2 text-left">
                  <span aria-hidden className="shrink-0">🔊</span>
                  <span>
                    <b lang="ko" className="block text-lg">{exKo}</b>
                    <span className="text-sm text-ink-2"><U t={exUz} /></span>
                  </span>
                </Say>
              </li>
            ))}
          </ul>}
        </section>
      ))}
      <Quiz list={lesson.quiz} />
      {lesson.links && (
        <section className="space-y-1">
          <h2 className="font-bold"><T ko="더 볼 곳" uz="Rasmiy manbalar" /></h2>
          <ul className="space-y-1">
            {lesson.links.map(([name, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer" lang="ko" className="inline-block py-1 text-accent underline">{name}</a></li>)}
          </ul>
          <p className="text-sm text-ink-2"><U t="Qoidalar oʻzgarishi mumkin. Muhim ishdan oldin rasmiy manbani tekshiring. Tekshirilgan: 2026-12." /></p>
        </section>
      )}
      <Done path={pathFrom(href)} at={href} />
    </div>
  );
}
