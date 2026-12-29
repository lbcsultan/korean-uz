/** 한국어의 짜임. 우즈벡어와 견주어 어순, 조사, 어미, 존댓말을 맛보인다. 우즈벡어는 원어민 검수가 필요하다. */

/** 같은 차례로 놓이는 두 문장. 색은 하는 일(누가, 어디서, 무엇을, 어찌하다)을 나타낸다. */
export const ORDER = [
  { uz: "Men", ko: "나는", role: "kim" }, { uz: "maktabda", ko: "학교에서", role: "qayerda" },
  { uz: "kitobni", ko: "책을", role: "nimani" }, { uz: "oʻqiyman.", ko: "읽어요.", role: "nima qiladi" },
];

export interface Particle {
  /** 우즈벡어 접미사. 없으면 "" */
  uz: string;
  ko: string;
  exUz: string;
  exKo: string;
  /** 예문에서 색으로 보일 조사 */
  mark: string;
  note: string;
}
export const PARTICLES: Particle[] = [
  { uz: "", ko: "이/가", exUz: "Doʻstim keladi.", exKo: "친구가 와요.", mark: "가", note: "Egani koʻrsatadi. Oʻzbek tilida bunday qoʻshimcha yoʻq, shuning uchun unutib qoʻymang." },
  { uz: "", ko: "은/는", exUz: "Men talabaman.", exKo: "저는 학생이에요.", mark: "는", note: "Gap nima haqida ekanini koʻrsatadi: “men esa…”." },
  { uz: "-ni", ko: "을/를", exUz: "Kitobni oʻqiyman.", exKo: "책을 읽어요.", mark: "을", note: "Oʻzbekcha “kitob oʻqiyman” deganda -ni tushadi. Boshida {을/를} ni har doim qoʻying." },
  { uz: "-ga", ko: "에", exUz: "Maktabga boraman.", exKo: "학교에 가요.", mark: "에", note: "Boradigan joy." },
  { uz: "-ga", ko: "에게", exUz: "Doʻstimga beraman.", exKo: "친구에게 줘요.", mark: "에게", note: "Odamga nisbatan ishlatiladi. Ogʻzaki nutqda {한테}." },
  { uz: "-da", ko: "에", exUz: "Uydaman.", exKo: "집에 있어요.", mark: "에", note: "Biror narsa bor yoki yoʻq boʻlgan joy." },
  { uz: "-da", ko: "에서", exUz: "Uyda uxlayman.", exKo: "집에서 자요.", mark: "에서", note: "Harakat bajariladigan joy." },
  { uz: "-dan", ko: "에서", exUz: "Oʻzbekistondan keldim.", exKo: "우즈베키스탄에서 왔어요.", mark: "에서", note: "Chiqish joyi. Vaqt uchun {부터} ishlatiladi." },
  { uz: "-dan", ko: "보다", exUz: "Olmadan katta.", exKo: "사과보다 커요.", mark: "보다", note: "Taqqoslash." },
  { uz: "-ning", ko: "의", exUz: "doʻstimning kitobi", exKo: "친구의 책", mark: "의", note: "Koreys tilida koʻpincha tushib qoladi: {친구 책}." },
];

/** 받침에 따라 모양이 바뀌는 조사 */
export const BY_FINAL = [
  { ko: "이/가", closed: "책이", open: "친구가" }, { ko: "은/는", closed: "책은", open: "친구는" }, { ko: "을/를", closed: "책을", open: "친구를" },
];

export const VERBS = ["가다", "먹다", "하다"] as const;
export const ENDINGS: { ko: string; uz: string; forms: [string, string, string] }[] = [
  { ko: "현재", uz: "boraman, boradi", forms: ["가요", "먹어요", "해요"] },
  { ko: "과거", uz: "bordim, bordi", forms: ["갔어요", "먹었어요", "했어요"] },
  { ko: "미래", uz: "(keyin) boraman, boradi", forms: ["갈 거예요", "먹을 거예요", "할 거예요"] },
  { ko: "부정", uz: "bormayman, bormaydi", forms: ["안 가요", "안 먹어요", "안 해요"] },
  { ko: "바람", uz: "borgim keladi", forms: ["가고 싶어요", "먹고 싶어요", "하고 싶어요"] },
  { ko: "권유", uz: "boring", forms: ["가세요", "드세요", "하세요"] },
];

export const LEVELS = [
  { who: "Yaqin doʻstga, kichiklarga (sen)", ko: "밥 먹었어?", name: "반말" },
  { who: "Kundalik muloyim gap (siz)", ko: "밥 먹었어요?", name: "해요체" },
  { who: "Kattalarga, ustozga (hurmat bilan siz)", ko: "식사하셨어요?", name: "해요체 + -시-" },
  { who: "Rasmiy joyda: majlis, eʼlon, harbiy xizmat", ko: "식사하셨습니까?", name: "합니다체 + -시-" },
];
export const HONOR_WORDS = [
  { plain: "먹다", high: "드시다", uz: "yemoq" }, { plain: "자다", high: "주무시다", uz: "uxlamoq" }, { plain: "있다", high: "계시다", uz: "(biror joyda) boʻlmoq" },
  { plain: "말", high: "말씀", uz: "gap" }, { plain: "이름", high: "성함", uz: "ism" }, { plain: "나이", high: "연세", uz: "yosh" },
];
