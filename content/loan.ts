import { type Lesson, p, q, words } from "./lesson.ts";

/** 외래어. 우즈벡어는 Claude가 쓴 초안이며 원어민 검수가 필요하다. */
export const LOAN: Lesson[] = [
  {
    slug: "read",
    intro: ["Koreyschada undoshlar yonma-yon turolmaydi. Shuning uchun chet el soʻziga {ㅡ} yoki {ㅣ} qoʻshiladi va soʻz uzayadi.", "한국어에서는 자음이 나란히 올 수 없습니다. 그래서 외국말에 ㅡ나 ㅣ가 들어가 말이 길어집니다."],
    points: [
      p("ㅡ 넣기", "{ㅡ} qoʻshiladi", ["s, t, k, d kabi undoshlar yolgʻiz qolsa.", "s, t, k, d 같은 자음이 홀로 남을 때."], ["스포츠", "sport"], ["크림", "krem; qaymoq"], ["카드", "karta"], ["드라마", "drama, serial"]),
      p("f → ㅍ", "", null, ["커피", "kofe"], ["파일", "fayl"], ["프랑스", "Fransiya"]),
      p("v → ㅂ, z → ㅈ", "", null, ["비자", "viza"], ["버스", "avtobus"], ["피자", "pitsa"]),
      p("받침 ㄱ, ㅅ, ㅂ", "Oxirgi k, t, p", ["Qisqa boʻgʻin oxirida k → {ㄱ}, t → {ㅅ}, p → {ㅂ}.", "짧은 음절 끝에서 k → ㄱ, t → ㅅ, p → ㅂ."], ["로봇", "robot"], ["케이크", "tort"], ["컵", "stakan"]),
      p("r, l → ㄹ", "", ["Ikki unli orasidagi l — {ㄹㄹ}, r — {ㄹ}.", "모음 사이의 l은 ㄹㄹ, r은 ㄹ로 적습니다."], ["라디오", "radio"], ["샐러드", "salat"], ["콜라", "kola"]),
    ],
    quiz: [
      q("sport = ___", "", ["스포츠", "소포트", "스보추"]), q("fayl (file) = ___", "", ["파일", "바일", "하일"], ["f → {ㅍ}.", "f → ㅍ."]),
      q("viza (visa) = ___", "", ["비자", "피사", "위사"], ["v → {ㅂ}, z → {ㅈ}.", "v → ㅂ, z → ㅈ."]), q("radio = ___", "", ["라디오", "나디오", "라지어"]), q("robot = ___", "", ["로봇", "노봅", "로보드"], ["Oxirgi t → {ㅅ}.", "끝의 t → ㅅ."]),
    ],
  },
  {
    slug: "cognate",
    intro: ["Bularni siz allaqachon bilasiz! Avval koreyscha oʻqing, keyin maʼnosini tekshiring.", "이미 아는 말입니다! 먼저 한국어로 읽고 뜻을 확인하세요."],
    words: [
      words("일상", "Kundalik", null, `
택시 = taksi = taxi
커피 = kofe = coffee
컴퓨터 = kompyuter = computer
인터넷 = internet = internet
텔레비전 = televizor = television
라디오 = radio = radio
카메라 = kamera = camera
비디오 = video = video
뉴스 = yangiliklar = news
비타민 = vitamin = vitamin
마스크 = niqob, maska = mask
가스 = gaz = gas`),
      words("장소와 일", "Joy va ish", null, `
은행 카드 = bank kartasi = card
호텔 = mehmonxona = hotel
레스토랑 = restoran = restaurant
카페 = kafe = café
센터 = markaz = center
마트 = supermarket = mart
스포츠 = sport = sports
테니스 = tennis = tennis
코치 = murabbiy = coach
팀 = jamoa = team
버스 터미널 = avtovokzal = bus terminal
콘서트 = konsert = concert`),
    ],
    points: [],
    quiz: [q("컴퓨터", ["Bu nima?", "이것은 무엇일까요?"], ["kompyuter", "kamera", "kofe"]), q("콘서트", ["Bu nima?", "이것은 무엇일까요?"], ["konsert", "sport", "kafe"]), q("비타민", ["Bu nima?", "이것은 무엇일까요?"], ["vitamin", "video", "bank"]), q("호텔에서 ___를 마셔요.", "Mehmonxonada kofe ichaman.", ["커피", "카메라", "코치"])],
  },
  {
    slug: "food",
    intro: ["Menyu va doʻkonda koʻp uchraydigan soʻzlar.", "메뉴와 가게에서 자주 보는 말입니다."],
    words: [
      words("음식", "Ovqat", null, `
피자 = pitsa = pizza
햄버거 = gamburger = hamburger
샌드위치 = sendvich = sandwich
스파게티 = spagetti = spaghetti
샐러드 = salat = salad
수프 = shoʻrva = soup
치즈 = pishloq = cheese
소시지 = sosiska = sausage
햄 = vetchina = ham = Koʻpincha choʻchqa goʻshtidan boʻladi. Tarkibini tekshiring. = 돼지고기로 만든 것이 많습니다. 재료를 확인하세요.
케첩 = ketchup = ketchup`),
      words("간식과 음료", "Shirinlik va ichimlik", null, `
주스 = sharbat = juice
콜라 = kola = cola
사이다 = gazli shirin suv = cider = Koreyada spirtsiz, limonadga oʻxshash ichimlik. = 한국에서는 술이 아니라 레모네이드 비슷한 음료입니다.
초콜릿 = shokolad = chocolate
케이크 = tort = cake
아이스크림 = muzqaymoq = ice cream
요구르트 = yogurt = yogurt
바나나 = banan = banana
오렌지 = apelsin = orange
레몬 = limon = lemon
토마토 = pomidor = tomato`),
    ],
    points: [p("주문", "Buyurtma", null, ["아이스 아메리카노 한 잔 주세요.", "Bitta muzli amerikano bering."], ["치즈 빼 주세요.", "Pishloqsiz qiling."])],
    quiz: [q("오렌지 ___ 한 잔 주세요.", "Bir stakan apelsin sharbati bering.", ["주스", "수프", "치즈"]), q("이 피자에 ___이 들어가요?", "Bu pitsada vetchina bormi?", ["햄", "콜라", "컵"]), q("사이다", ["Koreyada bu nima?", "한국에서 이것은 무엇일까요?"], ["gazli shirin suv", "olma vinosi", "sut"])],
  },
  {
    slug: "transport",
    intro: ["Yoʻlda, bekatda va mashinada.", "길, 역, 차에서 쓰는 말입니다."],
    words: [
      words("탈것", "Transport vositalari", null, `
버스 = avtobus = bus
택시 = taksi = taxi
트럭 = yuk mashinasi = truck
오토바이 = mototsikl = auto + bike
보트 = qayiq = boat
케이블카 = kanat yoʻli = cable car
엘리베이터 = lift = elevator
에스컬레이터 = eskalator = escalator`),
      words("길과 차", "Yoʻl va mashina", null, `
터미널 = avtovokzal = terminal
티켓 = chipta = ticket
버스 카드 = transport kartasi = card
핸들 = rul = handle
브레이크 = tormoz = brake
타이어 = shina = tire
터널 = tunnel = tunnel
택시 앱 = taksi ilovasi = app`),
    ],
    points: [p("쓰는 말", "Iboralar", null, ["버스 카드를 찍으세요.", "Transport kartasini tegizing."], ["카드 충전해 주세요.", "Kartani toʻldirib bering."], ["택시를 불러 주세요.", "Taksi chaqirib bering."])],
    quiz: [q("___를 불러 주세요.", "Taksi chaqirib bering.", ["택시", "터널", "티켓"]), q("3층이에요. ___를 타요.", "Uchinchi qavat. Liftga chiqamiz.", ["엘리베이터", "브레이크", "타이어"]), q("트럭", ["Bu nima?", "이것은 무엇일까요?"], ["yuk mashinasi", "tramvay", "yoʻlak"])],
  },
  {
    slug: "electronics",
    intro: ["Uy va ish joyidagi texnika.", "집과 일터의 기계 이름입니다."],
    words: [
      words("집", "Uyda", null, `
에어컨 = konditsioner = air conditioner
리모컨 = pult = remote control
가스레인지 = gaz plitasi = gas range
전자레인지 = mikrotoʻlqinli pech = 전자 + range
드라이어 = fen = dryer
다리미 = dazmol = = Bu asl koreyscha soʻz. = 이 말은 고유어입니다.
스위치 = tugma, vklyuchatel = switch
콘센트 = rozetka = concentric plug`),
      words("컴퓨터와 휴대폰", "Kompyuter va telefon", null, `
노트북 = noutbuk = notebook
마우스 = sichqoncha = mouse
키보드 = klaviatura = keyboard
프린터 = printer = printer
스마트폰 = smartfon = smartphone
와이파이 = Wi-Fi = Wi-Fi
비밀번호 = parol = = Bu xitoycha ildizli soʻz. Wi-Fi soʻraganda kerak boʻladi. = 한자어입니다. 와이파이를 물을 때 필요합니다.
이메일 = elektron pochta = e-mail
앱 = ilova = app
배터리 = batareya = battery`),
    ],
    points: [p("쓰는 말", "Iboralar", null, ["와이파이 비밀번호가 뭐예요?", "Wi-Fi paroli nima?"], ["에어컨 좀 꺼 주세요.", "Konditsionerni oʻchirib qoʻying."], ["배터리가 없어요.", "Batareyam tugadi."])],
    quiz: [q("와이파이 ___가 뭐예요?", "Wi-Fi paroli nima?", ["비밀번호", "배터리", "마우스"]), q("추워요. ___ 좀 꺼 주세요.", "Sovuq. Konditsionerni oʻchiring.", ["에어컨", "키보드", "콘센트"]), q("노트북", ["Bu nima?", "이것은 무엇일까요?"], ["noutbuk", "daftar", "kitob"], ["Daftar — {공책}.", "글을 쓰는 것은 공책입니다."])],
  },
  {
    slug: "shifted",
    intro: ["Bu soʻzlar inglizchaga oʻxshaydi, lekin Koreyada maʼnosi boshqacha yoki soʻz Koreyada yasalgan.", "영어처럼 보이지만 한국에서 뜻이 달라졌거나 한국에서 만든 말입니다."],
    words: [
      words("한국에서 만든 말", "Koreyada yasalgan soʻzlar", null, `
핸드폰 = mobil telefon = hand + phone = Inglizcha “mobile phone”. = 영어로는 mobile phone.
아이쇼핑 = tomosha qilib yurish = eye + shopping = Sotib olmasdan doʻkonlarni aylanish. = 사지 않고 구경만 하는 것.
원룸 = bir xonali kvartira = one + room = Oshxona va xona birga. Hammom alohida. = 부엌과 방이 한 곳에 있고 욕실은 따로 있는 집.
원피스 = koʻylak = one + piece = Ayollar koʻylagi. = 위아래가 붙은 여자 옷.
파이팅 = Olgʻa! Omad! = fighting = Urishish emas, qoʻllab-quvvatlash. {화이팅} ham deyiladi. = 싸움이 아니라 응원하는 말. 화이팅이라고도 합니다.
셀카 = selfi = self + camera = Inglizcha “selfie”. = 영어로는 selfie.`),
      words("뜻이 달라진 말", "Maʼnosi oʻzgargan soʻzlar", null, `
아르바이트 = qoʻshimcha ish = Arbeit = Nemischada “ish”. Koreyada faqat vaqtincha yoki yarim kunlik ish. = 독일어로는 그냥 “일”. 한국에서는 잠깐 하는 일.
서비스 = bepul qoʻshimcha = service = Oshxonada {서비스예요} — “bu sizga tekin”. = 식당에서 서비스예요라고 하면 공짜라는 뜻.
미팅 = majlis; tanishuv uchrashuvi = meeting = Talabalar orasida — yigit-qizlar guruh boʻlib tanishishi. = 대학생 사이에서는 남녀가 여럿이 만나는 자리.
컨닝 = imtihonda koʻchirish = cunning = Imtihonda mutlaqo mumkin emas. = 시험에서 절대로 하면 안 됩니다.
팬티 = ichki kiyim (trusi) = panty = Erkaklarniki ham shunday ataladi. = 남자 것도 이렇게 부릅니다.
헬스 = fitnes = health = {헬스장} — trenajyor zali. = 헬스장은 운동하는 곳.`),
    ],
    points: [],
    quiz: [q("식당에서: “이건 서비스예요.”", ["Bu nima degani?", "무슨 뜻일까요?"], ["Bu tekin", "Xizmat haqi bor", "Bu qimmat"]), q("내일 시험이에요? ___!", "Ertaga imtihonmi? Omad!", ["파이팅", "컨닝", "미팅"]), q("주말에 카페에서 ___를 해요.", "Dam olish kunlari kafeda ishlayman.", ["아르바이트", "원피스", "핸드폰"])],
  },
];
