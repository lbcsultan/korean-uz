/** 한글 안내의 '읽어 보기' 단어. 쓰인 대로 소리 나는 말만 넣는다. 우즈벡어는 원어민 검수가 필요하다. */
export const startId = (ko: string) => `start:${ko}`;
const w = (ko: string, uz: string) => ({ id: startId(ko), ko, uz });
export const START_WORDS = {
  open: [
    w("아이", "bola"), w("우유", "sut"), w("나무", "daraxt"), w("나비", "kapalak"), w("다리", "oyoq (sondan toʻpiqqacha); koʻprik"), w("머리", "bosh; soch"),
    w("바다", "dengiz"), w("비", "yomgʻir"), w("소", "sigir"), w("코", "burun"), w("포도", "uzum"), w("지도", "xarita"),
  ],
  closed: [
    w("눈", "koʻz; qor"), w("손", "qoʻl"), w("발", "oyoq (toʻpiqdan pasti)"), w("물", "suv"), w("산", "togʻ"), w("밥", "guruch; ovqat"),
    w("집", "uy"), w("문", "eshik"), w("공", "toʻp"), w("한국", "Koreya"), w("사람", "odam"), w("친구", "doʻst"),
  ],
};
