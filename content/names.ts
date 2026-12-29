import type { Question } from "./lesson.ts";

/**
 * 도시와 사람 이름. 도시의 한글 이름은 지명 용례(CIS 지명의 한글 표기 용례, 외래어 표기 용례)에서 확인한 것만 적는다.
 * 사람 이름은 lib/toHangul.ts 의 규칙으로 적은 제안이다.
 */
export const CITIES = [
  { uz: "Toshkent", ko: "타슈켄트" }, { uz: "Samarqand", ko: "사마르칸트" }, { uz: "Buxoro", ko: "부하라" }, { uz: "Xiva", ko: "히바" },
  { uz: "Fargʻona", ko: "페르가나" }, { uz: "Andijon", ko: "안디잔" }, { uz: "Namangan", ko: "나망간" }, { uz: "Nukus", ko: "누쿠스" },
  { uz: "Urganch", ko: "우르겐치" }, { uz: "Qarshi", ko: "카르시" }, { uz: "Termiz", ko: "테르메스" }, { uz: "Qoʻqon", ko: "코칸트" },
];
export const NAMES = [
  { uz: "Aziza", ko: "아지자" }, { uz: "Malika", ko: "말리카" }, { uz: "Dilnoza", ko: "딜노자" }, { uz: "Gulnora", ko: "굴노라" }, { uz: "Madina", ko: "마디나" }, { uz: "Nodira", ko: "노디라" },
  { uz: "Bobur", ko: "보부르" }, { uz: "Jasur", ko: "자수르" }, { uz: "Rustam", ko: "루스탐" }, { uz: "Sardor", ko: "사르도르" }, { uz: "Alisher", ko: "알리셰르" }, { uz: "Ulugʻbek", ko: "울루그베크" },
];

export const NAME_RULES = [
  { uz: "Familiya oldin, ism keyin, orasi ochilmasdan yoziladi.", ex: "Karimova Aziza → 카리모바아지자" },
  { uz: "Yonma-yon turgan ikki undosh yoki oxirgi undosh {ㅡ} oladi. Faqat {ㄴ, ㅁ, ㅇ, ㄹ} bemalol patchim boʻladi.", ex: "Sardor → 사르도르" },
  { uz: "Koreyschada f, v, z, x tovushlari yoʻq. Ularning oʻrniga {ㅍ, ㅂ, ㅈ, ㅎ} yoziladi.", ex: "Farhod → 파르호드, Aziza → 아지자" },
  { uz: "Unlilar orasidagi l ikki marta yoziladi: {ㄹㄹ}. Bitta {ㄹ} r boʻlib eshitiladi.", ex: "Malika → 말리카, Nodira → 노디라" },
  { uz: "Oxirgi v {프}, sh {시}, ch {치} boʻladi.", ex: "Karimov → 카리모프" },
];

const q = (uz: string, options: string[], why?: [string, string]): Question => ({ q: `${uz} → ___`, uz: "", options, why });
export const NAME_QUIZ: Question[] = [
  q("Toshkent", ["타슈켄트", "토시겐드", "다수간트"], ["Ruscha Tashkent dan.", "러시아어 이름 Tashkent에서 왔습니다."]),
  q("Samarqand", ["사마르칸트", "사마란드", "소모르컨드"]),
  q("Xiva", ["히바", "키파", "하비"], ["{ㅎ} — x, {ㅂ} — v.", "x는 ㅎ, v는 ㅂ으로 적습니다."]),
  q("Buxoro", ["부하라", "보카루", "푸호리"]),
  q("Aziza", ["아지자", "아시타", "오제저"], ["{ㅈ} — z.", "z는 ㅈ으로 적습니다."]),
  q("Malika", ["말리카", "마리카", "말니가"], ["Unlilar orasidagi l — {ㄹㄹ}.", "모음 사이의 l은 ㄹㄹ로 적습니다."]),
  q("Farhod", ["파르호드", "발호트", "하르포드"], ["{ㅍ} — f, oxirgi d — {드}.", "f는 ㅍ, 끝의 d는 드로 적습니다."]),
  q("Karimov", ["카리모프", "가림옵", "칼리모부"], ["Oxirgi v — {프}.", "끝의 v는 프로 적습니다."]),
];
