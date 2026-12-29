export interface MenuItem {
  ko: string;
  uz: string;
  sample: string;
  /** 아직 만들지 않은 메뉴에는 주소가 없다 */
  href?: string;
}
export type MenuGroup = "base" | "words" | "use" | "exam";
export interface MenuSection {
  ko: string;
  uz: string;
  sample: string;
  href: string;
  group: MenuGroup;
  /** 단계 첫 화면의 소개 글 */
  about: string;
  items: MenuItem[];
}

export const GROUPS: { id: MenuGroup; ko: string; uz: string }[] = [
  { id: "base", ko: "기초", uz: "Asoslar" },
  { id: "words", ko: "단어", uz: "Soʻzlar" },
  { id: "use", ko: "실전", uz: "Amaliyot" },
  { id: "exam", ko: "시험", uz: "Imtihon" },
];

const i = (ko: string, uz: string, sample: string, href?: string): MenuItem => ({ ko, uz, sample, href });

/** 앱 전체의 메뉴. 첫 화면, 단계별 화면, 넓은 화면의 왼쪽 메뉴가 함께 쓴다. 우즈벡어는 원어민 검수가 필요하다. */
export const MENU: MenuSection[] = [
  {
    ko: "한글 안내", uz: "Hangul bilan tanishuv", sample: "ㄱ + ㅏ = 가", href: "/hangul/", group: "base",
    about: "Koreys yozuvi va tilning tuzilishi bilan qadam-baqadam tanishamiz.",
    items: [
      i("한글 이야기", "Hangul tarixi", "1443", "/hangul/story/"),
      i("모음", "Unlilar", "ㅏ ㅑ ㅓ ㅕ ㅗ", "/hangul/vowels/"),
      i("자음", "Undoshlar", "ㄱ ㄴ ㄷ ㄹ ㅁ", "/hangul/consonants/"),
      i("글자 조립", "Boʻgʻin yasash", "ㄱ + ㅏ = 가", "/hangul/build/"),
      i("가갸거겨 표", "Boʻgʻinlar jadvali", "가 갸 거 겨 고 교", "/hangul/table/"),
      i("받침 가갸거겨 표", "Patchimli boʻgʻinlar jadvali", "각 갹 걱 격 곡 굑", "/hangul/batchim/"),
      i("읽어 보기", "Oʻqib koʻramiz", "나무 · 바다 · 한국", "/hangul/read/"),
      i("발음 규칙", "Talaffuz qoidalari", "학교 → 학꾜", "/rules/"),
      i("내 이름을 한글로", "Ismim hangulda", "Aziza → 아지자", "/hangul/name/"),
      i("한국어의 짜임", "Koreys tilining tuzilishi", "나는 학교에서 책을 읽어요.", "/hangul/structure/"),
    ],
  },
  {
    ko: "조사와 어미", uz: "Qoʻshimchalar", sample: "책을 · 읽었어요", href: "/grammar/", group: "base",
    about: "Koreys tilida ham oʻzbek tilidagidek otga va feʼlga qoʻshimcha qoʻshiladi. Bu yerda ularni bittadan mashq qilamiz.",
    items: [
      i("이/가, 은/는", "Ega va mavzu", "친구가 · 저는", "/grammar/subject/"), i("을/를", "Tushum (-ni)", "책을", "/grammar/object/"), i("에, 에서, 에게", "Joy va yoʻnalish (-ga, -da, -dan)", "집에 · 집에서", "/grammar/place/"),
      i("(으)로, 와/과, 의, 도, 만", "Boshqa qoʻshimchalar", "버스로 · 저도", "/grammar/others/"), i("현재, 과거, 미래", "Hozirgi, oʻtgan va kelasi zamon", "가요 · 갔어요 · 갈 거예요", "/grammar/tense/"),
      i("부정", "Inkor", "안 가요", "/grammar/negation/"), i("연결과 꾸밈", "Bogʻlash va aniqlash", "가고 · 가는", "/grammar/connect/"), i("불규칙 활용", "Notoʻgʻri tuslanish", "덥다 → 더워요", "/grammar/irregular/"),
    ],
  },
  {
    ko: "존댓말", uz: "Hurmat shakllari", sample: "먹어 · 먹어요 · 드세요", href: "/polite/", group: "base",
    about: "Kim bilan gaplashayotganingizga qarab soʻz tanlashni oʻrganamiz.",
    items: [
      i("해요체와 합니다체", "Muloyim va rasmiy uslub", "가요 · 갑니다", "/polite/style/"), i("반말", "Senlab gapirish", "가", "/polite/casual/"), i("-(으)시-", "-(으)시- qoʻshimchasi", "가세요", "/polite/honorific/"),
      i("높임 단어", "Hurmat soʻzlari", "드시다 · 계시다", "/polite/words/"), i("호칭", "Murojaat soʻzlari", "선생님 · 사장님", "/polite/titles/"), i("상황별 고르기", "Vaziyatga qarab tanlash", "친구 · 교수님", "/polite/choose/"),
    ],
  },
  {
    ko: "고유어", uz: "Asl koreyscha soʻzlar", sample: "눈 + 물 = 눈물", href: "/native/", group: "words",
    about: "Eng koʻp ishlatiladigan soʻzlar shu yerda. Koreys tilini shulardan boshlaymiz.",
    items: [
      i("한 글자 단어", "Bir boʻgʻinli soʻzlar", "눈 · 코 · 입 · 물 · 꽃", "/native/one/"), i("몸", "Tana", "손 · 발 · 머리", "/native/body/"), i("가족", "Oila", "어머니 · 아버지", "/native/family/"), i("집", "Uy", "부엌 · 이불 · 베개", "/native/house/"),
      i("음식", "Ovqat", "밥 · 고기 · 물", "/native/food/"), i("자연", "Tabiat", "하늘 · 바다", "/native/nature/"), i("때", "Vaqt", "아침 · 오늘", "/native/time/"), i("숫자 세기", "Sanoq", "하나 · 둘 · 셋", "/native/numbers/"),
      i("기본 동사", "Asosiy feʼllar", "가다 · 먹다", "/native/verbs/"), i("기본 형용사", "Asosiy sifatlar", "크다 · 작다", "/native/adjectives/"), i("부사", "Ravishlar", "많이 · 빨리", "/native/adverbs/"),
    ],
  },
  {
    ko: "외래어", uz: "Oʻzlashma soʻzlar", sample: "버스 · avtobus", href: "/loan/", group: "words",
    about: "Oʻzbek tilida ham bor xalqaro soʻzlar. Oʻqishni bilsangiz, maʼnosi tanish.",
    items: [
      i("외래어 읽는 법", "Oʻzlashma soʻzlarni oʻqish", "taxi → 택시", "/loan/read/"), i("우즈벡어에도 있는 말", "Oʻzbek tilida ham bor soʻzlar", "택시 · 커피 · 컴퓨터", "/loan/cognate/"), i("음식", "Ovqat", "피자 · 주스", "/loan/food/"),
      i("교통", "Transport", "버스 · 택시", "/loan/transport/"), i("전자제품", "Elektronika", "컴퓨터 · 에어컨", "/loan/electronics/"), i("뜻이 달라진 말", "Maʼnosi oʻzgargan soʻzlar", "핸드폰 · 아르바이트", "/loan/shifted/"),
    ],
  },
  {
    ko: "한자어", uz: "Xitoycha ildizli soʻzlar", sample: "학교 · 학생 · 대학", href: "/sino/", group: "words",
    about: "Ieroglif yodlamaymiz. Bir xil boʻlakli soʻzlarni birga oʻrganamiz: {학} (oʻqish) → {학교, 학생, 대학}.",
    items: [
      i("뜻 조각", "Maʼno boʻlaklari", "학 · 생 · 인 · 원", "/sino/pieces/"), i("숫자와 시간", "Son va vaqt", "일 · 이 · 삼", "/sino/numbers/"), i("학교", "Oʻquv yurti", "학교 · 교실", "/sino/school/"),
      i("병원", "Shifoxona", "병원 · 약국", "/sino/hospital/"), i("회사", "Ish joyi", "회사 · 월급", "/sino/company/"), i("관공서", "Davlat idoralari", "신청 · 서류", "/sino/office/"),
    ],
  },
  {
    ko: "단어 조립과 줄임말", uz: "Soʻz yasash va qisqartmalar", sample: "아르바이트 → 알바", href: "/words/", group: "words",
    about: "Uzun soʻzlar qanday yasaladi va kundalik gapda qanday qisqaradi.",
    items: [
      i("줄임말의 원리", "Qisqartirish usullari", "생일 축하 → 생축", "/words/short/"), i("고유어끼리", "Asl soʻz + asl soʻz", "눈 + 물 = 눈물", "/words/native/"),
      i("섞어서 만들기", "Aralash birikma", "버스 + 정류장", "/words/mixed/"), i("-하다 동사", "-하다 bilan feʼl yasash", "공부 + 하다", "/words/hada/"),
    ],
  },
  {
    ko: "문장", uz: "Gaplar", sample: "안녕하세요.", href: "/sentences/", group: "use",
    about: "Kundalik vaziyatlarda kerak boʻladigan tayyor gaplar.",
    items: [
      i("인사", "Salomlashish", "안녕하세요.", "/sentences/hello/"), i("자기소개", "Oʻzini tanishtirish", "저는 우즈베키스탄 사람이에요.", "/sentences/intro/"), i("학교", "Oʻquv yurtida", "질문이 있어요.", "/sentences/school/"), i("식당", "Oshxonada", "물 좀 주세요.", "/sentences/restaurant/"),
      i("쇼핑", "Xarid", "얼마예요?", "/sentences/shopping/"), i("교통", "Transport", "지하철역이 어디예요?", "/sentences/transport/"), i("시간", "Vaqt", "몇 시예요?", "/sentences/time/"), i("전화", "Telefonda", "여보세요?", "/sentences/phone/"), i("부탁과 거절", "Iltimos va rad etish", "좀 도와주세요.", "/sentences/request/"),
    ],
  },
  {
    ko: "한국 생활", uz: "Koreyada hayot", sample: "은행 · 병원 · 집", href: "/life/", group: "use",
    about: "Koreyaga kelgandan keyingi birinchi kunlar uchun soʻz va gaplar.",
    items: [
      i("공항", "Aeroport", "입국 · 짐", "/life/airport/"), i("외국인등록", "Chet ellik sifatida roʻyxatdan oʻtish", "외국인등록증", "/life/registration/"), i("은행", "Bank", "통장 · 카드", "/life/bank/"), i("휴대폰", "Telefon", "유심 · 요금", "/life/mobile/"),
      i("집 구하기", "Uy topish", "월세 · 보증금", "/life/house/"), i("병원", "Shifoxona", "접수 · 처방전", "/life/hospital/"), i("간판과 안내문", "Peshlavha va eʼlonlar", "출입 금지", "/life/signs/"), i("음식 재료 확인", "Taom tarkibini tekshirish", "돼지고기 · 소고기", "/life/ingredients/"),
    ],
  },
  {
    ko: "일터 한국어", uz: "Ish joyida", sample: "안전모를 쓰세요.", href: "/work/", group: "use",
    about: "Ish joyida va EPS-TOPIK imtihonida uchraydigan soʻzlar.",
    items: [
      i("안전 표지", "Xavfsizlik belgilari", "위험 · 주의", "/work/safety/"), i("공구와 기계", "Asbob va uskunalar", "망치 · 드릴", "/work/tools/"), i("작업 지시", "Ish topshiriqlari", "이것 좀 옮기세요.", "/work/orders/"),
      i("근무 시간과 급여", "Ish vaqti va maosh", "월급 · 야근", "/work/pay/"), i("아플 때와 다쳤을 때", "Kasal boʻlganda va jarohatda", "손을 다쳤어요.", "/work/injury/"),
    ],
  },
  {
    ko: "한국의 모습", uz: "Koreya manzaralari", sample: "설날 · 김치 · 제주도", href: "/korea/", group: "use",
    about: "Koreys tilini biroz biladiganlar uchun Koreya haqida qisqa matnlar.",
    items: [
      i("사계절과 명절", "Toʻrt fasl va bayramlar", "설날 · 추석", "/korea/seasons/"), i("음식과 식사 예절", "Taomlar va dasturxon odobi", "잘 먹겠습니다.", "/korea/food/"), i("지역 이야기", "Hududlar", "서울 · 부산 · 제주", "/korea/regions/"),
      i("학교와 회사 문화", "Oʻqish va ish madaniyati", "선배 · 회식", "/korea/culture/"), i("노래와 드라마 속 말", "Qoʻshiq va seriallardagi soʻzlar", "대박", "/korea/drama/"), i("역사와 인물", "Tarix va shaxslar", "세종대왕", "/korea/history/"),
      i("우즈베키스탄과 견주어 보기", "Oʻzbekiston bilan taqqoslash", "설날 · 나브루즈", "/korea/uzbek/"),
    ],
  },
  {
    ko: "TOPIK 연습", uz: "TOPIK mashqlari", sample: "듣기 · 읽기 · 쓰기", href: "/topik/", group: "exam",
    about: "Ixtiyoriy boʻlim. Imtihon topshirmoqchi boʻlsangiz, shu yerda tayyorlaning.",
    items: [
      i("시험 안내", "Imtihon haqida", "TOPIK I · II", "/topik/guide/"), i("1급 단어", "1-daraja soʻzlari", "가족 · 시간", "/topik/words1/"), i("2급 단어", "2-daraja soʻzlari", "계획 · 경험", "/topik/words2/"), i("3급 단어", "3-daraja soʻzlari", "환경 · 영향", "/topik/words3/"),
      i("듣기 유형", "Tinglash turlari", "듣기", "/topik/listening/"), i("읽기 유형", "Oʻqish turlari", "읽기", "/topik/reading/"), i("쓰기 기초", "Yozish asoslari", "쓰기", "/topik/writing/"), i("EPS-TOPIK 안내와 연습", "EPS-TOPIK haqida va mashqlar", "EPS-TOPIK", "/topik/eps/"),
    ],
  },
];

export const section = (href: string) => MENU.find((s) => s.href === href)!;
const LINKED = MENU.flatMap((s) => s.items).flatMap((x) => (x.href ? [{ ...x, href: x.href }] : []));
/** 하위 메뉴 하나 */
export const item = (href: string) => LINKED.find((x) => x.href === href)!;

/** 한글 안내 다음의 차례. 문장, 단어, 조사와 어미, 존댓말을 번갈아 배운다. 나머지 단원은 메뉴에서 골라 배운다. */
const NEXT = `sentences/hello native/one loan/cognate grammar/subject native/family sentences/intro grammar/object native/food sentences/restaurant loan/read
grammar/place native/house native/numbers sentences/shopping polite/style sino/numbers native/verbs grammar/tense native/time sentences/time
sentences/school native/adjectives grammar/negation native/body sentences/transport grammar/others native/nature polite/honorific native/adverbs sino/pieces
grammar/connect sentences/request polite/words grammar/irregular polite/titles polite/casual polite/choose`;
/** 처음 배우는 사람이 차례로 밟는 길 */
export const PATH = [...section("/hangul/").items.map((x) => x.href!), ...NEXT.split(/\s+/).map((x) => `/${x}/`)].map(item);
/** 화면을 마친 뒤 갈 곳을 정하는 차례. 배우는 길에 없는 화면은 같은 메뉴 안에서 이어 간다. */
export const pathFrom = (href: string) => (PATH.some((x) => x.href === href) ? PATH : LINKED.filter((x) => MENU.some((s) => s.items.some((y) => y.href === href) && s.items.some((y) => y.href === x.href))));
