import type { Question } from "../content/lesson.ts";

/** 보기의 차례를 섞는다. 같은 씨앗이면 늘 같은 차례여서 미리 만든 화면과 어긋나지 않는다. */
export function mixed<T>(list: T[], seed: number): T[] {
  const out = [...list];
  let n = (seed + 1) * 7919;
  for (let i = out.length - 1; i > 0; i--) {
    n = (n * 1103515245 + 12345) % 2147483648;
    const j = Math.floor((n / 2147483648) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const korean = (x: string) => /[가-힣]/.test(x);

/** 답을 고른 뒤 읽어 줄 말. 온전한 문장이 되면 문장을, 아니면 답만 읽는다. */
export function sayOf({ q, say, options: [answer] }: Question): string {
  if (say) return say;
  if (!korean(answer)) return !korean(q) || /[=?]/.test(q) ? "" : q.replace(/^.*?: /, "").replace(/[“”]/g, "");
  if (!q.includes("___") || /[→=]/.test(q)) return answer.trim();
  return q.replace(/^.*?: /, "").replace("___", answer);
}
