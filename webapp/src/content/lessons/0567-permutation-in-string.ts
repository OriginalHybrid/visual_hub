import type { Lesson } from "../../lib/types";

export const permutationInString: Lesson = {
  question: 567,
  statement:
    "Given two strings `s1` and `s2`, return `true` if `s2` contains a permutation of `s1` as a substring - some window of `s2` must use exactly the same letters with the same multiplicities as `s1` - and `false` otherwise.",
  example: {
    input: 's1 = "ab", s2 = "eidbaooo"',
    output: "true",
    explanation: '"ba" (indices 3-4) is a permutation of "ab".',
  },
  tags: ["String", "Sliding Window", "Hash Table"],
  approaches: [
    {
      id: "sorted-windows",
      name: "Sort every window",
      tagline: "A permutation has the same sorted letters - so sort each window of s2 and compare.",
      time: "O((n−k+1)·k log k)",
      space: "O(k)",
      pseudocode: [
        "k = len(s1)",
        "target = sorted(s1)",
        "for i in range(len(s2) - k + 1):",
        "    window = sorted(s2[i : i+k])",
        "    if window == target:",
        "        return True",
        "return False",
      ],
      code: `def check_inclusion(s1, s2):
    k = len(s1)
    target = sorted(s1)
    for i in range(len(s2) - k + 1):
        if sorted(s2[i:i + k]) == target:
            return True
    return False`,
      steps: [
        {
          title: "Only windows of length k matter",
          body:
            "A permutation of `s1` has exactly the same length, so only substrings of `s2` with `k = len(s1) = 2` characters can possibly match.\n\n`s2 = \"eidbaooo\"` has 8 − 2 + 1 = 7 such windows. We will look at them left to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s2", chars: true, values: ["e", "i", "d", "b", "a", "o", "o", "o"] },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "windows", value: "7" }] },
          ],
        },
        {
          title: "Sort the pattern once: target = 'ab'",
          body:
            "Letter order inside a permutation is irrelevant: `\"ab\"` and `\"ba\"` contain the same multiset of letters, so both sort to `['a', 'b']`.\n\nSort `s1` once and keep it as the target. Every window just needs to sort to the same list.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s1", chars: true, values: ["a", "b"], caption: "as given" },
            { kind: "array", label: "target", chars: true, values: ["a", "b"], states: { 0: "found", 1: "found" }, caption: "sorted once, reused for every window" },
          ],
        },
        {
          title: "Window i = 0: 'ei'",
          body:
            "Take `s2[0:2] = 'ei'` and sort it: `['e', 'i']`.\n\nCompare with the target `['a', 'b']` - the first letters already differ (e ≠ a), so this window is not a permutation. Slide right.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "i", "d", "b", "a", "o", "o", "o"],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            { kind: "array", label: "sorted window", chars: true, values: ["e", "i"] },
            { kind: "vars", items: [{ name: "target", value: "ab" }, { name: "equal?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Window i = 1: 'id'",
          body:
            "`s2[1:3] = 'id'` sorts to `['d', 'i']`.\n\nStill not `['a', 'b']` - neither letter matches. Slide again.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "i", "d", "b", "a", "o", "o", "o"],
              states: { 0: "out", 1: "compare", 2: "compare" },
              window: { from: 1, to: 2 },
            },
            { kind: "array", label: "sorted window", chars: true, values: ["d", "i"] },
            { kind: "vars", items: [{ name: "target", value: "ab" }, { name: "equal?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Window i = 2: 'db'",
          body:
            "`s2[2:4] = 'db'` sorts to `['b', 'd']`. One letter (`b`) is in the target, but `d` is not - multisets differ.\n\nNo match, keep sliding.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "i", "d", "b", "a", "o", "o", "o"],
              states: { 0: "out", 1: "out", 2: "compare", 3: "compare" },
              window: { from: 2, to: 3 },
            },
            { kind: "array", label: "sorted window", chars: true, values: ["b", "d"] },
            { kind: "vars", items: [{ name: "target", value: "ab" }, { name: "equal?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Window i = 3: 'ba' → match",
          body:
            "`s2[3:5] = 'ba'` sorts to `['a', 'b']` - exactly the target. A window with the same sorted letters is a permutation of `s1`.\n\nReturn `true` immediately; the remaining windows are never examined.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "i", "d", "b", "a", "o", "o", "o"],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found" },
              window: { from: 3, to: 4 },
            },
            { kind: "array", label: "sorted window", chars: true, values: ["a", "b"], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "true", sub: '"ba" is a permutation of "ab"' },
          ],
        },
      ],
    },
    {
      id: "sliding-counter",
      name: "Sliding window with counters",
      tagline: "Count the letters once, then update the counts by one entering and one leaving character.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "k = len(s1)",
        "need = Counter(s1)",
        "window = Counter(s2[:k])",
        "if window == need: return True",
        "for i in range(k, len(s2)):",
        "    window[s2[i]] += 1                # entering char",
        "    window[s2[i-k]] -= 1              # leaving char",
        "    if window[s2[i-k]] == 0: del window[s2[i-k]]",
        "    if window == need: return True",
        "return False",
      ],
      code: `def check_inclusion(s1, s2):
    k = len(s1)
    need = Counter(s1)
    window = Counter(s2[:k])
    if window == need:
        return True
    for i in range(k, len(s2)):
        window[s2[i]] += 1
        window[s2[i - k]] -= 1
        if window[s2[i - k]] == 0:
            del window[s2[i - k]]
        if window == need:
            return True
    return False`,
      steps: [
        {
          title: "need = {a: 1, b: 1}",
          body:
            "Instead of sorting, keep a dictionary of letter counts. `need` describes the pattern: one `a` and one `b`.\n\nAny window whose counts equal `need` is a permutation of `s1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "First window: s2[0:2] = 'ei'",
          body:
            "Count the first `k = 2` characters: `e` once, `i` once → `window = {e: 1, i: 1}`.\n\nThis is the only window we build from scratch; every later one reuses it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "i", "d", "b", "a", "o", "o", "o"],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "e", value: "1", state: "new" },
                { key: "i", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Compare: {e:1, i:1} ≠ {a:1, b:1}",
          body:
            "Dictionaries are equal only when they hold the same keys with the same counts. Here `e, i` are not `a, b`, so the window fails.\n\nSlide: the next window drops `e` and takes in `d`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "e", value: "1", state: "found" },
                { key: "i", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "equal?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "i = 2: add 'd', drop 'e'",
          body:
            "Two count updates: `window['d']` goes 0 → 1, and `window['e']` goes 1 → 0 - a zero entry is deleted so it no longer affects equality.\n\nNew window `s2[1:3] = 'id'` → `{i: 1, d: 1}`. Compare: not equal, slide again.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "i", "d", "b", "a", "o", "o", "o"],
              states: { 0: "out", 1: "visited", 2: "active" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "i", value: "1" },
                { key: "d", value: "1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "added", value: "d: 0 → 1" },
                { name: "dropped", value: "e: 1 → 0 (deleted)" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 3: add 'b', drop 'i'",
          body:
            "`window['b']` goes 0 → 1 and `window['i']` goes 1 → 0 (deleted). New window `s2[2:4] = 'db'` → `{d: 1, b: 1}`.\n\nOne letter of the pattern is present, but `d` is not in `need` - still not equal.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "i", "d", "b", "a", "o", "o", "o"],
              states: { 0: "out", 1: "out", 2: "visited", 3: "active" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "d", value: "1" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "added", value: "b: 0 → 1" },
                { name: "dropped", value: "i: 1 → 0 (deleted)" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 4: add 'a', drop 'd' → equal",
          body:
            "`window['a']` goes 0 → 1 and `window['d']` goes 1 → 0 (deleted). New window `s2[3:5] = 'ba'` → `{b: 1, a: 1}`.\n\nThis equals `need` exactly → return `true`. Every character entered and left the window once: O(n) updates total.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "i", "d", "b", "a", "o", "o", "o"],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found" },
              window: { from: 3, to: 4 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "b", value: "1", state: "found" },
                { key: "a", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "{b:1, a:1} == need" },
          ],
        },
      ],
    },
    {
      id: "debt-counter",
      name: "Debt counter",
      tagline: "Track how many needed letters are still missing; a letter with a positive count pays one unit of debt.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "counts = Counter(s1)",
        "missing = len(s1)                # characters still needed",
        "for i, ch in enumerate(s2):",
        "    if counts[ch] > 0: missing -= 1",
        "    counts[ch] -= 1",
        "    if missing == 0: return True",
        "    start = i + 1 - len(s1)       # left edge of the window",
        "    if start >= 0:",
        "        counts[s2[start]] += 1",
        "        if counts[s2[start]] > 0: missing += 1",
        "return False",
      ],
      code: `def check_inclusion(s1, s2):
    counts = Counter(s1)
    missing = len(s1)
    for i, ch in enumerate(s2):
        if counts[ch] > 0:
            missing -= 1
        counts[ch] -= 1
        if missing == 0:
            return True
        start = i + 1 - len(s1)
        if start >= 0:
            counts[s2[start]] += 1
            if counts[s2[start]] > 0:
                missing += 1
    return False`,
      steps: [
        {
          title: "counts holds the debt, missing its total",
          body:
            "`counts` starts as the pattern's letter counts: positive means *still needed*. `missing` is simply the number of characters still owed - initially `len(s1) = 2`.\n\nAs the window slides, entering letters pay debt down (count decreases) and leaving letters add it back.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "missing", value: "2" }] },
          ],
        },
        {
          title: "i = 0: 'e' is not owed",
          body:
            "`counts['e']` is 0 (absent), and the check is `> 0` - so `missing` stays 2. Then `counts['e']` drops to −1: a negative count means \"seen too often\".",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "i", "d", "b", "a", "o", "o", "o"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "e", value: "−1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "counts['e'] before", value: "0" },
                { name: "0 > 0?", value: "no", state: "muted" },
                { name: "missing", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 'e' leaves the window",
          body:
            "`'i'` is also extra (`counts['i'] = 0`), so `missing` stays. But now `start = 1 + 1 − 2 = 0 ≥ 0`, so the window's left edge must give back `s2[0] = 'e'`: `counts['e']` goes −1 + 1 = 0.\n\nIs it `> 0` now? No - so nothing is added to `missing`. The window is just `'i'`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "i", "d", "b", "a", "o", "o", "o"],
              states: { 0: "out", 1: "active" },
              window: { from: 1, to: 1 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "e", value: "0", state: "active" },
                { key: "i", value: "−1", state: "new" },
              ],
            },
            { kind: "calc", label: "counts['e']", left: "−1", op: "+", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "0 > 0?", value: "no", state: "muted" }, { name: "missing", value: "2" }] },
          ],
        },
        {
          title: "i = 2: 'd' is not owed, 'i' leaves",
          body:
            "`counts['d'] = 0` → `missing` stays 2, and `counts['d']` becomes −1. Then `start = 1`, so `'i'` leaves: `counts['i']` goes −1 + 1 = 0, still not positive.\n\nNo debt was paid by either move.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "i", "d", "b", "a", "o", "o", "o"],
              states: { 0: "out", 1: "out", 2: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "d", value: "−1", state: "new" },
                { key: "i", value: "0", state: "active" },
                { key: "e", value: "0", state: "muted" },
              ],
            },
            { kind: "calc", label: "counts['i']", left: "−1", op: "+", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "missing", value: "2" }] },
          ],
        },
        {
          title: "i = 3: 'b' is owed → missing 1",
          body:
            "`counts['b'] = 1 > 0`: `b` is one of the letters we still need, so pay one unit: `missing` goes 2 − 1 = 1, and `counts['b']` becomes 0.\n\nThen `'d'` leaves: −1 + 1 = 0, not positive → `missing` stays 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "i", "d", "b", "a", "o", "o", "o"],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "0", state: "found" },
                { key: "d", value: "0", state: "active" },
                { key: "i", value: "0", state: "muted" },
                { key: "e", value: "0", state: "muted" },
              ],
            },
            { kind: "calc", label: "missing", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 4: 'a' is owed → missing 0 → true",
          body:
            "`counts['a'] = 1 > 0` → `missing` goes 1 − 1 = 0. The window is `s2[3:5] = 'ba'`, which holds exactly the letters of `\"ab\"`.\n\n`missing == 0` means every needed character is present - return `true` before any removal. (For `s2 = \"eidboaoo\"` the loop would end and return `false`.)",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["e", "i", "d", "b", "a", "o", "o", "o"],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found" },
              window: { from: 3, to: 4 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0", state: "found" },
                { key: "b", value: "0", state: "found" },
              ],
            },
            { kind: "calc", label: "missing", left: "1", op: "−", right: "1", result: "0" },
            { kind: "answer", label: "return", value: "true", sub: "missing == 0" },
          ],
        },
      ],
    },
  ],
};
