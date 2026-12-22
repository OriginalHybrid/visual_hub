import type { Lesson } from "../../lib/types";

export const findArrayGivenSubsetSums: Lesson = {
  question: 1982,
  statement:
    "You are given an integer `n` and an array `sums` of length `2^n` that contains every subset sum of an unknown array `arr` of `n` integers, in arbitrary order. Return any array whose subset sums match `sums` exactly. The empty subset sums to 0.",
  example: {
    input: "n = 3, sums = [-3,-2,-1,0,0,1,2,3]",
    output: "[1, 2, -3]",
    explanation:
      "The subset sums of [1, 2, -3] are 0, 1, 2, 3, -3, -2, -1, 0 - exactly the given multiset. Any valid answer is accepted.",
  },
  tags: ["Array", "Divide and Conquer", "Counting"],
  approaches: [
    {
      id: "counter-halving",
      name: "Counter halving",
      tagline: "Peel one number at a time: pair every sum with sum + d and keep one value per pair.",
      time: "O(n · 2^n)",
      space: "O(2^n)",
      pseudocode: [
        "sums.sort()",
        "if n == 1: return [sums[0] + sums[1]]",
        "d = sums[1] - sums[0]",
        "cnt = Counter(sums); half = []",
        "for s in sums:",
        "    if cnt[s] == 0: continue",
        "    cnt[s] -= 1; cnt[s + d] -= 1",
        "    half.append(s)",
        "if 0 in half:",
        "    return [d] + recover(n - 1, half)",
        "return [-d] + recover(n - 1, [s + d for s in half])",
      ],
      code: `from collections import Counter

def recover_array(n, sums):
    sums = sorted(sums)
    if n == 1:
        return [sums[0] + sums[1]]
    d = sums[1] - sums[0]
    cnt, half = Counter(sums), []
    for s in sums:
        if cnt[s] == 0:
            continue
        cnt[s] -= 1
        cnt[s + d] -= 1
        half.append(s)
    if 0 in half:
        return [d] + recover_array(n - 1, half)
    return [-d] + recover_array(n - 1, [s + d for s in half])`,
      steps: [
        {
          title: "Sort all 8 sums",
          body:
            "`n = 3` means the unknown array has 3 numbers, so there are `2^3 = 8` subset sums. The empty subset always contributes 0, so 0 is guaranteed to appear in `sums`.\n\nSorting lines up duplicates and puts the smallest sums first - the gap between the first two is the key to the whole method.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sums (sorted)",
              values: [-3, -2, -1, 0, 0, 1, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "s0", index: 0 },
                { name: "s1", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "len(sums)", value: "8" },
              ],
            },
          ],
        },
        {
          title: "d = 1, the smallest element size",
          body:
            "The smallest sum is the total of all negative numbers. The next sum adds the element with the smallest absolute value, so `d = sums[1] - sums[0] = 1`.\n\nThe answer therefore contains either `+1` or `-1`, and every sum has a partner exactly `d` away.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sums (sorted)",
              values: [-3, -2, -1, 0, 0, 1, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "s0", index: 0 },
                { name: "s1", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "d = sums[1] − sums[0]",
              left: "-2",
              op: "−",
              right: "(-3)",
              result: "1",
            },
          ],
        },
        {
          title: "Pair each s with s + 1",
          body:
            "Every subset either includes the mystery number or not, so the 8 sums split into 4 pairs that differ by `d = 1`: `(-3, -2)`, `(-1, 0)`, `(0, 1)`, `(2, 3)`.\n\nThe arcs show the pairs; every value is used exactly once.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sums",
              values: [-3, -2, -1, 0, 0, 1, 2, 3],
              connectors: [
                { from: 0, to: 1, tone: "accent" },
                { from: 2, to: 3, tone: "accent" },
                { from: 4, to: 5, tone: "accent" },
                { from: 6, to: 7, tone: "accent" },
              ],
              caption: "each arc joins a pair that differs by d = 1",
            },
          ],
        },
        {
          title: "Keep the smaller half",
          body:
            "Cancel one copy of each pair and keep the smaller value: `half = [-3, -1, 0, 2]`. That is `2^2 = 4` values - the right size for the remaining 2 numbers.\n\nIf the peeled number is `+1`, this half already is their subset sums. If it is `-1`, the true sums are this half shifted by `+1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "half",
              values: [-3, -1, 0, 2],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "one value from each pair, always the smaller one",
            },
            {
              kind: "vars",
              items: [
                { name: "len(half)", value: "4 = 2^2" },
                { name: "peel?", value: "+1 or −1" },
              ],
            },
          ],
        },
        {
          title: "0 is present → choose +1",
          body:
            "The remaining numbers always have the empty subset, so their sums must contain 0 - and 0 is in the half. The half is therefore the true set and the peeled number is `+1`.\n\nHad 0 been missing, the half would be shifted by `d` and we would pick `-1` instead, shifting the half back by `+1`.",
          pseudoLine: 9,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Why one check is enough",
            text: "When 0 sits in both halves, both signs lead to a valid answer; then either choice is fine.",
          },
          visual: [
            {
              kind: "array",
              label: "half",
              values: [-3, -1, 0, 2],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "0 in half", value: "yes", state: "found" },
                { name: "peel", value: "+1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Recurse: n = 2, d = 2",
          body:
            "The same procedure runs on `[-3, -1, 0, 2]` with `n = 2`. The two smallest differ by `-1 - (-3) = 2`, so the next number is `+2` or `-2`.\n\nPairing gives `(-3, -1)` and `(0, 2)`, so the new half is `[-3, 0]`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "recover", args: "n=2, [-3,-1,0,2]", state: "active" },
                { name: "recover", args: "n=3 → peeled +1", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "sums",
              values: [-3, -1, 0, 2],
              pointers: [
                { name: "s0", index: 0 },
                { name: "s1", index: 1, tone: "mint" },
              ],
              connectors: [
                { from: 0, to: 1, tone: "accent" },
                { from: 2, to: 3, tone: "accent" },
              ],
            },
            {
              kind: "calc",
              label: "d = sums[1] − sums[0]",
              left: "-1",
              op: "−",
              right: "(-3)",
              result: "2",
            },
          ],
        },
        {
          title: "0 again in the half → +2",
          body:
            "`[-3, 0]` contains 0, so the half is the true remaining set and the peeled number is `+2`.\n\nOnly `n = 1` is left, with `sums = [-3, 0]`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "half",
              values: [-3, 0],
              states: { 0: "muted", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "0 in half", value: "yes", state: "found" },
                { name: "peel", value: "+2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Base case: one number left",
          body:
            "With `n = 1` the two sums are just `0` and the single number, so the number is their sum: `-3 + 0 = -3`.\n\nThat closes the recursion - every level peeled exactly one value.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sums",
              values: [-3, 0],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "sums[0]", index: 0 },
                { name: "sums[1]", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-3", op: "+", right: "0", result: "-3" },
          ],
        },
        {
          title: "Unwind: [1, 2, -3]",
          body:
            "Collect the peeled values from the outermost call inward: `+1`, then `+2`, then `-3` at the bottom.\n\nCheck: the subset sums of `[1, 2, -3]` are exactly the 8 given values, so this is a valid answer.",
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1, 2, -3]",
              sub: "any valid order or sign combination is accepted",
            },
          ],
        },
      ],
    },
    {
      id: "in-place-two-pointers",
      name: "In-place two pointers",
      tagline: "Same halving, but the kept half is written back into the sorted array - no Counter, O(1) extra space.",
      time: "O(n · 2^n)",
      space: "O(1) extra",
      pseudocode: [
        "sums.sort()",
        "result, shift, length = [], 0, len(sums)",
        "repeat n times:",
        "    d = sums[0] - sums[1]        # d <= 0",
        "    has_zero, j, k = False, 0, 0",
        "    for i in 0..length-1:",
        "        if k < j and sums[k] == sums[i]: k += 1",
        "        else:",
        "            if shift == sums[i] - d: has_zero = True",
        "            sums[j] = sums[i] - d; j += 1",
        "    if has_zero: result.append(d)",
        "    else: result.append(-d); shift -= d",
        "    length //= 2",
        "return result",
      ],
      code: `def recover_array(n, sums):
    sums.sort()
    result, shift, length = [], 0, len(sums)
    for _ in range(n):
        d = sums[0] - sums[1]
        has_zero, j, k = False, 0, 0
        for i in range(length):
            if k < j and sums[k] == sums[i]:
                k += 1
            else:
                if shift == sums[i] - d:
                    has_zero = True
                sums[j] = sums[i] - d
                j += 1
        if has_zero:
            result.append(d)
        else:
            result.append(-d)
            shift -= d
        length //= 2
    return result`,
      steps: [
        {
          title: "Sort, then reuse the array",
          body:
            "Same sorted input, but now there is no dictionary and no helper list: the array is overwritten in place.\n\nThree pointers drive the pass: `i` reads, `j` writes the kept half, and `k` chases values that were already written.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sums",
              values: [-3, -2, -1, 0, 0, 1, 2, 3],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "8" },
                { name: "shift", value: "0" },
                { name: "j", value: "0" },
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "d = −1 means pairs differ by 1",
          body:
            "`d = sums[0] - sums[1] = -1`. It is negative on purpose: the kept value is written as `s - d = s + 1`, the larger member of each pair.\n\nThe magnitude `|d| = 1` is the smallest element size; the sign is decided later by `has_zero`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sums",
              values: [-3, -2, -1, 0, 0, 1, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "s0", index: 0 },
                { name: "s1", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-3", op: "−", right: "(-2)", result: "-1" },
          ],
        },
        {
          title: "i = 0: write −3 + 1 = −2",
          body:
            "At `i = 0` nothing has been written yet (`k == j == 0`), so `-3` opens a fresh pair. Its partner is `-3 - d = -2`: write that at `j = 0` and advance `j`.\n\nFrom now on the front of the array holds the kept half.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "read (i)",
              values: [-3, -2, -1, 0, 0, 1, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "written half",
              values: [-2],
              states: { 0: "found" },
            },
            { kind: "calc", left: "-3", op: "−", right: "(-1)", result: "-2" },
          ],
        },
        {
          title: "i = 1: −2 was already paired",
          body:
            "`sums[1]` is `-2`, exactly the value just written at `k = 0`. It is the partner of `-3`, not a new pair opener - skip it and advance `k`.\n\nThis check `sums[k] == sums[i]` is what replaces the Counter.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "read (i)",
              values: [-3, -2, -1, 0, 0, 1, 2, 3],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "written half",
              values: [-2],
              states: { 0: "found" },
              pointers: [{ name: "k", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k < j", value: "true" },
                { name: "sums[k] == sums[i]", value: "true → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2: target 0 equals shift → has_zero",
          body:
            "`k` has caught up with `j`, so `-1` opens a new pair. Compute the kept value: `-1 - (-1) = 0`.\n\nBefore writing it, compare with `shift = 0` - they match, so set `has_zero = True`. That flag records that the true remaining set contains 0.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "read (i)",
              values: [-3, -2, -1, 0, 0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "written half",
              values: [-2, 0],
              states: { 0: "muted", 1: "found" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "-1",
              op: "−",
              right: "(-1)",
              result: "0",
              verdict: "match",
              verdictText: "equals shift 0 → has_zero = True",
            },
          ],
        },
        {
          title: "Finish the pass: kept = [−2, 0, 1, 3]",
          body:
            "Continue reading: `0` is skipped as the partner of the written 0, then `0` writes `1`, `1` is skipped, `2` writes `3`, and `3` is skipped.\n\nAt the end `j = 4`: the first half of the array is the kept half.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sums after the pass",
              values: [-2, 0, 1, 3, 0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
              caption: "positions 0..3 were overwritten; 4..7 are leftovers",
            },
          ],
        },
        {
          title: "has_zero → peel d = −1",
          body:
            "`has_zero` is true, so the kept half is already the true remaining sums and the peeled number is `d = -1`.\n\nRecord it, keep `shift = 0`, and shrink `length` to 4.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "has_zero", value: "true", state: "found" },
                { name: "element", value: "d = −1", state: "new" },
                { name: "result", value: "[−1]" },
                { name: "shift", value: "0" },
                { name: "length", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Level 2: d = −2, target 0 → has_zero",
          body:
            "On `[-2, 0, 1, 3]`: `d = -2 - 0 = -2`. Pairing `(-2, 0)` and `(1, 3)` writes the larger members `[0, 3]`.\n\nThe first written value is 0, which equals `shift = 0`, so `has_zero` becomes true again.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "level 2",
              values: [-2, 0, 1, 3],
              connectors: [
                { from: 0, to: 1, tone: "accent" },
                { from: 2, to: 3, tone: "accent" },
              ],
              caption: "kept half after the pass: [0, 3]",
            },
            {
              kind: "calc",
              label: "d = sums[0] − sums[1]",
              left: "-2",
              op: "−",
              right: "0",
              result: "-2",
            },
            {
              kind: "vars",
              items: [
                { name: "has_zero", value: "true (0 == shift)", state: "found" },
                { name: "shift", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Peel −2: result = [−1, −2]",
          body:
            "The kept half contains 0, so append `d = -2` and leave `shift` alone.\n\n`length` drops to 2 and only `[0, 3]` remains to process.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "kept half",
              values: [0, 3],
              states: { 0: "found", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[−1, −2]" },
                { name: "shift", value: "0" },
                { name: "length", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Level 3: d = −3, target 3 ≠ shift 0",
          body:
            "On `[0, 3]`: `d = 0 - 3 = -3`. The pair is `(0, 3)` and the kept half is `[3]`.\n\nThis time the written value 3 does not equal `shift = 0`, so `has_zero` stays false.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "level 3",
              values: [0, 3],
              connectors: [{ from: 0, to: 1, tone: "accent" }],
              caption: "kept half after the pass: [3]",
            },
            {
              kind: "calc",
              label: "d = sums[0] − sums[1]",
              left: "0",
              op: "−",
              right: "3",
              result: "-3",
            },
            {
              kind: "vars",
              items: [{ name: "has_zero", value: "false (0 ≠ 3)", state: "muted" }],
            },
          ],
        },
        {
          title: "No zero → peel +3 and shift by 3",
          body:
            "Without a zero, the kept half `[3]` is not the true set - the true set is `[3] - shift` for some drift, and it must contain 0. So the drift becomes 3.\n\nThe peeled number is `-d = +3`. Updating `shift -= d` records the drift (`0 - (-3) = 3`), and `result = [-1, -2, 3]` is complete.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "element", value: "−d = +3", state: "new" },
                { name: "shift", value: "0 − (−3) = 3" },
                { name: "result", value: "[−1, −2, 3]" },
              ],
            },
          ],
        },
        {
          title: "Another valid answer: [−1, −2, 3]",
          body:
            "This variant keeps the larger half, so it peels the mirrored value at each level and returns `[-1, -2, 3]` instead of the official `[1, 2, -3]`.\n\nCheck: its subset sums are -3, -2, -1, 0, 0, 1, 2, 3 - the same multiset, so the judge accepts it.",
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[-1, -2, 3]",
              sub: "also valid: [1, 2, -3]",
            },
          ],
        },
      ],
    },
  ],
};
