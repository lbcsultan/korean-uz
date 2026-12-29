/** 고유어 카드. 한자어는 넣지 않는다. 우즈벡어는 Claude가 쓴 초안이며 원어민 검수가 필요하다. */
export interface NativeWord {
  id: string;
  ko: string;
  uz: string;
  /** 동사와 형용사는 문장에서 쓰는 모양을 함께 적는다 */
  note?: string;
}
export interface NativeDeck {
  slug: string;
  list: NativeWord[];
}

/** 한 줄에 한국어 = 우즈벡어 (동사와 형용사는 = 해요 꼴) */
const deck = (slug: string, text: string): NativeDeck => ({
  slug,
  list: text.trim().split("\n").map((line) => {
    const [ko, uz, form] = line.split("=").map((x) => x.trim());
    return { id: `native:${slug}:${ko}`, ko, uz, note: form && `Gapda: {${form}}` };
  }),
});

export const NATIVE: NativeDeck[] = [
  deck("one", `
눈 = koʻz; qor
코 = burun
입 = ogʻiz
귀 = quloq
이 = tish
목 = boʻyin; tomoq
손 = qoʻl
발 = oyoq (toʻpiqdan pasti)
배 = qorin; qayiq; nok
피 = qon
해 = quyosh; yil
달 = oy
별 = yulduz
비 = yomgʻir
물 = suv
불 = olov; chiroq
땅 = yer
돌 = tosh
길 = yoʻl
꽃 = gul
풀 = oʻt
잎 = barg
빛 = yorugʻlik
소 = sigir
말 = ot (hayvon); gap
개 = it
새 = qush
곰 = ayiq
닭 = tovuq
쌀 = guruch (pishmagan)
밥 = pishgan guruch; ovqat
콩 = loviya
국 = shoʻrva
술 = spirtli ichimlik
집 = uy
옷 = kiyim
칼 = pichoq
돈 = pul
밤 = tun; kashtan
꿈 = tush; orzu`),
  deck("body", `
머리 = bosh; soch
얼굴 = yuz
이마 = peshona
눈썹 = qosh
볼 = yonoq
턱 = iyak
입술 = lab
혀 = til (aʼzo)
어깨 = yelka
팔 = qoʻl (yelkadan bilakkacha)
팔꿈치 = tirsak
손가락 = qoʻl barmogʻi
손톱 = tirnoq
가슴 = koʻkrak
허리 = bel
등 = orqa (tana)
다리 = oyoq (sondan toʻpiqqacha); koʻprik
무릎 = tizza
발가락 = oyoq barmogʻi
뼈 = suyak
살 = et, badan`),
  deck("family", `
어머니 = ona
아버지 = ota
엄마 = oyi
아빠 = dada
아들 = oʻgʻil
딸 = qiz (farzand)
언니 = opa (ayol kishi aytadi)
누나 = opa (erkak kishi aytadi)
오빠 = aka (ayol kishi aytadi)
할머니 = buvi
할아버지 = buva
아이 = bola
아기 = chaqaloq
아내 = xotin (rafiqa)
사위 = kuyov
며느리 = kelin
조카 = jiyan
아저씨 = amaki (notanish erkakka ham)
아주머니 = xola (notanish ayolga ham)
어른 = katta yoshli odam
사람 = odam
이웃 = qoʻshni`),
  deck("house", `
부엌 = oshxona (uydagi)
마당 = hovli
지붕 = tom
바닥 = pol
마루 = yogʻoch pol, ayvon
이불 = koʻrpa
베개 = yostiq
거울 = koʻzgu
열쇠 = kalit
그릇 = idish, kosa
접시 = likopcha
숟가락 = qoshiq
젓가락 = ovqat tayoqchasi
가위 = qaychi
바늘 = igna
실 = ip
빗 = taroq
비누 = sovun
서랍 = tortma
빨래 = kir (yuviladigan)
설거지 = idish yuvish
쓰레기 = axlat`),
  deck("food", `
고기 = goʻsht
소고기 = mol goʻshti
닭고기 = tovuq goʻshti
돼지고기 = choʻchqa goʻshti
물고기 = baliq (tirik)
달걀 = tuxum
떡 = guruch keki (tteok)
국수 = lagʻmon, ugra
찌개 = quyuq shoʻrva (jjigae)
나물 = koʻkatli gazak (namul)
김 = dengiz oʻti (gim)
미역 = dengiz karami (miyeok)
소금 = tuz
기름 = yogʻ, moy
꿀 = asal
마늘 = sarimsoq
파 = koʻk piyoz
고추 = achchiq qalampir
오이 = bodring
무 = turp
버섯 = qoʻziqorin
딸기 = qulupnay
수박 = tarvuz
복숭아 = shaftoli`),
  deck("nature", `
하늘 = osmon
구름 = bulut
바람 = shamol
소나기 = jala
무지개 = kamalak
번개 = chaqmoq
햇빛 = quyosh nuri
그늘 = soya
얼음 = muz
바다 = dengiz
섬 = orol
모래 = qum
언덕 = tepalik
숲 = oʻrmon
흙 = tuproq
나무 = daraxt
뿌리 = ildiz
가지 = shox; baqlajon
열매 = meva (daraxtdagi)
씨 = urugʻ
고양이 = mushuk
토끼 = quyon
여우 = tulki
늑대 = boʻri
나비 = kapalak
벌 = ari
개미 = chumoli`),
  deck("time", `
아침 = ertalab; nonushta
낮 = kunduz
저녁 = kechqurun; kechki ovqat
새벽 = tong
오늘 = bugun
어제 = kecha
그저께 = oʻtgan kuni
모레 = indinga
이제 = endi
요즘 = shu kunlarda
하루 = bir kun
이틀 = ikki kun
사흘 = uch kun
나흘 = toʻrt kun
열흘 = oʻn kun
봄 = bahor
여름 = yoz
가을 = kuz
겨울 = qish
때 = payt`),
  deck("numbers", `
하나 = bir
둘 = ikki
셋 = uch
넷 = toʻrt
다섯 = besh
여섯 = olti
일곱 = yetti
여덟 = sakkiz
아홉 = toʻqqiz
열 = oʻn
스물 = yigirma
서른 = oʻttiz
마흔 = qirq
쉰 = ellik
예순 = oltmish
일흔 = yetmish
여든 = sakson
아흔 = toʻqson`),
  deck("verbs", `
가다 = bormoq = 가요
오다 = kelmoq = 와요
먹다 = yemoq = 먹어요
마시다 = ichmoq = 마셔요
자다 = uxlamoq = 자요
일어나다 = turmoq (oʻrnidan) = 일어나요
앉다 = oʻtirmoq = 앉아요
서다 = tik turmoq = 서요
걷다 = yurmoq = 걸어요
뛰다 = yugurmoq; sakramoq = 뛰어요
보다 = koʻrmoq = 봐요
듣다 = tinglamoq = 들어요
말하다 = gapirmoq = 말해요
읽다 = oʻqimoq (kitob) = 읽어요
쓰다 = yozmoq; ishlatmoq = 써요
배우다 = oʻrganmoq = 배워요
가르치다 = oʻrgatmoq = 가르쳐요
알다 = bilmoq = 알아요
모르다 = bilmaslik = 몰라요
주다 = bermoq = 줘요
받다 = olmoq (berilgan narsani) = 받아요
사다 = sotib olmoq = 사요
팔다 = sotmoq = 팔아요
만나다 = uchrashmoq = 만나요
기다리다 = kutmoq = 기다려요
찾다 = qidirmoq; topmoq = 찾아요
만들다 = yasamoq, tayyorlamoq = 만들어요
놀다 = oʻynamoq, dam olmoq = 놀아요
쉬다 = dam olmoq = 쉬어요
입다 = kiymoq = 입어요
벗다 = yechmoq = 벗어요
씻다 = yuvmoq = 씻어요
열다 = ochmoq = 열어요
닫다 = yopmoq = 닫아요
타다 = minmoq (transportga) = 타요
내리다 = tushmoq (transportdan) = 내려요
웃다 = kulmoq = 웃어요
울다 = yigʻlamoq = 울어요
살다 = yashamoq = 살아요
좋아하다 = yoqtirmoq = 좋아해요
돕다 = yordam bermoq = 도와요
보내다 = yubormoq = 보내요`),
  deck("adjectives", `
크다 = katta = 커요
작다 = kichik = 작아요
많다 = koʻp = 많아요
적다 = kam = 적어요
길다 = uzun = 길어요
짧다 = kalta = 짧아요
높다 = baland = 높아요
낮다 = past = 낮아요
넓다 = keng = 넓어요
좁다 = tor = 좁아요
좋다 = yaxshi = 좋아요
나쁘다 = yomon = 나빠요
예쁘다 = chiroyli = 예뻐요
아름답다 = goʻzal = 아름다워요
덥다 = issiq (havo) = 더워요
춥다 = sovuq (havo) = 추워요
뜨겁다 = issiq (narsa) = 뜨거워요
차갑다 = sovuq (narsa) = 차가워요
따뜻하다 = iliq = 따뜻해요
시원하다 = salqin = 시원해요
맵다 = achchiq (qalampir) = 매워요
짜다 = shoʻr = 짜요
달다 = shirin = 달아요
쓰다 = achchiq (dori) = 써요
시다 = nordon = 시어요
맛있다 = mazali = 맛있어요
맛없다 = bemaza = 맛없어요
빠르다 = tez = 빨라요
느리다 = sekin = 느려요
쉽다 = oson = 쉬워요
어렵다 = qiyin = 어려워요
무겁다 = ogʻir = 무거워요
가볍다 = yengil = 가벼워요
비싸다 = qimmat = 비싸요
싸다 = arzon = 싸요
바쁘다 = band = 바빠요
아프다 = kasal; ogʻriydi = 아파요
기쁘다 = xursand = 기뻐요
슬프다 = gʻamgin = 슬퍼요
배고프다 = och (qorni) = 배고파요
재미있다 = qiziqarli = 재미있어요
새롭다 = yangi = 새로워요`),
  deck("adverbs", `
많이 = koʻp
조금 = ozgina
빨리 = tez
천천히 = sekin
잘 = yaxshi (bajarmoq)
못 = -a olmaslik
아주 = juda
매우 = juda (yozma nutq)
너무 = haddan tashqari; juda
더 = yana, koʻproq
덜 = kamroq
다시 = qaytadan
또 = yana
늘 = doim
자주 = tez-tez
가끔 = baʼzan
아직 = hali
벌써 = allaqachon
곧 = tez orada
함께 = birga
같이 = birga (ogʻzaki)
모두 = hamma
다 = hammasi
먼저 = avval
따로 = alohida
꼭 = albatta
아마 = ehtimol`),
];
export const nativeDeck = (slug: string) => NATIVE.find((d) => d.slug === slug)!;
