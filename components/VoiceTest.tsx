"use client";

import { useEffect, useState } from "react";
import { isGoogle, isKorean, rateOf, setVoice, useVoice } from "@/lib/speech";
import { T, U } from "./T";

/** 화면에 보일 이름. 크롬이 붙인 "Google 한국의"는 어색하므로 바꾸어 보인다. */
const nameOf = (v: SpeechSynthesisVoice) => (isGoogle(v) ? "Google 한국어" : v.name);

type Heard = "yes" | "no" | null;
const SAMPLE = "안녕하세요. 한국어를 배워요.";
/** 한 글자씩 들어 볼 글자. 헷갈리기 쉬운 것끼리 */
const LETTERS = ["가", "카", "까", "거", "고"];

/** 화면을 연 프로그램. 앱 안의 브라우저를 가려내는 것이 목적이다. */
function whereAmI(ua: string) {
  const inApp = /Telegram/i.test(ua) ? "Telegram" : /Instagram/i.test(ua) ? "Instagram" : /FBAN|FBAV/.test(ua) ? "Facebook" : /; wv\)/.test(ua) ? "ilova ichidagi brauzer" : "";
  const os = /iPhone|iPad|iPod/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac OS X/.test(ua) ? "macOS" : "boshqa";
  const browser = inApp || (/SamsungBrowser/i.test(ua) ? "Samsung Internet" : /YaBrowser/i.test(ua) ? "Yandex Browser" : /Edg/i.test(ua) ? "Edge" : /OPR|Opera/i.test(ua) ? "Opera" : /Firefox|FxiOS/i.test(ua) ? "Firefox" : /Chrome|CriOS/i.test(ua) ? "Chrome" : /Safari/i.test(ua) ? "Safari" : "boshqa");
  return { inApp, os, browser };
}

/** 이 기기가 한국어를 읽어 줄 수 있는지 시험하고, 결과를 복사해 보낼 수 있게 한다 */
export function VoiceTest() {
  const current = useVoice();
  const [env, setEnv] = useState<{ ua: string; supported: boolean } | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [log, setLog] = useState("");
  const [heard, setHeard] = useState<Heard>(null);
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  useEffect(() => {
    const synth = window.speechSynthesis as SpeechSynthesis | undefined;
    const load = () => {
      setEnv({ ua: navigator.userAgent, supported: !!synth && "SpeechSynthesisUtterance" in window });
      setVoices(synth?.getVoices() ?? []);
    };
    // 음성 목록은 늦게 오는 기기가 많아 몇 번 다시 본다
    const timers = [0, 500, 2000, 5000].map((ms) => setTimeout(load, ms));
    synth?.addEventListener?.("voiceschanged", load);
    return () => {
      timers.forEach(clearTimeout);
      synth?.removeEventListener?.("voiceschanged", load);
      synth?.cancel();
    };
  }, []);

  if (!env) return <p className="text-ink-3"><U t="Tekshirilmoqda…" /></p>;
  const { inApp, os, browser } = whereAmI(env.ua);
  const korean = voices.filter(isKorean).sort((a, b) => Number(isGoogle(b)) - Number(isGoogle(a)));

  function test(voice?: SpeechSynthesisVoice, texts = [SAMPLE]) {
    const synth = window.speechSynthesis;
    synth.cancel();
    const name = (voice && nameOf(voice)) ?? "faqat koreys tili";
    setHeard(null);
    setLog(`${name}: javob yoʻq`);
    for (const text of texts) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ko-KR";
      u.rate = rateOf(text, 1, voice);
      if (voice) u.voice = voice;
      u.onstart = () => setLog(`${name}: boshlandi`);
      u.onend = () => setLog(`${name}: oʻqib boʻldi`);
      u.onerror = (e) => setLog(`${name}: xato ${e.error}`);
      synth.speak(u);
    }
  }

  const report = [
    `Qurilma: ${os} / ${browser}`,
    `Ovoz funksiyasi: ${env.supported ? "bor" : "yoʻq"}`,
    `Ovozlar soni: ${voices.length}, koreyscha: ${korean.map((v) => `${nameOf(v)}${v.localService ? "" : " (internet bilan)"}`).join(", ") || "yoʻq"}`,
    `Sinov: ${log || "sinab koʻrilmadi"}`,
    `Koreyscha eshitildi: ${heard === "yes" ? "ha" : heard === "no" ? "yoʻq" : "javob berilmadi"}`,
    `UA: ${env.ua}`,
  ].join("\n");

  const fix = inApp
    ? "Sahifa boshqa ilova ichida ochilgan. Menyudan “Brauzerda ochish” ni tanlang va qayta sinab koʻring."
    : os === "iOS" || os === "macOS"
      ? "Apple qurilmalarida odatda koreyscha ovoz bor. Avval ovozsiz rejimni oʻchiring va ovozni balandlating. Boʻlmasa, tizim sozlamalaridagi maxsus imkoniyatlar boʻlimidan koreyscha ovozni yuklab oling."
      : os === "Windows"
        ? "Sahifani Edge brauzerida oching. Yoki Windows sozlamalarida “Vaqt va til” → “Nutq” boʻlimidan koreyscha ovozni qoʻshing."
        : "Sahifani Chrome brauzerida oching. Boʻlmasa, telefon sozlamalaridan “Matnni nutqqa aylantirish” ni qidirib, koreyscha ovozni yuklab oling.";

  return (
    <div className="space-y-4">
      <dl className="divide-y divide-line rounded-2xl border border-line bg-card px-4">
        <Row name="Qurilma">{os} / {browser}</Row>
        <Row name="Ovoz"><U t={env.supported ? "bor" : "yoʻq"} /></Row>
        <Row name="Koreyscha ovoz">{korean.length ? `${korean.length} ta` : <U t="topilmadi" />}</Row>
      </dl>

      {env.supported && (
        <section className="space-y-2">
          <h3 className="font-bold"><T ko="들어 보기" uz="Tinglab koʻrish" /></h3>
          <p lang="ko" className="text-xl">{SAMPLE}</p>
          {korean.map((v) => (
            <div key={v.voiceURI + v.name} className="space-y-2 rounded-2xl border border-line bg-card p-3">
              <p className="font-bold">{nameOf(v)}{!v.localService && <span className="text-sm font-normal text-ink-3"> · <T ko="인터넷 필요" uz="internet kerak" /></span>}</p>
              <div className="grid gap-2 sm:grid-cols-3">
                <Play onClick={() => test(v)}>🔊 <T ko="문장" uz="Gap" /></Play>
                <Play onClick={() => test(v, LETTERS)}>🔊 <T ko="한 글자씩" uz="Bittalab" /> <span lang="ko">{LETTERS.join(" ")}</span></Play>
                <button type="button" aria-pressed={current === v.voiceURI} onClick={() => setVoice(v)} className={`min-h-12 rounded-xl border border-line px-4 ${current === v.voiceURI ? "bg-accent font-bold text-on-accent" : "bg-card"}`}>
                  {current === v.voiceURI ? <>✓ <T ko="이 목소리를 쓰는 중" uz="Shu ovoz tanlangan" /></> : <T ko="이 목소리 쓰기" uz="Shu ovozni tanlash" />}
                </button>
              </div>
            </div>
          ))}
          {!korean.length && <Play onClick={() => test()}>🔊 <U t="Shunday sinab koʻrish" /></Play>}
          {log && (
            <div className="rounded-xl bg-accent-soft px-4 py-3">
              <p role="status" className="text-sm">{log.slice(0, log.lastIndexOf(": "))}: <U t={log.slice(log.lastIndexOf(": ") + 2)} /></p>
              <p className="mt-1 font-bold"><U t="Koreyscha ovoz eshitildimi?" /></p>
              <div className="mt-2 flex gap-2">
                {(["yes", "no"] as const).map((h) => (
                  <button key={h} type="button" aria-pressed={heard === h} onClick={() => setHeard(h)} className={`min-h-11 rounded-xl border border-line px-5 ${heard === h ? "bg-accent font-bold text-on-accent" : "bg-card"}`}>
                    {h === "yes" ? <U t="Ha" /> : <U t="Yoʻq" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {(!korean.length || heard === "no") && (
        <section className="rounded-2xl border border-line bg-card p-4">
          <h3 className="font-bold"><T ko="소리가 나지 않을 때" uz="Ovoz chiqmasa" /></h3>
          <p><U t={fix} /></p>
        </section>
      )}

      <section className="space-y-2">
        <h3 className="font-bold"><T ko="시험 결과" uz="Sinov natijasi" /></h3>
        <pre className="whitespace-pre-wrap break-all rounded-xl border border-line bg-card p-3 text-sm select-all">{report}</pre>
        <button
          type="button"
          className="min-h-12 w-full rounded-xl bg-accent font-bold text-on-accent"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(report);
              setCopied("ok");
            } catch {
              setCopied("fail");
            }
          }}
        >
          <T ko="결과 복사하기" uz="Natijani nusxalash" />
        </button>
        {copied && <p role="status" className="text-sm text-ink-2"><U t={copied === "ok" ? "Nusxalandi." : "Avtomatik nusxalab boʻlmadi. Yuqoridagi matnni bosib turib nusxalang."} /></p>}
      </section>
    </div>
  );
}

function Row({ name, children }: { name: string; children: React.ReactNode }) {
  return <div className="flex gap-4 py-2"><dt className="w-36 shrink-0 text-ink-3"><U t={name} /></dt><dd>{children}</dd></div>;
}
function Play(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...props} className="block min-h-12 w-full rounded-xl border border-line bg-card px-4 py-2 text-left" />;
}
