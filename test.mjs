// node test.mjs
import assert from "node:assert";
import fs from "node:fs";
(0, eval)(fs.readFileSync(new URL("burmese-words.js", import.meta.url), "utf8"));
for (const [text, words] of [
  ["သူက", ["သူက"]], // under 4 letters is never split
  ["မြန်မာနိုင်ငံသည် အရှေ့တောင်အာရှတွင်", ["မြန်မာနိုင်ငံ", "သည်", "အရှေ့တောင်", "အာ", "ရှ", "တွင်"]],
  ["Mr.Kim: 3.5 it's", ["Mr", "Kim", "3.5", "it's"]],
  ["ပြောတယ်:မင်း", ["ပြော", "တယ်", "မင်း"]],
  ["김ကို", ["김", "ကို"]],
  ["။ … ____", ["____"]],
]) assert.deepEqual(burmeseWords(text), words, text);
console.log("ok");
