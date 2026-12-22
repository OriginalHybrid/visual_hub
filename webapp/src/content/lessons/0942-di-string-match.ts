import type { Lesson } from "../../lib/types";

export const diStringMatch: Lesson = {
  question: 942,
  statement:
    "A permutation string `s` contains only `'I'` (increase) and `'D'` (decrease). Return a permutation `perm` of the numbers `0..n`, where `n = s.length`, such that `perm[i] < perm[i+1]` when `s[i] == 'I'` and `perm[i] > perm[i+1]` when `s[i] == 'D'`. Any valid permutation is accepted.",
  example: {
    input: 's = "IDID"',
    output: "[0, 4, 1, 3, 2]",
    explanation: "0 < 4 > 1 < 3 > 2 matches I, D, I, D. Other valid answers exist, e.g. [0, 2, 1, 4, 3].",
  },
  tags: ["Array", "String", "Greedy", "Two Pointers"],
  approaches: [
    {
      id: "all-permutations",
      name: "Try every permutation",
      tagline: "Generate all orderings of 0..n and return the first one that follows the pattern.",
      time: "O((n+1)!)",
      space: "O(n)",
      pseudocode: [
        "for perm in permutations(0 .. n):",
        "    ok = True",
        "    for i in 0 .. n-1:",
        "        if s[i] == 'I' and perm[i] > perm[i+1]: ok = False",
        "        if s[i] == 'D' and perm[i] < perm[i+1]: ok = False",
        "    if ok: return perm",
        "return []                # no permutation matched",
      ],
      code: `from itertools import permutations

def di_string_match(s):
    n = len(s)
    for perm in permutations(range(n + 1)):
        ok = True
        for i in range(n):
            if s[i] == 'I' and perm[i] > perm[i + 1]:
                ok = False
            if s[i] == 'D' and perm[i] < perm[i + 1]:
                ok = False
        if ok:
            return list(perm)
    return []`,
      steps: [
        {
          title: "Enumerate permutations of 0..4",
          body:
            "The answer is some ordering of the five numbers `0..4`, so the most literal solution tries all of them. `permutations` yields candidates lexicographically, starting with `[0, 1, 2, 3, 4]`.\n\nFor `s = IDID` that is 5! = 120 candidates - each one is checked against the pattern.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["I", "D", "I", "D"] },
            {
              kind: "array",
              label: "first candidate",
              values: [0, 1, 2, 3, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "candidates", value: "120" },
              ],
            },
          ],
        },
        {
          title: "Check the I at i = 0: 0 < 1",
          body:
            "The inner loop only compares neighbours. At `i = 0`, `s[0] = I` demands `perm[0] < perm[1]`: compute `0 < 1` - true, so `ok` stays True and the check moves on.\n\nNothing is returned yet: one passing pair says nothing about the other three.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [0, 1, 2, 3, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True", verdict: "match", verdictText: "I satisfied" },
          ],
        },
        {
          title: "Check the D at i = 1: 1 > 2?",
          body:
            "Now `s[1] = D` demands `perm[1] > perm[2]`. Compute `1 > 2` - false, so `ok` becomes False and this candidate is thrown away immediately.\n\nEvery permutation that starts `[0, 1, ...]` dies on the very same comparison, so a whole block of candidates is useless.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "1 is not greater than 2 → reject",
            },
          ],
        },
        {
          title: "Next survivor: [0, 2, 1, 3, 4]",
          body:
            "Skipping the doomed `[0, 1, ...]` block, the next candidate worth checking is `[0, 2, 1, 3, 4]`: `0 < 2` ok, `2 > 1` ok, `1 < 3` ok - then the last pair must decrease: compute `3 > 4` - false. Rejected one pair from the finish line.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [0, 2, 1, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "3 is not greater than 4 → reject",
            },
          ],
        },
        {
          title: "Next candidate: check its last pair",
          body:
            "The next permutation is `[0, 2, 1, 4, 3]`. The first three pairs already hold - `0 < 2` (I), `2 > 1` (D), `1 < 4` (I) - and the last pair must decrease: compute `4 > 3` - true. Every pair passed.\n\nNote the order: each comparison is computed first, and only its result decides whether `ok` survives.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [0, 2, 1, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "4", op: ">", right: "3", result: "True", verdict: "match", verdictText: "D satisfied" },
          ],
        },
        {
          title: "All pairs hold → return [0, 2, 1, 4, 3]",
          body:
            "`ok` stays True for the whole inner loop, so the function returns the first valid permutation it met. Any valid permutation is accepted - the two-pointer approach at the end returns the different, also valid, `[0, 4, 1, 3, 2]`.",
          pseudoLine: 6,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Factorial cost",
            text: "A pattern of length n has (n+1)! candidates. n = 10 already means about 40 million permutations, so this only works for tiny inputs.",
          },
          visual: [
            {
              kind: "array",
              label: "first valid candidate",
              values: [0, 2, 1, 4, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "0 < 2 > 1 < 4 > 3",
            },
            { kind: "answer", label: "return", value: "[0, 2, 1, 4, 3]", sub: "the first permutation that matches I D I D" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers lo/hi",
      tagline: "Keep the unused numbers in a pool and take from the end the current character needs.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "low, high = 0, n",
        "for ch in s:",
        "    if ch == 'I':",
        "        result.append(low); low += 1",
        "    else:",
        "        result.append(high); high -= 1",
        "result.append(low)          # one number remains",
        "return result",
      ],
      code: `def di_string_match(s):
    result = []
    low, high = 0, len(s)
    for ch in s:
        if ch == 'I':
            result.append(low)
            low += 1
        else:
            result.append(high)
            high -= 1
    result.append(low)
    return result`,
      steps: [
        {
          title: "The pool of unused numbers: 0..4",
          body:
            "All five numbers must be used exactly once, so keep them in one pool and remember its two ends: `low = 0` and `high = 4`.\n\nEach character will take a number from one of the ends - `I` needs the next number to be bigger, `D` needs it smaller.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["I", "D", "I", "D"] },
            {
              kind: "array",
              label: "unused pool",
              values: [0, 1, 2, 3, 4],
              pointers: [{ name: "low", index: 0 }, { name: "high", index: 4, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: "0" },
                { name: "high", value: "4" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "I → take low = 0",
          body:
            "Read the first character: `I` means `perm[0] < perm[1]`. The pool ends are `low = 0` and `high = 4`.\n\nTaking `high = 4` here would be a trap: nothing left can be bigger than 4. Taking `low = 0` is always safe for `I` - every remaining number is larger. Append 0 and move `low` to 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "unused pool",
              values: [0, 1, 2, 3, 4],
              states: { 0: "out" },
              pointers: [{ name: "low", index: 1 }, { name: "high", index: 4, tone: "mint" }],
            },
            { kind: "array", label: "result", values: [0], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "low", value: "1" },
                { name: "high", value: "4" },
              ],
            },
          ],
        },
        {
          title: "D → take high = 4",
          body:
            "Next character: `D` means `perm[1] > perm[2]`. The pool is `1..4`, so `low = 1` and `high = 4`.\n\nMirror logic: taking `low = 1` would leave nothing smaller for the next slot. Take `high = 4` - everything remaining is smaller. Append 4 and move `high` to 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "unused pool",
              values: [0, 1, 2, 3, 4],
              states: { 0: "out", 4: "out" },
              pointers: [{ name: "low", index: 1 }, { name: "high", index: 3, tone: "mint" }],
            },
            { kind: "array", label: "result", values: [0, 4], states: { 0: "found", 1: "found" } },
            {
              kind: "vars",
              items: [
                { name: "low", value: "1" },
                { name: "high", value: "3" },
              ],
            },
          ],
        },
        {
          title: "I → take low = 1",
          body:
            "Third character `I`: pool `1..3` with `low = 1`, `high = 3`. Same rule as before - `I` takes the smaller end, because whatever comes next is guaranteed to be larger.\n\nAppend 1, `low` becomes 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "unused pool",
              values: [0, 1, 2, 3, 4],
              states: { 0: "out", 1: "out", 4: "out" },
              pointers: [{ name: "low", index: 2 }, { name: "high", index: 3, tone: "mint" }],
            },
            { kind: "array", label: "result", values: [0, 4, 1], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "vars",
              items: [
                { name: "low", value: "2" },
                { name: "high", value: "3" },
              ],
            },
          ],
        },
        {
          title: "D → take high = 3",
          body:
            "Fourth character `D`: pool `2..3`, ends `low = 2` and `high = 3`. `D` takes the larger end - the next number is guaranteed to be smaller.\n\nAppend 3, `high` becomes 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "unused pool",
              values: [0, 1, 2, 3, 4],
              states: { 0: "out", 1: "out", 3: "out", 4: "out" },
              pointers: [{ name: "low", index: 2 }, { name: "high", index: 2, tone: "mint" }],
            },
            { kind: "array", label: "result", values: [0, 4, 1, 3], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            {
              kind: "vars",
              items: [
                { name: "low", value: "2" },
                { name: "high", value: "2" },
              ],
            },
          ],
        },
        {
          title: "One number left: append 2",
          body:
            "The pool holds a single number, `2`, and `low == high == 2`. Append it - no character constrains the last slot.\n\nFinal check: `0 < 4 > 1 < 3 > 2` matches `I D I D` ✓. Every number was placed once, and each step was O(1) work.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 4, 1, 3, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "0 < 4 > 1 < 3 > 2",
            },
            { kind: "answer", label: "return", value: "[0, 4, 1, 3, 2]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
