import { T } from "./T";

/** 유튜브 링크. 미리보기 그림은 유튜브에서 받아 오고, 못 받으면 글자를 대신 보인다. */
export function YouTubeLink({ id, ko, uz, cover }: { id: string; ko: string; uz: string; cover: string }) {
  return (
    <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer" className="block max-w-md overflow-hidden rounded-xl border border-line bg-paper hover:border-accent">
      <span className="relative flex aspect-video items-center justify-center overflow-hidden bg-neutral-800">
        <span lang="ko" aria-hidden className="pb-28 text-3xl font-bold text-white">{cover}</span>
        {/* 그림을 못 받아도 깨진 그림 표시가 나오지 않게 배경으로 넣는다 */}
        <span className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)` }} />
        <svg viewBox="0 0 68 48" aria-hidden className="absolute w-17">
          <rect width="68" height="48" rx="12" fill="#f00" />
          <path d="M27 14v20l18-10z" fill="#fff" />
        </svg>
      </span>
      <span className="block px-4 py-3">
        <span className="block font-bold"><T ko={ko} uz={uz} /></span>
        <span className="text-sm text-ink-2">YouTube · youtube.com</span>
      </span>
    </a>
  );
}
