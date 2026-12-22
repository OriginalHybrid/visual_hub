import type { Lesson } from "../../lib/types";

const S = ["A", "B", "C"];

export const countUniqueCharacters: Lesson = {
  question: 828,
  statement:
    "Let `f(t)` be the number of characters that appear exactly once in `t`. Given a string `s`, return the sum of `f(t)` over every substring `t` of `s`, modulo `10^9 + 7`.",
  example: {
    input: 's = "ABC"',
    output: "10",
    explanation:
      "The substrings are A, AB, ABC, B, BC, C and they contribute 1 + 2 + 3 + 1 + 2 + 1 = 10.",
  },
  tags: ["String", "Hash Table", "Dynamic Programming"],
  approaches: [
    {
      id: "every-substring",
      name: "Every substring",
      tagline: "List all substrings and, for each, count the characters that appear exactly once.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for i in 0..n-1:",
        "    for j in i..n-1:",
        "        sub = s[i..j]",
        "        for ch in set(sub):",
        "            if sub.count(ch) == 1:",
        "                total += 1",
        "return total % (10^9 + 7)",
      ],
      code: `def unique_letter_string(s):
    total = 0
    for i in range(len(s)):
        for j in range(i, len(s)):
            sub = s[i:j + 1]
            for ch in set(sub):
                if sub.count(ch) == 1:
                    total += 1
    return total % (10**9 + 7)`,
      steps: [
        {
          title: 'First substring: "A"',
          body:
            "The definition, applied literally: enumerate every substring and, for each one, count the characters that occur exactly once.\n\n`i` fixes the start and `j` the end of the current substring. The first one is `s[0..0] = \"A\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "sub", value: '"A"' }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: 'A appears once → total 1',
          body:
            "For `ch = 'A'`, `sub.count(ch)` is 1, so the `if` is true and `total` grows by one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: 'counts in "A"', entries: [{ key: "A", value: "1", state: "found" }] },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: 'j = 1: "AB" → two uniques, total 3',
          body:
            "Slide the end right: the substring is `\"AB\"`. Both `A` and `B` occur once, so this substring contributes 2.\n\n`total = 1 + 2 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: 'counts in "AB"',
              entries: [
                { key: "A", value: "1" },
                { key: "B", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: 'j = 2: "ABC" → total 6',
          body:
            "The whole string: three characters, each exactly once. `total = 3 + 3 = 6`.\n\nThe start `i = 0` is finished.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: 'counts in "ABC"',
              entries: [
                { key: "A", value: "1" },
                { key: "B", value: "1" },
                { key: "C", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: 'i = 1: restart at "B" → 7',
          body:
            "Move the start: `j` runs from 1 again. The substring `\"B\"` has one unique character, so `total = 6 + 1 = 7`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "out", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            { kind: "hash", label: 'counts in "B"', entries: [{ key: "B", value: "1", state: "new" }] },
            { kind: "calc", left: "6", op: "+", right: "1", result: "7" },
          ],
        },
        {
          title: 'Grow to "BC" → 9',
          body: 'Two characters, both once: `total = 7 + 2 = 9`.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: 'counts in "BC"',
              entries: [
                { key: "B", value: "1" },
                { key: "C", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "7", op: "+", right: "2", result: "9" },
          ],
        },
        {
          title: 'i = 2: "C" → 10',
          body:
            "The last substring is `\"C\"`: `total = 9 + 1 = 10`. Every substring was visited; the sum is returned modulo 10^9 + 7 - small enough here to stay 10.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 2 },
            },
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "1",
              result: "10",
              verdict: "match",
              verdictText: "final total",
            },
            { kind: "answer", label: "return", value: "10", sub: "1+2+3+1+2+1 · O(n³) time" },
          ],
        },
      ],
    },
    {
      id: "contribution-prev-next",
      name: "Contribution of each occurrence",
      tagline: "For every occurrence, count the substrings where it is the only copy of its character: starts × ends.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "prev[i] = previous index of s[i], or -1",
        "nxt[i]  = next index of s[i], or n",
        "for i in 0..n-1:",
        "    left  = i - prev[i]        # possible substring starts",
        "    right = nxt[i] - i        # possible substring ends",
        "    total += left * right",
        "return total % (10^9 + 7)",
      ],
      code: `def unique_letter_string(s):
    n = len(s)
    prev, last = [-1] * n, {}
    for i, ch in enumerate(s):
        prev[i] = last.get(ch, -1)
        last[ch] = i
    nxt, last = [n] * n, {}
    for i in range(n - 1, -1, -1):
        nxt[i] = last.get(s[i], n)
        last[s[i]] = i
    total = 0
    for i in range(n):
        total += (i - prev[i]) * (nxt[i] - i)
    return total % (10**9 + 7)`,
      steps: [
        {
          title: "prev pass, i = 0: lookup misses",
          body:
            "Instead of enumerating substrings, flip the question: how many substrings does each **character occurrence** contribute to?\n\nAn occurrence at `i` is the only copy of its character exactly when the substring starts after the previous copy and ends before the next one. First we need those two indices. At `i = 0`, `last` is empty, so the lookup misses and `prev[0] = -1` - there is no earlier copy. Then record `last['A'] = 0`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "prev", values: [-1, -1, -1], states: { 0: "active" } },
            { kind: "hash", label: "last", entries: [{ key: "A", value: "0", state: "new" }] },
          ],
        },
        {
          title: "prev pass done: [-1, -1, -1]",
          body:
            "`B` and `C` are also first occurrences, so the whole `prev` array is -1. With repeated characters this array would point back at the earlier copy instead.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prev",
              values: [-1, -1, -1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "A", value: "0" },
                { key: "B", value: "1" },
                { key: "C", value: "2" },
              ],
            },
          ],
        },
        {
          title: "nxt pass done: [3, 3, 3]",
          body:
            "The same scan from right to left fills `nxt`. Nothing repeats in `\"ABC\"`, so for every occurrence the next copy is the sentinel `n = 3`.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nxt",
              values: [3, 3, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "last (right to left)",
              entries: [
                { key: "C", value: "2" },
                { key: "B", value: "1" },
                { key: "A", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1 × 3 = 3",
          body:
            "Now multiply the choices. A substring where `A` at 0 is unique can start at index 0 only - `i - prev[i] = 0 - (-1) = 1` choice - and end at 0, 1 or 2 - `nxt[i] - i = 3 - 0 = 3` choices.\n\n`1 × 3 = 3` substrings: `\"A\"`, `\"AB\"`, `\"ABC\"`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 0: "active" } },
            { kind: "array", label: "prev", values: [-1, -1, -1], states: { 0: "compare" } },
            { kind: "array", label: "nxt", values: [3, 3, 3], states: { 0: "compare" } },
            {
              kind: "calc",
              left: "0 − (−1) = 1",
              op: "×",
              right: "3 − 0 = 3",
              result: "3",
              verdict: "match",
              verdictText: "substrings where A is unique",
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "i = 1: 2 × 2 = 4 → 7",
          body:
            "For `B` at 1: starts can be 0 or 1 (2 choices), ends can be 1 or 2 (2 choices). `2 × 2 = 4` substrings - `\"B\"`, `\"AB\"`, `\"BC\"`, `\"ABC\"` - and `total = 3 + 4 = 7`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 1: "active" } },
            { kind: "array", label: "prev", values: [-1, -1, -1], states: { 1: "compare" } },
            { kind: "array", label: "nxt", values: [3, 3, 3], states: { 1: "compare" } },
            {
              kind: "calc",
              left: "1 − (−1) = 2",
              op: "×",
              right: "3 − 1 = 2",
              result: "4",
              verdict: "match",
            },
            { kind: "vars", items: [{ name: "total", value: "7" }] },
          ],
        },
        {
          title: "i = 2: 3 × 1 = 3 → 10",
          body:
            "For `C` at 2: 3 possible starts (0, 1, 2) and 1 possible end (2). `3 × 1 = 3` and `total = 7 + 3 = 10`.\n\nEvery substring was counted once for each character that is unique inside it - exactly the definition of the sum.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 2: "active" } },
            { kind: "array", label: "prev", values: [-1, -1, -1], states: { 2: "compare" } },
            { kind: "array", label: "nxt", values: [3, 3, 3], states: { 2: "compare" } },
            {
              kind: "calc",
              left: "2 − (−1) = 3",
              op: "×",
              right: "3 − 2 = 1",
              result: "3",
              verdict: "match",
            },
            { kind: "vars", items: [{ name: "total", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Return 10",
          body:
            "Two linear scans build `prev` and `nxt`, and one linear pass sums the products: O(n) time. The answer is 10.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "10", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass, two positions",
      tagline: "Keep only the last two positions of each character; a middle occurrence is closed when the next one appears.",
      time: "O(n)",
      space: "O(alphabet)",
      pseudocode: [
        "last = {}                       # char -> (second last, last)",
        "total = 0",
        "for i, ch in enumerate(s):",
        "    k, j = last.get(ch, (-1, -1))",
        "    total += (i - j) * (j - k)    # close occurrence j",
        "    last[ch] = (j, i)",
        "for k, j in last.values():       # close the final occurrence",
        "    total += (n - j) * (j - k)",
        "return total % (10^9 + 7)",
      ],
      code: `def unique_letter_string(s):
    n = len(s)
    last = {}                     # char -> (second last, last)
    total = 0
    for i, ch in enumerate(s):
        k, j = last.get(ch, (-1, -1))
        total += (i - j) * (j - k)
        last[ch] = (j, i)
    for k, j in last.values():
        total += (n - j) * (j - k)
    return total % (10**9 + 7)`,
      steps: [
        {
          title: "i = 0: 'A' has no history",
          body:
            "The prev/next approach stores all of `prev` and `nxt`, but an occurrence only needs its **two** neighbours of the same character. Keep `(second last, last)` per character and close the middle one the moment a new copy arrives.\n\nAt `i = 0`: `last` is empty, so `j = -1` and `k = -1`. The product is `(0 - (-1)) × (-1 - (-1)) = 1 × 0 = 0` - there is no middle occurrence yet. Store `last['A'] = (-1, 0)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "last", entries: [{ key: "A", value: "(−1, 0)", state: "new" }] },
            {
              kind: "calc",
              label: "(i − j) × (j − k)",
              left: "0 − (−1) = 1",
              op: "×",
              right: "−1 − (−1) = 0",
              result: "0",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 'B' also new → +0",
          body:
            "Same computation for `B`: `(1 - (-1)) × (-1 - (-1)) = 2 × 0 = 0`. Nothing is closed, and `last['B'] = (-1, 1)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "A", value: "(−1, 0)" },
                { key: "B", value: "(−1, 1)", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "(i − j) × (j − k)",
              left: "1 − (−1) = 2",
              op: "×",
              right: "−1 − (−1) = 0",
              result: "0",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 2: 'C' new → main loop ends",
          body:
            "`(2 - (-1)) × (-1 - (-1)) = 3 × 0 = 0`, and `last['C'] = (-1, 2)`.\n\nThe loop is over with `total = 0`: in a string with no repeats no occurrence was ever a middle one, so nothing has been paid out yet.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "A", value: "(−1, 0)" },
                { key: "B", value: "(−1, 1)" },
                { key: "C", value: "(−1, 2)", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "(i − j) × (j − k)",
              left: "2 − (−1) = 3",
              op: "×",
              right: "−1 − (−1) = 0",
              result: "0",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Close A: 3 × 1 = 3",
          body:
            "The final loop closes every character's last occurrence, with `n` playing the role of the next index.\n\nFor `A`: `j = 0` and `k = -1`, so `(n - j) × (j - k) = (3 - 0) × (0 - (-1)) = 3 × 1 = 3`. That is the same 1 × 3 from the previous approach - starts × ends.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active" },
              pointers: [{ name: "close", index: 0 }],
            },
            { kind: "hash", label: "last", entries: [{ key: "A", value: "(−1, 0)", state: "found" }] },
            {
              kind: "calc",
              label: "(n − j) × (j − k)",
              left: "3 − 0 = 3",
              op: "×",
              right: "0 − (−1) = 1",
              result: "3",
              verdict: "match",
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Close B: 2 × 2 = 4 → 7",
          body: "For `B`: `j = 1`, `k = -1`, so `(3 - 1) × (1 - (-1)) = 2 × 2 = 4`. `total` becomes 7.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "close", index: 1 }],
            },
            { kind: "hash", label: "last", entries: [{ key: "B", value: "(−1, 1)", state: "found" }] },
            {
              kind: "calc",
              label: "(n − j) × (j − k)",
              left: "3 − 1 = 2",
              op: "×",
              right: "1 − (−1) = 2",
              result: "4",
              verdict: "match",
            },
            { kind: "vars", items: [{ name: "total", value: "7" }] },
          ],
        },
        {
          title: "Close C: 1 × 3 = 3 → 10",
          body:
            "For `C`: `(3 - 2) × (2 - (-1)) = 1 × 3 = 3`, and `total = 7 + 3 = 10`.\n\nWith repeats the payout happens earlier: in `\"ABA\"` the first `A` is closed as soon as the second `A` arrives at index 2, with `(2 - 0) × (0 - (-1)) = 2`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "close", index: 2 }],
            },
            { kind: "hash", label: "last", entries: [{ key: "C", value: "(−1, 2)", state: "found" }] },
            {
              kind: "calc",
              label: "(n − j) × (j − k)",
              left: "3 − 2 = 1",
              op: "×",
              right: "2 − (−1) = 3",
              result: "3",
              verdict: "match",
            },
            { kind: "vars", items: [{ name: "total", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Return 10",
          body:
            "One pass over the string plus one over the alphabet-sized map: O(n) time and O(alphabet) extra space. The answer is 10.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "10", sub: "O(n) time · O(alphabet) space" }],
        },
      ],
    },
  ],
};
