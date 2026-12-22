import type { Lesson } from "../../lib/types";

export const shortestCompletingWord: Lesson = {
  question: 748,
  statement:
    "Given a string `licensePlate` and an array of strings `words`, return the shortest word in `words` that contains every letter of `licensePlate`, counting repeats. Digits and spaces in the plate are ignored, and letters match case-insensitively. Ties keep the word that appears first.",
  example: {
    input: 'licensePlate = "1s3 PSt", words = ["step", "steps", "stripe", "stepp"]',
    output: '"steps"',
    explanation: 'The plate needs s twice, p once and t once. "steps" has exactly those letters and is the shortest such word.',
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "required-letters-list",
      name: "Cross letters off a needed list",
      tagline: "Keep the plate's letters in a list and remove each one as the word spells it.",
      time: "O(total letters × plate letters)",
      space: "O(plate letters)",
      pseudocode: [
        "need = lowercase letters of licensePlate",
        "best = None",
        "for word in words:",
        "    remaining = copy of need",
        "    for ch in word:",
        "        if ch in remaining:",
        "            remaining.remove(ch)",
        "    if remaining is empty and word is shorter than best:",
        "        best = word",
        "return best",
      ],
      code: `def shortest_completing_word(licensePlate, words):
    need = [c.lower() for c in licensePlate if c.isalpha()]
    best = None
    for word in words:
        remaining = need[:]
        for ch in word:
            if ch in remaining:
                remaining.remove(ch)
        if not remaining and (best is None or len(word) < len(best)):
            best = word
    return best`,
      steps: [
        {
          title: "Keep only the plate letters",
          body:
            "A completing word must contain the plate's letters - digits and spaces mean nothing. `c.isalpha()` filters them and `c.lower()` makes `P` and `p` the same letter.\n\n`\"1s3 PSt\"` → `[\"s\", \"p\", \"s\", \"t\"]`: one entry per required letter, repeats included.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "licensePlate",
              chars: true,
              values: ["1", "s", "3", " ", "P", "S", "t"],
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "found", 5: "found", 6: "found" },
              caption: "grey cells are digits or spaces - dropped",
            },
            { kind: "vars", items: [{ name: "need", value: "[s, p, s, t]" }] },
          ],
        },
        {
          title: 'word = "step": fresh copy',
          body:
            "For every word we start from a clean copy of `need` - the removals must not leak into the next word.\n\n`remaining = [s, p, s, t]`, shown here as counts: s 2, p 1, t 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["step", "steps", "stripe", "stepp"],
              states: { 0: "active" },
              pointers: [{ name: "word", index: 0 }],
            },
            {
              kind: "hash",
              label: "remaining",
              entries: [
                { key: "s", value: "2" },
                { key: "p", value: "1" },
                { key: "t", value: "1" },
              ],
            },
          ],
        },
        {
          title: 'Spell "step": s, t, e, p',
          body:
            "Each character is crossed off if it is still needed: `s` → one s left, `t` → t done, `e` → not needed (ignored), `p` → p done.\n\nLetters the word has but the plate does not need change nothing.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["s", "t", "e", "p"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found" },
            },
            {
              kind: "hash",
              label: "remaining",
              entries: [
                { key: "s", value: "1", state: "active" },
                { key: "p", value: "0", state: "muted" },
                { key: "t", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'One s left → "step" is rejected',
          body:
            "`remaining` is `[s]`, not empty, so the word misses a letter and cannot be the answer.\n\n`best` stays `None` - only a word with an empty `remaining` is accepted.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "remaining", entries: [{ key: "s", value: "1 left", state: "active" }] },
            { kind: "vars", items: [{ name: "best", value: "None", state: "muted" }] },
          ],
        },
        {
          title: 'word = "steps": cross off all five',
          body:
            "Fresh copy again: `[s, p, s, t]`. Spelling `s t e p s`: first `s` → one left, `t` → done, `e` ignored, `p` → done, last `s` → done.\n\nEvery entry reaches 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["s", "t", "e", "p", "s"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "remaining",
              entries: [
                { key: "s", value: "0", state: "found" },
                { key: "p", value: "0", state: "found" },
                { key: "t", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Empty → best = "steps"',
          body:
            "`remaining` is empty, so the word completes the plate. And `best is None`, so the length test passes automatically.\n\n`best = \"steps\"`, length 5. From now on a word must be **strictly shorter** to replace it.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "remaining", entries: [], emptyHint: "every letter matched" },
            {
              kind: "vars",
              items: [
                { name: "best", value: '"steps"', state: "found" },
                { name: "len(best)", value: "5" },
              ],
            },
          ],
        },
        {
          title: 'word = "stripe": one s short',
          body:
            "Spelling `s t r i p e` crosses off only one s (the r, i and e are ignored). `remaining` is `[s]` again, so `\"stripe\"` is rejected.\n\nIts length 6 would not have beaten 5 anyway.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["s", "t", "r", "i", "p", "e"],
              states: { 0: "found", 1: "found", 2: "out", 3: "out", 4: "found", 5: "out" },
            },
            { kind: "hash", label: "remaining", entries: [{ key: "s", value: "1 left", state: "active" }] },
          ],
        },
        {
          title: 'word = "stepp": still one s short',
          body:
            "`s t e p p` leaves the second s unmatched - the extra p has nothing left to remove.\n\nEven if it had matched, `len(\"stepp\") = 5` is not `< 5`, so the first word of that length would stay.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["s", "t", "e", "p", "p"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "out" },
            },
            { kind: "hash", label: "remaining", entries: [{ key: "s", value: "1 left", state: "active" }] },
          ],
        },
        {
          title: 'Return best = "steps"',
          body:
            "All words checked, `best` still points at `\"steps\"` - the shortest completing word.\n\nThe cost: for every word character we may scan the whole needed list, hence the extra factor in the time.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: '"steps"', sub: "shortest completing word" },
          ],
        },
      ],
    },
    {
      id: "sort-by-length",
      name: "Sort by length, return the first match",
      tagline: "Check the shortest words first, so the first completing word ends the search immediately.",
      time: "O(w log w + L·k)",
      space: "O(k)",
      pseudocode: [
        "need = {}",
        "for c in licensePlate:",
        "    if c is a letter: need[c.lower()] += 1",
        "for word in sorted(words, by length):",
        "    if word.count(ch) >= need[ch] for every ch:",
        "        return word",
      ],
      code: `def shortest_completing_word(licensePlate, words):
    need = {}
    for c in licensePlate:
        if c.isalpha():
            ch = c.lower()
            need[ch] = need.get(ch, 0) + 1
    for word in sorted(words, key=len):
        if all(word.count(ch) >= k for ch, k in need.items()):
            return word`,
      steps: [
        {
          title: "Count the needed letters",
          body:
            "Instead of a list, store how many times each letter is needed: `s: 2, p: 1, t: 1`.\n\nA dictionary answers \"how many s do I need?\" in one lookup.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "licensePlate",
              chars: true,
              values: ["1", "s", "3", " ", "P", "S", "t"],
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "found", 5: "found", 6: "found" },
            },
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "s", value: "2" },
                { key: "p", value: "1" },
                { key: "t", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Shortest words first",
          body:
            "`sorted(words, key=len)` orders the candidates by length: `step` (4), `steps` (5), `stepp` (5), `stripe` (6).\n\nPython's sort is stable, so the two length-5 words keep their original order - `steps` before `stepp`. That is exactly the tie rule.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted(words)",
              values: ["step", "steps", "stepp", "stripe"],
              indexLabels: [4, 5, 5, 6],
              caption: "bottom label = length",
            },
          ],
        },
        {
          title: 'word = "step": count each letter',
          body:
            "For the first candidate, count how many of each needed letter it contains: `word.count('s') = 1`, `word.count('p') = 1`, `word.count('t') = 1`.\n\nThese counts are the left side of every comparison.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["s", "t", "e", "p"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found" },
            },
            {
              kind: "hash",
              label: "word.count(ch)",
              entries: [
                { key: "s", value: "1" },
                { key: "p", value: "1" },
                { key: "t", value: "1" },
              ],
            },
          ],
        },
        {
          title: '1 ≥ 2? No → skip "step"',
          body:
            "The plate needs two s's and `\"step\"` has one: `1 >= 2` is `False`, so `all(...)` is false and the word is skipped.\n\nWe never even look at p and t - one failing letter is enough.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "have s vs need s",
              left: "1",
              op: "≥",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "one s missing → reject",
            },
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "s", value: "2", state: "active" },
                { key: "p", value: "1", state: "muted" },
                { key: "t", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'word = "steps": count again',
          body:
            "Next candidate: `s` appears twice, `p` once, `t` once.\n\nNow every count is at least the needed amount.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["s", "t", "e", "p", "s"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "word.count(ch)",
              entries: [
                { key: "s", value: "2", state: "found" },
                { key: "p", value: "1", state: "found" },
                { key: "t", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'All counts fit → return "steps"',
          body:
            "`2 >= 2`, `1 >= 1`, `1 >= 1` - every comparison is true, so `all(...)` is true and we return the word immediately.\n\nBecause the list was sorted by length, the first match is guaranteed shortest; stability handles the ties.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "s: 2 ≥ 2", value: "True", state: "found" },
                { name: "p: 1 ≥ 1", value: "True", state: "found" },
                { name: "t: 1 ≥ 1", value: "True", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '"steps"', sub: "first match in length order" },
          ],
        },
      ],
    },
    {
      id: "counter-best",
      name: "Counter + keep the best",
      tagline: "One pass over the words: count letters, compare with the need counter, remember the shortest hit.",
      time: "O(L + W·k)",
      space: "O(k)",
      pseudocode: [
        "need = letter counts of licensePlate",
        "best = None",
        "for word in words:",
        "    have = letter counts of word",
        "    if have covers every need count:",
        "        if best is None or len(word) < len(best):",
        "            best = word",
        "return best",
      ],
      code: `from collections import Counter

def shortest_completing_word(licensePlate, words):
    need = Counter(c.lower() for c in licensePlate if c.isalpha())
    best = None
    for word in words:
        have = Counter(word)
        if all(have[ch] >= k for ch, k in need.items()):
            if best is None or len(word) < len(best):
                best = word
    return best`,
      steps: [
        {
          title: "need = Counter of the plate",
          body:
            "`Counter` turns the plate's letters into a dictionary of counts in one call: `need = {s: 2, p: 1, t: 1}`.\n\nThis is the reference solution's tool - the coverage check later is a counter comparison.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "s", value: "2" },
                { key: "p", value: "1" },
                { key: "t", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "None", state: "muted" }] },
          ],
        },
        {
          title: 'word = "step": have = Counter it',
          body:
            "Count the word's letters: `have = {s: 1, t: 1, e: 1, p: 1}`. Extra letters like `e` are harmless - they are simply never asked about.\n\nNow every needed letter can be looked up in `have`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["s", "t", "e", "p"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found" },
            },
            {
              kind: "hash",
              label: "have",
              entries: [
                { key: "s", value: "1" },
                { key: "t", value: "1" },
                { key: "e", value: "1", state: "muted" },
                { key: "p", value: "1" },
              ],
            },
          ],
        },
        {
          title: "s: have 1 ≥ need 2? No",
          body:
            "Compare the two counters letter by letter: `have['s'] = 1` and `need['s'] = 2`.\n\n`1 >= 2` is false, so `all(...)` stops immediately and the word is rejected.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "not enough s → skip",
            },
            {
              kind: "hash",
              label: "need vs have",
              entries: [
                { key: "s", value: "2 vs 1", state: "active" },
                { key: "p", value: "1 vs 1", state: "muted" },
                { key: "t", value: "1 vs 1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'word = "steps": have covers s',
          body:
            "`have` for `\"steps\"` is `{s: 2, t: 1, e: 1, p: 1}` - the second s fills the gap.\n\nEvery needed letter is now available in sufficient quantity.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["s", "t", "e", "p", "s"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "have",
              entries: [
                { key: "s", value: "2" },
                { key: "t", value: "1" },
                { key: "e", value: "1", state: "muted" },
                { key: "p", value: "1" },
              ],
            },
          ],
        },
        {
          title: "2 ≥ 2, 1 ≥ 1, 1 ≥ 1 → covers",
          body:
            "All three comparisons are true: `s` 2 ≥ 2, `p` 1 ≥ 1, `t` 1 ≥ 1. The `all(...)` expression is true.\n\nThis is the same check as the reference's `c2.subtract(counter1)` - no count goes negative.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "s: 2 ≥ 2", value: "True", state: "found" },
                { name: "p: 1 ≥ 1", value: "True", state: "found" },
                { name: "t: 1 ≥ 1", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Shortest so far → best = "steps"',
          body:
            "`best` is still `None`, so the inner condition passes without even comparing lengths: `best = \"steps\"`.\n\nLater words must be strictly shorter, because `len(word) < len(best)` is false for equal lengths.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best before", value: "None", state: "muted" },
                { name: "len(word)", value: "5" },
                { name: "best after", value: '"steps"', state: "found" },
              ],
            },
          ],
        },
        {
          title: 'word = "stripe": s falls short',
          body:
            "`have` for `\"stripe\"` has only one s, so `1 >= 2` fails and it is skipped - length 6 could not have won anyway.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["s", "t", "r", "i", "p", "e"],
              states: { 0: "found", 1: "found", 2: "out", 3: "out", 4: "found", 5: "out" },
            },
            {
              kind: "hash",
              label: "have",
              entries: [
                { key: "s", value: "1", state: "active" },
                { key: "t", value: "1" },
                { key: "p", value: "1" },
              ],
            },
          ],
        },
        {
          title: 'word = "stepp": tie loses to best',
          body:
            "`\"stepp\"` has one s as well (`p` appears twice, but extra letters do not help), so it fails the coverage check.\n\nAnd if it had covered the plate, `5 < 5` is false - the earlier `\"steps\"` would still win.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["s", "t", "e", "p", "p"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "out" },
            },
            {
              kind: "hash",
              label: "have",
              entries: [
                { key: "s", value: "1", state: "active" },
                { key: "t", value: "1" },
                { key: "p", value: "2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Return best = "steps"',
          body:
            "The loop ends and `best` is the answer. Each word is counted and compared once - a single pass with the Counter check the reference uses.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: '"steps"', sub: "O(L + W·k) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
