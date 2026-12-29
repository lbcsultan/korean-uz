import assert from "node:assert/strict";
import { test } from "node:test";
import { CITIES, NAMES } from "../content/names.ts";
import { toHangul } from "./toHangul.ts";

test("우즈벡 이름을 한글로 적는다", () => {
  const want: Record<string, string> = {
    Aziza: "아지자", Malika: "말리카", Dilnoza: "딜노자", Shahnoza: "샤흐노자", Zulfiya: "줄피야", Gulnora: "굴노라", Madina: "마디나", Lola: "롤라",
    Jamshid: "잠시드", Behzod: "베흐조드", Farhod: "파르호드", Shavkat: "샵카트", Sardor: "사르도르", Bobur: "보부르", Alisher: "알리셰르", Rustam: "루스탐",
    "Ulugʻbek": "울루그베크", Oybek: "오이베크", "Toʻlqin": "톨킨", Abdulla: "압둘라", Muhammad: "무함마드", Sattor: "사토르", Navoiy: "나보이", Shahriyor: "샤흐리요르",
    Karimov: "카리모프", Karimova: "카리모바", "Oʻgʻli": "오글리", Qizi: "키지", Jizzax: "지자흐",
  };
  for (const [uz, ko] of Object.entries(want)) assert.equal(toHangul(uz), ko, uz);
});

test("새 표기와 여러 따옴표를 같게 본다", () => {
  for (const x of ["Ulugʻbek", "Ulug'bek", "Ulug‘bek", "Uluğbek"]) assert.equal(toHangul(x), "울루그베크", x);
  assert.equal(toHangul("Şavkat"), toHangul("Shavkat"));
  assert.equal(toHangul("Karimov Aziz"), "카리모프아지즈");
  assert.equal(toHangul("123 !"), "");
  for (const [cyr, lat] of [["Азиза", "Aziza"], ["Улуғбек", "Ulugʻbek"], ["Шаҳноза", "Shahnoza"], ["Каримов", "Karimov"], ["Тошкент", "Toshkent"], ["Элёр", "Elyor"], ["Тўлқин", "Toʻlqin"]]) assert.equal(toHangul(cyr), toHangul(lat), cyr);
});

test("굳은 도시 이름을 먼저 쓴다", () => {
  for (const c of CITIES) assert.equal(toHangul(c.uz), c.ko, c.uz);
  for (const n of NAMES) assert.equal(toHangul(n.uz), n.ko, n.uz);
});
