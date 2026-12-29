/** 받침 27개. 앱에서 쓰는 차례대로 묶는다. 우즈벡어는 Claude가 쓴 초안이며 원어민 검수가 필요하다. */
export const FINAL_GROUPS: { ko: string; uz: string; list: string[] }[] = [
  { ko: "기본 받침", uz: "Asosiy patchimlar", list: [..."ㄱㄴㄷㄹㅁㅂㅇ"] },
  { ko: "소리가 바뀌는 받침", uz: "Boshqacha oʻqiladigan patchimlar", list: [..."ㅅㅈㅊㅋㅌㅍㅎㄲㅆ"] },
  { ko: "겹받침", uz: "Qoʻsh patchimlar", list: [..."ㄳㄵㄶㄺㄻㄼㄽㄾㄿㅀㅄ"] },
];

/** 받침마다 실제로 쓰는 말 하나 */
export const FINAL_WORDS: Record<string, { ko: string; uz: string }> = {
  ㄱ: { ko: "책", uz: "kitob" },
  ㄴ: { ko: "손", uz: "qoʻl" },
  ㄷ: { ko: "듣다", uz: "tinglamoq" },
  ㄹ: { ko: "물", uz: "suv" },
  ㅁ: { ko: "밤", uz: "tun" },
  ㅂ: { ko: "집", uz: "uy" },
  ㅇ: { ko: "공", uz: "toʻp" },
  ㅅ: { ko: "옷", uz: "kiyim" },
  ㅈ: { ko: "낮", uz: "kunduz" },
  ㅊ: { ko: "꽃", uz: "gul" },
  ㅋ: { ko: "부엌", uz: "oshxona" },
  ㅌ: { ko: "밭", uz: "dala" },
  ㅍ: { ko: "잎", uz: "barg" },
  ㅎ: { ko: "좋다", uz: "yaxshi" },
  ㄲ: { ko: "밖", uz: "tashqari" },
  ㅆ: { ko: "있다", uz: "bor" },
  ㄳ: { ko: "몫", uz: "ulush" },
  ㄵ: { ko: "앉다", uz: "oʻtirmoq" },
  ㄶ: { ko: "많다", uz: "koʻp" },
  ㄺ: { ko: "닭", uz: "tovuq" },
  ㄻ: { ko: "삶", uz: "hayot" },
  ㄼ: { ko: "여덟", uz: "sakkiz" },
  ㄽ: { ko: "외곬", uz: "yagona yoʻl (kam uchraydi)" },
  ㄾ: { ko: "핥다", uz: "yalamoq" },
  ㄿ: { ko: "읊다", uz: "sheʼr aytmoq" },
  ㅀ: { ko: "잃다", uz: "yoʻqotmoq" },
  ㅄ: { ko: "값", uz: "narx" },
};
