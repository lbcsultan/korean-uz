import { type Lesson, p, q, words } from "./lesson.ts";

/** 한국 생활. 제도에 관한 내용은 바뀔 수 있으므로 원문 주소를 links 에 함께 적는다. 우즈벡어는 원어민 검수가 필요하다. */
export const LIFE: Lesson[] = [
  {
    slug: "airport",
    intro: ["Koreyadagi birinchi qadam. Belgilarni oʻqish va qisqa javob berishni mashq qilamiz.", "한국에서의 첫걸음입니다. 표지를 읽고 짧게 대답하는 연습을 합니다."],
    words: [words("공항", "Aeroport", null, `
입국 = mamlakatga kirish
출국 = mamlakatdan chiqish
입국 심사 = pasport nazorati
세관 = bojxona
여권 = pasport
비자 = viza
짐 = yuk
짐 찾는 곳 = yuk olish joyi
환승 = boshqa reysga oʻtish
도착 = kelish
출발 = joʻnash
공항버스 = aeroport avtobusi`)],
    points: [
      p("입국 심사에서", "Pasport nazoratida", null, ["왜 오셨어요?", "Nima maqsadda keldingiz?"], ["유학하러 왔어요.", "Oʻqish uchun keldim."], ["일하러 왔어요.", "Ishlash uchun keldim."], ["얼마나 있을 거예요?", "Qancha vaqt boʻlasiz?"]),
      p("공항에서 나오기", "Aeroportdan chiqish", null, ["짐이 안 나왔어요.", "Yukim chiqmadi."], ["공항버스는 어디에서 타요?", "Aeroport avtobusiga qayerda chiqiladi?"], ["환전하고 싶어요.", "Pul almashtirmoqchiman."]),
    ],
    quiz: [q("“왜 오셨어요?” — ___", ["Siz talabasiz.", "당신은 유학생입니다."], ["유학하러 왔어요.", "짐이 안 나왔어요.", "환전하고 싶어요."]), q("가방을 찾아요. 어디로 가요?", "Sumkangizni olmoqchisiz.", ["짐 찾는 곳", "출국", "환승"]), q("___을 보여 주세요.", "Pasportingizni koʻrsating.", ["여권", "세관", "도착"])],
  },
  {
    slug: "registration",
    intro: ["Koreyada 90 kundan ortiq yashaydiganlar kelgan kunidan boshlab 90 kun ichida roʻyxatdan oʻtadi.", "한국에 90일 넘게 머무는 사람은 들어온 날부터 90일 안에 외국인등록을 합니다."],
    words: [words("외국인등록", "Roʻyxatdan oʻtish", null, `
외국인등록증 = chet ellik ID kartasi
신청서 = ariza blankasi
여권 = pasport
사진 = fotosurat
체류지 = yashash manzili
재학 증명서 = oʻqish joyidan maʼlumotnoma
임대차 계약서 = ijara shartnomasi
방문 예약 = borish uchun oldindan yozilish
지문 = barmoq izi
수수료 = toʻlov`)],
    points: [
      p("준비할 것", "Nima tayyorlanadi", ["Ariza, pasport, bitta rasm (3,5 × 4,5 sm), yashash joyi hujjati va viza turiga mos hujjatlar. Borishdan oldin rasmiy saytdan tekshiring.", "신청서, 여권, 사진 1장(3.5 × 4.5cm), 사는 곳을 보여 주는 서류, 비자에 맞는 서류. 가기 전에 공식 사이트에서 확인하세요."], ["외국인등록을 하러 왔어요.", "Chet ellik sifatida roʻyxatdan oʻtgani keldim."], ["어떤 서류가 필요해요?", "Qanday hujjatlar kerak?"], ["예약했어요.", "Oldindan yozilganman."]),
      p("이사했을 때", "Koʻchganda", ["Yangi uyga koʻchsangiz, 15 kun ichida xabar bering.", "새 집으로 이사하면 15일 안에 신고하세요."], ["이사했어요.", "Koʻchdim."], ["주소를 바꾸고 싶어요.", "Manzilimni oʻzgartirmoqchiman."]),
      p("도움 받기", "Yordam olish", ["1345 — chet elliklar uchun maʼlumot markazi. Rasmiy roʻyxatda oʻzbek tili yoʻq, rus tili bor.", "1345는 외국인종합안내센터입니다. 공식 목록에 우즈벡어는 없고 러시아어는 있습니다."], ["러시아어로 상담할 수 있어요?", "Ruscha maslahat olsa boʻladimi?"]),
    ],
    links: [["외국인등록 (찾기쉬운 생활법령정보)", "https://www.easylaw.go.kr/CSA/template/hwp/csm/2853/2-3-1-1/parsed/content.view.html"], ["외국인종합안내센터 1345", "https://immigration.go.kr/immigration/1530/subview.do"]],
    quiz: [q("외국인등록은 ___ 안에 해요.", "90 kundan ortiq yashaydigan boʻlsangiz", ["90일", "90주", "1년"]), q("이사하면 ___ 안에 신고해요.", "Yangi manzil haqida xabar berish", ["15일", "3달", "1년"]), q("어떤 ___가 필요해요?", "Qanday hujjatlar kerak?", ["서류", "지문", "사진기"])],
  },
  {
    slug: "bank",
    intro: ["Hisob ochish va pul joʻnatish. Hech qachon parolingizni boshqaga aytmang va kartangizni birovga bermang.", "통장을 만들고 돈을 보내는 말입니다. 비밀번호를 남에게 말하지 말고 카드를 빌려주지 마세요."],
    words: [words("은행", "Bank", null, `
통장 = bank daftarchasi, hisob
계좌 번호 = hisob raqami
카드 = karta
현금 = naqd pul
입금 = hisobga pul qoʻyish
출금 = pul yechish
송금 = pul joʻnatish
환전 = valyuta almashtirish
비밀번호 = parol
이체 = pul oʻtkazish
잔액 = qoldiq
현금 인출기 = bankomat`)],
    points: [
      p("창구에서", "Darchada", null, ["통장을 만들고 싶어요.", "Hisob ochmoqchiman."], ["우즈베키스탄에 돈을 보내고 싶어요.", "Oʻzbekistonga pul joʻnatmoqchiman."], ["수수료가 얼마예요?", "Toʻlovi qancha?"]),
      p("조심하세요", "Ehtiyot boʻling", ["Hisobingizni pulga sotish yoki berish — jinoyat. Telefonda parol soʻrashsa, darhol goʻshakni qoʻying.", "통장을 남에게 팔거나 빌려주면 범죄입니다. 전화로 비밀번호를 물으면 바로 끊으세요."], ["비밀번호는 말할 수 없어요.", "Parolni ayta olmayman."]),
    ],
    quiz: [q("돈을 보내요. = ___", "pul joʻnatish", ["송금", "환전", "잔액"]), q("돈을 찾아요. = ___", "pul yechish", ["출금", "입금", "계좌"]), q("전화로 비밀번호를 물어요. 어떻게 해요?", ["Telefonda parol soʻrashyapti.", "전화로 비밀번호를 묻습니다."], ["전화를 끊어요.", "번호를 말해요.", "카드를 줘요."])],
  },
  {
    slug: "mobile",
    intro: ["SIM-karta va tarif tanlash.", "유심과 요금제를 고르는 말입니다."],
    words: [words("휴대폰", "Telefon", null, `
유심 = SIM-karta
요금제 = tarif
요금 = toʻlov
데이터 = internet trafigi
충전 = toʻldirish; quvvatlash
개통 = raqamni ulash
선불 = oldindan toʻlov
후불 = keyin toʻlov
번호 = raqam
본인 인증 = shaxsni tasdiqlash
약정 = muddatli shartnoma
해지 = shartnomani bekor qilish`)],
    points: [p("가게에서", "Doʻkonda", null, ["유심을 사고 싶어요.", "SIM-karta olmoqchiman."], ["한 달에 얼마예요?", "Bir oyga qancha?"], ["데이터가 얼마나 있어요?", "Internet qancha beriladi?"], ["약정이 있어요?", "Muddatli shartnoma bormi?"], ["제 이름으로 개통해 주세요.", "Mening nomimga ulab bering."])],
    quiz: [q("먼저 돈을 내요. = ___", "oldindan toʻlov", ["선불", "후불", "해지"]), q("한 달에 ___예요?", "Bir oyga qancha?", ["얼마", "언제", "며칠"]), q("배터리가 없어요. ___해야 해요.", "Batareya tugadi. Quvvatlash kerak.", ["충전", "개통", "약정"])],
  },
  {
    slug: "house",
    intro: ["Koreyada uy ijarasida katta garov puli olinadi. Shartnomani imzolashdan oldin hammasini soʻrang.", "한국에서는 집을 빌릴 때 보증금을 냅니다. 계약서에 서명하기 전에 모두 물어보세요."],
    words: [words("집 구하기", "Uy topish", null, `
월세 = oylik ijara
전세 = garov evaziga ijara = = Katta garov puli berib, oylik toʻlanmaydi. = 큰 보증금을 맡기고 달마다 돈을 내지 않습니다.
보증금 = garov puli
관리비 = xizmat haqi
계약 = shartnoma
집주인 = uy egasi
세입자 = ijarachi
부동산 = koʻchmas mulk idorasi
원룸 = bir xonali kvartira
고시원 = juda kichik xona
난방 = isitish
층 = qavat`)],
    points: [
      p("집 볼 때", "Uyni koʻrganda", null, ["월세가 얼마예요?", "Oylik ijara qancha?"], ["보증금이 얼마예요?", "Garov puli qancha?"], ["관리비에 뭐가 들어가요?", "Xizmat haqiga nimalar kiradi?"], ["방을 볼 수 있어요?", "Xonani koʻrsam boʻladimi?"]),
      p("문제가 있을 때", "Muammo boʻlsa", null, ["보일러가 고장 났어요.", "Isitish qozoni buzildi."], ["물이 안 나와요.", "Suv kelmayapti."], ["언제 고쳐 주세요?", "Qachon tuzatib berasiz?"]),
    ],
    quiz: [q("달마다 내는 집값 = ___", "oylik ijara", ["월세", "보증금", "난방"]), q("보일러가 고장 ___.", "Isitish qozoni buzildi.", ["났어요", "갔어요", "봤어요"]), q("관리비에 뭐가 ___?", "Xizmat haqiga nimalar kiradi?", ["들어가요", "나와요", "일어나요"])],
  },
  {
    slug: "hospital",
    intro: ["Belgini ayta olsangiz, shifokor yordam bera oladi. Shoshilinch holatda 119 ga qoʻngʻiroq qiling.", "어디가 아픈지 말할 수 있으면 도움을 받을 수 있습니다. 급할 때는 119에 전화하세요."],
    words: [words("아플 때", "Kasal boʻlganda", null, `
접수 = roʻyxatdan oʻtish
처방전 = retsept
약 = dori
열 = isitma
기침 = yoʻtal
콧물 = burun oqishi
배탈 = oshqozon buzilishi
내과 = terapevt
치과 = stomatolog
정형외과 = ortoped
식후 = ovqatdan keyin
하루 세 번 = kuniga uch marta`)],
    points: [
      p("어디가 아파요?", "Qayeringiz ogʻriyapti?", null, ["머리가 아파요.", "Boshim ogʻriyapti."], ["열이 나요.", "Isitmam bor."], ["기침을 해요.", "Yoʻtalyapman."], ["어제부터 아팠어요.", "Kechadan beri ogʻriyapti."]),
      p("약국에서", "Dorixonada", null, ["하루에 몇 번 먹어요?", "Kuniga necha marta ichaman?"], ["식사 후에 드세요.", "Ovqatdan keyin iching."]),
      p("급할 때", "Shoshilinch holatda", ["119 — tez yordam va oʻt oʻchirish, 112 — politsiya.", "119는 구급차와 소방서, 112는 경찰입니다."], ["도와주세요!", "Yordam bering!"], ["사람이 다쳤어요.", "Odam jarohatlandi."], ["여기 주소는요.", "Bu yerning manzili..."]),
    ],
    quiz: [q("구급차가 필요해요. 몇 번이에요?", "Tez yordam kerak.", ["119", "112", "1345"].map((x) => `${x}번`)), q("열이 ___.", "Isitmam bor.", ["나요", "가요", "해요"]), q("식후 = ___", "ovqatdan keyin", ["밥을 먹은 뒤", "밥을 먹기 전", "자기 전"])],
  },
  {
    slug: "signs",
    intro: ["Koʻchada koʻradigan yozuvlar. Avval oʻqing, keyin maʼnosini tekshiring.", "길에서 보는 글입니다. 먼저 읽고 뜻을 확인하세요."],
    words: [
      words("들어갈 때", "Kirishda", null, `
출입 금지 = kirish taqiqlangan
관계자 외 출입 금지 = begonalarga kirish mumkin emas
입구 = kirish
출구 = chiqish
미세요 = itaring
당기세요 = torting
영업 중 = ochiq
휴무 = dam olish kuni (yopiq)
화장실 = hojatxona`),
      words("하면 안 되는 일", "Taqiqlar", null, `
금연 = chekish taqiqlangan
주차 금지 = toʻxtash mumkin emas
촬영 금지 = suratga olish mumkin emas
음식물 반입 금지 = ovqat bilan kirish mumkin emas
만지지 마세요 = tegmang
조용히 = tinch
고장 = buzilgan`),
      words("버리는 곳", "Chiqindi", ["Koreyada chiqindi ajratib tashlanadi.", "한국에서는 쓰레기를 나누어 버립니다."], `
분리수거 = chiqindini ajratish
일반 쓰레기 = oddiy chiqindi
음식물 쓰레기 = ovqat chiqindisi
재활용 = qayta ishlanadigan
종량제 봉투 = maxsus pullik paket`),
    ],
    points: [],
    quiz: [q("금연", ["Bu yerda nima mumkin emas?", "여기에서 무엇을 하면 안 돼요?"], ["chekish", "uxlash", "suratga olish"]), q("문에 “당기세요”", ["Nima qilasiz?", "어떻게 할까요?"], ["Eshikni oʻzimga tortaman", "Eshikni itaraman", "Eshikni taqillataman"]), q("고장", ["Lift eshigida yozilgan.", "엘리베이터 문에 쓰여 있습니다."], ["Lift ishlamayapti", "Lift tekin", "Lift yangi"])],
  },
  {
    slug: "ingredients",
    intro: ["Doʻkondagi mahsulot orqasidagi yozuvni oʻqish. Halol ovqat yoki allergiya uchun muhim.", "가게에서 파는 음식 뒷면의 글을 읽습니다. 할랄 음식을 찾거나 알레르기가 있을 때 중요합니다."],
    words: [
      words("고기", "Goʻsht", null, `
돼지고기 = choʻchqa goʻshti
돈육 = choʻchqa goʻshti (yorliqda)
소고기 = mol goʻshti
우육 = mol goʻshti (yorliqda)
닭고기 = tovuq goʻshti
계육 = tovuq goʻshti (yorliqda)
양고기 = qoʻy goʻshti
돼지기름 = choʻchqa yogʻi
돈지 = choʻchqa yogʻi (yorliqda)
젤라틴 = jelatin = = Choʻchqadan olingan boʻlishi mumkin. = 돼지에서 나온 것일 수 있습니다.`),
      words("그 밖의 재료", "Boshqa tarkib", null, `
술 = spirtli ichimlik
맛술 = pazandalik vinosi = = Tarkibida spirt boʻlishi mumkin. = 알코올이 들어 있을 수 있습니다.
달걀 = tuxum
우유 = sut
밀 = bugʻdoy
땅콩 = yeryongʻoq
새우 = krevetka
원재료명 = tarkibi
유통 기한 = sotish muddati
소비 기한 = isteʼmol muddati
할랄 인증 = halol sertifikati`),
    ],
    points: [p("물어보기", "Soʻrash", null, ["이거 돼지고기예요?", "Bu choʻchqa goʻshtimi?"], ["국물에 돼지고기가 들어갔어요?", "Shoʻrvasida choʻchqa goʻshti bormi?"], ["술이 들어가요?", "Spirt qoʻshilganmi?"], ["땅콩 알레르기가 있어요.", "Yeryongʻoqqa allergiyam bor."])],
    quiz: [q("원재료명: 밀, 돈육, 소금", ["Choʻchqa goʻshti bormi?", "돼지고기가 들어 있나요?"], ["Ha, bor", "Yoʻq", "Yozilmagan"], ["{돈육} — choʻchqa goʻshti.", "돈육은 돼지고기입니다."]), q("원재료명: 우육, 간장, 마늘", ["Qanday goʻsht?", "무슨 고기일까요?"], ["mol goʻshti", "choʻchqa goʻshti", "tovuq goʻshti"], ["{우육} — mol goʻshti.", "우육은 소고기입니다."]), q("돼지고기가 ___?", "Choʻchqa goʻshti bormi?", ["들어가요", "나가요", "일어나요"])],
  },
];
