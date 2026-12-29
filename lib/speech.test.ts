import assert from "node:assert/strict";
import { test } from "node:test";
import { chooseVoice, rateOf } from "./speech.ts";

test("한 글자는 더 느리게 읽고, 낱말의 빠르기는 그대로 둔다", () => {
  assert.equal(rateOf("가"), 0.6);
  assert.equal(rateOf("가", 0.7), 0.5);
  assert.equal(rateOf("나무"), 1);
  assert.equal(rateOf("가", 1, { name: "Google 한국의" } as SpeechSynthesisVoice), 1);
  assert.equal(rateOf("가", 0.7, { name: "Google 한국의" } as SpeechSynthesisVoice), 1);
  assert.equal(rateOf("가", 1, { name: "Microsoft Heami" } as SpeechSynthesisVoice), 0.6);
  assert.equal(rateOf("나무", 1.2), 1.2);
});

test("구글 음성을 먼저 쓰되, 직접 고른 음성과 인터넷이 없을 때를 지킨다", () => {
  const make = (name: string, localService: boolean) => ({ name, voiceURI: name, lang: "ko-KR", localService }) as SpeechSynthesisVoice;
  const heami = make("Microsoft Heami", true);
  const google = make("Google 한국의", false);
  assert.equal(chooseVoice([heami, google], null), google);
  assert.equal(chooseVoice([heami, google], heami.voiceURI), heami);
  assert.equal(chooseVoice([heami, google], null, false), heami);
  assert.equal(chooseVoice([google], null, false), google);
  assert.equal(chooseVoice([heami], null), heami);
  assert.equal(chooseVoice([], null), null);
});
