import type { Lesson } from "../../lib/types";

export const minSwapsToMakeBinaryStringAlternating: Lesson = {
  question: 1864,
  statement:
    "You are given a binary string `s`. A swap exchanges the characters at any two positions. Return the minimum number of swaps needed to make `s` alternating - every pair of adjacent characters different - or `-1` if it cannot be done.",
  example: {
    input: 's = "111000"',
    output: "1",
    explanation: 'Swap s[1] with s[4]: 111000 → 101010, which alternates.',
  },
  tags: ["String", "Greedy"],
  approaches: [
    {
      id: "pair-mismatches",
      name: "Pair up mismatches",
      tagline: "Build both alternating targets, collect the cells holding the wrong character, and pair each extra 1 with an extra 0.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "flip = {'0': '1', '1': '0'}",
        "best = -1",
        "for start in ('0', '1'):",
        "    pattern = alternating string starting at start",
        "    extra_ones = [i where s[i]=='1' and pattern[i]=='0']",
        "    extra_zeros = [i where s[i]=='0' and pattern[i]=='1']",
        "    if len(extra_ones) == len(extra_zeros):",
        "        swaps = len(extra_ones)",
        "        if best == -1 or swaps < best: best = swaps",
        "return best",
      ],
      code: `def min_swaps(s):
    flip = {"0": "1", "1": "0"}
    best = -1
    for start in ("0", "1"):
        pattern = "".join(start if i % 2 == 0 else flip[start] for i in range(len(s)))
        extra_ones = [i for i in range(len(s)) if s[i] == "1" and pattern[i] == "0"]
        extra_zeros = [i for i in range(len(s)) if s[i] == "0" and pattern[i] == "1"]
        if len(extra_ones) == len(extra_zeros):
            swaps = len(extra_ones)
            if best == -1 or swaps < best:
                best = swaps
    return best`,
      steps: [
        {
          title: "Two possible targets",
          body:
            "An alternating string of length 6 is completely determined by its first character: starting with 0 gives `010101`, starting with 1 gives `101010`.\n\nSo try both targets and keep the cheapest one. `s = 111000` is shown in full.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              caption: "3 ones followed by 3 zeros",
            },
          ],
        },
        {
          title: "start = '0' → pattern 010101",
          body:
            "The first target puts 0 on every even index and 1 on every odd index. Compare it cell by cell with `s`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["0", "1", "0", "1", "0", "1"],
              caption: "target: 010101",
            },
          ],
        },
        {
          title: "Extra ones: [0, 2]",
          body:
            "A cell is an **extra 1** when `s` has 1 but the pattern wants 0. That happens at indices 0 and 2 - both hold a 1 that must move somewhere.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 0: "compare", 2: "compare" },
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["0", "1", "0", "1", "0", "1"],
              states: { 0: "active", 2: "active" },
            },
            { kind: "vars", items: [{ name: "extra_ones", value: "[0, 2]" }] },
          ],
        },
        {
          title: "Extra zeros: [3, 5]",
          body:
            "Symmetrically, an **extra 0** is a cell where `s` has 0 but the pattern wants 1: indices 3 and 5.\n\nEach swap should exchange one extra 1 with one extra 0 - that fixes two cells at once.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 3: "active", 5: "active" },
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["0", "1", "0", "1", "0", "1"],
              states: { 3: "compare", 5: "compare" },
            },
            { kind: "vars", items: [{ name: "extra_zeros", value: "[3, 5]" }] },
          ],
        },
        {
          title: "2 extras each → 2 swaps",
          body:
            "The lengths match (2 = 2), so the target is reachable. Pair them - swap 0 with 3 and 2 with 5 - and the pattern is complete after exactly 2 swaps.\n\n`best` becomes 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 0: "compare", 2: "compare", 3: "active", 5: "active" },
              connectors: [
                { from: 0, to: 3, label: "swap", tone: "amber" },
                { from: 2, to: 5, label: "swap", tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "extra_ones", value: "2" },
                { name: "extra_zeros", value: "2" },
                { name: "best", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "start = '1' → pattern 101010",
          body: "Now the opposite target: 1 on even indices, 0 on odd indices. Compare again from the start.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["1", "0", "1", "0", "1", "0"],
              caption: "target: 101010",
            },
          ],
        },
        {
          title: "Extra ones [1], extra zeros [4]",
          body:
            "Only index 1 has a 1 where the pattern wants 0, and only index 4 has a 0 where the pattern wants 1.\n\nOne pair - so a single swap is enough.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 1: "compare", 4: "active" },
              connectors: [{ from: 1, to: 4, label: "swap", tone: "mint" }],
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["1", "0", "1", "0", "1", "0"],
              states: { 1: "active", 4: "compare" },
            },
          ],
        },
        {
          title: "1 pair → 1 swap",
          body:
            "`swaps = len(extra_ones) = 1`. This target needs a single swap, so it beats the previous 2 and `best` drops to 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start", value: "'1'" },
                { name: "swaps", value: "1", state: "new" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "best = min(2, 1) = 1",
          body:
            "After both targets, the smallest swap count wins: `min(2, 1) = 1`.\n\nConcretely, swapping `s[1]` and `s[4]` turns `111000` into `101010`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "after the swap",
              chars: true,
              values: ["1", "0", "1", "0", "1", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: "101010 - alternating",
            },
            { kind: "calc", left: "2", op: "vs", right: "1", result: "1", verdict: "match", verdictText: "min" },
          ],
        },
        {
          title: "Return 1",
          body:
            "Every target was evaluated by pairing its mismatches, and the cheapest one is returned. Note `1110` would return -1: its counts can never match any alternating target.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "one swap: s[1] ↔ s[4]" }],
        },
      ],
    },
    {
      id: "count-mismatches",
      name: "Count mismatches",
      tagline: "No indices needed: a pattern needs mismatch / 2 swaps, and an odd mismatch count means that pattern is impossible.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "flip = {'0': '1', '1': '0'}",
        "zeros, ones = s.count('0'), s.count('1')",
        "if abs(zeros - ones) > 1: return -1",
        "best = infinity",
        "for start in ('0', '1'):",
        "    mismatch = 0",
        "    for i, ch in enumerate(s):",
        "        want = start if i is even else flip[start]",
        "        if ch != want: mismatch += 1",
        "    if mismatch is even:",
        "        best = min(best, mismatch // 2)",
        "return best if best < infinity else -1",
      ],
      code: `def min_swaps(s):
    n = len(s)
    flip = {"0": "1", "1": "0"}
    zeros, ones = s.count("0"), s.count("1")
    if abs(zeros - ones) > 1:
        return -1
    best = n + 1
    for start in ("0", "1"):
        mismatch = 0
        for i, ch in enumerate(s):
            want = start if i % 2 == 0 else flip[start]
            if ch != want:
                mismatch += 1
        if mismatch % 2 == 0:
            best = min(best, mismatch // 2)
    return best if best <= n else -1`,
      steps: [
        {
          title: "Count: 3 zeros, 3 ones",
          body:
            "An alternating string of length n uses exactly `ceil(n/2)` of one character and `floor(n/2)` of the other. If `s` is further away than that, no pattern can ever match it.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "3" },
                { name: "ones", value: "3" },
              ],
            },
          ],
        },
        {
          title: "|3 − 3| = 0 ≤ 1 → possible",
          body:
            "The counts differ by at most one, so some alternating arrangement exists. Compute the difference first - only then do we start counting mismatches.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "3",
              result: "0",
              verdictText: "0 ≤ 1 → continue",
            },
          ],
        },
        {
          title: "start '0': compare with 010101",
          body:
            "First target: 0 at even indices, 1 at odd ones. Walk the string and line the two up index by index.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
            },
            {
              kind: "array",
              label: "want",
              chars: true,
              values: ["0", "1", "0", "1", "0", "1"],
            },
          ],
        },
        {
          title: "4 mismatches",
          body:
            "Count the cells where `ch != want`: indices 0, 2, 3 and 5 - four in total.\n\nEvery mismatch is a cell holding the wrong character.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 0: "compare", 2: "compare", 3: "active", 5: "active" },
            },
            {
              kind: "array",
              label: "want",
              chars: true,
              values: ["0", "1", "0", "1", "0", "1"],
              states: { 0: "active", 2: "active", 3: "compare", 5: "compare" },
            },
            { kind: "vars", items: [{ name: "mismatch", value: "4", state: "new" }] },
          ],
        },
        {
          title: "4 is even → 4 // 2 = 2 swaps",
          body:
            "Mismatches come in pairs: one cell has an extra 1, another has an extra 0, and one swap fixes both. So the cost is `mismatch // 2 = 2`.\n\nAn odd count would mean the two kinds cannot be paired - that pattern is impossible.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "4", op: "//", right: "2", result: "2", verdictText: "even → candidate 2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "start '1': compare with 101010",
          body: "Second target: the opposite parity. Compare once more with the same string.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
            },
            {
              kind: "array",
              label: "want",
              chars: true,
              values: ["1", "0", "1", "0", "1", "0"],
            },
          ],
        },
        {
          title: "2 mismatches → 1 swap",
          body:
            "Only indices 1 and 4 differ this time. `2` is even, so `2 // 2 = 1` swap - better than 2, and `best` becomes 1.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 1: "compare", 4: "compare" },
            },
            {
              kind: "array",
              label: "want",
              chars: true,
              values: ["1", "0", "1", "0", "1", "0"],
              states: { 1: "active", 4: "active" },
            },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1", verdictText: "even → 1 swap" },
          ],
        },
        {
          title: "best = min(2, 1) = 1",
          body:
            "Both patterns were scored, so the answer is the smaller candidate: 1.\n\nThe whole scan is O(n) with O(1) extra memory - no pattern strings are ever built.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start '0'", value: "2 swaps" },
                { name: "start '1'", value: "1 swap" },
                { name: "answer", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "min over both patterns" },
          ],
        },
        {
          title: "Why 1110 gives -1",
          body:
            "Counts: one 0 and three 1s. `|1 − 3| = 2 > 1`, so the guard returns -1 immediately - no arrangement of three 1s and one 0 can alternate without two equal neighbours.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0"],
            },
            { kind: "calc", left: "1", op: "−", right: "3", result: "−2", verdictText: "|−2| = 2 > 1 → return -1" },
          ],
        },
      ],
    },
    {
      id: "parity-counts",
      name: "Parity counts, one pass",
      tagline: "Count ones on even and odd indices once, then read both targets' mismatch counts straight off the counts.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "ones = s.count('1'); zeros = len(s) - ones",
        "if abs(ones - zeros) > 1: return -1",
        "even_slots, odd_slots = ceil(n/2), floor(n/2)",
        "ones_even = count of '1' at even indices",
        "ones_odd = ones - ones_even",
        "zeros_even = even_slots - ones_even",
        "zeros_odd = odd_slots - ones_odd",
        "start_one = zeros_even + ones_odd     # target 1010...",
        "start_zero = ones_even + zeros_odd    # target 0101...",
        "best = min even mismatch of the two",
        "return best // 2",
      ],
      code: `def min_swaps(s):
    n = len(s)
    ones = s.count("1")
    if abs(ones - (n - ones)) > 1:
        return -1
    even_slots, odd_slots = (n + 1) // 2, n // 2
    ones_even = sum(ch == "1" for i, ch in enumerate(s) if i % 2 == 0)
    ones_odd = ones - ones_even
    zeros_even = even_slots - ones_even
    zeros_odd = odd_slots - ones_odd
    start_one = zeros_even + ones_odd
    start_zero = ones_even + zeros_odd
    best = min(m for m in (start_one, start_zero) if m % 2 == 0)
    return best // 2`,
      steps: [
        {
          title: "n = 6, ones = 3",
          body:
            "Count the ones once: 3, so there are 6 − 3 = 3 zeros. The guard `|3 − 3| = 0 ≤ 1` passes.\n\nFrom here everything is derived from index parities.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "calc", left: "3", op: "−", right: "3", result: "0", verdictText: "0 ≤ 1 → continue" },
          ],
        },
        {
          title: "Slots: 3 even, 3 odd",
          body:
            "Indices 0, 2, 4 are even - there are `ceil(n/2) = 3` of them. Indices 1, 3, 5 are odd - `floor(n/2) = 3`.\n\nWhichever character a target puts first, it occupies all the even slots; the other occupies the odd ones.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s · even slots highlighted",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 0: "active", 2: "active", 4: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "even: 0, 2, 4 · odd: 1, 3, 5",
            },
            {
              kind: "vars",
              items: [
                { name: "even_slots", value: "3" },
                { name: "odd_slots", value: "3" },
              ],
            },
          ],
        },
        {
          title: "ones_even = 2",
          body:
            "Walk the even indices only: `s[0] = 1`, `s[2] = 1`, `s[4] = 0` - two ones.\n\nThis one number is enough to describe the whole string.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 0: "found", 2: "found", 4: "muted" },
              caption: "ones at even indices: 0 and 2",
            },
            { kind: "vars", items: [{ name: "ones_even", value: "2", state: "new" }] },
          ],
        },
        {
          title: "ones_odd = 3 − 2 = 1",
          body:
            "Odd-index ones are whatever is left: `ones − ones_even = 3 − 2 = 1` (it sits at index 1).\n\nNo second scan needed.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 1: "found" },
              caption: "the single odd-index one",
            },
          ],
        },
        {
          title: "zeros_even = 3 − 2 = 1",
          body:
            "Every even slot holds either a one or a zero: `zeros_even = even_slots − ones_even = 3 − 2 = 1`.\n\nThat zero sits at index 4.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 4: "active" },
              caption: "the zero at an even index",
            },
          ],
        },
        {
          title: "zeros_odd = 3 − 1 = 2",
          body: "The same subtraction for odd slots: `3 − 1 = 2` (indices 3 and 5).",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 3: "active", 5: "active" },
              caption: "two zeros at odd indices",
            },
          ],
        },
        {
          title: "Target 1010...: 1 + 1 = 2 → 1 swap",
          body:
            "If index 0 must be 1, the target has ones on even slots and zeros on odd ones. Mismatches are the zeros stuck on even slots plus the ones stuck on odd slots: `zeros_even + ones_odd = 1 + 1 = 2`.\n\nTwo mismatches pair up into 1 swap.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 1: "compare", 4: "compare" },
            },
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["1", "0", "1", "0", "1", "0"],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "2 mismatches → 1 swap" },
          ],
        },
        {
          title: "Target 0101...: 2 + 2 = 4 → 2 swaps",
          body:
            "The other target swaps the roles: mismatches are the ones on even slots plus the zeros on odd slots: `ones_even + zeros_odd = 2 + 2 = 4`.\n\nThat needs 2 swaps.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 0: "compare", 2: "compare", 3: "compare", 5: "compare" },
            },
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["0", "1", "0", "1", "0", "1"],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdictText: "4 mismatches → 2 swaps" },
          ],
        },
        {
          title: "Pick the even minimum: min(2, 4) = 2",
          body:
            "Both counts are even here, so both targets are usable and the smaller mismatch count wins: 2.\n\n(When n is odd the two counts have different parity, and the filter keeps only the reachable one.)",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start_one", value: "2" },
                { name: "start_zero", value: "4" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "2 // 2 = 1",
          body:
            "Each swap repairs two mismatches, so divide by two: `2 // 2 = 1`.\n\nOne pass of counting plus constant arithmetic - O(n) time, O(1) space.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "2", op: "//", right: "2", result: "1", verdict: "match" },
            { kind: "answer", label: "return", value: "1", sub: "best mismatches = 2 → 1 swap" },
          ],
        },
      ],
    },
  ],
};
