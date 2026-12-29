import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { pieces, toNew } from "./uzbek.ts";

test("새 표기로 바꾼다", () => {
  assert.equal(toNew("Oʻzbekcha choʻl, togʻ, shahar"), "Özbekça çöl, toğ, şahar");
  assert.equal(toNew("Gʻijduvon, Shahrisabz, Chirchiq"), "Ğijduvon, Şahrisabz, Çirçiq");
});

test("프로그램 이름은 그대로 둔다", () => {
  assert.equal(toNew("Chrome orqali oching"), "Chrome orqali oçing");
});

test("한국어 조각을 나눈다", () => {
  assert.deepEqual(pieces("Masalan: {가} va {나}."), [
    { text: "Masalan: ", ko: false }, { text: "가", ko: true }, { text: " va ", ko: false }, { text: "나", ko: true }, { text: ".", ko: false },
  ]);
});

const files = ["content", "components", "app"].flatMap((dir) =>
  readdirSync(new URL(`../${dir}/`, import.meta.url), { recursive: true, encoding: "utf8" })
    .filter((f) => /\.tsx?$/.test(f))
    .map((f) => [`${dir}/${f}`, readFileSync(new URL(`../${dir}/${f}`, import.meta.url), "utf8")] as const),
);

test("oʻ 와 gʻ 는 정해진 기호(ʻ)로만 쓴다", () => {
  // 다른 따옴표로 쓰면 새 표기로 바뀌지 않는다
  for (const [name, text] of files) assert.doesNotMatch(text, /[oOgG][‘’`']\p{L}/u, name);
});

test("옮겨 온 화면에 중국어가 남아 있지 않다", () => {
  for (const [name, text] of files) assert.doesNotMatch(text, /[\u4e00-\u9fff]/, name);
});
