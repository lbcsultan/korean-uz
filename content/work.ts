import { type Lesson, p, q, words } from "./lesson.ts";

/** 일터 한국어. 우즈벡어는 Claude가 쓴 초안이며 원어민 검수가 필요하다. */
export const WORK: Lesson[] = [
  {
    slug: "safety",
    intro: ["Bu soʻzlar hayotni saqlaydi. Tushunmasangiz, ishni boshlamang va soʻrang.", "목숨을 지키는 말입니다. 모르면 일을 시작하지 말고 물어보세요."],
    words: [
      words("표지의 말", "Belgilardagi soʻzlar", null, `
위험 = xavfli
주의 = ehtiyot boʻling
경고 = ogohlantirish
금지 = taqiqlanadi
안전제일 = xavfsizlik birinchi oʻrinda
접근 금지 = yaqinlashmang
고압 전기 = yuqori kuchlanish
화기 엄금 = olov yoqish qatʼiyan man etiladi
비상구 = favqulodda chiqish
소화기 = oʻt oʻchirgich
추락 주의 = yiqilishdan ehtiyot boʻling
미끄럼 주의 = sirpanchiq
감전 주의 = tok urishidan ehtiyot boʻling`),
      words("보호구", "Himoya vositalari", null, `
안전모 = kaska
안전화 = himoya poyabzali
안전띠 = xavfsizlik kamari
장갑 = qoʻlqop
보안경 = himoya koʻzoynagi
귀마개 = quloq tiqini
방진 마스크 = changdan niqob`),
    ],
    points: [
      p("지시", "Koʻrsatmalar", null, ["안전모를 쓰세요.", "Kaskani kiying."], ["장갑을 끼세요.", "Qoʻlqop kiying."], ["기계를 끄세요.", "Mashinani oʻchiring."], ["위험해요! 나오세요!", "Xavfli! Chiqing!"]),
      p("쓰다, 신다, 끼다, 매다", "“Kiymoq” uchun toʻrt xil feʼl", ["Boshga {쓰다}, oyoqqa {신다}, qoʻlga {끼다}, kamarga {매다}.", "머리에는 쓰다, 발에는 신다, 손에는 끼다, 띠에는 매다."], ["안전화를 신으세요.", "Himoya poyabzalini kiying."], ["안전띠를 매세요.", "Xavfsizlik kamarini taqing."]),
    ],
    quiz: [q("안전모를 ___.", "Kaskani kiying.", ["쓰세요", "신으세요", "매세요"], ["Boshga {쓰다}.", "머리에는 쓰다입니다."]), q("불이 났어요. 어디로 나가요?", "Yongʻin chiqdi. Qayerdan chiqasiz?", ["비상구", "창고", "휴게실"]), q("접근 금지", ["Nima qilasiz?", "어떻게 할까요?"], ["Yaqinlashmayman", "Tugmani bosaman", "Tezroq yuraman"]), q("안전화를 ___.", "Himoya poyabzalini kiying.", ["신으세요", "쓰세요", "끼세요"], ["Oyoqqa {신다}.", "발에는 신다입니다."])],
  },
  {
    slug: "tools",
    intro: ["Zavod, qurilish va fermada koʻp uchraydigan asboblar.", "공장, 공사장, 농장에서 자주 쓰는 도구입니다."],
    words: [
      words("공구", "Asboblar", null, `
망치 = bolgʻa
못 = mix
드라이버 = otvertka
나사 = vint
펜치 = ombir
스패너 = gayka kaliti
톱 = arra
드릴 = drel
줄자 = ruletka (oʻlchov)
사다리 = narvon
삽 = belkurak
칼 = pichoq
테이프 = skotch`),
      words("기계와 물건", "Mashina va buyumlar", null, `
기계 = mashina, uskuna
지게차 = yuk koʻtargich (pogruzchik)
크레인 = kran
용접기 = payvandlash apparati
컨베이어 = konveyer
상자 = quti
부품 = ehtiyot qism
재료 = xomashyo
창고 = ombor
전원 = elektr manbai
수레 = aravacha`),
    ],
    points: [p("쓰는 말", "Iboralar", null, ["망치 좀 주세요.", "Bolgʻani bering."], ["나사를 조이세요.", "Vintni mahkamlang."], ["나사를 푸세요.", "Vintni boʻshating."], ["기계가 멈췄어요.", "Mashina toʻxtab qoldi."], ["기계가 고장 났어요.", "Mashina buzildi."])],
    quiz: [q("못을 박아요. 무엇이 필요해요?", "Mix qoqmoqchisiz. Nima kerak?", ["망치", "줄자", "테이프"]), q("나사를 ___.", "Vintni mahkamlang.", ["조이세요", "푸세요", "읽으세요"]), q("길이를 재요. = ___", "uzunlikni oʻlchash uchun", ["줄자", "삽", "수레"]), q("높은 곳에 올라가요. = ___", "baland joyga chiqish uchun", ["사다리", "상자", "펜치"])],
  },
  {
    slug: "orders",
    intro: ["Ish joyida gaplar qisqa va tez boʻladi. Eshitib tushunish muhim. Tushunmasangiz, takrorlab soʻrang.", "일터의 말은 짧고 빠릅니다. 알아듣는 것이 중요합니다. 모르면 되물으세요."],
    words: [words("움직임", "Harakatlar", null, `
옮기다 = koʻchirmoq, tashimoq
들다 = koʻtarmoq
놓다 = qoʻymoq
넣다 = solmoq
빼다 = chiqarib olmoq
누르다 = bosmoq
돌리다 = burmoq
자르다 = kesmoq
붙이다 = yopishtirmoq
쌓다 = taxlamoq
정리하다 = tartibga keltirmoq
포장하다 = oʻramoq, qadoqlamoq`)],
    points: [
      p("지시를 듣기", "Topshiriqni tushunish", null, ["이것 좀 옮기세요.", "Buni koʻchiring."], ["상자를 저기에 쌓으세요.", "Qutilarni u yerga taxlang."], ["이 버튼을 누르지 마세요.", "Bu tugmani bosmang."], ["빨리 좀 해 주세요.", "Tezroq qiling."], ["잠깐 멈추세요.", "Bir oz toʻxtang."]),
      p("대답하고 되묻기", "Javob berish va qayta soʻrash", null, ["네, 알겠습니다.", "Ha, tushundim."], ["다 했습니다.", "Tugatdim."], ["이렇게 하면 돼요?", "Shunday qilsam boʻladimi?"], ["어디에 놓을까요?", "Qayerga qoʻyay?"], ["다시 한번 보여 주세요.", "Yana bir marta koʻrsating."]),
    ],
    quiz: [q("“상자를 저기에 쌓으세요.”", ["Nima qilasiz?", "무엇을 해야 할까요?"], ["Qutilarni taxlayman", "Qutilarni ochaman", "Qutilarni tashlayman"]), q("“버튼을 누르지 마세요.”", ["Nima qilasiz?", "어떻게 해야 할까요?"], ["Tugmani bosmayman", "Tugmani bosaman", "Tugmani tozalayman"]), q("일을 끝냈어요: ___", ["Ish tugadi. Boshliqqa nima deysiz?", "일을 마쳤습니다. 반장님께 뭐라고 할까요?"], ["다 했습니다.", "모르겠습니다.", "누르세요."]), q("어디에 ___?", "Qayerga qoʻyay?", ["놓을까요", "먹을까요", "갈까요"])],
  },
  {
    slug: "pay",
    intro: ["Shartnoma va maosh varaqasidagi soʻzlarni bilish huquqingizni himoya qiladi.", "계약서와 급여 명세서의 말을 알면 내 권리를 지킬 수 있습니다."],
    words: [
      words("시간", "Vaqt", null, `
근무 시간 = ish vaqti
출근 = ishga kelish
퇴근 = ishdan ketish
쉬는 시간 = tanaffus
주간 = kunduzgi smena
야간 = tungi smena
교대 = smena almashish
야근 = kechki qoʻshimcha ish
특근 = dam olish kunidagi ish
휴일 = dam olish kuni`),
      words("돈", "Pul", null, `
월급 = oylik maosh
시급 = soatlik haq
최저 임금 = eng kam ish haqi
수당 = qoʻshimcha toʻlov
급여 명세서 = maosh varaqasi
공제 = ushlab qolish
세금 = soliq
퇴직금 = ishdan ketish puli
근로 계약서 = mehnat shartnomasi`),
    ],
    points: [
      p("물어보기", "Soʻrash", null, ["몇 시부터 몇 시까지 일해요?", "Soat nechadan nechagacha ishlaymiz?"], ["월급날이 언제예요?", "Maosh kuni qachon?"], ["이 돈은 뭐예요?", "Bu qanday pul?"], ["계약서를 한 장 주세요.", "Shartnomaning bir nusxasini bering."]),
      p("월급을 못 받았을 때", "Maosh berilmasa", ["Chet ellik ishchilar maslahat markazi: 1577-0071. 17 tilda xizmat koʻrsatadi, oʻzbek tili borligini oldin soʻrang.", "외국인력상담센터 1577-0071. 17개 언어로 상담합니다. 우즈벡어가 되는지는 먼저 물어보세요."], ["월급을 못 받았어요.", "Maoshimni olmadim."], ["상담하고 싶어요.", "Maslahat olmoqchiman."]),
    ],
    links: [["고용노동부 안내 (1577-0071)", "https://www.moel.go.kr/local/daegu/news/notice/noticeView.do?bbs_seq=20260401120"]],
    quiz: [q("밤에 일해요. = ___ 근무", "tungi smena", ["야간", "주간", "휴일"]), q("한 시간에 받는 돈 = ___", "soatlik haq", ["시급", "월급", "세금"]), q("월급을 못 ___.", "Maoshimni olmadim.", ["받았어요", "줬어요", "샀어요"])],
  },
  {
    slug: "injury",
    intro: ["Jarohat olsangiz, kichik boʻlsa ham darhol ayting. Yashirish xavfli.", "다치면 작은 상처라도 바로 말하세요. 숨기면 위험합니다."],
    words: [words("다침", "Jarohat", null, `
다치다 = jarohat olmoq
피가 나다 = qon ketmoq
부러지다 = sinmoq (suyak)
데다 = kuymoq (terisi)
베이다 = kesilib ketmoq
넘어지다 = yiqilmoq
떨어지다 = balanddan tushmoq
어지럽다 = boshi aylanmoq
구급차 = tez yordam mashinasi
구급상자 = birinchi yordam qutisi
산재 = ish joyidagi baxtsiz hodisa
산재 보험 = ishlab chiqarish jarohati sugʻurtasi`)],
    points: [
      p("바로 말하기", "Darhol aytish", null, ["손을 다쳤어요.", "Qoʻlim jarohatlandi."], ["피가 나요.", "Qon ketyapti."], ["허리가 아파요.", "Belim ogʻriyapti."], ["구급차를 불러 주세요.", "Tez yordam chaqiring."]),
      p("쉬어야 할 때", "Dam olish kerak boʻlsa", null, ["몸이 안 좋아요.", "Oʻzimni yomon his qilyapman."], ["오늘 병원에 가도 될까요?", "Bugun shifoxonaga borsam boʻladimi?"], ["조금 쉬고 싶어요.", "Biroz dam olmoqchiman."]),
      p("병원에서", "Shifoxonada", ["Ish paytida jarohat olgan boʻlsangiz, buni shifokorga albatta ayting. Sugʻurta uchun muhim.", "일하다가 다쳤으면 의사에게 꼭 말하세요. 산재 보험에 중요합니다."], ["일하다가 다쳤어요.", "Ish paytida jarohat oldim."], ["언제 다쳤어요?", "Qachon jarohat oldingiz?"]),
    ],
    quiz: [q("손을 ___.", "Qoʻlim jarohatlandi.", ["다쳤어요", "닫았어요", "담았어요"]), q("피가 ___.", "Qon ketyapti.", ["나요", "해요", "봐요"]), q("많이 다쳤어요. 먼저 뭐라고 해요?", "Qattiq jarohatlandingiz. Avval nima deysiz?", ["구급차를 불러 주세요.", "수고하셨습니다.", "다음에 할게요."])],
  },
];
