import type { Lesson } from "../../lib/types";

/** Canonical LeetCode example. */
const S = ["0", "0", "1", "1", "0", "0", "1", "1"];

export const countBinarySubstrings: Lesson = {
  question: 696,
  statement:
    "Given a binary string `s`, count the substrings that have the same number of `0`s and `1`s, with all the `0`s and all the `1`s grouped consecutively. In other words, a substring is valid if it is `k` copies of one character followed by `k` copies of the other, for some `k ≥ 1`.",
  example: {
    input: 's = "00110011"',
    output: "6",
    explanation:
      'The valid substrings are "0011", "01", "1100", "10", "0011" and "01" - six in total.',
  },
  tags: ["Two Pointers", "String"],
  approaches: [
    {
      id: "check-every-substring",
      name: "Check every substring",
      tagline: "Enumerate all (i, j) slices and test each one for equal counts and one switch.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        sub = s[i..j]",
        '        zeros, ones = counts of "0" and "1" in sub',
        "        switches = neighbours that differ",
        "        if zeros == ones and switches == 1:",
        "            total += 1",
        "return total",
      ],
      code: `def count_binary_substrings(s):
    total = 0
    for i in range(len(s)):
        for j in range(i + 1, len(s)):
            sub = s[i:j + 1]
            zeros, ones = sub.count("0"), sub.count("1")
            switches = sum(sub[k] != sub[k + 1] for k in range(len(sub) - 1))
            if zeros == ones and switches == 1:
                total += 1
    return total`,
      steps: [
        {
          title: "Try every substring",
          body:
            "The most literal idea: every substring is defined by a start `i` and an end `j`, so just try them all and test each slice.\n\nA slice is valid when it has equal counts of both characters **and** exactly one switch between them - that second condition is what forces each character into a single block.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, caption: "s = \"00110011\"" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: '"00" → counts differ, reject',
          body:
            'First slice: i = 0, j = 1 gives "00". Counting: two zeros, zero ones.\n\nThe comparison `2 == 0` is false, so the substring is rejected before the switch check even matters.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active", 1: "compare" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "=", right: "0", result: "False", verdictText: "zeros ≠ ones → reject" },
          ],
        },
        {
          title: '"0011" is valid → total 1',
          body:
            'Next interesting slice: "0011". Now zeros = 2 and ones = 2, so the counts match.\n\nAnd the characters change exactly once (0 → 1), so it is a valid block pair. `total` becomes 1.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              window: { from: 0, to: 3 },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "=", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "switches", value: "1" }, { name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "The trap: 4 = 4 but 3 switches",
          body:
            'Take the whole string "00110011": zeros = 4, ones = 4 - the counts match! But the characters switch three times (00|11|00|11), so it is not two blocks, it is four.\n\n`switches == 1` rejects it. Counting alone would have said yes.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active", 7: "active" },
              window: { from: 0, to: 7 },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 7, tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "=", right: "4", result: "True", verdictText: "counts match…" },
            { kind: "calc", left: "switches", op: "=", right: "3", result: "reject", verdict: "too-big", verdictText: "more than one block boundary" },
          ],
        },
        {
          title: '"1100" → another accept: total 2',
          body:
            'i = 2, j = 5 gives "1100": ones = 2, zeros = 2, one switch. Accepted, `total` becomes 2.\n\nThe same pattern keeps repeating as the loops continue.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 2: "active", 3: "active", 4: "compare", 5: "compare" },
              window: { from: 2, to: 5 },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 5, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "All slices done → 6",
          body:
            'When both loops end, six slices passed: "0011", "01", "1100", "10", "0011" and "01".\n\nCorrect, but each slice recounts its characters, so the work is cubic in n.',
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            { kind: "answer", label: "return", value: "6", sub: '"0011", "01", "1100", "10", "0011", "01"' },
          ],
        },
      ],
    },
    {
      id: "expand-from-border",
      name: "Expand from each border",
      tagline: "Every valid substring is symmetric around a 0|1 border - grow outward while both sides match.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in 1..n-1:",
        "    if s[i-1] == s[i]: continue     # only a 0|1 border can center a valid substring",
        "    left, right = i-1, i",
        "    while left >= 0 and right < n and s[left] == s[i-1] and s[right] == s[i]:",
        "        total += 1",
        "        left -= 1; right += 1",
        "return total",
      ],
      code: `def count_binary_substrings(s):
    total = 0
    n = len(s)
    for i in range(1, n):
        if s[i - 1] == s[i]:
            continue
        left, right = i - 1, i
        while left >= 0 and right < n and s[left] == s[i - 1] and s[right] == s[i]:
            total += 1
            left -= 1
            right += 1
    return total`,
      steps: [
        {
          title: "A valid substring has one center border",
          body:
            "A valid substring is `k` copies of one character followed by `k` of the other - so its exact middle is a border where the character changes, and it grows symmetrically around it.\n\nInstead of testing every slice, visit every border and expand outward while each side keeps its own character. `total` starts at 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, caption: "borders are the gaps between cells" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 1: equal neighbours, skip",
          body:
            "The border at i = 1 sits between s[0] = '0' and s[1] = '0'. Both sides are the same character, so no valid substring can be centered here - `continue`.\n\nThe same happens at i = 3, 5 and 7.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "muted", 1: "muted" },
              pointers: [{ name: "i-1", index: 0 }, { name: "i", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "s[0] = '0'", op: "=", right: "s[1] = '0'", result: "True", verdictText: "not a border → skip" },
          ],
        },
        {
          title: "i = 2: expand into 2 valid substrings",
          body:
            "The border between s[1] = '0' and s[2] = '1' is a real one. First pair (1, 2): both match their side's character → \"01\" is valid, total 1.\n\nThen (0, 3): still '0' on the left and '1' on the right → \"0011\" is valid, total 2. Next is (-1, 4), out of bounds → stop.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              window: { from: 0, to: 3 },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 3, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "border", tone: "amber" }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 4: two more → total 4",
          body:
            "Border between s[3] = '1' and s[4] = '0': expand to (3, 4) → \"10\" valid, then (2, 5) → \"1100\" valid. The next pair (1, 6) fails: s[1] = '0' is not '1' anymore.\n\n`total` goes 2 → 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 2: "active", 3: "active", 4: "compare", 5: "compare", 1: "out", 6: "out" },
              window: { from: 2, to: 5 },
              pointers: [{ name: "left", index: 2 }, { name: "right", index: 5, tone: "mint" }],
              connectors: [{ from: 3, to: 4, label: "border", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 6: two more → total 6",
          body:
            "Last border: (5, 6) gives \"01\", (4, 7) gives \"0011\", and (3, 8) is out of bounds.\n\n`total` becomes 6 - the same answer, with no slicing and no sets.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 4: "active", 5: "active", 6: "compare", 7: "compare" },
              window: { from: 4, to: 7 },
              pointers: [{ name: "left", index: 4 }, { name: "right", index: 7, tone: "mint" }],
              connectors: [{ from: 5, to: 6, label: "border", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "Three real borders, two valid substrings each: `2 + 2 + 2 = 6`.\n\nThe worst case is still quadratic - on \"00001111\" one border expands n/2 times - but the next approach makes it linear.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            { kind: "answer", label: "return", value: "6", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "group-runs",
      name: "Group equal runs",
      tagline: "Compress the string into run lengths - each neighbouring pair contributes min(a, b).",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total, prev, curr = 0, 0, 1    # curr = current run, prev = run before it",
        "for i in 1..n-1:",
        "    if s[i] != s[i-1]:           # the run ended",
        "        total += min(prev, curr)",
        "        prev, curr = curr, 1",
        "    else:",
        "        curr += 1",
        "total += min(prev, curr)       # last pair of runs",
        "return total",
      ],
      code: `def count_binary_substrings(s):
    total, prev, curr = 0, 0, 1
    for i in range(1, len(s)):
        if s[i - 1] != s[i]:
            total += min(prev, curr)
            prev, curr = curr, 1
        else:
            curr += 1
    total += min(prev, curr)
    return total`,
      steps: [
        {
          title: "Runs are the whole structure",
          body:
            's = "00110011" is really four runs: "00" | "11" | "00" | "11", with lengths 2, 2, 2, 2. A valid substring takes k characters from one run and k from its neighbour - so each pair of runs contributes exactly `min(a, b)` substrings.\n\nTrack `prev` (the run before) and `curr` (the run being built): `prev = 0, curr = 1, total = 0`.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, pointers: [{ name: "curr", index: 0, tone: "mint" }] },
            { kind: "array", label: "run lengths", values: [2, 2, 2, 2], caption: "the answer will be 2 + 2 + 2 from the three neighbouring pairs" },
            { kind: "vars", items: [{ name: "prev", value: "0" }, { name: "curr", value: "1" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "First run grows to 2",
          body:
            "s[1] = '0' equals s[0], so the first run keeps growing: `curr += 1` makes it 2.\n\nNo min is computed yet - a run is only scored when it ends.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "curr", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "prev", value: "0" }, { name: "curr", value: "2", state: "active" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "First border: min(0, 2) = 0",
          body:
            "s[2] = '1' differs from s[1] = '0': the zeros run is finished at length 2. Compute the pair first: `min(prev, curr) = min(0, 2) = 0`.\n\nThat 0 is added to `total`, then the run rolls over: `prev = 2`, `curr = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active", 1: "active", 2: "compare" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "prev run", index: 1 }, { name: "curr run", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "min", right: "2", result: "0", verdictText: "no run on the left yet" },
            { kind: "vars", items: [{ name: "prev", value: "2", state: "new" }, { name: "curr", value: "1", state: "new" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "min(2, 2) = 2 → total 2",
          body:
            "The ones run grew to 2 at i = 3, and at i = 4 the character changes again. Compute `min(prev, curr) = min(2, 2) = 2` - that is exactly the two substrings \"10\" and \"1100\" - then add it.\n\nRoll over: `prev = 2`, `curr = 1`, `total = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 2: "active", 3: "active", 4: "compare" },
              window: { from: 2, to: 4 },
              pointers: [{ name: "prev run", index: 3 }, { name: "curr run", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "min", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "prev", value: "2" }, { name: "curr", value: "1", state: "new" }, { name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "min(2, 2) = 2 → total 4",
          body:
            "Same story at the next border: the second zeros run is length 2, so `min(2, 2) = 2` more substrings (\"01\" and \"0011\").\n\n`total` is now 4 and `prev` takes the zeros run.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 4: "active", 5: "active", 6: "compare" },
              window: { from: 4, to: 6 },
              pointers: [{ name: "prev run", index: 5 }, { name: "curr run", index: 6, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "min", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "prev", value: "2" }, { name: "curr", value: "1", state: "new" }, { name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Final pair: min(2, 2) = 2",
          body:
            "i = 7 grows the last ones run to 2, and the loop ends. The final pair was never scored inside the loop, so one more `min(prev, curr) = min(2, 2) = 2` is added after it.\n\n`2 + 2 + 2 = 6` - one pass, constant extra space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 4: "active", 5: "active", 6: "active", 7: "active" },
              window: { from: 4, to: 7 },
              pointers: [{ name: "prev run", index: 4 }, { name: "curr run", index: 7, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "min", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
