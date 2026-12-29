/** 규칙(lib/pronounce.ts)으로 나오지 않는 단어의 소리. 카드가 함께 쓴다. 단어를 늘리면서 여기에 더한다. */
const TENSE = "Qattiqlashish";
export const IRREGULAR = new Map<string, { sound: string; why: string }>([
  ["손가락", { sound: "손까락", why: TENSE }], ["발가락", { sound: "발까락", why: TENSE }], ["물고기", { sound: "물꼬기", why: TENSE }],
  ["열쇠", { sound: "열쐬", why: TENSE }], ["맛없다", { sound: "마덥따", why: `Patchimning soddalashishi, ${TENSE}` }],
  // 규칙으로 나오지 않는 된소리
  ["손등", { sound: "손뜽", why: TENSE }],
  ["손바닥", { sound: "손빠닥", why: TENSE }],
  ["눈병", { sound: "눈뼝", why: TENSE }],
  ["물병", { sound: "물뼝", why: TENSE }],
  ["불빛", { sound: "불삗", why: TENSE }],
  ["봄비", { sound: "봄삐", why: TENSE }],
  ["비빔밥", { sound: "비빔빱", why: TENSE }],
  ["발전", { sound: "발쩐", why: TENSE }],
  ["결정하다", { sound: "결쩡하다", why: TENSE }],
  ["발생하다", { sound: "발쌩하다", why: TENSE }],
  ["출석", { sound: "출썩", why: TENSE }],
  ["설사", { sound: "설싸", why: TENSE }],
  ["월세", { sound: "월쎄", why: TENSE }],
  ["내과", { sound: "내꽈", why: TENSE }],
  ["치과", { sound: "치꽈", why: TENSE }],
  ["정형외과", { sound: "정형외꽈", why: TENSE }],
  ["여권", { sound: "여꿘", why: TENSE }],
  ["원룸", { sound: "원룸", why: "" }],
]);
