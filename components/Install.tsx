"use client";

import Image from "next/image";
import Link from "next/link";
import { type InstallState, install, useInstall } from "@/lib/install";
import { T } from "./T";

/** 모든 화면에서 설치 이벤트를 놓치지 않고 받도록 틀에 넣어 둔다 */
export function InstallReady() {
  useInstall();
  return null;
}

type Text = { ko: string; uz: string };

const ABOUT: Text = {
  ko: "설치하면 주소창 없이 앱처럼 열리고, 인터넷이 없어도 모든 화면을 볼 수 있어요. 발음은 휴대폰에 한국어 음성이 있으면 들을 수 있어요.",
  uz: "Oʻrnatsangiz, ilova kabi ochiladi va internetsiz ham barcha sahifalarni koʻrasiz. Telefonda koreyscha ovoz boʻlsa, talaffuzni ham tinglash mumkin.",
};

const STEPS: Record<InstallState["device"], { text: Text; steps: Text[] }> = {
  inapp: {
    text: { ko: "다른 앱 안에서는 설치할 수 없어요. 먼저 브라우저로 열어 주세요.", uz: "Boshqa ilova ichida oʻrnatib boʻlmaydi. Avval brauzerda oching." },
    steps: [
      { ko: "오른쪽 위의 메뉴(⋮ 또는 ···)를 누르세요.", uz: "Yuqori oʻng burchakdagi menyuni (⋮ yoki ···) bosing." },
      { ko: "‘브라우저에서 열기’를 고르세요.", uz: "“Brauzerda ochish” ni tanlang." },
      { ko: "브라우저에서 이 안내를 다시 보세요.", uz: "Brauzerda shu yoʻriqnomani qayta koʻring." },
    ],
  },
  ios: {
    text: { ko: "iPhone과 iPad는 Safari로 열어 주세요.", uz: "iPhone va iPad da Safari orqali oching." },
    steps: [
      { ko: "공유 버튼(네모에 위쪽 화살표)을 누르세요.", uz: "Ulashish tugmasini (yuqoriga oʻqli kvadrat) bosing." },
      { ko: "아래로 내려 ‘홈 화면에 추가’를 고르세요.", uz: "Pastga tushib, bosh ekranga qoʻshish bandini tanlang." },
      { ko: "‘추가’를 누르면 끝이에요.", uz: "Qoʻshishni tasdiqlang." },
    ],
  },
  android: {
    text: { ko: "Chrome이나 Edge로 여는 것이 좋아요.", uz: "Chrome yoki Edge orqali ochgan maʼqul." },
    steps: [
      { ko: "브라우저 메뉴(⋮ 또는 ≡)를 여세요.", uz: "Brauzer menyusini (⋮ yoki ≡) oching." },
      { ko: "‘앱 설치’나 ‘홈 화면에 추가’를 고르세요.", uz: "“Ilovani oʻrnatish” yoki “Bosh ekranga qoʻshish” ni tanlang." },
      { ko: "설치를 확인하세요.", uz: "Oʻrnatishni tasdiqlang." },
    ],
  },
  other: {
    text: { ko: "휴대폰에 설치하려면 휴대폰 브라우저로 이 사이트를 여세요.", uz: "Telefonga oʻrnatish uchun bu saytni telefon brauzerida oching." },
    steps: [
      { ko: "컴퓨터에서는 Chrome이나 Edge로 여세요.", uz: "Kompyuterda Chrome yoki Edge orqali oching." },
      { ko: "주소창 오른쪽의 설치 아이콘을 누르세요.", uz: "Manzil satrining oʻng tomonidagi oʻrnatish belgisini bosing." },
    ],
  },
};

const Button = () => (
  <button type="button" onClick={() => void install()} className="min-h-11 rounded-xl bg-accent px-5 font-bold text-on-accent"><T ko="앱 설치" uz="Oʻrnatish" /></button>
);

function Steps({ device }: { device: InstallState["device"] }) {
  const { text, steps } = STEPS[device];
  return (
    <div className="text-sm">
      <p className="font-bold"><T {...text} /></p>
      <ol className="mt-1 list-decimal space-y-0.5 pl-6">{steps.map((s) => <li key={s.uz}><T {...s} /></li>)}</ol>
    </div>
  );
}

/** 첫 화면의 설치 안내문. 이미 설치한 앱에서는 보이지 않는다. */
export function InstallNotice() {
  const { app, ready, done, device } = useInstall();
  if (app || done) return null;
  return (
    <section className="space-y-3 rounded-2xl border border-line bg-card p-4">
      <div className="flex flex-wrap items-center gap-3">
        <Image src="/icons/icon-192.png" alt="" width={44} height={44} unoptimized className="rounded-lg" />
        <div className="min-w-56 flex-1">
          <h2 className="font-bold"><T ko="휴대폰 홈 화면에 앱으로 설치하기" uz="Telefonga ilova qilib oʻrnatish" /></h2>
          <p className="text-sm text-ink-2"><T {...ABOUT} /></p>
        </div>
        {ready && <Button />}
        {!ready && device === "other" && <Link href="/settings/#install" className="py-2 font-bold text-accent"><T ko="설치 방법" uz="Oʻrnatish usuli" /> →</Link>}
      </div>
      {!ready && device !== "other" && <Steps device={device} />}
    </section>
  );
}

/** 설정 화면의 설치 안내 */
export function Install() {
  const { app, ready, done, offline, device } = useInstall();
  return (
    <div className="space-y-3">
      {app || done ? (
        <p className="rounded-xl bg-accent-soft px-4 py-3">
          {app ? <T ko="지금 설치한 앱으로 보고 있어요." uz="Hozir oʻrnatilgan ilovadan foydalanyapsiz." /> : <T ko="설치했어요. 이제 홈 화면에서 여세요." uz="Oʻrnatildi. Endi bosh ekrandan oching." />}
        </p>
      ) : (
        <>
          <p><T {...ABOUT} /></p>
          {ready ? <Button /> : <div className="rounded-xl border border-line bg-card px-4 py-3"><Steps device={device} /></div>}
          {device === "ios" && <p className="text-sm text-ink-2"><T ko="설치한 앱과 Safari는 학습 기록을 따로 저장할 수 있어요. 먼저 설치하고 공부를 시작하세요." uz="Oʻrnatilgan ilova va Safari oʻqish natijalarini alohida saqlashi mumkin. Avval oʻrnatib, keyin oʻrganishni boshlang." /></p>}
        </>
      )}
      {offline && (
        <p className="text-sm text-ink-2" aria-live="polite">
          {offline === "saved" ? <T ko="✓ 화면을 모두 저장했어요. 인터넷이 없어도 열려요." uz="✓ Barcha sahifalar saqlandi. Internetsiz ham ochiladi." /> : offline === "saving" ? <T ko="인터넷 없이 볼 화면을 저장하고 있어요…" uz="Internetsiz koʻrish uchun saqlanmoqda…" /> : <T ko="화면을 다 저장하지 못했어요. 다음에 인터넷에 연결해 열면 이어서 저장해요." uz="Hammasi saqlanmadi. Keyingi safar internet bilan ochganingizda davom etadi." />}
        </p>
      )}
    </div>
  );
}
