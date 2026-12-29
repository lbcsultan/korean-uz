import assert from "node:assert/strict";
import { test } from "node:test";
import { rateOf } from "./speech.ts";

test("한 글자는 더 느리게 읽고, 낱말의 빠르기는 그대로 둔다", () => {
  assert.equal(rateOf("가"), 0.6);
  assert.equal(rateOf("가", 0.7), 0.5);
  assert.equal(rateOf("나무"), 1);
  assert.equal(rateOf("나무", 1.2), 1.2);
});
