/**
 * 로마자에 대응하는 한글. 우즈벡어와 영어에서 온 말을 한글로 적을 때의 자모를 기준으로 한다.
 * 보기는 우즈벡어에서도 비슷하게 말하는 낱말이나 이름이다. 우즈벡어는 원어민 검수가 필요하다.
 */
export interface Latin {
  letter: string;
  /** 대응하는 자모. 여럿이면 자주 쓰는 것부터 */
  ko: string[];
  vowel?: true;
  /** 한국어에 없는 소리라 가장 가까운 글자로 적는 것 */
  near?: true;
  ex: string;
  uz: string;
}
const c = (letter: string, ko: string, ex: string, uz: string): Latin => ({ letter, ko: ko.split(" "), ex, uz });
const v = (letter: string, ko: string, ex: string, uz: string): Latin => ({ ...c(letter, ko, ex, uz), vowel: true });
const n = (letter: string, ko: string, ex: string, uz: string): Latin => ({ ...c(letter, ko, ex, uz), near: true });

export const LATIN: { ko: string; uz: string; list: Latin[] }[] = [
  {
    ko: "우즈벡어 알파벳", uz: "Oʻzbek alifbosi",
    list: [
      v("A a", "ㅏ ㅐ", "바나나", "banan"), c("B b", "ㅂ", "버스", "avtobus"), c("D d", "ㄷ", "드라마", "drama"), v("E e", "ㅔ ㅐ", "메뉴", "menyu"),
      n("F f", "ㅍ", "커피", "kofe"), c("G g", "ㄱ", "가스", "gaz"), c("H h", "ㅎ", "할랄", "halol"), v("I i", "ㅣ", "피자", "pitsa"),
      c("J j", "ㅈ", "재즈", "jaz"), c("K k", "ㅋ", "카메라", "kamera"), c("L l", "ㄹ", "레몬", "limon"), c("M m", "ㅁ", "모델", "model"),
      c("N n", "ㄴ", "노트북", "noutbuk"), v("O o", "ㅗ ㅓ", "로봇", "robot"), c("P p", "ㅍ", "피아노", "pianino"), n("Q q", "ㅋ", "카자흐스탄", "Qozogʻiston"),
      c("R r", "ㄹ", "라디오", "radio"), c("S s", "ㅅ", "서비스", "servis"), c("T t", "ㅌ", "택시", "taksi"), v("U u", "ㅜ", "쿠폰", "kupon"),
      n("V v", "ㅂ", "비자", "viza"), n("X x", "ㅎ", "부하라", "Buxoro"), v("Y y", "ㅑ ㅕ ㅛ ㅠ", "요가", "yoga"), n("Z z", "ㅈ", "우즈베키스탄", "Oʻzbekiston"),
      v("Oʻ oʻ", "ㅗ ㅜ", "오시", "Oʻsh"), n("Gʻ gʻ", "ㄱ", "페르가나", "Fargʻona"), c("Sh sh", "ㅅ", "샴푸", "shampun"), c("Ch ch", "ㅊ", "챔피언", "chempion"),
      c("Ng ng", "ㅇ", "캥거루", "kenguru"),
    ],
  },
  {
    ko: "영어에만 있는 글자", uz: "Faqat ingliz tilidagi harflar",
    list: [c("C c", "ㅋ ㅅ", "컴퓨터", "computer"), v("W w", "ㅘ ㅝ ㅟ", "와이파이", "Wi-Fi")],
  },
];
