import type { Lesson } from "../../lib/types";

export const findWordsThatCanBeFormed: Lesson = {
  question: 1160,
  statement:
    "You are given an array of strings `words` and a string `chars`. A word is good if it can be built from the characters of `chars`, using each character at most once. Return the sum of the lengths of all good words.",
  example: {
    input: 'words = ["cat","bt","hat","tree"], chars = "atach"',
    output: "6",
    explanation: '"cat" and "hat" can be formed, so the answer is 3 + 3 = 6.',
  },
  tags: ["Array", "String", "Hash Table", "Counting"],
  approaches: [
    {
      id: "remove-from-copy",
      name: "Remove from a copy",
      tagline: "Give every word a fresh copy of chars and physically cross letters off.",
      time: "O(L · |chars|)",
      space: "O(|chars|)",
      pseudocode: [
        "total = 0",
        "for word in words:",
        "    pool = list(chars)",
        "    for ch in word:",
        "        if ch not in pool:",
        "            break",
        "        pool.remove(ch)",
        "    if word was fully consumed:",
        "        total += len(word)",
        "return total",
      ],
      code: `def count_characters(words, chars):
    total = 0
    for word in words:
        pool = list(chars)
        ok = True
        for ch in word:
            if ch in pool:
                pool.remove(ch)
            else:
                ok = False
                break
        if ok:
            total += len(word)
    return total`,
      steps: [
        {
          title: "Start with total = 0",
          body:
            "A word is good only if every one of its letters finds a partner in `chars`, and a character of `chars` may serve only one letter. So the plan is: test each word, and if it survives, add its length to `total`.\n\nNothing has been added yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"] },
            { kind: "array", label: "chars", chars: true, values: ["a", "t", "a", "c", "h"] },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "cat: build a fresh pool",
          body:
            "For each word the pool is rebuilt from `chars`, so a failed word never damages the next one. As a bag of letters the pool is a ×2, t ×1, c ×1, h ×1 - the two a's come from positions 0 and 2 of `chars`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "active" } },
            { kind: "array", label: "chars", chars: true, values: ["a", "t", "a", "c", "h"], states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" } },
            {
              kind: "hash",
              label: "pool",
              entries: [
                { key: "a", value: "2" },
                { key: "t", value: "1" },
                { key: "c", value: "1" },
                { key: "h", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Count cat against the pool",
          body:
            "Before removing anything, line up each letter's need with the pool's supply: `c` needs 1 and has 1, `a` needs 1 and has 2, `t` needs 1 and has 1. Every need is covered, so no removal can fail.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "active" } },
            {
              kind: "hash",
              label: "pool (before removing)",
              entries: [
                { key: "a", value: "2", state: "active" },
                { key: "t", value: "1", state: "active" },
                { key: "c", value: "1", state: "active" },
                { key: "h", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "need 1 · have 1" },
                { name: "a", value: "need 1 · have 2" },
                { name: "t", value: "need 1 · have 1" },
              ],
            },
          ],
        },
        {
          title: "All found → remove them",
          body:
            "Each letter is crossed off exactly once: the pool shrinks from a ×2 t ×1 c ×1 h ×1 to a ×1 t ×1 h ×1. Nothing was missing, so the inner loop ends normally.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "visited" } },
            {
              kind: "hash",
              label: "pool",
              entries: [
                { key: "a", value: "1" },
                { key: "t", value: "1" },
                { key: "h", value: "1" },
                { key: "c", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "cat survives → total = 3",
          body:
            "The word was fully consumed, so `ok` is still True and its length is added: `total = 0 + 3 = 3`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found" } },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3", verdict: "match", verdictText: "cat fully matched" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "bt: count b and t",
          body:
            "A fresh pool again: a ×2, t ×1, c ×1, h ×1. The word needs `b` ×1 and `t` ×1 - the pool has t ×1, but there is no b anywhere in \"atach\".",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 1: "active" } },
            {
              kind: "hash",
              label: "pool (fresh copy)",
              entries: [
                { key: "a", value: "2" },
                { key: "t", value: "1", state: "active" },
                { key: "c", value: "1" },
                { key: "h", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "b", value: "need 1 · have 0", state: "found" },
                { name: "t", value: "need 1 · have 1" },
              ],
            },
          ],
        },
        {
          title: "b is missing → bt fails",
          body:
            "The membership test for `b` is False, so `ok = False` and the loop breaks before removing anything. Nothing is added - `total` stays 3.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found", 1: "out" } },
            { kind: "vars", items: [{ name: "ok", value: "False", state: "found" }, { name: "total", value: "3" }] },
          ],
        },
        {
          title: "hat: h, a, t all available",
          body:
            "Pool reset. The word needs `h` ×1, `a` ×1, `t` ×1 and the pool supplies h ×1, a ×2, t ×1 - every need is covered.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 2: "active" } },
            {
              kind: "hash",
              label: "pool (fresh copy)",
              entries: [
                { key: "a", value: "2", state: "active" },
                { key: "t", value: "1", state: "active" },
                { key: "c", value: "1", state: "muted" },
                { key: "h", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "need 1 · have 1" },
                { name: "a", value: "need 1 · have 2" },
                { name: "t", value: "need 1 · have 1" },
              ],
            },
          ],
        },
        {
          title: "hat survives → total = 6",
          body:
            "Removing h, a and t leaves a ×1 and c ×1, and the word is good: `total = 3 + 3 = 6`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found", 2: "found" } },
            {
              kind: "hash",
              label: "pool",
              entries: [
                { key: "a", value: "1" },
                { key: "c", value: "1" },
                { key: "t", value: "0", state: "muted" },
                { key: "h", value: "0", state: "muted" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "hat fully matched" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "tree: count t, r, e",
          body:
            "The last word needs `t` ×1, `r` ×1 and `e` ×2. The pool has t ×1, but r ×0 and e ×0.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 3: "active" } },
            {
              kind: "hash",
              label: "pool (fresh copy)",
              entries: [
                { key: "a", value: "2" },
                { key: "t", value: "1", state: "active" },
                { key: "c", value: "1", state: "muted" },
                { key: "h", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: "need 1 · have 1" },
                { name: "r", value: "need 1 · have 0", state: "found" },
                { name: "e", value: "need 2 · have 0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "r is missing → tree fails",
          body:
            "After `t` is removed the pool still contains no `r`, so the word breaks. `total` stays 6 - every word has been checked.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found", 1: "out", 2: "found", 3: "out" } },
            {
              kind: "hash",
              label: "pool",
              entries: [
                { key: "a", value: "2" },
                { key: "c", value: "1" },
                { key: "h", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "ok", value: "False", state: "found" }, { name: "total", value: "6" }] },
          ],
        },
        {
          title: "Return total = 6",
          body:
            "`cat` (3) and `hat` (3) were the only good words: 3 + 3 = 6.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found", 1: "out", 2: "found", 3: "out" } },
            { kind: "answer", label: "return", value: "6", sub: '"cat" + "hat" = 3 + 3' },
          ],
        },
      ],
    },
    {
      id: "counter-subset",
      name: "Counter subset check",
      tagline: "Count the supply once, count each word, and check the word's counts fit inside it.",
      time: "O(L + |chars|)",
      space: "O(alphabet)",
      pseudocode: [
        "available = counts of chars",
        "total = 0",
        "for word in words:",
        "    need = counts of word",
        "    for c in need:",
        "        if need[c] > available[c]: word fails",
        "    if the word did not fail:",
        "        total += len(word)",
        "return total",
      ],
      code: `from collections import Counter
def count_characters(words, chars):
    available = Counter(chars)
    total = 0
    for word in words:
        need = Counter(word)
        if all(need[c] <= available[c] for c in need):
            total += len(word)
    return total`,
      steps: [
        {
          title: "Count the available letters",
          body:
            "`Counter(chars)` turns \"atach\" into a supply table: a ×2, t ×1, c ×1, h ×1. From now on every word is checked against this table instead of scanning the string.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "chars", chars: true, values: ["a", "t", "a", "c", "h"] },
            {
              kind: "hash",
              label: "available",
              entries: [
                { key: "a", value: "2" },
                { key: "t", value: "1" },
                { key: "c", value: "1" },
                { key: "h", value: "1" },
              ],
            },
          ],
        },
        {
          title: "cat: need = c1 a1 t1",
          body:
            "`Counter(word)` counts what the word demands: `c` ×1, `a` ×1, `t` ×1. Only the word's own letters matter - the supply table is untouched.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "active" } },
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "c", value: "1", state: "new" },
                { key: "a", value: "1", state: "new" },
                { key: "t", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Compare need with available",
          body:
            "Check each demanded letter: c 1 ≤ 1, a 1 ≤ 2, t 1 ≤ 1. All three comparisons are True, so the word will pass the `all(...)` test.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "available",
              entries: [
                { key: "a", value: "2" },
                { key: "t", value: "1" },
                { key: "c", value: "1" },
                { key: "h", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "1 ≤ 1 → True" },
                { name: "a", value: "1 ≤ 2 → True" },
                { name: "t", value: "1 ≤ 1 → True" },
              ],
            },
          ],
        },
        {
          title: "cat fits → total = 3",
          body:
            "Every demand was satisfied, so the length is added: `total = 0 + 3 = 3`.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found" } },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3", verdict: "match", verdictText: "all needs covered" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "bt: need = b1 t1",
          body: "The next word demands `b` ×1 and `t` ×1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 1: "active" } },
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "b", value: "1", state: "new" },
                { key: "t", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "b: 1 > 0 → bt fails",
          body:
            "Compare: b needs 1 but available has 0 - the first failing comparison stops `all(...)` with False. `t` would have fit (1 ≤ 1), but one missing letter is enough. `total` stays 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found", 1: "out" } },
            {
              kind: "hash",
              label: "available",
              entries: [
                { key: "a", value: "2" },
                { key: "t", value: "1" },
                { key: "c", value: "1" },
                { key: "h", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "b", value: "1 > 0 → False", state: "found" },
                { name: "t", value: "1 ≤ 1 → True" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: "hat: need = h1 a1 t1",
          body: "The third word demands `h` ×1, `a` ×1, `t` ×1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found", 2: "active" } },
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "h", value: "1", state: "new" },
                { key: "a", value: "1", state: "new" },
                { key: "t", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "All covered → hat fits",
          body:
            "h 1 ≤ 1, a 1 ≤ 2, t 1 ≤ 1 - every comparison is True, so the word passes.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "h", value: "1 ≤ 1 → True" },
                { name: "a", value: "1 ≤ 2 → True" },
                { name: "t", value: "1 ≤ 1 → True" },
              ],
            },
          ],
        },
        {
          title: "total = 3 + 3 = 6",
          body: "Add the length of `hat`: the running total becomes 6.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found", 1: "out", 2: "found" } },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "hat accepted" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "tree: need = t1 r1 e2",
          body: "The last word demands `t` ×1, `r` ×1 and `e` ×2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 3: "active" } },
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "t", value: "1", state: "new" },
                { key: "r", value: "1", state: "new" },
                { key: "e", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "r and e exceed the supply",
          body:
            "r needs 1 but has 0, e needs 2 but has 0 - both comparisons are False, so the word is rejected. `total` stays 6.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found", 1: "out", 2: "found", 3: "out" } },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1 > 0 → False", state: "found" },
                { name: "e", value: "2 > 0 → False", state: "found" },
                { name: "total", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Return total = 6",
          body:
            "All words were checked with one lookup per letter - the sum of the good lengths is 6.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found", 1: "out", 2: "found", 3: "out" } },
            { kind: "answer", label: "return", value: "6", sub: "O(L + |chars|) time · O(alphabet) space" },
          ],
        },
      ],
    },
    {
      id: "char-budget",
      name: "Character budget",
      tagline: "Keep one budget of letter counts and spend from a copy per word - a negative balance rejects it.",
      time: "O(L + |chars|)",
      space: "O(alphabet)",
      pseudocode: [
        "budget = counts of chars",
        "total = 0",
        "for word in words:",
        "    left = copy of budget",
        "    for c in word:",
        "        left[c] = left[c] - 1",
        "        if left[c] < 0: break",
        "    if the loop was not broken:",
        "        total += len(word)",
        "return total",
      ],
      code: `def count_characters(words, chars):
    budget = {}
    for c in chars:
        budget[c] = budget.get(c, 0) + 1
    total = 0
    for word in words:
        left = dict(budget)
        ok = True
        for c in word:
            left[c] = left.get(c, 0) - 1
            if left[c] < 0:
                ok = False
                break
        if ok:
            total += len(word)
    return total`,
      steps: [
        {
          title: "Build the budget",
          body:
            "Instead of a Counter we keep a plain dictionary as a budget: every character of `chars` deposits one unit - a ×2, t ×1, c ×1, h ×1.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "chars", chars: true, values: ["a", "t", "a", "c", "h"] },
            {
              kind: "hash",
              label: "budget",
              entries: [
                { key: "a", value: "2" },
                { key: "t", value: "1" },
                { key: "c", value: "1" },
                { key: "h", value: "1" },
              ],
            },
          ],
        },
        {
          title: "cat: left = copy of budget",
          body:
            "Each word spends from a copy, so the master budget is never corrupted: `left` starts as a ×2, t ×1, c ×1, h ×1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "active" } },
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "a", value: "2" },
                { key: "t", value: "1" },
                { key: "c", value: "1" },
                { key: "h", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Spend c, a, t",
          body:
            "Every letter is subtracted before it is checked: `c` 1 − 1 = 0, `a` 2 − 1 = 1, `t` 1 − 1 = 0. No result is negative, so the word is still alive.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "c balance" },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "a balance" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "t balance" },
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "a", value: "1" },
                { key: "t", value: "0" },
                { key: "c", value: "0" },
                { key: "h", value: "1" },
              ],
            },
          ],
        },
        {
          title: "No negative → total = 3",
          body:
            "The inner loop finished without breaking, so `ok` is True and `total = 0 + 3 = 3`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found" } },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3", verdict: "match", verdictText: "cat survived" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "bt: spend b → 0 − 1 = −1",
          body:
            "Fresh copy. The budget has no `b`, so `left.get('b', 0)` is 0 and spending gives 0 − 1 = −1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 1: "active" } },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1", verdict: "too-small", verdictText: "b runs out" },
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "a", value: "2" },
                { key: "t", value: "1" },
                { key: "c", value: "1" },
                { key: "h", value: "1" },
                { key: "b", value: "−1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "−1 < 0 → break",
          body:
            "A negative balance means the word used more b's than `chars` offers. `ok = False`, the loop breaks, and `total` stays 3.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found", 1: "out" } },
            {
              kind: "vars",
              items: [
                { name: "left[b]", value: "−1", state: "found" },
                { name: "−1 < 0", value: "True", state: "found" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: "hat: spend h, a, t",
          body:
            "Fresh copy a ×2 t ×1 c ×1 h ×1: `h` 1 − 1 = 0, `a` 2 − 1 = 1, `t` 1 − 1 = 0 - all balances stay ≥ 0.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 2: "active" } },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "h balance" },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "a balance" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "t balance" },
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "h", value: "0" },
                { key: "a", value: "1" },
                { key: "t", value: "0" },
                { key: "c", value: "1" },
              ],
            },
          ],
        },
        {
          title: "hat survives → total = 6",
          body: "No negative balance, so the length is added: `total = 3 + 3 = 6`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found", 1: "out", 2: "found" } },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "hat survived" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "tree: spend t, then r",
          body:
            "Fresh copy. `t` 1 − 1 = 0 is fine, but the next letter `r` has balance 0: 0 − 1 = −1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 3: "active" } },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "t balance" },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1", verdict: "too-small", verdictText: "r runs out" },
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "a", value: "2" },
                { key: "c", value: "1" },
                { key: "h", value: "1" },
                { key: "t", value: "0" },
                { key: "r", value: "−1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "r is negative → break",
          body:
            "The check `left['r'] < 0` fires, the word is abandoned, and `total` stays 6. The master budget was never touched.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "words", values: ["cat", "bt", "hat", "tree"], states: { 0: "found", 1: "out", 2: "found", 3: "out" } },
            {
              kind: "hash",
              label: "budget (untouched)",
              entries: [
                { key: "a", value: "2" },
                { key: "t", value: "1" },
                { key: "c", value: "1" },
                { key: "h", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left[r]", value: "−1", state: "found" },
                { name: "total", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Return total = 6",
          body:
            "Every letter is spent at most once and the balance check is O(1), so the total work is linear in the input size.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return", value: "6", sub: "O(L + |chars|) time · O(alphabet) space" },
          ],
        },
      ],
    },
  ],
};
