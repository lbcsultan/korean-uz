import { type Lesson, p, q, words } from "./lesson.ts";

/** 한국의 모습. 쉬운 한국어로 쓴 짧은 글이며, 문장마다 뜻을 붙인다. 우즈벡어는 원어민 검수가 필요하다. */
export const KOREA: Lesson[] = [
  {
    slug: "seasons",
    intro: ["Har bir gapni bosib tinglang. Avval koreyscha oʻqing, keyin tarjimasiga qarang.", "문장을 눌러 들어 보세요. 먼저 한국어로 읽고 뜻을 보세요."],
    words: [words("낱말", "Soʻzlar", null, `
설날 = oy taqvimi boʻyicha Yangi yil
추석 = kuzgi hosil bayrami
떡국 = guruch kulchali shoʻrva
송편 = yarim oy shaklidagi shirinlik
세배 = Yangi yil taʼzimi
성묘 = ajdodlar qabrini ziyorat qilish
단풍 = kuzgi sariq-qizil barglar
장마 = yozgi uzoq yomgʻirlar`)],
    points: [
      p("네 계절", "Toʻrt fasl", null, ["한국에는 봄, 여름, 가을, 겨울이 있어요.", "Koreyada bahor, yoz, kuz va qish bor."], ["봄에는 벚꽃이 피어요.", "Bahorda gilos gullaydi."], ["여름은 덥고 비가 많이 와요.", "Yoz issiq va yomgʻir koʻp yogʻadi."], ["가을에는 산이 빨갛고 노래요.", "Kuzda togʻlar qizil va sariq boʻladi."], ["겨울은 춥고 눈이 와요.", "Qish sovuq, qor yogʻadi."]),
      p("설날", "Yangi yil", null, ["설날은 음력 1월 1일이에요.", "Seollal — oy taqvimi boʻyicha 1-yanvar."], ["아침에 떡국을 먹어요.", "Ertalab tteokguk yeyishadi."], ["어른께 세배를 하고 세뱃돈을 받아요.", "Kattalarga taʼzim qilib, pul olishadi."], ["새해 복 많이 받으세요.", "Yangi yilda baxt koʻp boʻlsin!"]),
      p("추석", "Hosil bayrami", null, ["추석은 음력 8월 15일이에요.", "Chuseok — oy taqvimi boʻyicha 15-avgust."], ["가족이 모여서 송편을 먹어요.", "Oila yigʻilib, songpyeon yeydi."], ["밤에는 둥근 달을 보고 소원을 빌어요.", "Kechasi toʻlin oyga qarab niyat qilishadi."]),
    ],
    quiz: [q("설날 아침에 무엇을 먹어요?", "Seollal ertalabida nima yeyiladi?", ["떡국", "송편", "김밥"]), q("추석은 언제예요?", "Chuseok qachon?", ["음력 8월 15일", "음력 1월 1일", "3월 21일"]), q("새해 ___ 많이 받으세요.", "Yangi yilda baxt koʻp boʻlsin!", ["복", "돈", "눈"])],
  },
  {
    slug: "food",
    intro: ["Koreyscha dasturxon va stol odobi. Oʻzbekcha odobga oʻxshash joylari koʻp.", "한국의 밥상과 식사 예절입니다. 우즈베키스탄의 예절과 닮은 점이 많습니다."],
    words: [words("낱말", "Soʻzlar", null, `
밥 = pishgan guruch; ovqat
국 = shoʻrva
반찬 = yonma taomlar
김치 = kimchi
수저 = qoshiq va tayoqcha
불고기 = marinadlangan mol goʻshti = = Odatda mol goʻshtidan, lekin choʻchqa goʻshtlisi ham bor. = 보통 소고기지만 돼지고기로 만든 것도 있습니다.
삼겹살 = choʻchqa goʻshti (qovurma)
잔치국수 = toʻy lagʻmoni`)],
    points: [
      p("밥상", "Dasturxon", null, ["한국 사람은 밥, 국, 반찬을 같이 먹어요.", "Koreyslar guruch, shoʻrva va yonma taomlarni birga yeydi."], ["반찬은 여럿이 나눠 먹어요.", "Yonma taomlar birgalikda yeyiladi."], ["식당에서 김치는 보통 그냥 줘요.", "Oshxonada kimchi odatda tekin beriladi."], ["겨울이 오기 전에 김치를 많이 담가요. 이것이 김장이에요.", "Qish oldidan koʻp kimchi tayyorlanadi. Bu — kimjang."]),
      p("식사 예절", "Stol odobi", null, ["어른이 먼저 수저를 드신 다음에 먹어요.", "Avval yoshi katta odam qoshiqni oladi, keyin boshlanadi."], ["밥그릇은 손에 들지 않고 상에 놓고 먹어요.", "Guruch kosasi qoʻlda ushlanmaydi, stolda turadi."], ["밥에 젓가락을 꽂지 않아요.", "Tayoqchani guruchga tik sanchib qoʻyilmaydi."], ["물이나 음료를 어른께 드릴 때는 두 손을 써요.", "Kattalarga ichimlik ikki qoʻllab uzatiladi."]),
      p("못 먹는 것이 있을 때", "Yemaydigan narsangiz boʻlsa", null, ["저는 돼지고기를 안 먹어요.", "Men choʻchqa goʻshti yemayman."], ["저는 술을 안 마셔요.", "Men spirtli ichimlik ichmayman."]),
    ],
    quiz: [q("누가 먼저 수저를 들어요?", "Kim birinchi qoshiqni oladi?", ["어른", "아이", "손님만"]), q("한국에서는 밥그릇을 ___.", "Guruch kosasi", ["상에 놓고 먹어요", "손에 들고 먹어요", "바닥에 놓아요"]), q("겨울 전에 김치를 많이 담가요. = ___", "", ["김장", "김밥", "국수"])],
  },
  {
    slug: "regions",
    intro: ["Koreyaning har bir hududining oʻz taomi, tabiati va shevasi bor.", "한국은 지역마다 음식과 자연과 말씨가 다릅니다."],
    words: [words("낱말", "Soʻzlar", null, `
수도 = poytaxt
섬 = orol
바닷가 = dengiz boʻyi
궁 = saroy
사투리 = sheva
한옥 = anʼanaviy koreys uyi
신라 = Silla davlati (qadimiy)
도시 = shahar`)],
    points: [
      p("서울", "", null, ["서울은 한국의 수도예요.", "Seul — Koreyaning poytaxti."], ["한강이 서울 가운데를 지나가요.", "Hangang daryosi Seul oʻrtasidan oqib oʻtadi."], ["경복궁은 조선 시대의 궁이에요.", "Gyeongbokgung — Joseon davridagi saroy."]),
      p("부산", "", null, ["부산은 한국에서 두 번째로 큰 도시예요.", "Busan — Koreyaning ikkinchi yirik shahri."], ["큰 항구와 해운대 바닷가가 있어요.", "U yerda katta port va Haeundae sohili bor."]),
      p("제주도", "", null, ["제주도는 한국에서 가장 큰 섬이에요.", "Jejudo — Koreyaning eng katta oroli."], ["가운데에 한라산이 있어요.", "Oʻrtasida Hallasan togʻi bor."], ["귤이 유명해요.", "Mandarinlari mashhur."]),
      p("경주와 전주", "Gyeongju va Jeonju", null, ["경주는 신라의 수도였어요.", "Gyeongju Silla davlatining poytaxti boʻlgan."], ["전주는 한옥 마을과 비빔밥이 유명해요.", "Jeonju anʼanaviy uylar mahallasi va bibimbap bilan mashhur."]),
      p("안산과 광주", "Ansan va Gwangju", ["Koʻp chet elliklar va qoryo-saramlar yashaydigan joylar.", "외국인과 고려인이 많이 사는 곳입니다."], ["안산에는 외국인이 많이 살아요.", "Ansanda koʻp chet elliklar yashaydi."], ["광주에는 고려인 마을이 있어요.", "Gwangjuda Goryeoin (koryo-saram) mahallasi bor."]),
    ],
    quiz: [q("한국의 수도는 어디예요?", "Koreyaning poytaxti qayer?", ["서울", "부산", "경주"]), q("한라산은 어디에 있어요?", "Hallasan qayerda?", ["제주도", "서울", "전주"]), q("비빔밥이 유명한 도시는?", "Bibimbap bilan mashhur shahar?", ["전주", "안산", "부산"])],
  },
  {
    slug: "culture",
    intro: ["Yozilmagan qoidalar bor. Bilib qoʻysangiz, tushunmovchilik kamayadi. Hamma joyda bir xil emas.", "적혀 있지 않은 규칙들이 있습니다. 알아 두면 오해가 줄어듭니다. 곳마다 조금씩 다릅니다."],
    words: [words("낱말", "Soʻzlar", null, `
선배 = oʻzingizdan oldin kirgan talaba yoki xodim
후배 = oʻzingizdan keyin kirgan
동아리 = talabalar toʻgaragi
회식 = jamoa boʻlib ovqatlanish
눈치 = vaziyatni sezish
학기 = semestr
신입생 = birinchi kurs talabasi
명함 = tashrif qogʻozi`)],
    points: [
      p("대학교", "Universitet", null, ["한국의 새 학기는 3월에 시작해요.", "Koreyada oʻquv yili martda boshlanadi."], ["2학기는 보통 9월에 시작해요.", "Ikkinchi semestr odatda sentabrda boshlanadi."], ["동아리에서 친구를 많이 사귈 수 있어요.", "Toʻgarakda koʻp doʻst orttirish mumkin."], ["선배에게 물어보면 잘 도와줘요.", "Katta kurs talabalaridan soʻrasangiz, yordam berishadi."]),
      p("회사", "Kompaniya", null, ["아침에 만나면 먼저 인사해요.", "Ertalab koʻrishganda birinchi boʻlib salom bering."], ["이름보다 직함으로 불러요: 김 과장님, 이 부장님.", "Ism bilan emas, lavozim bilan murojaat qilinadi."], ["회식에서 술을 안 마셔도 괜찮아요.", "Jamoaviy ovqatda ichmasangiz ham boʻladi."], ["못 가면 미리 말해요.", "Bora olmasangiz, oldindan ayting."]),
      p("빨리빨리와 눈치", "“Tez-tez” va “sezgirlik”", null, ["한국 사람은 “빨리빨리”라는 말을 자주 해요.", "Koreyslar “tez-tez” soʻzini koʻp ishlatadi."], ["말하지 않아도 분위기를 아는 것을 눈치라고 해요.", "Aytilmasa ham vaziyatni sezishni “nunchi” deyishadi."]),
    ],
    quiz: [q("한국의 새 학기는 언제 시작해요?", "Oʻquv yili qachon boshlanadi?", ["3월", "9월", "1월"]), q("나보다 먼저 들어온 사람 = ___", "", ["선배", "후배", "신입생"]), q("회식에 못 가요. 어떻게 해요?", "Jamoaviy ovqatga bora olmaysiz.", ["미리 말해요.", "그냥 안 가요.", "화를 내요."])],
  },
  {
    slug: "drama",
    intro: ["Serial va qoʻshiqlarda koʻp eshitiladigan soʻzlar. Ishlatishdan oldin kimga aytish mumkinligini bilib oling.", "드라마와 노래에서 자주 듣는 말입니다. 쓰기 전에 누구에게 해도 되는 말인지 알아 두세요."],
    words: [
      words("느낌을 나타내는 말", "His-tuygʻu", null, `
대박 = zoʻr! = = Doʻstlar orasida. = 친구 사이에서 씁니다.
진짜 = rostdanmi?
정말요 = rostdanmi? (muloyim)
헐 = voy! = = Faqat doʻstlar orasida. = 친구 사이에서만 씁니다.
아이고 = voy-voy
어떡해 = endi nima qilaman?
괜찮아 = hechqisi yoʻq
화이팅 = olgʻa!`),
      words("부르는 말", "Murojaat", null, `
오빠 = aka (qiz bola aytadi)
언니 = opa (qiz bola aytadi)
자기야 = azizim (sevishganlar)
여보 = xotinim, erim (er-xotin)
야 = hoy = = Notanish yoki katta odamga aytish qoʻpollik. = 모르는 사람이나 어른에게 하면 무례합니다.`),
      words("노래에 자주 나오는 말", "Qoʻshiqlarda", null, `
사랑 = sevgi
마음 = koʻngil
꿈 = orzu; tush
눈물 = koʻz yoshi
별 = yulduz
그대 = sen, siz (sheʼriy)
영원히 = abadiy
보고 싶다 = sogʻindim`),
    ],
    points: [p("드라마처럼 말해 보기", "Serialdagidek ayting", null, ["보고 싶었어.", "Seni sogʻindim."], ["걱정하지 마.", "Xavotir olma."], ["밥은 먹었어?", "Ovqat yedingmi? (hol soʻrash)"], ["우리 친구 하자.", "Kel, doʻst boʻlaylik."])],
    quiz: [q("시험에 붙었어! — 와, ___!", "Imtihondan oʻtdim! — Zoʻr!", ["대박", "아이고", "여보"]), q("선생님께 써도 되는 말은?", "Ustozga qaysi birini aytsa boʻladi?", ["정말요?", "헐", "야"]), q("___ 싶었어.", "Seni sogʻindim.", ["보고", "먹고", "자고"])],
  },
  {
    slug: "history",
    intro: ["Pul va kalendarda uchraydigan odamlar hamda kunlar.", "돈과 달력에서 만나는 사람과 날입니다."],
    words: [words("낱말", "Soʻzlar", null, `
왕 = shoh
장군 = sarkarda
나라 = davlat, yurt
독립 = mustaqillik
글자 = harf
전쟁 = urush
화가 = rassom
국경일 = davlat bayrami`)],
    points: [
      p("세종대왕", "Buyuk Sejong", null, ["세종대왕은 조선의 왕이에요.", "Buyuk Sejong — Joseon shohi."], ["1443년에 한글을 만들었어요.", "1443-yilda hangulni yaratgan."], ["만 원짜리 돈에 얼굴이 있어요.", "10 000 vonlik pulda surati bor."], ["10월 9일은 한글날이에요.", "9-oktabr — Hangul kuni."]),
      p("이순신 장군", "Sarkarda Yi Sunsin", null, ["이순신은 바다에서 나라를 지킨 장군이에요.", "Yi Sunsin — yurtni dengizda himoya qilgan sarkarda."], ["거북선이 유명해요.", "“Toshbaqa kema”si mashhur."], ["백 원짜리 동전에 얼굴이 있어요.", "100 vonlik tangada surati bor."]),
      p("신사임당", "Shin Saimdang", null, ["신사임당은 그림을 잘 그린 화가예요.", "Shin Saimdang — mohir rassom ayol."], ["오만 원짜리 돈에 얼굴이 있어요.", "50 000 vonlik pulda surati bor."]),
      p("유관순과 독립", "Yu Gwansun va mustaqillik", null, ["1919년 3월 1일에 사람들이 독립 만세를 불렀어요.", "1919-yil 1-martda odamlar “Yashasin mustaqillik!” deb chiqishdi."], ["유관순은 그때 열여섯 살 학생이었어요.", "Yu Gwansun oʻshanda oʻn olti yoshli oʻquvchi edi."], ["8월 15일은 광복절이에요.", "15-avgust — Ozodlik kuni."]),
    ],
    quiz: [q("한글을 만든 사람은 누구예요?", "Hangulni kim yaratgan?", ["세종대왕", "이순신", "신사임당"]), q("한글날은 언제예요?", "Hangul kuni qachon?", ["10월 9일", "3월 1일", "8월 15일"]), q("백 원 동전에 있는 사람은?", "100 vonlik tangadagi odam?", ["이순신", "세종대왕", "유관순"])],
  },
  {
    slug: "uzbek",
    intro: ["Ikki yurt bir-biriga oʻylaganingizdan yaqinroq. Bu gaplar bilan oʻz yurtingiz haqida gapirib bering.", "두 나라는 생각보다 가깝습니다. 이 문장들로 자기 나라를 소개해 보세요."],
    words: [words("낱말", "Soʻzlar", null, `
명절 = bayram
어른 = yoshi katta odam
손님 = mehmon
고려인 = koryo-saram
이웃 = qoʻshni
빵 = non
벽화 = devoriy surat
수교 = diplomatik aloqa oʻrnatish`)],
    points: [
      p("설날과 나브루즈", "Seollal va Navroʻz", null, ["나브루즈는 3월 21일이에요. 봄이 시작되는 날이에요.", "Navroʻz — 21-mart. Bahor boshlanadigan kun."], ["우즈베키스탄 사람들은 큰 솥에 수말락을 만들어요.", "Oʻzbeklar katta qozonda sumalak pishiradi."], ["한국 사람들은 설날에 떡국을 먹어요.", "Koreyslar Seollalda tteokguk yeydi."], ["두 명절 모두 가족과 이웃이 모여요.", "Ikkala bayramda ham oila va qoʻshnilar yigʻiladi."]),
      p("닮은 점", "Oʻxshash jihatlar", null, ["두 나라 모두 어른을 공경해요.", "Ikkala yurtda ham kattalar hurmat qilinadi."], ["손님에게 음식을 많이 드려요.", "Mehmonga koʻp ovqat tortiladi."], ["집에 들어갈 때 신발을 벗어요.", "Uyga kirganda oyoq kiyim yechiladi."]),
      p("다른 점", "Farqli jihatlar", null, ["우즈베키스탄 사람은 빵을, 한국 사람은 밥을 날마다 먹어요.", "Oʻzbeklar har kuni non, koreyslar guruch yeydi."], ["우즈베키스탄에서는 차를 자주 마시고, 한국에서는 커피를 자주 마셔요.", "Oʻzbekistonda choy, Koreyada kofe koʻp ichiladi."]),
      p("두 나라를 잇는 이야기", "Ikki yurtni bogʻlagan voqealar", null, ["사마르칸트 아프로시압 벽화에 고구려 사신으로 보이는 사람들이 있어요.", "Samarqanddagi Afrosiyob devoriy suratida Goguryeo elchilari deb qaraladigan odamlar bor."], ["1937년에 고려인들이 중앙아시아로 강제로 옮겨졌어요.", "1937-yilda koryo-saramlar Oʻrta Osiyoga majburan koʻchirildi."], ["우즈베키스탄 사람들이 고려인을 따뜻하게 도와줬어요.", "Oʻzbeklar ularga mehr bilan yordam berishgan."], ["두 나라는 1992년에 수교했어요.", "Ikki davlat 1992-yilda diplomatik aloqa oʻrnatgan."]),
    ],
    quiz: [q("나브루즈는 언제예요?", "Navroʻz qachon?", ["3월 21일", "음력 1월 1일", "8월 15일"]), q("집에 들어갈 때 신발을 ___.", "Uyga kirganda oyoq kiyim yechiladi.", ["벗어요", "신어요", "사요"]), q("두 나라는 몇 년에 수교했어요?", "Qachon diplomatik aloqa oʻrnatilgan?", ["1992년", "1937년", "1443년"])],
  },
];
