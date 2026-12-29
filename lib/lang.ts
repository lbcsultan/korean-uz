"use client";

import { useSyncExternalStore } from "react";

/** 메뉴 언어. 기본은 우즈벡어다. 학습 설명은 늘 우즈벡어다. */
export type Lang = "uz" | "ko";
/** 우즈벡어 표기. old: oʻ gʻ sh ch, new: ö ğ ş ç */
export type Script = "old" | "new";
/** 첫 화면의 시작점. first: 처음이에요, some: 조금 알아요 */
export type Level = "first" | "some";

function store<V extends string>(key: string, values: readonly V[]) {
  const listeners = new Set<() => void>();
  let current: V | null = null;
  const read = (): V => {
    if (current) return current;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(key);
    } catch {
      // 저장소를 막아 둔 브라우저에서는 이번 화면에서만 기억한다
    }
    return (current = values.find((v) => v === saved) ?? values[0]);
  };
  const subscribe = (cb: () => void) => {
    listeners.add(cb);
    return () => {
      listeners.delete(cb);
    };
  };
  return {
    use: () => useSyncExternalStore(subscribe, read, () => values[0]),
    set(value: V) {
      current = value;
      try {
        localStorage.setItem(key, value);
      } catch {
        // 위와 같다
      }
      listeners.forEach((l) => l());
    },
  };
}

export const { use: useLang, set: setLang } = store<Lang>("korean-uz.menu-lang.v1", ["uz", "ko"]);
export const { use: useScript, set: setScript } = store<Script>("korean-uz.script.v1", ["old", "new"]);
/** 우즈벡어 설명에 한국어 뜻을 함께 보일지. 앱을 만드는 동안만 "on" 을 기본으로 둔다. 완성되면 ["off", "on"] 으로 바꾼다. */
export const { use: useNotes, set: setNotes } = store<"on" | "off">("korean-uz.notes.v1", ["on", "off"]);
export const { use: useLevel, set: setLevel } = store<Level>("korean-uz.level.v1", ["first", "some"]);
