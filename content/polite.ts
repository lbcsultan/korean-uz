import type { Lesson } from "./lesson.ts";

/** 존댓말. 우즈벡어는 Claude가 쓴 초안이며 원어민 검수가 필요하다. */
export const POLITE: Lesson[] = [
  {
    slug: "style",
    intro: ["Ikkalasi ham “siz” ga toʻgʻri keladi. Kundalik hayotda {해요}, rasmiy joyda {합니다} ishlatiladi.", "둘 다 “siz(당신)”에 해당합니다. 일상에서는 해요, 공식적인 자리에서는 합니다를 씁니다."],
    points: [
      { head: "해요체", text: ["Doʻkonda, qoʻshni bilan, ustoz bilan. Savol ham bir xil, faqat ohang koʻtariladi.", "가게에서, 이웃이나 선생님에게. 물을 때도 모양이 같고 끝만 올립니다."],
        ex: [["어디에 가요?", "Qayerga borasiz?"], ["회사에 가요.", "Ishga boraman."], ["괜찮아요.", "Yaxshi, muammo yoʻq."]] },
      { head: "합니다체", text: ["Majlis, suhbat (ishga kirish), eʼlon, harbiy xizmat. Patchimsiz {-ㅂ니다}, patchimli {-습니다}. Savolda {-ㅂ니까?}", "회의, 면접, 안내 방송, 군대. 받침이 없으면 -ㅂ니다, 있으면 -습니다. 물을 때는 -ㅂ니까?"],
        ex: [["감사합니다.", "Rahmat."], ["저는 알리셰르입니다.", "Men Alisherman."], ["질문이 있습니까?", "Savol bormi?"]] },
    ],
    quiz: [
      { q: "면접에서: 저는 알리셰르___.", uz: "Ishga kirish suhbatida oʻzingizni tanishtiring.", options: ["입니다", "야", "이야"], why: ["Rasmiy joyda {합니다체}.", "공식적인 자리에서는 합니다체입니다."] },
      { q: "가다 → ___ (합니다체)", uz: "boraman (rasmiy)", options: ["갑니다", "가습니다", "가요"], why: ["Patchim yoʻq: {가 + ㅂ니다}.", "받침이 없습니다: 가 + ㅂ니다."] },
      { q: "먹다 → ___ (합니다체)", uz: "yeyman (rasmiy)", options: ["먹습니다", "먹ㅂ니다", "먹어요"], why: ["Patchim bor: {먹 + 습니다}.", "받침이 있습니다: 먹 + 습니다."] },
      { q: "가게에서: 이거 얼마___?", uz: "Doʻkonda narx soʻrang.", options: ["예요", "야", "이다"], why: ["Doʻkonda {해요체} yetarli.", "가게에서는 해요체면 됩니다."] },
    ],
  },
  {
    slug: "casual",
    intro: ["Bu “sen” deb gapirish. Faqat yaqin doʻst, uka-singil yoki bolalarga. Oʻzingizdan katta odamga ishlatmang.", "“sen(너)”으로 말하는 법입니다. 가까운 친구, 동생, 아이에게만 씁니다. 나이가 많은 사람에게는 쓰지 마세요."],
    points: [
      { head: "해요 → 해", text: ["Koʻpincha {요} ni olib tashlash yetarli.", "대개 요만 떼면 됩니다."],
        ex: [["뭐 해?", "Nima qilyapsan?"], ["나 지금 가.", "Men hozir boryapman."], ["밥 먹었어?", "Ovqat yedingmi?"]] },
      { head: "이야/야, 응, 아니", text: ["{이에요/예요 → 이야/야}, {네 → 응}, {아니요 → 아니}.", "이에요/예요 → 이야/야, 네 → 응, 아니요 → 아니."],
        ex: [["나 학생이야.", "Men talabaman."], ["응, 좋아.", "Ha, zoʻr."]] },
      { head: "말 놓을까요?", text: ["Koreyslar “sen” ga oʻtishdan oldin soʻraydi. Odatda yoshi katta odam taklif qiladi.", "한국 사람은 반말로 바꾸기 전에 물어봅니다. 보통 나이가 많은 사람이 먼저 말합니다."],
        ex: [["우리 말 놓을까요?", "Senlashib gaplashaylikmi?"], ["네, 편하게 하세요.", "Ha, bemalol gapiravering."]] },
    ],
    quiz: [
      { q: "뭐 해요? → 뭐 ___?", uz: "Yaqin doʻstingizga ayting.", options: ["해", "합니까", "하세요"], why: ["{요} tushadi.", "요가 빠집니다."] },
      { q: "네 → ___", uz: "Doʻstga “ha” deyish", options: ["응", "예", "네요"], why: ["Doʻstga {응}.", "친구에게는 응입니다."] },
      { q: "저는 학생이에요. → 나는 학생___.", uz: "Men talabaman. (doʻstga)", options: ["이야", "야", "입니다"], why: ["{학생} da patchim bor, shuning uchun {이야}.", "학생에 받침이 있으므로 이야입니다."] },
      { q: "처음 만난 사람에게: ___", uz: "Yangi tanishgan odamga qaysi biri toʻgʻri?", options: ["안녕하세요.", "안녕.", "야, 안녕."], why: ["Yangi tanishga doim {-요} bilan.", "처음 만난 사람에게는 늘 -요로 말합니다."] },
    ],
  },
  {
    slug: "honorific",
    intro: ["Gap egasi hurmatli odam boʻlsa, feʼlga {-(으)시-} qoʻshiladi. Oʻzingiz haqingizda ishlatmang.", "주어가 높여야 할 사람이면 동사에 -(으)시-를 넣습니다. 자기에게는 쓰지 마세요."],
    points: [
      { head: "-(으)세요", text: ["Hozir. Patchimsiz {-세요}, patchimli {-으세요}. Iltimos va taklif uchun ham shu shakl.", "현재. 받침이 없으면 -세요, 있으면 -으세요. 부탁하거나 권할 때도 같은 꼴입니다."],
        ex: [["선생님이 오세요.", "Ustoz kelyaptilar."], ["여기 앉으세요.", "Bu yerga oʻtiring."], ["어디에 가세요?", "Qayerga ketyapsiz?"]] },
      { head: "-(으)셨어요", text: ["Oʻtgan zamon.", "과거."],
        ex: [["할머니가 전화하셨어요.", "Buvim telefon qildilar."], ["책을 읽으셨어요?", "Kitobni oʻqidingizmi?"]] },
      { head: "저는 가세요 (✗)", text: ["Oʻzingizni ulugʻlamang: {저는 가요} deng.", "자기를 높이지 마세요: 저는 가요라고 하세요."],
        ex: [["저는 가요.", "Men boraman."], ["선생님은 가세요?", "Siz borasizmi, ustoz?"]] },
    ],
    quiz: [
      { q: "여기 앉___.", uz: "Bu yerga oʻtiring.", options: ["으세요", "세요", "아"], why: ["{앉} da patchim bor.", "앉에는 받침이 있습니다."] },
      { q: "선생님이 ___.", uz: "Ustoz kelyaptilar.", options: ["오세요", "와", "오으세요"], why: ["Ustozga hurmat: {오 + 세요}.", "선생님을 높입니다: 오 + 세요."] },
      { q: "저는 집에 ___.", uz: "Men uyga boraman.", options: ["가요", "가세요", "가십니다"], why: ["Oʻzi haqida {-시-} ishlatilmaydi.", "자기에게는 -시-를 쓰지 않습니다."] },
      { q: "할머니가 전화___.", uz: "Buvim telefon qildilar.", options: ["하셨어요", "했어", "하세었어요"], why: ["{하 + 시 + 었어요 → 하셨어요}.", "하 + 시 + 었어요 → 하셨어요."] },
    ],
  },
  {
    slug: "words",
    intro: ["Baʼzi soʻzlar {-시-} bilan emas, butunlay boshqa soʻz bilan hurmatlanadi.", "어떤 말은 -시-를 넣지 않고 아예 다른 낱말로 높입니다."],
    points: [
      { head: "드시다, 주무시다, 계시다", text: ["{먹다, 자다, 있다} ning hurmat shakllari.", "먹다, 자다, 있다의 높임말."],
        ex: [["맛있게 드세요.", "Yoqimli ishtaha."], ["안녕히 주무세요.", "Xayrli tun."], ["사장님 계세요?", "Boshliq bormilar?"]] },
      { head: "성함, 연세, 말씀, 댁", text: ["Ism, yosh, gap, uy — kattalar haqida gapirganda.", "이름, 나이, 말, 집을 어른에게 말할 때."],
        ex: [["성함이 어떻게 되세요?", "Ismingiz nima?"], ["연세가 어떻게 되세요?", "Yoshingiz nechada?"]] },
      { head: "저, 제, 드리다", text: ["Oʻzini kamtar koʻrsatadigan soʻzlar: {나 → 저, 내 → 제, 주다 → 드리다}.", "자기를 낮추는 말: 나 → 저, 내 → 제, 주다 → 드리다."],
        ex: [["제가 드릴게요.", "Men beraman (sizga)."], ["도와 드릴까요?", "Yordam beraymi?"]] },
    ],
    quiz: [
      { q: "할아버지가 ___.", uz: "Buvam uxlayaptilar.", options: ["주무세요", "자요", "자세요"], why: ["{자다 → 주무시다}.", "자다 → 주무시다."] },
      { q: "사장님 ___?", uz: "Boshliq bormilar?", options: ["계세요", "있어", "있세요"], why: ["Odam uchun {있다 → 계시다}.", "사람에게는 있다 → 계시다."] },
      { q: "___이 어떻게 되세요?", uz: "Ismingiz nima?", options: ["성함", "이름표", "연세"], why: ["{이름 → 성함}.", "이름 → 성함."] },
      { q: "맛있게 ___.", uz: "Yoqimli ishtaha.", options: ["드세요", "먹어", "먹자"], why: ["{먹다 → 드시다}.", "먹다 → 드시다."] },
    ],
  },
  {
    slug: "titles",
    intro: ["Koreyada “siz” ({당신}) deb murojaat qilinmaydi. Ism yoki lavozim aytiladi.", "한국에서는 “당신”이라고 부르지 않습니다. 이름이나 직함을 부릅니다."],
    points: [
      { head: "씨, 님", text: ["Tengdosh hamkasbga: ism + {씨}. Lavozimga {님} qoʻshiladi. Oʻz ismingizga qoʻshmang.", "동료에게는 이름 + 씨. 직함에는 님을 붙입니다. 자기 이름에는 붙이지 마세요."],
        ex: [["민수 씨, 안녕하세요.", "Minsu, salom."], ["선생님, 질문이 있어요.", "Ustoz, savolim bor."], ["사장님, 다 했습니다.", "Boshliq, hammasini tugatdim."]] },
      { head: "언니, 오빠, 누나, 형", text: ["Yaqin boʻlsangiz, yoshi kattaroqqa: ayol — {언니, 오빠}; erkak — {누나, 형}.", "가까운 사이에서 나이가 조금 많은 사람을 부를 때: 여자는 언니, 오빠, 남자는 누나, 형."],
        ex: [["언니, 같이 가요.", "Opa, birga boraylik."], ["형, 고마워요.", "Aka, rahmat."]] },
      { head: "저기요, 여기요", text: ["Notanish odamni yoki oshxonada xodimni chaqirish.", "모르는 사람이나 식당의 직원을 부를 때."],
        ex: [["저기요, 길 좀 물어볼게요.", "Kechirasiz, yoʻl soʻramoqchi edim."], ["여기요, 물 좀 주세요.", "Kechirasiz, suv bering."]] },
    ],
    quiz: [
      { q: "식당에서: ___, 물 좀 주세요.", uz: "Oshxonada xodimni chaqiring.", options: ["여기요", "당신", "야"], why: ["Oshxonada {여기요} yoki {저기요}.", "식당에서는 여기요나 저기요입니다."] },
      { q: "회사에서: 사장___", uz: "Boshliqqa murojaat", options: ["님", "씨", "야"], why: ["Lavozimga {님}.", "직함에는 님입니다."] },
      { q: "남자가 친한 형뻘에게: ___", uz: "Erkak kishi yaqin akasiga", options: ["형", "오빠", "언니"], why: ["{오빠, 언니} ni ayollar aytadi.", "오빠, 언니는 여자가 쓰는 말입니다."] },
      { q: "저는 알리셰르___.", uz: "Oʻzini tanishtirish", options: ["예요", " 씨예요", "님이에요"], why: ["Oʻz ismiga {씨} yoki {님} qoʻshilmaydi.", "자기 이름에는 씨나 님을 붙이지 않습니다."] },
    ],
  },
  {
    slug: "choose",
    intro: ["Oʻrganganlarimizni birga ishlatamiz. Kimga gapirayotganingizga qarab tanlang.", "배운 것을 함께 써 봅니다. 누구에게 말하는지 보고 고르세요."],
    points: [
      { head: "친구 · 교수님 · 면접", uz: "Doʻst, professor, suhbat", text: ["Bir xil gap uch xil odamga.", "같은 말을 세 사람에게."],
        ex: [["어디 가?", "Doʻstga: Qayerga ketyapsan?"], ["교수님, 어디 가세요?", "Professorga: Qayerga ketyapsiz?"], ["어디에서 오셨습니까?", "Rasmiy: Qayerdan keldingiz?"]] },
    ],
    quiz: [
      { q: "교수님께: ___", uz: "Professorga “Ovqatlandingizmi?”", options: ["식사하셨어요?", "밥 먹었어?", "밥 먹었니?"], why: ["Professorga hurmat shakli.", "교수님께는 높임말을 씁니다."] },
      { q: "친한 친구에게: ___", uz: "Yaqin doʻstga “Rahmat”", options: ["고마워.", "감사합니다.", "감사드립니다."], why: ["Doʻstga {고마워}. Boshqalari ham xato emas, lekin rasmiy.", "친구에게는 고마워. 다른 말도 틀리지는 않지만 딱딱합니다."] },
      { q: "회의에서: ___", uz: "Majlisda “Savolim bor”", options: ["질문이 있습니다.", "질문 있어.", "질문이 계십니다."], why: ["Savol odam emas, {계시다} ishlatilmaydi.", "질문은 사람이 아니므로 계시다를 쓰지 않습니다."] },
      { q: "이웃 할머니께: ___", uz: "Qoʻshni buviga “Xayrli tun”", options: ["안녕히 주무세요.", "잘 자.", "잘 자요, 할머니 씨."], why: ["Kattalarga {주무세요}.", "어른께는 주무세요입니다."] },
      { q: "작업반장님께: ___", uz: "Ish boshligʻiga “Tushunmadim, yana bir bor ayting”", options: ["잘 모르겠습니다. 다시 말씀해 주세요.", "몰라. 다시 말해.", "모르세요. 다시 말하세요."], why: ["{말씀해 주세요} — hurmat bilan iltimos.", "말씀해 주세요는 높여서 부탁하는 말입니다."] },
    ],
  },
];
