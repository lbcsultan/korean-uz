import { type Lesson, p, q, words } from "./lesson.ts";

/** 한자어. 한자는 보이지 않고 뜻 조각으로 묶는다. 우즈벡어는 Claude가 쓴 초안이며 원어민 검수가 필요하다. */
export const SINO: Lesson[] = [
  {
    slug: "pieces",
    intro: ["Bitta boʻlakning maʼnosini bilsangiz, yangi soʻzni ham taxmin qila olasiz. Oʻzbekcha -chi, -xona kabi.", "조각 하나의 뜻을 알면 처음 보는 말도 짐작할 수 있습니다. 우즈벡어의 -chi, -xona와 같습니다."],
    words: [
      words("학 (배우다)", "oʻqish, bilim", null, `
학교 = maktab = 학 + 교
학생 = oʻquvchi, talaba = 학 + 생
대학 = universitet = 대 + 학
유학 = chet elda oʻqish = 유 + 학
방학 = taʼtil = 방 + 학
입학 = oʻqishga kirish = 입 + 학`),
      words("인 (사람)", "odam", null, `
한국인 = koreys = 한국 + 인
외국인 = chet ellik = 외국 + 인
노인 = keksa odam = 노 + 인
주인 = ega, xoʻjayin = 주 + 인
부인 = xotin (hurmat bilan) = 부 + 인`),
      words("원 (일하는 사람, 곳)", "xodim yoki muassasa", ["Ikki xil {원} bor: xodim va joy. Talaffuzi bir xil.", "원은 두 가지입니다: 일하는 사람과 곳. 소리는 같습니다."], `
회사원 = kompaniya xodimi = 회사 + 원
공무원 = davlat xodimi = 공무 + 원
직원 = xodim = 직 + 원
병원 = shifoxona = 병 + 원
학원 = oʻquv markazi = 학 + 원
대학원 = magistratura, aspirantura = 대학 + 원`),
      words("실 (방), 장 (곳)", "xona, maydon", null, `
교실 = sinf xonasi = 교 + 실
화장실 = hojatxona = 화장 + 실
사무실 = ofis = 사무 + 실
공장 = zavod = 공 + 장
시장 = bozor = 시 + 장
운동장 = sport maydoni = 운동 + 장
주차장 = avtoturargoh = 주차 + 장`),
      words("불, 무 (없다, 아니다)", "-siz, no-", null, `
불편 = noqulaylik = 불 + 편
불가능 = imkonsizlik = 불 + 가능
무료 = bepul = 무 + 료
무시 = eʼtiborsizlik = 무 + 시`),
    ],
    points: [],
    quiz: [q("외국 + 인 = ___", "chet ellik", ["외국인", "외국원", "외국실"], ["{인} — odam.", "인은 사람입니다."]), q("회의(majlis) + 실 = ?", "", ["majlis xonasi", "majlis odami", "majlis kuni"], ["{실} — xona.", "실은 방입니다."]), q("___예요. 돈을 안 내요.", "Bepul. Pul toʻlanmaydi.", ["무료", "유학", "주인"], ["{무} — yoʻq.", "무는 없다는 뜻입니다."]), q("축구(futbol) + 장 = ?", "", ["futbol maydoni", "futbolchi", "futbol toʻpi"], ["{장} — joy.", "장은 곳입니다."])],
  },
  {
    slug: "numbers",
    intro: ["Pul, sana, daqiqa va telefon raqami shu sonlar bilan aytiladi.", "돈, 날짜, 분, 전화번호는 이 수로 말합니다."],
    words: [
      words("수", "Sonlar", null, `
영 = nol
공 = nol (telefon raqamida)
일 = bir
이 = ikki
삼 = uch
사 = toʻrt
오 = besh
육 = olti
칠 = yetti
팔 = sakkiz
구 = toʻqqiz
십 = oʻn
백 = yuz
천 = ming
만 = oʻn ming
십만 = yuz ming
백만 = million`),
      words("요일", "Hafta kunlari", null, `
월요일 = dushanba
화요일 = seshanba
수요일 = chorshanba
목요일 = payshanba
금요일 = juma
토요일 = shanba
일요일 = yakshanba`),
      words("시간", "Vaqt", null, `
시간 = vaqt; soat (davomiyligi)
분 = daqiqa
초 = soniya
오전 = tushgacha
오후 = tushdan keyin
내일 = ertaga
주말 = dam olish kunlari
작년 = oʻtgan yil
내년 = kelasi yil`),
    ],
    points: [
      p("만 단위로 읽기", "{만} bilan sanash", ["Oʻzbekchada ming, million bor. Koreyschada esa 10 000 — alohida birlik.", "우즈벡어는 천, 백만으로 끊지만 한국어는 만으로 끊습니다."], ["이만 오천", "25 000"], ["십이만", "120 000"], ["백오십만 원", "1 500 000 von"]),
      p("달", "Oylar", ["Diqqat: 6-oy {유월}, 10-oy {시월}.", "조심하세요: 6월은 유월, 10월은 시월로 읽습니다."], ["일월", "yanvar"], ["유월", "iyun"], ["시월", "oktabr"], ["십이월", "dekabr"]),
      p("전화번호", "Telefon raqami", null, ["공일공에 일이삼사에 오륙칠팔", "010-1234-5678"]),
    ],
    quiz: [q("35,000 = ___", "", ["삼만 오천", "삼십오천", "서른다섯 천"]), q("10월 = ___", "oktabr", ["시월", "십월", "식월"]), q("6월 = ___", "iyun", ["유월", "육월", "여섯월"]), q("오늘은 월요일이에요. 내일은 ___이에요.", "Bugun dushanba. Ertaga ...", ["화요일", "수요일", "일요일"])],
  },
  {
    slug: "school",
    intro: ["Oʻqishga kirish, dars va imtihon soʻzlari.", "입학, 수업, 시험에 관한 말입니다."],
    words: [
      words("학교", "Oʻquv yurti", null, `
대학교 = universitet
어학당 = til kursi (universitet qoshida)
교실 = sinf xonasi
도서관 = kutubxona
기숙사 = yotoqxona
식당 = oshxona
선생님 = oʻqituvchi, ustoz
교수님 = professor
학생증 = talaba guvohnomasi`),
      words("공부", "Oʻqish", null, `
수업 = dars
숙제 = uy vazifasi
시험 = imtihon
질문 = savol
연습 = mashq
교과서 = darslik
전공 = mutaxassislik
학기 = semestr
출석 = davomat
성적 = baho, natija
졸업 = bitirish
장학금 = stipendiya
등록금 = kontrakt puli`),
    ],
    points: [p("쓰는 말", "Iboralar", null, ["전공이 뭐예요?", "Mutaxassisligingiz nima?"], ["장학금을 받고 싶어요.", "Stipendiya olmoqchiman."], ["기숙사에 살아요.", "Yotoqxonada yashayman."])],
    quiz: [q("책은 ___에서 빌려요.", "Kitobni kutubxonadan olaman.", ["도서관", "기숙사", "식당"]), q("___이 뭐예요?", "Mutaxassisligingiz nima?", ["전공", "출석", "학기"]), q("성적이 좋아서 ___을 받았어요.", "Baholarim yaxshi boʻlgani uchun stipendiya oldim.", ["장학금", "등록금", "학생증"])],
  },
  {
    slug: "hospital",
    intro: ["Kasal boʻlganda kerak boʻladigan soʻzlar.", "아플 때 필요한 말입니다."],
    words: [
      words("병원", "Shifoxona", null, `
병원 = shifoxona
약국 = dorixona
의사 = shifokor
간호사 = hamshira
환자 = bemor
응급실 = tez yordam boʻlimi
접수 = roʻyxatdan oʻtish
예약 = oldindan yozilish
진료 = koʻrik
처방전 = retsept
주사 = ukol
수술 = operatsiya
검사 = tekshiruv
보험 = sugʻurta`),
      words("증상", "Belgilar", null, `
감기 = shamollash
독감 = gripp
두통 = bosh ogʻrigʻi
복통 = qorin ogʻrigʻi
소화제 = hazm dorisi
진통제 = ogʻriq qoldiruvchi
알레르기 = allergiya
설사 = ich ketishi`),
    ],
    points: [p("쓰는 말", "Iboralar", null, ["감기에 걸렸어요.", "Shamolladim."], ["처방전을 주세요.", "Retsept bering."], ["알레르기가 있어요.", "Allergiyam bor."])],
    quiz: [q("약은 ___에서 사요.", "Dorini dorixonadan olamiz.", ["약국", "교실", "은행"]), q("밤에 많이 아파요. ___에 가요.", "Kechasi qattiq ogʻridi. Tez yordam boʻlimiga boraman.", ["응급실", "도서관", "사무실"]), q("머리가 아파요. = ___이 있어요.", "Boshim ogʻriyapti.", ["두통", "복통", "보험"])],
  },
  {
    slug: "company",
    intro: ["Ofis va zavodda har kuni eshitiladigan soʻzlar.", "사무실과 공장에서 날마다 듣는 말입니다."],
    words: [
      words("사람", "Odamlar", null, `
사장 = direktor
부장 = boʻlim boshligʻi
과장 = guruh boshligʻi
반장 = brigadir
동료 = hamkasb
직원 = xodim`),
      words("일", "Ish", null, `
회사 = kompaniya
공장 = zavod
출근 = ishga kelish
퇴근 = ishdan ketish
회의 = majlis
휴식 = dam olish
휴가 = taʼtil
월급 = oylik maosh
계약서 = shartnoma
면접 = suhbat (ishga kirish)
이력서 = rezyume
경력 = ish tajribasi
야근 = kechki qoʻshimcha ish
근무 = ishlash, navbatchilik`),
    ],
    points: [p("쓰는 말", "Iboralar", ["Ketayotgan hamkasbga {수고하셨습니다} deyiladi.", "퇴근하는 동료에게 수고하셨습니다라고 합니다."], ["아홉 시에 출근해요.", "Soat toʻqqizda ishga kelaman."], ["먼저 퇴근하겠습니다.", "Men ketdim (sizdan oldin)."], ["수고하셨습니다.", "Charchamang, rahmat."])],
    quiz: [q("여섯 시에 ___해요. 집에 가요.", "Oltida ishdan chiqib, uyga ketaman.", ["퇴근", "출근", "회의"]), q("일하기 전에 ___를 잘 읽으세요.", "Ish boshlashdan oldin shartnomani yaxshilab oʻqing.", ["계약서", "이력서", "휴가"]), q("퇴근하는 동료에게: ___", ["Ketayotgan hamkasbga", "집에 가는 동료에게"], ["수고하셨습니다.", "잘 먹겠습니다.", "여보세요?"])],
  },
  {
    slug: "office",
    intro: ["Hujjat topshirish va ariza yozishda uchraydigan soʻzlar. Blankani toʻldirishda ham yordam beradi.", "서류를 내고 신청할 때 만나는 말입니다. 서식을 쓸 때도 도움이 됩니다."],
    words: [
      words("서식에 있는 말", "Blankadagi soʻzlar", null, `
성명 = ism-familiya
성별 = jins
생년월일 = tugʻilgan sana
국적 = fuqarolik
주소 = manzil
전화번호 = telefon raqami
여권 번호 = pasport raqami
체류 자격 = viza turi
서명 = imzo
날짜 = sana`),
      words("창구에서 듣는 말", "Darchada eshitiladigan soʻzlar", null, `
신청 = ariza berish
서류 = hujjat
신분증 = shaxsni tasdiqlovchi hujjat
제출 = topshirish
발급 = berish (hujjat)
연장 = uzaytirish
신고 = xabar qilish, roʻyxatga oldirish
수수료 = toʻlov, yigʻim
번호표 = navbat raqami
창구 = darcha
출입국 외국인청 = immigratsiya idorasi`),
    ],
    points: [p("쓰는 말", "Iboralar", null, ["번호표를 뽑으세요.", "Navbat raqamini oling."], ["여기에 서명해 주세요.", "Shu yerga imzo qoʻying."], ["비자를 연장하고 싶어요.", "Vizani uzaytirmoqchiman."])],
    quiz: [q("국적: ___", ["Blankaga nima yozasiz?", "서식에 무엇을 쓸까요?"], ["우즈베키스탄", "아지자", "010-1234-5678"], ["{국적} — fuqarolik.", "국적은 어느 나라 사람인지 쓰는 칸입니다."]), q("여기에 ___해 주세요.", "Shu yerga imzo qoʻying.", ["서명", "국적", "창구"]), q("비자를 ___하고 싶어요.", "Vizani uzaytirmoqchiman.", ["연장", "제출", "발급"])],
  },
];
