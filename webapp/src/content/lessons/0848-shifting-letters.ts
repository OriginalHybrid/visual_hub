import type { Lesson } from "../../lib/types";

export const shiftingLetters: Lesson = {
  question: 848,
  statement:
    "Given a string `s` of lowercase English letters and an integer array `shifts` of the same length, apply every shift: for each `i`, shift the first `i + 1` letters of `s` forward `shifts[i]` places in the alphabet, wrapping `z` around to `a`. Return the final string.",
  example: {
    input: 's = "abc", shifts = [3, 5, 9]',
    output: '"rpl"',
    explanation: 'Shift "abc" by 3 → "dbc", then "dbc" by 5 → "igc", then "igc" by 9 → "rpl".',
  },
  tags: ["String", "Array", "Prefix Sum"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate every shift",
      tagline: "Do literally what the statement says: rewrite the prefix once per shift.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "letters = list(s)",
        "for i, x in enumerate(shifts):",
        "    for j in range(i + 1):",
        "        letters[j] = shift(letters[j], x)",
        'return "".join(letters)',
      ],
      code: `def shifting_letters(s, shifts):
    letters = list(s)
    for i, x in enumerate(shifts):
        for j in range(i + 1):
            code = (ord(letters[j]) - 97 + x) % 26
            letters[j] = chr(code + 97)
    return "".join(letters)`,
      steps: [
        {
          title: "Follow the statement literally",
          body:
            "For each `i` the statement asks us to shift the first `i + 1` letters by `shifts[i]`. So keep the letters in a mutable list and rewrite that prefix - nothing clever yet.\n\nWith 3 shifts the prefixes have lengths 1, 2 and 3, so there are 1 + 2 + 3 = **6 letter updates** in total.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"], states: { 0: "active", 1: "active", 2: "active" } },
            { kind: "array", label: "shifts", values: [3, 5, 9], states: { 0: "active", 1: "active", 2: "active" }, caption: "shifts[i] applies to the prefix 0..i" },
            { kind: "vars", items: [{ name: "letter updates", value: "1 + 2 + 3 = 6" }] },
          ],
        },
        {
          title: "i = 0, x = 3: 'a' + 3",
          body:
            "First round: only `letters[0]` is inside the prefix. `'a'` is code 0, so the new code is `0 + 3 = 3`.\n\nReduce mod 26 to stay on the alphabet - 3 is already below 26, so the letter does not wrap.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "array", label: "shifts", values: [3, 5, 9], states: { 0: "active" } },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            { kind: "calc", left: "3", op: "%", right: "26", result: "3" },
          ],
        },
        {
          title: "Write 'd' back",
          body:
            "Code 3 is `'d'`, so `letters[0]` becomes `'d'`. The list is now `\"dbc\"`.\n\n`i` moves on to 1 - this time the prefix is two letters long.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "letters", chars: true, values: ["d", "b", "c"], states: { 0: "found" } },
            { kind: "array", label: "shifts", values: [3, 5, 9], states: { 0: "visited", 1: "active" } },
            { kind: "vars", items: [{ name: "letters", value: '"dbc"' }] },
          ],
        },
        {
          title: "i = 1, x = 5: two letters",
          body:
            "The inner loop visits `j = 0` and `j = 1`. Compute both codes: `'d'` is 3, so `3 + 5 = 8`; `'b'` is 1, so `1 + 5 = 6`.\n\nBoth sums are below 26 - no wrap again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["d", "b", "c"],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "j", index: 0 }, { name: "j", index: 1 }],
            },
            { kind: "array", label: "shifts", values: [3, 5, 9], states: { 1: "active" } },
            { kind: "calc", left: "3", op: "+", right: "5", result: "8" },
            { kind: "calc", left: "1", op: "+", right: "5", result: "6" },
          ],
        },
        {
          title: 'letters = "igc"',
          body:
            "8 → `'i'` and 6 → `'g'`, while `'c'` is untouched. After the second round the list is `\"igc\"`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["i", "g", "c"],
              states: { 0: "found", 1: "found", 2: "muted" },
            },
            { kind: "array", label: "shifts", values: [3, 5, 9], states: { 1: "visited", 2: "active" } },
            { kind: "vars", items: [{ name: "letters", value: '"igc"' }] },
          ],
        },
        {
          title: "i = 2, x = 9: everything shifts",
          body:
            "The last shift touches all three letters. `'i'` = 8 → `8 + 9 = 17`; `'g'` = 6 → `6 + 9 = 15`; `'c'` = 2 → `2 + 9 = 11`.\n\nEvery sum stays below 26, so no letter wraps around.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["i", "g", "c"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            { kind: "array", label: "shifts", values: [3, 5, 9], states: { 2: "active" } },
            { kind: "calc", left: "8", op: "+", right: "9", result: "17" },
            { kind: "calc", left: "6", op: "+", right: "9", result: "15" },
            { kind: "vars", items: [{ name: "2 + 9", value: "11" }] },
          ],
        },
        {
          title: 'letters = "rpl"',
          body:
            "17 → `'r'`, 15 → `'p'`, 11 → `'l'`. Every shift in the statement has now been applied exactly as written.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Why this is the slow version",
            text:
              "The i-th shift rewrites i + 1 letters, so the total work is 1 + 2 + ... + n = n(n+1)/2 - O(n²). For n = 100,000 that is about 5 billion updates.",
          },
          visual: [
            { kind: "array", label: "letters", chars: true, values: ["r", "p", "l"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "shifts", values: [3, 5, 9], states: { 0: "visited", 1: "visited", 2: "visited" } },
          ],
        },
        {
          title: "Return the joined letters",
          body: '`"".join(letters)` returns `"rpl"` - correct, but we paid for it with repeated work.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: '"rpl"', sub: "O(n²) time · O(n) space" }],
        },
      ],
    },
    {
      id: "suffix-sums",
      name: "Suffix sums",
      tagline: "Letter i feels every shift from i onward - so precompute those suffix totals once.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "suffix = [0] * n",
        "total = 0",
        "for i from n-1 down to 0:",
        "    total += shifts[i]",
        "    suffix[i] = total % 26",
        "for i, ch in enumerate(s):",
        "    code = (ord(ch) - 97 + suffix[i]) % 26",
        "    result.append(chr(code + 97))",
        'return "".join(result)',
      ],
      code: `def shifting_letters(s, shifts):
    n = len(s)
    suffix = [0] * n
    total = 0
    for i in range(n - 1, -1, -1):
        total += shifts[i]
        suffix[i] = total % 26
    result = []
    for i, ch in enumerate(s):
        code = (ord(ch) - 97 + suffix[i]) % 26
        result.append(chr(code + 97))
    return "".join(result)`,
      steps: [
        {
          title: "Ask who shifts letter i",
          body:
            "Letter `i` sits inside the prefix of every shift `j` with `j >= i`. So its total shift is `shifts[i] + shifts[i+1] + ... + shifts[n-1]` - a **suffix sum**.\n\nCompute all suffix sums once from right to left, then each letter costs a single addition.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"], states: { 0: "active" } },
            {
              kind: "array",
              label: "shifts",
              values: [3, 5, 9],
              states: { 0: "active", 1: "active", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "all reach index 0", tone: "amber" }],
            },
            { kind: "array", label: "suffix", values: ["?", "?", "?"], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 2: total = 0 + 9",
          body: "Start at the right end with `total = 0`. Add `shifts[2] = 9`: `total = 0 + 9 = 9`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "shifts", values: [3, 5, 9], states: { 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "calc", left: "0", op: "+", right: "9", result: "9" },
            { kind: "vars", items: [{ name: "total", value: "9" }] },
          ],
        },
        {
          title: "suffix[2] = 9",
          body: "Reduce mod 26 (9 is unchanged) and store: `suffix[2] = 9`. That is exactly the total shift felt by `'c'`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "suffix", values: ["?", "?", 9], states: { 2: "found" } },
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"], states: { 2: "active" } },
            { kind: "calc", left: "9", op: "%", right: "26", result: "9" },
          ],
        },
        {
          title: "i = 1: total = 9 + 5",
          body: "Move left. The shift 9 still applies to every earlier letter, so add `shifts[1] = 5`: `total = 9 + 5 = 14`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "shifts",
              values: [3, 5, 9],
              states: { 2: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "9", op: "+", right: "5", result: "14" },
            { kind: "vars", items: [{ name: "total", value: "14" }] },
          ],
        },
        {
          title: "suffix[1] = 14",
          body: "`14 % 26 = 14`, so `suffix[1] = 14` - the total shift felt by `'b'`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "suffix", values: ["?", 14, 9], states: { 1: "found", 2: "found" } },
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"], states: { 1: "active" } },
            { kind: "calc", left: "14", op: "%", right: "26", result: "14" },
          ],
        },
        {
          title: "i = 0: total = 14 + 3",
          body: "Last one: add `shifts[0] = 3` to get `total = 14 + 3 = 17`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "shifts",
              values: [3, 5, 9],
              states: { 1: "visited", 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "14", op: "+", right: "3", result: "17" },
            { kind: "vars", items: [{ name: "total", value: "17" }] },
          ],
        },
        {
          title: "suffix[0] = 17",
          body:
            "`suffix[0] = 17` is the shift for `'a'` - the sum of all three shifts. The suffix array is complete: `[17, 14, 9]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "suffix", values: [17, 14, 9], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "calc", left: "17", op: "%", right: "26", result: "17" },
          ],
        },
        {
          title: "Apply: 'a' + 17",
          body: "Now spend the suffix sums. `'a'` is 0: `0 + 17 = 17` → `'r'`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"], states: { 0: "compare" } },
            { kind: "array", label: "suffix", values: [17, 14, 9], states: { 0: "active" } },
            { kind: "calc", left: "0", op: "+", right: "17", result: "17" },
            { kind: "array", label: "result", chars: true, values: ["r"], states: { 0: "found" } },
          ],
        },
        {
          title: "Apply: 'b' + 14",
          body: "`'b'` is 1: `1 + 14 = 15` → `'p'`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"], states: { 0: "visited", 1: "compare" } },
            { kind: "array", label: "suffix", values: [17, 14, 9], states: { 1: "active" } },
            { kind: "calc", left: "1", op: "+", right: "14", result: "15" },
            { kind: "array", label: "result", chars: true, values: ["r", "p"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Apply: 'c' + 9",
          body: "`'c'` is 2: `2 + 9 = 11` → `'l'`. The result is `\"rpl\"`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
            },
            { kind: "array", label: "suffix", values: [17, 14, 9], states: { 2: "active" } },
            { kind: "calc", left: "2", op: "+", right: "9", result: "11" },
            { kind: "array", label: "result", chars: true, values: ["r", "p", "l"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Return 'rpl'",
          body: "Both loops are linear, so the whole solution is O(n) - every suffix sum is computed once and used once.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: '"rpl"', sub: "O(n) time · O(n) space for the suffix array" },
          ],
        },
      ],
    },
    {
      id: "running-total",
      name: "Running total",
      tagline: "Start with the full sum, then subtract each shift right after using it - no array needed.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "times = sum(shifts) % 26",
        "result = []",
        "for i, ch in enumerate(s):",
        "    code = (ord(ch) - 97 + times) % 26",
        "    result.append(chr(code + 97))",
        "    times = (times - shifts[i]) % 26",
        'return "".join(result)',
      ],
      code: `def shifting_letters(s, shifts):
    times = sum(shifts) % 26
    result = []
    for i, ch in enumerate(s):
        code = (ord(ch) - 97 + times) % 26
        result.append(chr(code + 97))
        times = (times - shifts[i]) % 26
    return "".join(result)`,
      steps: [
        {
          title: "Start from the full total",
          body:
            "The first letter feels every shift, so its total is `sum(shifts)`. Compute it once: `3 + 5 + 9 = 17`, then `17 % 26 = 17`.\n\n`times` starts at 17 - the total shift for `'a'`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "shifts", values: [3, 5, 9], states: { 0: "active", 1: "active", 2: "active" } },
            { kind: "calc", left: "3 + 5", op: "+", right: "9", result: "17" },
            { kind: "calc", left: "17", op: "%", right: "26", result: "17" },
            { kind: "vars", items: [{ name: "times", value: "17" }] },
          ],
        },
        {
          title: "i = 0: 'a' + 17",
          body: "Apply the current total: `'a'` is 0, `0 + 17 = 17` → `'r'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"], states: { 0: "active" } },
            { kind: "calc", left: "0", op: "+", right: "17", result: "17" },
            { kind: "vars", items: [{ name: "times", value: "17" }] },
          ],
        },
        {
          title: "Drop shifts[0]: 17 - 3",
          body:
            "`shifts[0] = 3` has now been fully used, so remove it from the running total: `17 - 3 = 14`.\n\n14 is exactly `5 + 9` - the shift for the remaining letters. This is the suffix sum from the previous approach, computed on the fly.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "shifts", values: [3, 5, 9], states: { 0: "out", 1: "active", 2: "active" } },
            { kind: "calc", left: "17", op: "−", right: "3", result: "14" },
            { kind: "vars", items: [{ name: "times", value: "14", state: "active" }] },
          ],
        },
        {
          title: "i = 1: 'b' + 14",
          body: "`'b'` is 1: `1 + 14 = 15` → `'p'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "1", op: "+", right: "14", result: "15" },
            { kind: "vars", items: [{ name: "times", value: "14" }] },
          ],
        },
        {
          title: "Drop shifts[1]: 14 - 5",
          body: "Remove the second shift: `14 - 5 = 9`. Only the last shift remains.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "shifts", values: [3, 5, 9], states: { 0: "out", 1: "out", 2: "active" } },
            { kind: "calc", left: "14", op: "−", right: "5", result: "9" },
            { kind: "vars", items: [{ name: "times", value: "9", state: "active" }] },
          ],
        },
        {
          title: "i = 2: 'c' + 9",
          body: "`'c'` is 2: `2 + 9 = 11` → `'l'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "9", result: "11" },
            { kind: "vars", items: [{ name: "times", value: "9" }] },
          ],
        },
        {
          title: "Drop shifts[2]: 9 - 9",
          body:
            "`9 - 9 = 0` and the loop ends. If a subtraction ever went negative, `% 26` would wrap it back - Python gives `-3 % 26 = 23`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "shifts", values: [3, 5, 9], states: { 0: "out", 1: "out", 2: "out" } },
            { kind: "calc", left: "9", op: "−", right: "9", result: "0" },
            { kind: "vars", items: [{ name: "times", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Return 'rpl'",
          body: "One pass, one running total, no extra array: O(n) time and O(1) extra space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: '"rpl"', sub: "O(n) time · O(1) extra space" }],
        },
      ],
    },
  ],
};
