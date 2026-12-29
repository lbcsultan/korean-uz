import type { Organ } from "../components/StoryPictures";

/** 한글 이야기. 우즈벡어는 Claude가 쓴 초안이며 원어민 검수가 필요하다. */

/** 《훈민정음》 세종 서문의 뜻 */
export const PREFACE = "Mamlakatimiz tili Xitoynikidan boshqa, xitoy yozuvi unga mos kelmaydi. Shuning uchun koʻp odamlar aytmoqchi boʻlgan gapini yoza olmaydi. Men bunga achinib, yangi yigirma sakkizta harf yaratdim. Har kim uni oson oʻrganib, har kuni qulay ishlatsin.";

export const TIMELINE: { year: string; text: string }[] = [
  { year: "1443", text: "Choson davlatining toʻrtinchi podshosi Sejong yangi yozuv yaratdi. Uning nomi {훈민정음} — “xalqqa oʻrgatiladigan toʻgʻri tovushlar”." },
  { year: "1446", text: "{훈민정음} kitobi tayyor boʻldi. Unda har bir harf qanday yaratilgani tushuntirilgan." },
  { year: "1894", text: "Davlat hujjatlarini asosan hangulda yozish belgilandi. Bungacha rasmiy hujjatlar asosan xitoy yozuvida edi." },
  { year: "1896", text: "Hangulda bosilgan {독립신문} (“Mustaqillik gazetasi”) chiqa boshladi." },
  { year: "1928", text: "Bayram nomi {가갸날} dan {한글날} (Hangul kuni) ga oʻzgardi." },
  { year: "1933", text: "Imlo qoidalari eʼlon qilindi. Bugungi imlo shunga asoslangan." },
  { year: "1940", text: "Uzoq vaqt yoʻqolgan deb hisoblangan {훈민정음} kitobining izohli nusxasi Andong shahrida topildi." },
  { year: "1997", text: "Bu kitob YUNESKOning “Jahon xotirasi” roʻyxatiga kiritildi." },
];

export interface Sound {
  name: string;
  base: Organ;
  uz: string;
  /** 획을 더해 만든 차례 */
  steps: string[];
  odd?: { letter: string; uz: string };
}

/** 어금닛소리, 혓소리, 입술소리, 잇소리, 목구멍소리 */
export const FIVE_SOUNDS: Sound[] = [
  { name: "Til orqasi tovushlari", base: "ㄱ", uz: "Til orqasi koʻtarilib, tomoqni yopgan shakl.", steps: ["ㄱ", "ㅋ"], odd: { letter: "ㆁ", uz: "“ng” tovushi, hozir ㅇ deb yoziladi" } },
  { name: "Til uchi tovushlari", base: "ㄴ", uz: "Til uchi yuqori tanglayga tekkan shakl.", steps: ["ㄴ", "ㄷ", "ㅌ"], odd: { letter: "ㄹ", uz: "yarim til tovushi" } },
  { name: "Lab tovushlari", base: "ㅁ", uz: "Ogʻizning shakli.", steps: ["ㅁ", "ㅂ", "ㅍ"] },
  { name: "Tish tovushlari", base: "ㅅ", uz: "Tishning shakli.", steps: ["ㅅ", "ㅈ", "ㅊ"], odd: { letter: "ㅿ", uz: "hozir ishlatilmaydi" } },
  { name: "Tomoq tovushlari", base: "ㅇ", uz: "Tomoqning yumaloq shakli.", steps: ["ㅇ", "ㆆ", "ㅎ"] },
];

export const SOURCES = [
  { name: "한국민족문화대백과사전: 훈민정음", url: "https://encykorea.aks.ac.kr/Article/E0065805" },
  { name: "국가기록원: 한글 정책 연표", url: "https://theme.archives.go.kr/next/hangeulPolicy/chronology.do" },
];

/**
 * 사진. 파일은 public/images/hunminjeongeum/ 에 넣고 여기에 적으면 화면에 나온다.
 * 공개할 앱이므로 출처와 이용 조건을 확인한 것만 적는다.
 */
export interface Photo {
  file: string;
  /** 어느 부분에 보일지 */
  at: "preface" | "history" | "consonants";
  width: number;
  height: number;
  uz: string;
  credit: string;
  url: string;
}
export const PHOTOS: Photo[] = [
  {
    file: "eonhae-preface.jpg", at: "preface", width: 459, height: 664,
    uz: "{훈민정음} ning koreyscha tarjimali nusxasi, birinchi sahifa (1568-yilgi nashr). Yirik belgilar yonida ularning oʻqilishi hangulda yozilgan.",
    credit: "Wikimedia Commons, public domain", url: "https://commons.wikimedia.org/wiki/File:Hunminjeongeum_Eonhae_01.jpg",
  },
  {
    file: "sillok-1443.jpg", at: "history", width: 440, height: 705,
    uz: "Podsho Sejong yilnomasi, 1443-yil 12-oy (qamariy taqvim): “Shu oyda podsho yigirma sakkizta harf yaratdi”.",
    credit: "Wikimedia Commons, public domain", url: "https://commons.wikimedia.org/wiki/File:Ida_d102042a00.jpg",
  },
  {
    file: "haerye-consonants.jpg", at: "consonants", width: 696, height: 547,
    uz: "{훈민정음} izohli nusxasining koʻchirmasi. Bu sahifada {ㄱ, ㄴ, ㅁ, ㅅ, ㅇ} qanday yaratilgani tushuntirilgan.",
    credit: "Wikimedia Commons, public domain", url: "https://commons.wikimedia.org/wiki/File:Hunminjeongeum_Haerye_07.jpg",
  },
];
