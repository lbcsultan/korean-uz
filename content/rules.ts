import type { RuleId } from "../lib/pronounce.ts";

export const RULES: Record<RuleId | "tense-l", { name: string; ko: string; text: string; examples: string[] }> = {
  link: { name: "Ulanish", ko: "연음", text: "Patchimdan keyin unli ({ㅇ} bilan boshlangan boʻgʻin) kelsa, patchim keyingi boʻgʻinga oʻtib oʻqiladi.", examples: ["한국어", "음식을", "읽어요"] },
  final: { name: "Patchimning soddalashishi", ko: "받침소리", text: "Patchim koʻp xil yoziladi, lekin alohida oʻqilganda faqat yetti tovush bor: {ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ}.", examples: ["옷", "꽃", "앞"] },
  tense: { name: "Qattiqlashish", ko: "된소리되기", text: "Patchim {ㄱ, ㄷ, ㅂ} dan keyingi {ㄱ, ㄷ, ㅂ, ㅅ, ㅈ} qattiq oʻqiladi: {ㄲ, ㄸ, ㅃ, ㅆ, ㅉ}.", examples: ["학교", "식당", "숙제"] },
  "tense-l": { name: "Qattiqlashish", ko: "된소리되기", text: "{-(으)ㄹ} qoʻshimchasidan keyingi {ㄱ, ㅅ} qattiq oʻqiladi: {할게요, 할 거예요, 할 수}.", examples: [] },
  nasal: { name: "Burun tovushiga aylanish", ko: "비음화", text: "Patchim {ㄱ, ㄷ, ㅂ} dan keyin {ㄴ, ㅁ} kelsa, ular burun tovushiga aylanadi: {ㅇ, ㄴ, ㅁ}.", examples: ["감사합니다", "국물", "작년"] },
  aspirate: { name: "Nafasli tovushga aylanish", ko: "거센소리되기", text: "{ㄱ, ㄷ, ㅂ, ㅈ} bilan {ㅎ} yonma-yon kelsa, qoʻshilib {ㅋ, ㅌ, ㅍ, ㅊ} boʻladi.", examples: ["축하", "입학", "좋다"] },
  "h-drop": { name: "ㅎ tushib qolishi", ko: "ㅎ 탈락", text: "Patchim {ㅎ} dan keyin unli kelsa, {ㅎ} oʻqilmaydi.", examples: ["좋아요", "많아요"] },
  liquid: { name: "ㄹ ga aylanish", ko: "유음화", text: "{ㄴ} va {ㄹ} yonma-yon kelsa, ikkalasi ham {ㄹ} boʻlib oʻqiladi.", examples: ["신라", "설날"] },
  palatal: { name: "Yumshash", ko: "구개음화", text: "Patchim {ㄷ, ㅌ} dan keyin {이} kelsa, {지, 치} boʻlib oʻqiladi.", examples: ["같이", "굳이"] },
};
