import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { CHO_TIP, JONG_TIP, JUNG_TIP } from "../content/jamo.ts";
import { KO_NOTES } from "../content/ko-notes.ts";
import { LESSONS } from "../content/lessons.ts";
import { MENU } from "../content/menu.ts";
import { NAME_RULES } from "../content/names.ts";
import { RULES } from "../content/rules.ts";
import { SHORT_GROUPS } from "../content/short.ts";
import { FIVE_SOUNDS, PHOTOS, PREFACE, TIMELINE } from "../content/story.ts";
import { ENDINGS, LEVELS, ORDER, PARTICLES } from "../content/structure.ts";
import { noteOf } from "./notes.ts";

const files = ["../app", "../components"].flatMap((d) => {
  const dir = new URL(`${d}/`, import.meta.url);
  return readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".tsx")).map((f) => readFileSync(new URL(f.replaceAll("\\", "/"), dir), "utf8"));
});
/** 화면 코드에 바로 적은 설명 */
const inCode = files.flatMap((s) => [...s.matchAll(/<U t="([^"]+)"/g)].map((m) => m[1]));
const inContent = [
  ...MENU.map((s) => s.about), ...[CHO_TIP, JUNG_TIP, JONG_TIP].flatMap((x) => Object.values(x)),
  ...Object.values(RULES).flatMap((r) => [r.name, r.text]),
  ...SHORT_GROUPS.flatMap((g) => [g.text, ...g.list.flatMap((w) => w.note ?? [])]),
  PREFACE, ...TIMELINE.map((t) => t.text), ...FIVE_SOUNDS.flatMap((s) => [s.name, s.uz, ...(s.odd ? [s.odd.uz] : [])]), ...PHOTOS.map((p) => p.uz),
  ...ORDER.map((x) => x.role), ...PARTICLES.map((p) => p.note), ...ENDINGS.map((e) => e.uz), ...LEVELS.map((l) => l.who), ...NAME_RULES.map((r) => r.uz),
  ...Object.values(LESSONS).flat().flatMap((l) => l.quiz.flatMap((q) => q.options.filter((o) => !/[가-힣\d]|TOPIK/.test(o)))),
];

test("우즈벡어 설명마다 한국어 뜻이 있다", () => {
  assert.deepEqual([...new Set([...inCode, ...inContent])].filter((t) => !noteOf(t)), []);
});

test("쓰이지 않는 한국어 뜻이 남아 있지 않다", () => {
  const dir = new URL("../content/", import.meta.url);
  const all = [...files, ...readdirSync(dir).filter((f) => f !== "ko-notes.ts").map((f) => readFileSync(new URL(f, dir), "utf8"))].join("\n");
  const known = new Set(inContent);
  assert.deepEqual(Object.keys(KO_NOTES).filter((k) => !known.has(k) && !all.includes(k)), []);
});

test("이어 붙인 규칙 이름도 풀이한다", () => {
  assert.equal(noteOf("Ulanish, Qattiqlashish"), "연음, 된소리되기");
  assert.equal(noteOf("daraxt"), undefined);
});
