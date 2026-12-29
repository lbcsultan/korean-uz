# 한국어 첫걸음 - 우즈벡어로 배우기

우즈벡인을 위한 한국어 학습 웹앱. 유학 준비생과 취업 준비생을 모두 대상으로 한다. 중국인용 앱(korean-ch)의 틀에서 출발했다.
설명은 우즈벡어로 하고, 메뉴 언어는 위의 버튼으로 한국어와 우즈벡어를 바꾼다.

지금 되는 것: 메뉴 12개의 하위 메뉴 전부(한글 안내, 조사와 어미, 존댓말, 고유어, 외래어, 한자어, 단어 조립과 줄임말, 문장, 한국 생활, 일터 한국어, 한국의 모습, TOPIK 연습), 복습, 설정(메뉴 언어, 우즈벡어 표기, 설치, 발음 시험).
**우즈벡어는 모두 Claude가 쓴 초안이다. 학생에게 쓰기 전에 원어민의 검수가 필요하다.**

## 실행

```
npm install
npm run dev      # http://localhost:3000
npm test         # 발음 규칙, 표기, 콘텐츠 검사
npm run build    # out/ 에 정적 파일 생성 (서버 없이 배포)
```

## 콘텐츠 고치기

| 파일 | 내용 |
|---|---|
| `content/menu.ts` | 메뉴 12개와 하위 메뉴. `href` 가 없으면 "준비 중"으로 보인다. `PATH` 는 처음 배우는 사람이 따라가는 차례 |
| `content/structure.ts` | 한국어의 짜임(어순, 조사, 어미, 존댓말) |
| `content/lessons.ts` | 단원 목록. 주소 첫 칸과 파일(`grammar` `polite` `loan` `sino` `compound` `sentences` `life` `work` `korea` `topik`)을 잇는다. 틀은 `lesson.ts`. 설명은 `[우즈벡어, 한국어 뜻]`, 문제의 첫 보기가 정답 |
| `content/native.ts` | 고유어 카드. 한 줄에 `한국어 = 우즈벡어`, 동사와 형용사는 `= 해요 꼴` 까지. 한자어는 넣지 않는다 |
| `content/names.ts` | 이름 쓰기 화면의 도시, 이름, 규칙 설명, 문제. 바꾸는 규칙은 `lib/toHangul.ts` |
| `content/short.ts` | 줄임말의 원리와 보기 |
| `content/story.ts` | 한글 이야기 |
| `content/jamo.ts` | 자음·모음·받침 발음 요령 |
| `content/finals.ts` | 글자 조립의 받침 27개와 보기 낱말 |
| `content/latin.ts` | 자음 화면의 알파벳과 한글 대응표 |
| `content/songs.ts` | 자음 화면의 가나다 노래(유튜브 링크) |
| `content/rules.ts` | 소리 변화 규칙 설명 |
| `content/start-words.ts` | 읽어 보기 단어 |
| `content/sounds.ts` | 규칙으로 나오지 않는 단어의 소리 |

## 우즈벡어 적는 법

- 현행 표기로만 적는다. oʻ, gʻ 는 ʻ(U+02BB), 늘임표는 ʼ(U+02BC)를 쓴다. 보통 따옴표(')를 쓰면 검사에서 걸린다.
- 새 표기(ö ğ ş ç)는 `lib/uzbek.ts` 가 만든다. 따로 적지 않는다.
- 우즈벡어 글 속의 한국어는 `{한국어}` 처럼 중괄호로 싼다. 화면에서 한국어로 표시되고 표기 전환에서 빠진다.
- 우즈벡어로 설명하기 어려운 말은 임시로 영어로 적는다.

## 우즈벡어 설명의 한국어 뜻 (만드는 동안만)

설명 아래에 한국어 뜻이 함께 보인다. 뜻은 `content/ko-notes.ts` 에 있고, 설정에서 감출 수 있다. 우즈벡어를 고치거나 더하면 뜻도 적어야 검사를 통과한다.
앱이 완성되면 `lib/lang.ts` 의 `useNotes` 값 순서를 `["off", "on"]` 으로 바꾸고 `app/settings/page.tsx` 의 버튼을 지운다.

## 소리

크롬의 구글 한국어 음성(인터넷 필요)을 기본으로 쓰고, 없거나 인터넷이 끊기면 기기에 들어 있는 한국어 음성을 쓴다. 한국어 음성이 없는 기기에서는 소리 없이 읽는 순서만 안내한다.
한 글자는 알아듣기 쉽도록 낱말보다 느리게, 길게 읽는다(`lib/speech.ts` 의 `rateOf`). 구글 음성은 늦추면 어색해서 보통 빠르기로 읽는다. 음성이 여럿인 기기에서는 설정의 발음 시험에서 고른다.
사람 녹음을 넣으려면 파일을 `public/audio/` 에 두고 `public/audio/index.json` 에 적는다. 적힌 말은 녹음이 먼저 나온다.

```json
{ "학교": "hakgyo.mp3", "감사합니다.": "thanks.mp3" }
```

## 앱으로 설치

휴대폰 홈 화면에 설치할 수 있다(PWA). https 주소의 맨 앞(`/`)에 올린 뒤에만 된다. 이름은 `app/manifest.ts` 에 있다.
학습 기록은 브라우저(localStorage)에만 저장된다.

## 사진

`public/` 에 있는 파일은 모두 배포되므로, 이용 조건을 확인한 파일만 둔다.
로고의 두 국기(`public/images/flags/`)는 위키미디어 공용의 퍼블릭 도메인 파일이다(File:Flag of South Korea.svg, File:Flag of Uzbekistan.svg).
