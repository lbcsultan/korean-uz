import { MENU } from "@/content/menu";

export const dynamic = "force-static";

/** 설치한 앱이 미리 받아 둘 화면의 목록. public/sw.js 가 읽는다. build 가 바뀌면 다시 받는다. */
export function GET() {
  const pages = ["/", "/review/", "/settings/", ...MENU.flatMap((s) => [s.href, ...s.items.flatMap((x) => x.href ?? [])])];
  return Response.json({ build: String(Date.now()), pages: [...new Set(pages)] });
}
