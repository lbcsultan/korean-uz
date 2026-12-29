/** 줄임말의 원리. 우즈벡어는 Claude가 쓴 초안이며 원어민 검수가 필요하다. */
export const shortId = (ko: string) => `short:${ko}`;
const CLOSE = "Faqat yaqin odamlar bilan yoki xabar yozishda ishlating.";
const w = (ko: string, src: string, uz: string, note?: string) => ({ id: shortId(ko), ko, src, uz, note });

export const SHORT_GROUPS = [
  { ko: "뒤를 자르기", uz: "Oxirini kesish", text: "Soʻzning boshi qoladi, oxiri tushadi. Bularni hamma joyda ishlatsa boʻladi.", list: [
    w("아파트", "아파트먼트", "koʻp qavatli uy"), w("서울대", "서울대학교", "Seul universiteti", "Universitet nomlarining koʻpi shunday qisqaradi: {대학교 → 대}."), w("슈퍼", "슈퍼마켓", "oziq-ovqat doʻkoni"),
  ] },
  { ko: "앞 조각을 모으기", uz: "Bosh qismlarini qoʻshish", text: "Ikki soʻzning bosh qismi olinadi va qoʻshiladi.", list: [
    w("리모컨", "리모트 컨트롤", "pult"), w("에어컨", "에어 컨디셔너", "konditsioner"),
  ] },
  { ko: "앞 조각과 뒤 조각을 잇기", uz: "Boshi va oxirini ulash", text: "Bitta uzun soʻzning oʻrtasi tushib qoladi.", list: [
    w("알바", "아르바이트", "qoʻshimcha ish", "Rasmiy hujjatda {아르바이트} deb yoziladi."),
  ] },
  { ko: "첫 글자만 모으기", uz: "Birinchi boʻgʻinlarni yigʻish", text: "Har bir soʻzning faqat birinchi boʻgʻini olinadi.", list: [
    w("생축", "생일 축하", "tugʻilgan kuning bilan", CLOSE), w("남친", "남자 친구", "yigit (sevgan)", CLOSE), w("여친", "여자 친구", "qiz (sevgan)", CLOSE), w("셀카", "셀프 카메라", "selfi"),
  ] },
  { ko: "소리를 합치기", uz: "Tovushlarni qoʻshib yuborish", text: "Tez gapirganda boʻgʻinlar bitta boʻlib ketadi.", list: [
    w("쌤", "선생님", "ustoz", `{샘} deb ham yoziladi. ${CLOSE} Professorga {교수님} deng.`), w("걍", "그냥", "shunchaki", CLOSE),
  ] },
  { ko: "조사와 어미가 줄어들기", uz: "Qoʻshimchalarning qisqarishi", text: "Ogʻzaki nutqda juda koʻp uchraydi. Tinglashda bilish kerak.", list: [
    w("난", "나는", "men (esa)"), w("전", "저는", "men (kamtarona)"), w("건", "것은", "narsa (esa)"), w("뭘", "무엇을", "nimani"), w("했어요", "하였어요", "qildim; qildi"),
  ] },
];
