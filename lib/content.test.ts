import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { FINAL_GROUPS, FINAL_WORDS } from "../content/finals.ts";
import { LESSONS, LESSON_WORDS } from "../content/lessons.ts";
import { LATIN } from "../content/latin.ts";
import { MENU, PATH, pathFrom } from "../content/menu.ts";
import { NAME_QUIZ } from "../content/names.ts";
import { NATIVE } from "../content/native.ts";
import { SENTENCES } from "../content/sentences.ts";
import { SHORT_GROUPS } from "../content/short.ts";
import { BY_FINAL, PARTICLES } from "../content/structure.ts";
import { JONG, join, split } from "./hangul.ts";
import { pronounce } from "./pronounce.ts";
import { mixed, sayOf } from "./quiz.ts";
import { FINALS } from "./table.ts";

/** 한 파일이 여러 주소를 만드는 화면 */
const DYNAMIC = Object.entries({ ...LESSONS, native: NATIVE }).flatMap(([base, list]) => list.map((x) => `/${base}/${x.slug}/`));

test("메뉴는 열두 개이고, 주소가 있는 메뉴는 화면이 있다", () => {
  assert.equal(MENU.length, 12);
  for (const s of MENU) for (const x of [s, ...s.items]) assert.ok(existsSync(new URL(`../app${x.href}page.tsx`, import.meta.url)) || DYNAMIC.includes(x.href!), x.ko);
  // 만든 단원은 빠짐없이 메뉴에 있고, 비어 있는 메뉴는 없다
  for (const href of DYNAMIC) assert.ok(pathFrom(href).some((x) => x?.href === href), href);
  assert.ok(PATH.every(Boolean));
  assert.equal(new Set(PATH.map((x) => x.href)).size, PATH.length);
});

test("예문에 짚을 조사가 있다", () => {
  for (const p of PARTICLES) assert.ok(p.exKo.indexOf(p.mark, 1) > 0, p.exKo);
});

test("받침이 있는 말과 없는 말이 바르게 나뉜다", () => {
  for (const x of BY_FINAL) {
    assert.ok(split([...x.closed].at(-2)!).jong, x.closed);
    assert.ok(!split([...x.open].at(-2)!).jong, x.open);
  }
});

test("줄임말은 원래 말보다 짧고 겹치지 않는다", () => {
  const all = SHORT_GROUPS.flatMap((g) => g.list);
  for (const w of all) assert.ok(w.ko.length < w.src.replace(/ /g, "").length, w.ko);
  assert.equal(new Set(all.map((w) => w.id)).size, all.length);
});

test("글자 조립에 받침 27개가 모두 있고, 저마다 일곱 소리 가운데 하나로 난다", () => {
  const all = FINAL_GROUPS.flatMap((g) => g.list);
  assert.deepEqual([...all].sort(), JONG.slice(1).sort());
  const heard = (jong: string) => split(pronounce(join({ cho: "ㅇ", jung: "ㅏ", jong })).sound).jong;
  for (const j of all) {
    assert.ok(FINALS.includes(heard(j)), j);
    assert.ok([...FINAL_WORDS[j].ko].some((ch) => split(ch).jong === j), j);
  }
  assert.equal([..."ㄳㄵㄶㄺㄻㄼㄽㄾㄿㅀㅄ"].map(heard).join(""), "ㄱㄴㄴㄱㅁㄹㄹㄹㅂㄹㅂ");
});

test("받침 보기 낱말의 소리", () => {
  const sounds = Object.values(FINAL_WORDS).map((w) => pronounce(w.ko).sound).join(" ");
  assert.equal(sounds, "책 손 듣따 물 밤 집 공 옫 낟 꼳 부억 받 입 조타 박 읻따 목 안따 만타 닥 삼 여덜 외골 할따 읍따 일타 갑");
});

test("우즈벡어 알파벳 29자와 영어 알파벳 26자가 모두 있고, 보기 낱말에 그 자모가 있다", () => {
  assert.equal(LATIN[0].list.length, 29);
  const letters = LATIN.flatMap((g) => g.list.map((x) => x.letter.split(" ")[0]));
  assert.equal(letters.filter((x) => x.length === 1).sort().join(""), "ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  for (const x of LATIN.flatMap((g) => g.list)) {
    const used = [...x.ex].flatMap((ch) => Object.values(split(ch)));
    assert.ok(x.ko.some((j) => used.includes(j)), `${x.letter} ${x.ex}`);
  }
});

test("고유어 카드는 300개가 넘고, 뜻이 있고, 겹치지 않는다", () => {
  const all = NATIVE.flatMap((d) => d.list);
  assert.ok(all.length >= 300);
  assert.equal(new Set(all.map((w) => w.id)).size, all.length);
  for (const w of all) assert.ok(w.ko && w.uz && !/[가-힣]/.test(w.uz), w.id);
  for (const slug of ["verbs", "adjectives"]) for (const w of NATIVE.find((d) => d.slug === slug)!.list) assert.ok(w.ko.endsWith("다") && w.note, w.id);
});

test("골라 맞히기의 보기는 셋이고 겹치지 않는다", () => {
  for (const x of [...Object.values(LESSONS).flat().flatMap((l) => l.quiz), ...NAME_QUIZ]) {
    assert.equal(new Set(x.options).size, 3, x.q);
    assert.deepEqual([...mixed(x.options, 5)].sort(), [...x.options].sort());
    assert.match(sayOf(x) || x.q, /[가-힣]/, x.q);
  }
  assert.equal(sayOf(NAME_QUIZ[0]), "타슈켄트");
  assert.equal(sayOf(SENTENCES[1].quiz[0]), "저는 학생이에요.");
});

test("정답이 늘 같은 자리에 오지 않는다", () => {
  const at = Array.from({ length: 30 }, (_, i) => mixed([0, 1, 2], i).indexOf(0));
  for (const k of [0, 1, 2]) assert.ok(at.filter((x) => x === k).length >= 4, String(at));
});

test("단원의 단어는 겹치지 않고, 덧붙임에는 한국어 뜻이 있다", () => {
  assert.equal(new Set(LESSON_WORDS.map((w) => w.id)).size, LESSON_WORDS.length);
  for (const [base, list] of Object.entries(LESSONS)) for (const l of list) {
    assert.ok(l.points.length || l.words?.length, `${base}/${l.slug}`);
    for (const w of l.words?.flatMap((g) => g.list) ?? []) assert.ok(w.uz && /[가-힣]/.test(w.ko) && !/[가-힣]/.test(w.uz) && !w.note === !w.noteKo, `${base}/${l.slug} ${w.ko}`);
  }
});
