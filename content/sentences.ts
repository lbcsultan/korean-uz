import { type Lesson, p, q } from "./lesson.ts";

/** 문장 단원. 우즈벡어는 Claude가 쓴 초안이며 원어민 검수가 필요하다. */
export const SENTENCES: Lesson[] = [
  {
    slug: "hello",
    intro: ["Birinchi kundan kerak boʻladigan gaplar. Avval tinglang, keyin ovoz chiqarib takrorlang.", "첫날부터 필요한 말입니다. 먼저 듣고 소리 내어 따라 하세요."],
    points: [
      { head: "만날 때", uz: "Koʻrishganda", ex: [["안녕하세요.", "Assalomu alaykum. / Salom."], ["만나서 반가워요.", "Tanishganimdan xursandman."], ["오랜만이에요.", "Koʻrishmaganimizga ancha boʻldi."]] },
      { head: "헤어질 때", uz: "Xayrlashganda", text: ["Ketayotgan odamga {안녕히 가세요}, qolayotgan odamga {안녕히 계세요} deyiladi.", "가는 사람에게는 안녕히 가세요, 남는 사람에게는 안녕히 계세요라고 합니다."],
        ex: [["안녕히 가세요.", "Xayr (siz ketyapsiz)."], ["안녕히 계세요.", "Xayr (men ketyapman)."], ["내일 봐요.", "Ertaga koʻrishamiz."]] },
      { head: "고마울 때, 미안할 때", uz: "Rahmat va uzr aytish", ex: [["감사합니다.", "Rahmat."], ["괜찮아요.", "Hechqisi yoʻq."], ["죄송합니다.", "Kechirasiz."]] },
      { head: "못 알아들었을 때", uz: "Tushunmaganda", ex: [["다시 한번 말해 주세요.", "Yana bir marta ayting."], ["천천히 말해 주세요.", "Sekinroq gapiring."], ["한국어를 조금 해요.", "Koreyschani biroz bilaman."]] },
    ],
    quiz: [
      { q: "내가 가게에서 나가요. 주인에게: ___", uz: "Doʻkondan chiqyapsiz.", options: ["안녕히 계세요.", "안녕히 가세요.", "안녕히 주무세요."], why: ["Doʻkondor joyida qoladi.", "주인은 그 자리에 남습니다."] },
      { q: "친구를 처음 만났어요: ___", uz: "Birinchi uchrashuv", options: ["만나서 반가워요.", "오랜만이에요.", "내일 봐요."] },
      { q: "말이 너무 빨라요: ___", uz: "Juda tez gapiryapti.", options: ["천천히 말해 주세요.", "괜찮아요.", "안녕히 가세요."] },
      { q: "발을 밟았어요: ___", uz: "Oyogʻini bosib oldingiz.", options: ["죄송합니다.", "감사합니다.", "반가워요."] },
    ],
  },
  {
    slug: "intro",
    intro: ["Ism, vatan va nima ish qilishingizni aytamiz. Ismingizni hangulda yozishni “Ismim hangulda” sahifasida mashq qiling.", "이름, 나라, 하는 일을 말합니다. 이름을 한글로 쓰는 법은 “내 이름을 한글로” 화면에서 연습하세요."],
    points: [
      { head: "이름과 나라", uz: "Ism va vatan", ex: [["저는 아지자예요.", "Mening ismim Aziza."], ["저는 우즈베키스탄 사람이에요.", "Men oʻzbekistonlikman."], ["사마르칸트에서 왔어요.", "Samarqanddan keldim."]] },
      { head: "이에요/예요", text: ["Oʻzbekcha -man, -dir oʻrnida. Patchimli soʻzga {이에요}, patchimsizga {예요}.", "우즈벡어의 -man, -dir 자리에 옵니다. 받침이 있으면 이에요, 없으면 예요."],
        ex: [["저는 학생이에요.", "Men talabaman."], ["저는 요리사예요.", "Men oshpazman."]] },
      { head: "하는 일과 배우는 까닭", uz: "Kasb va maqsad", ex: [["대학에서 공부해요.", "Universitetda oʻqiyman."], ["공장에서 일해요.", "Zavodda ishlayman."], ["한국에서 공부하고 싶어요.", "Koreyada oʻqimoqchiman."], ["한국에서 일하고 싶어요.", "Koreyada ishlamoqchiman."]] },
      { head: "묻기", uz: "Savol berish", ex: [["이름이 뭐예요?", "Ismingiz nima?"], ["어느 나라 사람이에요?", "Qaysi davlatdansiz?"], ["무슨 일을 해요?", "Nima ish qilasiz?"]] },
    ],
    quiz: [
      { q: "저는 학생___.", uz: "Men talabaman.", options: ["이에요", "예요", "있어요"], why: ["{학생} da patchim bor.", "학생에는 받침이 있습니다."] },
      { q: "저는 아지자___.", uz: "Mening ismim Aziza.", options: ["예요", "이에요", "해요"], why: ["{자} da patchim yoʻq.", "자에는 받침이 없습니다."] },
      { q: "타슈켄트___ 왔어요.", uz: "Toshkentdan keldim.", options: ["에서", "에", "를"] },
      { q: "한국에서 일하고 ___.", uz: "Koreyada ishlamoqchiman.", options: ["싶어요", "있어요", "주세요"], why: ["Xohish — {-고 싶어요}.", "바라는 것은 -고 싶어요입니다."] },
    ],
  },
  {
    slug: "school",
    intro: ["Dars paytida soʻrash va javob berish uchun gaplar.", "수업 시간에 묻고 대답하는 말입니다."],
    points: [
      { head: "수업 시간", uz: "Dars paytida", ex: [["질문이 있어요.", "Savolim bor."], ["잘 모르겠어요.", "Yaxshi tushunmadim."], ["이거 어떻게 읽어요?", "Bu qanday oʻqiladi?"], ["이게 무슨 뜻이에요?", "Bu nima degani?"]] },
      { head: "숙제와 시험", uz: "Uy vazifasi va imtihon", ex: [["숙제가 있어요?", "Uy vazifasi bormi?"], ["시험이 언제예요?", "Imtihon qachon?"], ["숙제를 다 했어요.", "Uy vazifasini tugatdim."]] },
      { head: "늦거나 빠질 때", uz: "Kechikish yoki kelmaslik", ex: [["늦어서 죄송합니다.", "Kechikkanim uchun uzr."], ["아파서 못 가요.", "Kasalman, bora olmayman."]] },
      { head: "선생님의 말", uz: "Ustoz aytadigan gaplar", ex: [["책을 펴세요.", "Kitobni oching."], ["따라 하세요.", "Takrorlang."], ["잘 들으세요.", "Diqqat bilan tinglang."]] },
    ],
    quiz: [
      { q: "이게 무슨 ___이에요?", uz: "Bu nima degani?", options: ["뜻", "책", "때"], why: ["{뜻} — maʼno.", "뜻은 의미입니다."] },
      { q: "시험이 ___예요?", uz: "Imtihon qachon?", options: ["언제", "어디", "누구"] },
      { q: "선생님: “따라 하세요.”", uz: "Nima qilasiz?", options: ["Ustozdan keyin takrorlayman", "Kitobni yopaman", "Tashqariga chiqaman"] },
      { q: "___ 죄송합니다.", uz: "Kechikkanim uchun uzr.", options: ["늦어서", "아파서", "바빠요"], why: ["{늦다} — kechikmoq, {-어서} — uchun.", "늦다에 까닭을 나타내는 -어서가 붙었습니다."] },
    ],
  },
  {
    slug: "restaurant",
    intro: ["Buyurtma berish, tarkibini soʻrash va hisob-kitob.", "주문하고, 재료를 묻고, 계산하는 말입니다."],
    points: [
      { head: "주문하기", uz: "Buyurtma berish", ex: [["메뉴 좀 주세요.", "Menyuni bering, iltimos."], ["비빔밥 하나 주세요.", "Bitta bibimbap bering."], ["물 좀 주세요.", "Suv bering, iltimos."], ["안 맵게 해 주세요.", "Achchiq qilmang, iltimos."]] },
      { head: "재료 확인하기", uz: "Tarkibini soʻrash", text: ["Yemaydigan narsangiz boʻlsa, shunday soʻrang.", "먹지 않는 것이 있으면 이렇게 물어보세요."],
        ex: [["돼지고기가 들어가요?", "Choʻchqa goʻshti bormi (tarkibida)?"], ["돼지고기는 안 먹어요.", "Choʻchqa goʻshti yemayman."], ["돼지고기 빼 주세요.", "Choʻchqa goʻshtisiz qiling."], ["할랄 음식 있어요?", "Halol taom bormi?"]] },
      { head: "먹을 때와 계산할 때", uz: "Ovqatlanish va hisob", ex: [["잘 먹겠습니다.", "(ovqatdan oldin) Ishtaha bilan yeyman."], ["잘 먹었습니다.", "(ovqatdan keyin) Rahmat, mazali edi."], ["맛있어요.", "Mazali."], ["계산할게요.", "Hisob-kitob qilaman."]] },
    ],
    quiz: [
      { q: "비빔밥 ___ 주세요.", uz: "Bitta bibimbap bering.", options: ["하나", "일", "한"], why: ["Son oxirida yolgʻiz tursa {하나}. Sanoq soʻzi oldida {한}: {한 그릇}.", "수가 홀로 쓰이면 하나입니다. 세는 말 앞에서는 한: 한 그릇."] },
      { q: "돼지고기 ___ 주세요.", uz: "Choʻchqa goʻshtisiz qiling.", options: ["빼", "더", "들어"], why: ["{빼다} — olib tashlamoq.", "빼다는 넣지 않는다는 뜻입니다."] },
      { q: "먹기 전에: ___", uz: "Ovqatdan oldin", options: ["잘 먹겠습니다.", "잘 먹었습니다.", "계산할게요."] },
      { q: "안 ___ 해 주세요.", uz: "Achchiq qilmang, iltimos.", options: ["맵게", "달게", "차갑게"], why: ["{맵다} — achchiq.", "맵다는 매운맛입니다."] },
    ],
  },
  {
    slug: "shopping",
    intro: ["Narx soʻrash, oʻlcham tanlash va qaytarish.", "값을 묻고, 크기를 고르고, 바꾸는 말입니다."],
    points: [
      { head: "값 묻기", uz: "Narx soʻrash", ex: [["이거 얼마예요?", "Bu qancha turadi?"], ["너무 비싸요.", "Juda qimmat."], ["좀 깎아 주세요.", "Biroz arzonroq bering (bozorda)."]] },
      { head: "고르기", uz: "Tanlash", ex: [["입어 봐도 돼요?", "Kiyib koʻrsam boʻladimi?"], ["더 큰 거 있어요?", "Kattarogʻi bormi?"], ["다른 색 있어요?", "Boshqa rangi bormi?"], ["이걸로 주세요.", "Shunisini bering."]] },
      { head: "계산하기", uz: "Toʻlash", ex: [["카드 돼요?", "Karta oʻtadimi?"], ["봉투 주세요.", "Paket bering."], ["영수증 주세요.", "Chek bering."], ["이거 바꿔 주세요.", "Buni almashtirib bering."]] },
      { head: "돈 읽기", uz: "Pulni oʻqish", text: ["Pul xitoycha ildizli sonlar bilan oʻqiladi: {천} — ming, {만} — oʻn ming.", "돈은 한자어 수로 읽습니다: 천은 1,000, 만은 10,000."],
        ex: [["오천 원", "5 000 von"], ["만 원", "10 000 von"], ["만 오천 원", "15 000 von"]] },
    ],
    quiz: [
      { q: "이거 ___예요?", uz: "Bu qancha turadi?", options: ["얼마", "어디", "언제"] },
      { q: "더 ___ 거 있어요?", uz: "Kattarogʻi bormi?", options: ["큰", "작은", "싼"], why: ["{크다 → 큰} — katta.", "크다 → 큰."] },
      { q: "15,000원 = ___", uz: "Toʻgʻri oʻqilishini tanlang.", options: ["만 오천 원", "일오천 원", "열다섯 원"], why: ["{만} (10 000) + {오천} (5 000).", "만(10,000) + 오천(5,000)."] },
      { q: "입어 ___ 돼요?", uz: "Kiyib koʻrsam boʻladimi?", options: ["봐도", "보고", "봐서"], why: ["Ruxsat soʻrash — {-아/어도 돼요?}", "허락을 구할 때는 -아/어도 돼요?입니다."] },
    ],
  },
  {
    slug: "transport",
    intro: ["Yoʻl soʻrash, avtobus, metro va taksi.", "길 묻기, 버스, 지하철, 택시."],
    points: [
      { head: "길 묻기", uz: "Yoʻl soʻrash", ex: [["지하철역이 어디예요?", "Metro bekati qayerda?"], ["여기에서 멀어요?", "Bu yerdan uzoqmi?"], ["걸어서 십 분쯤 걸려요.", "Piyoda oʻn daqiqacha."]] },
      { head: "방향", uz: "Yoʻnalish", ex: [["쭉 가세요.", "Toʻgʻriga yuring."], ["오른쪽으로 가세요.", "Oʻngga buriling."], ["왼쪽에 있어요.", "Chap tomonda."]] },
      { head: "버스와 지하철", uz: "Avtobus va metro", ex: [["이 버스 서울역에 가요?", "Bu avtobus Seul vokzaliga boradimi?"], ["어디에서 갈아타요?", "Qayerda boshqasiga oʻtaman?"], ["다음 역에서 내리세요.", "Keyingi bekatda tushing."]] },
      { head: "택시", uz: "Taksi", ex: [["이 주소로 가 주세요.", "Shu manzilga olib boring."], ["여기에서 내려 주세요.", "Shu yerda tushirib qoʻying."]] },
    ],
    quiz: [
      { q: "지하철역이 ___예요?", uz: "Metro bekati qayerda?", options: ["어디", "얼마", "누구"] },
      { q: "“쭉 가세요.”", uz: "Nima qilasiz?", options: ["Toʻgʻriga yuraman", "Oʻngga burilaman", "Toʻxtayman"] },
      { q: "이 주소___ 가 주세요.", uz: "Shu manzilga olib boring.", options: ["로", "으로", "를"], why: ["Yoʻnalish. {소} da patchim yoʻq.", "방향입니다. 소에는 받침이 없습니다."] },
      { q: "다음 역에서 ___.", uz: "Keyingi bekatda tushing.", options: ["내리세요", "타세요", "갈아타요"], why: ["{타다} — chiqmoq, {내리다} — tushmoq.", "타다와 내리다는 반대말입니다."] },
    ],
  },
  {
    slug: "time",
    intro: ["Soat asl koreyscha sonlar bilan, daqiqa esa xitoycha ildizli sonlar bilan aytiladi.", "시는 고유어 수로, 분은 한자어 수로 말합니다."],
    points: [
      p("시각", "Soat nechada", ["{하나, 둘, 셋, 넷} soʻzlari {시} oldida {한, 두, 세, 네} boʻladi.", "하나, 둘, 셋, 넷은 시 앞에서 한, 두, 세, 네가 됩니다."],
        ["지금 몇 시예요?", "Hozir soat necha?"], ["세 시예요.", "Soat uch."], ["네 시 이십 분이에요.", "Toʻrtdan yigirma daqiqa oʻtdi."], ["여덟 시 반에 만나요.", "Sakkiz yarimda koʻrishamiz."]),
      p("날짜와 요일", "Sana va hafta kuni", null, ["오늘 며칠이에요?", "Bugun nechanchi sana?"], ["삼월 이십일 일이에요.", "Yigirma birinchi mart."], ["무슨 요일이에요?", "Haftaning qaysi kuni?"], ["토요일에 시간 있어요?", "Shanba kuni vaqtingiz bormi?"]),
      p("약속", "Uchrashuv", null, ["언제 만날까요?", "Qachon uchrashamiz?"], ["조금 늦을 것 같아요.", "Biroz kechikadiganga oʻxshayman."], ["몇 시까지 해요?", "Soat nechagacha ishlaysiz?"]),
    ],
    quiz: [
      q("3:00 = ___", ["Soatni oʻqing.", "시각을 읽으세요."], ["세 시", "삼 시", "셋 시"], ["Soat — asl koreyscha son: {세 시}.", "시는 고유어 수로 읽습니다: 세 시."]),
      q("4:20 = ___", ["Soatni oʻqing.", "시각을 읽으세요."], ["네 시 이십 분", "사 시 이십 분", "네 시 스무 분"], ["Daqiqa — xitoycha ildizli son.", "분은 한자어 수로 읽습니다."]),
      q("오늘 ___이에요?", "Bugun nechanchi sana?", ["며칠", "몇 시", "언제"]),
      q("무슨 ___이에요?", "Haftaning qaysi kuni?", ["요일", "날짜", "시간"]),
    ],
  },
  {
    slug: "phone",
    intro: ["Telefonda yuz koʻrinmaydi, shuning uchun tayyor iboralar juda foydali.", "전화에서는 얼굴이 보이지 않으므로 정해진 말이 큰 도움이 됩니다."],
    points: [
      p("전화 받기", "Javob berish", ["{여보세요} faqat telefonda ishlatiladi.", "여보세요는 전화에서만 씁니다."], ["여보세요?", "Allo?"], ["누구세요?", "Kimsiz?"], ["네, 맞아요.", "Ha, toʻgʻri."]),
      p("전화 걸기", "Qoʻngʻiroq qilish", null, ["저는 아지자라고 합니다.", "Mening ismim Aziza."], ["사장님 좀 바꿔 주세요.", "Boshliqni chaqirib bering."], ["예약하고 싶은데요.", "Joy band qilmoqchi edim."]),
      p("통화가 어려울 때", "Gaplashish qiyin boʻlsa", null, ["지금은 통화하기 어려워요.", "Hozir gaplasha olmayman."], ["나중에 다시 전화할게요.", "Keyinroq qayta qoʻngʻiroq qilaman."], ["잘 안 들려요.", "Yaxshi eshitilmayapti."], ["문자로 보내 주세요.", "SMS qilib yuboring."]),
      p("잘못 걸린 전화", "Notoʻgʻri raqam", null, ["전화 잘못 거셨어요.", "Notoʻgʻri raqam terdingiz."]),
    ],
    quiz: [
      q("전화를 받아요: ___", ["Telefonga javob beryapsiz.", "전화를 받습니다."], ["여보세요?", "여기요!", "저기요?"]),
      q("사장님 좀 ___ 주세요.", "Boshliqni chaqirib bering.", ["바꿔", "받아", "걸어"], ["{바꾸다} — almashtirmoq; telefonda “chaqirib bering”.", "바꾸다는 전화에서 “그 사람을 불러 주세요”라는 뜻입니다."]),
      q("잘 안 ___.", "Yaxshi eshitilmayapti.", ["들려요", "보여요", "들어요"], ["{들리다} — eshitilmoq.", "들리다는 소리가 귀에 들어온다는 뜻입니다."]),
      q("문자로 ___ 주세요.", "SMS qilib yuboring.", ["보내", "보여", "말해"]),
    ],
  },
  {
    slug: "request",
    intro: ["Koreyslar toʻgʻridan-toʻgʻri “yoʻq” deyishdan qochadi. Yumshoq aytish usullarini oʻrganing.", "한국 사람은 바로 “아니요”라고 말하기를 어려워합니다. 부드럽게 말하는 법을 배우세요."],
    points: [
      p("부탁하기", "Iltimos qilish", ["{-아/어 주세요} — “qilib bering”. {주시겠어요?} yanada muloyim.", "-아/어 주세요는 “해 달라”는 말입니다. 주시겠어요?는 더 공손합니다."], ["좀 도와주세요.", "Yordam bering, iltimos."], ["사진 좀 찍어 주시겠어요?", "Rasmga olib yubora olasizmi?"], ["부탁이 있어요.", "Bir iltimosim bor."]),
      p("허락 구하기", "Ruxsat soʻrash", null, ["여기 앉아도 돼요?", "Shu yerga oʻtirsam boʻladimi?"], ["먼저 가도 될까요?", "Oldinroq ketsam maylimi?"]),
      p("들어주기", "Rozi boʻlish", null, ["네, 그럼요.", "Ha, albatta."], ["제가 할게요.", "Men qilaman."]),
      p("부드럽게 거절하기", "Yumshoq rad etish", ["Gapni tugatmasdan {-는데요…} deyish ham rad etish belgisi.", "-는데요… 하고 말끝을 흐리는 것도 거절의 표시입니다."], ["미안하지만 오늘은 어려워요.", "Uzr, lekin bugun qiyin."], ["다음에 할게요.", "Keyingi safar qilaman."], ["괜찮아요, 배불러요.", "Rahmat, qornim toʻq."]),
    ],
    quiz: [
      q("좀 도와___.", "Yordam bering, iltimos.", ["주세요", "드세요", "오세요"]),
      q("여기 앉아___ 돼요?", "Shu yerga oʻtirsam boʻladimi?", ["도", "서", "면"], ["Ruxsat — {-아/어도 돼요?}", "허락은 -아/어도 돼요?로 구합니다."]),
      q("친구가 “오늘은 좀 어려워요.”라고 해요. 무슨 뜻이에요?", ["Doʻstingiz nima demoqchi?", "친구의 속뜻은?"], ["못 해요.", "공부가 어려워요.", "내가 할게요."], ["Bu — muloyim “yoʻq”.", "공손한 거절입니다."]),
      q("미안___ 오늘은 못 가요.", "Uzr, lekin bugun bora olmayman.", ["하지만", "하면", "해서"]),
    ],
  },
];
