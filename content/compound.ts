import { type Lesson, p, q, words } from "./lesson.ts";

/** 단어 조립. 줄임말의 원리는 short.ts 에 있다. 우즈벡어는 Claude가 쓴 초안이며 원어민 검수가 필요하다. */
export const COMPOUND: Lesson[] = [
  {
    slug: "native",
    intro: ["Oson soʻzlar qoʻshilib, yangi soʻz boʻladi. Avval boʻlaklariga qarab maʼnosini toping.", "쉬운 말끼리 이어 새 말을 만듭니다. 먼저 조각을 보고 뜻을 맞혀 보세요."],
    words: [
      words("몸과 물", "Tana va suv", null, `
눈물 = koʻz yoshi = 눈 + 물
콧물 = burun suvi = 코 + 물
손목 = bilak = 손 + 목
발목 = toʻpiq = 발 + 목
손등 = qoʻl usti = 손 + 등
손바닥 = kaft = 손 + 바닥`),
      words("먹는 것", "Yeguliklar", null, `
김밥 = kimbap = 김 + 밥
비빔밥 = bibimbap (aralashtirilgan guruch) = 비비다 + 밥
볶음밥 = qovurilgan guruch = 볶다 + 밥
물고기 = baliq = 물 + 고기
떡국 = guruch kulchali shoʻrva = 떡 + 국
찬물 = sovuq suv = 차다 + 물`),
      words("자연과 집", "Tabiat va uy", null, `
빗물 = yomgʻir suvi = 비 + 물
바닷가 = dengiz boʻyi = 바다 + 가
꽃집 = gul doʻkoni = 꽃 + 집
떡집 = tteok doʻkoni = 떡 + 집
불빛 = chiroq nuri = 불 + 빛
돌다리 = tosh koʻprik = 돌 + 다리
봄비 = bahor yomgʻiri = 봄 + 비`),
    ],
    points: [p("사이 ㅅ", "Oraliq {ㅅ}", ["Baʼzan orasiga {ㅅ} qoʻshiladi va keyingi tovush qattiqlashadi yoki burunlashadi.", "가끔 사이에 ㅅ이 들어가고 뒤의 소리가 된소리나 콧소리가 됩니다."], ["코 + 물 → 콧물", "burun suvi"], ["바다 + 가 → 바닷가", "dengiz boʻyi"], ["나무 + 잎 → 나뭇잎", "daraxt bargi"])],
    quiz: [q("눈 + 물 = ___", "koʻz yoshi", ["눈물", "콧물", "빗물"]), q("꽃 + 집 = ?", "", ["gul doʻkoni", "bogʻ", "guldon"], ["{집} doʻkon maʼnosida ham keladi.", "집은 가게라는 뜻으로도 씁니다."]), q("바다 + 가 = ___", "dengiz boʻyi", ["바닷가", "바다가", "바당가"], ["Orasiga {ㅅ} qoʻshiladi.", "사이에 ㅅ이 들어갑니다."])],
  },
  {
    slug: "mixed",
    intro: ["Asl koreyscha, xitoycha ildizli va oʻzlashma soʻzlar erkin qoʻshiladi.", "고유어, 한자어, 외래어가 서로 자유롭게 붙습니다."],
    words: [
      words("외래어와 함께", "Oʻzlashma soʻz bilan", null, `
버스 정류장 = avtobus bekati = 버스 + 정류장
택시비 = taksi puli = 택시 + 비
카드값 = karta qarzi = 카드 + 값
커피숍 = kofexona = 커피 + 숍
휴대폰 = mobil telefon = 휴대 + 폰
가스비 = gaz puli = 가스 + 비`),
      words("고유어와 한자어", "Asl va xitoycha ildizli", null, `
밥상 = ovqat stoli = 밥 + 상
물병 = suv shishasi = 물 + 병
눈병 = koʻz kasalligi = 눈 + 병
옷장 = shkaf = 옷 + 장`),
      words("자주 붙는 조각", "Koʻp uchraydigan boʻlaklar", ["{-비} — pul, {-실} — xona, {-값} — narx.", "-비는 드는 돈, -실은 방, -값은 값입니다."], `
교통비 = yoʻl puli = 교통 + 비
전기 요금 = elektr toʻlovi = 전기 + 요금
식비 = ovqat puli = 식 + 비
집값 = uy narxi = 집 + 값
휴게실 = dam olish xonasi = 휴게 + 실`),
    ],
    points: [],
    quiz: [q("택시 + 비 = ?", "", ["taksi puli", "taksi haydovchisi", "taksi bekati"]), q("버스 ___에서 기다려요.", "Avtobus bekatida kutyapman.", ["정류장", "휴게실", "옷장"]), q("집 + 값 = ___", "uy narxi", ["집값", "집비", "집실"])],
  },
  {
    slug: "hada",
    intro: ["Ot + {하다} = feʼl. Oʻzbekcha “qilmoq” kabi. Bitta feʼlni bilib, oʻnlab feʼl yasaysiz.", "명사 + 하다 = 동사. 우즈벡어의 “qilmoq”과 같습니다. 하나만 알면 수십 개를 만듭니다."],
    words: [
      words("날마다 하는 일", "Kundalik ishlar", null, `
공부하다 = oʻqimoq, dars qilmoq = 공부 + 하다
일하다 = ishlamoq = 일 + 하다
운동하다 = sport qilmoq = 운동 + 하다
청소하다 = tozalamoq = 청소 + 하다
빨래하다 = kir yuvmoq = 빨래 + 하다
요리하다 = ovqat pishirmoq = 요리 + 하다
전화하다 = telefon qilmoq = 전화 + 하다
쇼핑하다 = xarid qilmoq = 쇼핑 + 하다`),
      words("사람 사이", "Odamlar bilan", null, `
인사하다 = salomlashmoq = 인사 + 하다
이야기하다 = suhbatlashmoq = 이야기 + 하다
약속하다 = vaʼda bermoq = 약속 + 하다
소개하다 = tanishtirmoq = 소개 + 하다
축하하다 = tabriklamoq = 축하 + 하다
사랑하다 = sevmoq = 사랑 + 하다
결혼하다 = turmush qurmoq = 결혼 + 하다`),
      words("상태를 나타내는 말", "Holat (sifat)", null, `
건강하다 = sogʻlom = 건강 + 하다
친절하다 = mehribon = 친절 + 하다
피곤하다 = charchagan = 피곤 + 하다
필요하다 = kerak = 필요 + 하다
깨끗하다 = toza = 깨끗 + 하다`),
    ],
    points: [p("을/를 넣기", "{을/를} bilan", ["Feʼllarda orasiga {을/를} qoʻysa ham boʻladi. Sifatlarda mumkin emas.", "동사는 사이에 을/를을 넣어도 됩니다. 형용사는 안 됩니다."], ["공부해요. = 공부를 해요.", "Dars qilaman."], ["운동했어요. = 운동을 했어요.", "Sport bilan shugʻullandim."])],
    quiz: [q("날마다 ___.", "Har kuni sport qilaman.", ["운동해요", "운동이에요", "운동 있어요"], ["{운동 + 하다 → 운동해요}.", "운동 + 하다 → 운동해요."]), q("선생님은 아주 ___.", "Ustoz juda mehribon.", ["친절해요", "친절를 해요", "친절 있어요"], ["Sifatda {을/를} qoʻyilmaydi.", "형용사에는 을/를을 넣지 않습니다."]), q("어제 방을 ___.", "Kecha xonani tozaladim.", ["청소했어요", "청소하았어요", "청소됐요"])],
  },
];
