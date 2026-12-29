import { type Lesson, listen, p, q, words } from "./lesson.ts";

/**
 * TOPIK 연습. 문제는 모두 새로 만든 것이며 기출문제를 옮기지 않는다(저작권).
 * 단어는 시험의 공식 목록이 아니라 급수에 맞추어 고른 것이다. 우즈벡어는 원어민 검수가 필요하다.
 */
const TOPIK_SITE: [string, string] = ["TOPIK 공식 누리집", "https://www.topik.go.kr"];
const NOT_LIST: [string, string] = ["Bu rasmiy roʻyxat emas, darajaga mos tanlangan soʻzlar.", "공식 목록이 아니라 급수에 맞추어 고른 말입니다."];

export const TOPIK: Lesson[] = [
  {
    slug: "guide",
    intro: ["TOPIK — koreys tili boʻyicha davlat imtihoni. Koreyada oʻqish uchun koʻpincha shu natija soʻraladi. Natija ikki yil amal qiladi.", "TOPIK은 나라에서 보는 한국어 시험입니다. 유학할 때 흔히 이 성적을 냅니다. 성적은 2년 동안 쓸 수 있습니다."],
    points: [
      p("TOPIK I (1급, 2급)", "Boshlangʻich", ["Qogʻozda: tinglash 30 savol (40 daqiqa), oʻqish 40 savol (60 daqiqa), jami 200 ball. 80 balldan 1-daraja, 140 balldan 2-daraja.", "종이 시험: 듣기 30문항(40분), 읽기 40문항(60분), 모두 200점. 80점부터 1급, 140점부터 2급."]),
      p("TOPIK II (3급~6급)", "Oʻrta va yuqori", ["Qogʻozda: tinglash 50 savol (60 daqiqa), yozish 4 savol (50 daqiqa), oʻqish 50 savol (70 daqiqa), jami 300 ball. 120, 150, 190, 230 balldan 3, 4, 5, 6-daraja.", "종이 시험: 듣기 50문항(60분), 쓰기 4문항(50분), 읽기 50문항(70분), 모두 300점. 120, 150, 190, 230점부터 3, 4, 5, 6급."]),
      p("IBT", "Kompyuterda", ["Kompyuterdagi imtihonda savollar kamroq va ball boshqacha: TOPIK I — 70 daqiqa, 400 ball; TOPIK II — 125 daqiqa, 600 ball.", "컴퓨터 시험은 문항이 적고 점수도 다릅니다: TOPIK I은 70분 400점, TOPIK II는 125분 600점."]),
      p("준비하기", "Tayyorgarlik", ["Sana, joy va roʻyxatdan oʻtish muddati har safar oʻzgaradi. Doim rasmiy saytdan tekshiring. Oldingi imtihon savollari ham oʻsha yerda.", "날짜, 장소, 접수 기간은 매번 다릅니다. 늘 공식 누리집에서 확인하세요. 지난 문제도 그곳에 있습니다."]),
    ],
    links: [TOPIK_SITE],
    quiz: [q("TOPIK 성적은 ___ 동안 쓸 수 있어요.", "Natija qancha amal qiladi?", ["2년", "10년", "1달"]), q("쓰기 시험은 어디에 있어요?", "Yozish qismi qaysi imtihonda bor?", ["TOPIK II", "TOPIK I", "둘 다 없어요"]), q("날짜는 어디에서 확인해요?", "Sanani qayerdan tekshirasiz?", ["공식 누리집", "친구의 말", "지난해 달력"])],
  },
  {
    slug: "words1",
    intro: ["Kundalik hayotdagi eng asosiy soʻzlar. “Asl koreyscha soʻzlar” boʻlimidagi soʻzlarni ham takrorlang.", "일상에서 쓰는 가장 기본적인 말입니다. “고유어” 메뉴의 말도 함께 복습하세요."],
    words: [
      words("사람과 생활", "Odamlar va turmush", NOT_LIST, `
가족 = oila
친구 = doʻst
부모님 = ota-ona
동생 = uka, singil
이름 = ism
나이 = yosh
생일 = tugʻilgan kun
선물 = sovgʻa
전화 = telefon
사진 = rasm
음악 = musiqa
영화 = film
취미 = sevimli mashgʻulot
여행 = sayohat
방 = xona
문 = eshik
의자 = stul
책상 = yozuv stoli
옷 = kiyim
신발 = oyoq kiyim
우산 = soyabon
모자 = bosh kiyim`),
      words("곳과 때", "Joy va vaqt", null, `
시장 = bozor
공원 = bogʻ, park
극장 = teatr, kinoteatr
우체국 = pochta
백화점 = univermag
지하철 = metro
비행기 = samolyot
시간 = vaqt
날씨 = ob-havo
방학 = taʼtil
휴일 = dam olish kuni`),
      words("상태와 움직임", "Holat va harakat", null, `
시작하다 = boshlamoq
끝나다 = tugamoq
도착하다 = yetib kelmoq
준비하다 = tayyorlamoq
조용하다 = tinch
유명하다 = mashhur
편하다 = qulay
친절하다 = mehribon`),
    ],
    points: [],
    quiz: [q("편지를 보내요. ___에 가요.", "Xat yuboraman.", ["우체국", "극장", "공원"]), q("비가 와요. ___이 필요해요.", "Yomgʻir yogʻyapti.", ["우산", "선물", "사진"]), q("제 ___는 음악 듣기예요.", "Sevimli mashgʻulotim — musiqa tinglash.", ["취미", "날씨", "나이"]), q("수업이 아홉 시에 ___.", "Dars toʻqqizda boshlanadi.", ["시작해요", "친절해요", "유명해요"])],
  },
  {
    slug: "words2",
    intro: ["Reja, tajriba va his-tuygʻu haqida gapirish uchun.", "계획, 경험, 느낌을 말할 때 쓰는 말입니다."],
    words: [
      words("일과 생각", "Ish va fikr", NOT_LIST, `
계획 = reja
경험 = tajriba
약속 = vaʼda; uchrashuv
이유 = sabab
방법 = usul
문제 = muammo; savol
생각 = fikr
기억 = xotira
연락 = aloqa, xabar
소식 = yangilik, xabar
문화 = madaniyat
습관 = odat
건강 = sogʻliq
환영 = kutib olish
모임 = yigʻilish
행사 = tadbir`),
      words("움직임", "Harakat", null, `
결정하다 = qaror qilmoq
설명하다 = tushuntirmoq
이해하다 = tushunmoq
신청하다 = ariza bermoq
예약하다 = band qilmoq
이용하다 = foydalanmoq
잃어버리다 = yoʻqotib qoʻymoq
빌리다 = qarzga olmoq
돌아가다 = qaytib ketmoq
바꾸다 = almashtirmoq
고르다 = tanlamoq
걱정하다 = xavotirlanmoq`),
      words("상태", "Holat", null, `
복잡하다 = murakkab; tirband
간단하다 = oddiy
익숙하다 = oʻrganib qolgan
부족하다 = yetishmaydigan
심하다 = kuchli, ogʻir
부지런하다 = mehnatkash
답답하다 = siqilgan`),
    ],
    points: [],
    quiz: [q("지갑을 ___.", "Hamyonimni yoʻqotib qoʻydim.", ["잃어버렸어요", "예약했어요", "이해했어요"]), q("늦은 ___가 뭐예요?", "Kechikish sababi nima?", ["이유", "습관", "행사"]), q("길이 ___.", "Yoʻl tirband.", ["복잡해요", "부지런해요", "간단해요"]), q("도서관에서 책을 ___.", "Kutubxonadan kitob oldim.", ["빌렸어요", "걱정했어요", "돌아갔어요"])],
  },
  {
    slug: "words3",
    intro: ["Jamiyat haqidagi matnlarda uchraydigan soʻzlar. Koʻpi xitoycha ildizli.", "사회를 다룬 글에서 만나는 말입니다. 대부분 한자어입니다."],
    words: [
      words("사회와 환경", "Jamiyat va muhit", NOT_LIST, `
사회 = jamiyat
환경 = atrof-muhit
영향 = taʼsir
변화 = oʻzgarish
발전 = rivojlanish
경제 = iqtisod
교육 = taʼlim
기술 = texnologiya; mahorat
정보 = maʼlumot
결과 = natija
원인 = sabab
관계 = munosabat
능력 = qobiliyat
기회 = imkoniyat
조사 = soʻrov, tekshiruv
의견 = fikr, mulohaza`),
      words("움직임", "Harakat", null, `
증가하다 = koʻpaymoq
감소하다 = kamaymoq
노력하다 = harakat qilmoq
참여하다 = qatnashmoq
포함하다 = oʻz ichiga olmoq
해결하다 = hal qilmoq
비교하다 = solishtirmoq
발생하다 = sodir boʻlmoq
제공하다 = taqdim etmoq
줄이다 = kamaytirmoq
늘리다 = koʻpaytirmoq`),
      words("이어 주는 말", "Bogʻlovchi soʻzlar", null, `
그러나 = lekin
따라서 = shuning uchun
또한 = shuningdek
반면에 = aksincha
예를 들어 = masalan
특히 = ayniqsa
결국 = oxir-oqibat`),
    ],
    points: [],
    quiz: [q("쓰레기를 ___ 환경에 좋아요.", "Chiqindini kamaytirsak, atrof-muhitga foydali.", ["줄이면", "늘리면", "비교하면"]), q("문제의 ___을 찾아야 해요.", "Muammoning sababini topish kerak.", ["원인", "기회", "교육"]), q("값이 올랐다. ___ 사는 사람이 줄었다.", "Narx oshdi. Shuning uchun xaridorlar kamaydi.", ["따라서", "예를 들어", "반면에"]), q("외국인 학생이 ___.", "Chet ellik talabalar koʻpaydi.", ["증가했다", "해결했다", "포함했다"])],
  },
  {
    slug: "listening",
    intro: ["Imtihonda savol turlari takrorlanadi. Har birini shu yerda sinab koʻring. Avval 🔊 ni bosing.", "시험에는 같은 유형이 되풀이해 나옵니다. 여기서 하나씩 풀어 보세요. 먼저 🔊를 누르세요."],
    points: [
      p("푸는 요령", "Maslahat", ["Tinglashdan oldin javob variantlarini tez oʻqib chiqing. Savol soʻzini ushlang: {어디, 언제, 누구, 뭐, 왜}.", "듣기 전에 보기를 빨리 읽으세요. 묻는 말을 잡으세요: 어디, 언제, 누구, 뭐, 왜."]),
    ],
    quiz: [
      listen("물이 있어요?", "맞는 대답을 고르세요.", "Toʻgʻri javobni tanlang.", ["네, 있어요.", "네, 물이에요.", "아니요, 가요."], ["{있어요?} ga {있어요 / 없어요} deb javob beriladi.", "있어요?에는 있어요나 없어요로 대답합니다."]),
      listen("어디에 가요?", "맞는 대답을 고르세요.", "Toʻgʻri javobni tanlang.", ["학교에 가요.", "친구가 가요.", "내일 가요."], ["{어디} — joy soʻralyapti.", "어디는 곳을 묻습니다."]),
      listen("어서 오세요. 뭘 드릴까요? 사과 세 개 주세요.", "여기는 어디예요?", "Suhbat qayerda boʻlyapti?", ["가게", "병원", "교실"]),
      listen("내일은 비가 오겠습니다. 우산을 준비하세요.", "무엇에 대한 말이에요?", "Gap nima haqida?", ["날씨", "여행", "음식"]),
      listen("저는 지난주에 제주도에 갔어요. 바다가 아주 예뻤어요. 다음에 또 가고 싶어요.", "들은 내용과 같은 것은?", "Eshitganingizga mos javob?", ["제주도에 또 가고 싶어 해요.", "제주도에 살아요.", "바다를 못 봤어요."]),
      listen("민수 씨, 회의가 몇 시예요? 원래 두 시였는데 세 시로 바뀌었어요.", "회의는 몇 시예요?", "Majlis soat nechada?", ["세 시", "두 시", "네 시"], ["Oxirgi oʻzgarishga eʼtibor bering: {바뀌었어요}.", "바뀐 것을 들어야 합니다: 바뀌었어요."]),
    ],
  },
  {
    slug: "reading",
    intro: ["Oʻqish qismida qisqa eʼlon, xabar va matnlar chiqadi. Kalit soʻzni toping.", "읽기에는 짧은 안내문, 문자, 글이 나옵니다. 중요한 말을 찾으세요."],
    points: [
      p("푸는 요령", "Maslahat", ["Avval savolni oʻqing, keyin matnni. Bogʻlovchi soʻzlarga eʼtibor bering: {그래서, 하지만, 그리고}.", "질문을 먼저 읽고 글을 읽으세요. 이어 주는 말을 잘 보세요: 그래서, 하지만, 그리고."]),
    ],
    quiz: [
      q("사과가 있습니다. 배도 있습니다. → 무엇에 대한 글이에요?", "Matn nima haqida?", ["과일", "날씨", "가족"]),
      q("저는 책을 좋아합니다. 그래서 날마다 ___에 갑니다.", "Boʻsh joyga mos soʻz", ["도서관", "수영장", "은행"], ["{그래서} — sabab va natija.", "그래서는 까닭과 결과를 잇습니다."]),
      q("[안내] 오늘은 쉽니다. 내일 9시에 문을 엽니다. → 맞는 것은?", "Eʼlonga mos javob?", ["오늘은 가게를 안 열어요.", "내일은 쉬어요.", "오늘 9시에 열어요."]),
      q("[문자] 지하철에 사람이 많아서 조금 늦을 것 같아. 먼저 먹고 있어. → 왜 보냈어요?", "Xabar nima uchun yuborilgan?", ["늦는다고 말하려고", "같이 지하철을 타려고", "밥을 만들려고"]),
      q("요즘 자전거로 출근하는 사람이 늘고 있다. 건강에 좋고 돈도 아낄 수 있기 때문이다. → 중심 생각은?", "Asosiy fikr?", ["자전거 출근은 좋은 점이 많다.", "자전거는 비싸다.", "출근 시간이 길다."]),
      q("값이 싸다. ___ 품질은 좋지 않다.", "Arzon, lekin sifati yaxshi emas.", ["하지만", "그래서", "예를 들어"]),
    ],
  },
  {
    slug: "writing",
    intro: ["Yozish faqat TOPIK II da bor. Yozma nutqda {-요} emas, {-다} uslubi ishlatiladi.", "쓰기는 TOPIK II에만 있습니다. 글에서는 -요가 아니라 -다로 씁니다."],
    points: [
      p("-다로 쓰기", "{-다} uslubi", ["Feʼl: patchimsiz {-ㄴ다}, patchimli {-는다}. Sifat: {-다}. Ot: {-(이)다}.", "동사는 받침이 없으면 -ㄴ다, 있으면 -는다. 형용사는 -다. 명사는 -(이)다."], ["가요 → 간다", "boradi"], ["먹어요 → 먹는다", "yeydi"], ["좋아요 → 좋다", "yaxshi"], ["학생이에요 → 학생이다", "talabadir"], ["했어요 → 했다", "qildi"]),
      p("빈칸 채우기 (51번, 52번)", "Boʻsh joyni toʻldirish", ["Xabar yoki qisqa matndagi boʻsh joyga mos jumla yoziladi. Oldingi va keyingi gapga qarang.", "안내문이나 짧은 글의 빈칸에 알맞은 말을 씁니다. 앞뒤 문장을 보세요."]),
      p("표 보고 쓰기 (53번)", "Diagrammani tasvirlash", ["200–300 belgi. Raqamlarni oʻzgartirmay yozing, oʻz fikringizni qoʻshmang.", "200~300자. 숫자를 그대로 쓰고 자기 생각은 넣지 마세요."], ["2020년에는 10%였지만 2025년에는 30%로 늘었다.", "2020-yilda 10% edi, 2025-yilda 30% ga oshdi."]),
      p("긴 글 쓰기 (54번)", "Insho", ["600–700 belgi. Kirish, asosiy qism, xulosa. Berilgan har bir savolga javob bering.", "600~700자. 처음, 가운데, 끝으로 나누고 주어진 물음에 모두 답하세요."], ["나는 이 의견에 찬성한다.", "Men bu fikrga qoʻshilaman."], ["그 이유는 다음과 같다.", "Buning sabablari quyidagicha."], ["따라서 노력이 필요하다.", "Shuning uchun harakat kerak."]),
    ],
    links: [TOPIK_SITE],
    quiz: [q("책을 읽어요. → 책을 ___.", "Yozma uslubga oʻtkazing.", ["읽는다", "읽다요", "읽은다"], ["Patchimli feʼl: {-는다}.", "받침이 있는 동사는 -는다입니다."]), q("날씨가 좋아요. → 날씨가 ___.", "Yozma uslubga oʻtkazing.", ["좋다", "좋는다", "좋은다"], ["Sifat: {-다}.", "형용사는 -다입니다."]), q("친구를 만나요. → 친구를 ___.", "Yozma uslubga oʻtkazing.", ["만난다", "만나는다", "만나다요"]), q("[문자] 책을 다 읽었습니다. 언제 ___? 시간을 알려 주세요.", "Kitobni qaytarish vaqti soʻralyapti.", ["돌려 드리면 될까요", "빌려 주셨어요", "읽을 거예요"])],
  },
  {
    slug: "eps",
    intro: ["EPS-TOPIK — Koreyaga ishlash uchun (E-9 vizasi) boradiganlar imtihoni. Bu TOPIK dan boshqa imtihon.", "EPS-TOPIK은 한국에 일하러 가는 사람(E-9 비자)이 보는 시험입니다. TOPIK과는 다른 시험입니다."],
    points: [
      p("시험 모습", "Imtihon tuzilishi", ["Oʻqish 20 savol (25 daqiqa) va tinglash 20 savol (25 daqiqa), jami 50 daqiqa, 100 ball.", "읽기 20문항(25분)과 듣기 20문항(25분), 모두 50분, 100점입니다."]),
      p("합격", "Oʻtish", ["Eng kam ball: sanoat ishlab chiqarishi 60, boshqa sohalar 45. Shu balldan yuqorilar orasidan eng yaxshilari reja boʻyicha tanlanadi.", "하한 점수는 제조업 60점, 그 밖의 업종 45점입니다. 그 이상을 받은 사람 가운데 성적순으로 뽑습니다."]),
      p("시험 다음", "Imtihondan keyin", ["Keyin malaka sinovi (Skill Test) bor. Oʻtish ishga joylashishni kafolatlamaydi: ish beruvchi roʻyxatdan tanlaydi.", "그다음에 기능 시험이 있습니다. 합격해도 취업이 보장되지는 않고, 사업주가 명단에서 고릅니다."]),
      p("조심하세요", "Ehtiyot boʻling", ["Roʻyxatdan oʻtish faqat rasmiy idora orqali. Pul evaziga oʻtkazib berishni vaʼda qilganlarga ishonmang.", "접수는 공식 기관에서만 합니다. 돈을 받고 붙여 주겠다는 사람을 믿지 마세요."]),
    ],
    links: [["EPS-TOPIK 시험 안내 (한국산업인력공단)", "https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectTopikDesc.do?lang=ko"], ["우즈베키스탄 이주청 소식", "https://gov.uz/oz/migration/news/view/199012"]],
    quiz: [
      q("머리에 쓰는 것은 무엇이에요?", "Boshga nima kiyiladi?", ["안전모", "안전화", "장갑"]),
      q("[표지] 화기 엄금 → 무엇을 하면 안 돼요?", "Nima qilish mumkin emas?", ["불을 켜면 안 돼요.", "물을 마시면 안 돼요.", "문을 열면 안 돼요."]),
      q("높은 곳에서 일해요. 무엇을 매야 해요?", "Balandda ishlaysiz. Nima taqasiz?", ["안전띠", "보안경", "귀마개"]),
      listen("망치 좀 가져다주세요.", "무엇이 필요해요?", "Nima kerak?", ["망치", "못", "톱"]),
      listen("오늘은 일이 많아서 아홉 시까지 일해야 해요.", "몇 시에 일이 끝나요?", "Ish soat nechada tugaydi?", ["아홉 시", "여섯 시", "일곱 시"]),
      listen("기계가 이상해요. 먼저 전원을 끄고 반장님께 말씀드리세요.", "먼저 무엇을 해요?", "Birinchi nima qilinadi?", ["전원을 꺼요.", "기계를 고쳐요.", "집에 가요."]),
      q("근로 계약서: 근무 시간 09:00~18:00, 휴게 시간 1시간 → 하루에 몇 시간 일해요?", "Kuniga necha soat ishlaydi?", ["여덟 시간", "아홉 시간", "열 시간"], ["9 soatdan 1 soat tanaffus ayiriladi.", "아홉 시간에서 쉬는 시간 한 시간을 뺍니다."]),
    ],
  },
];
