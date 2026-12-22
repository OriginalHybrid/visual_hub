import type { Lesson } from "../../lib/types";

export const cuttingRibbons: Lesson = {
  question: 1891,
  statement:
    "Given an integer array `ribbons`, where `ribbons[i]` is the length of the i-th ribbon, and an integer `k`: cut the ribbons into pieces of one common positive integer length `L`. A ribbon of length `r` yields `r // L` pieces and the leftover is discarded. Return the maximum `L` such that at least `k` pieces can be made, or `0` when no positive `L` works.",
  example: {
    input: "ribbons = [9, 7, 5], k = 3",
    output: "5",
    explanation: "At L = 5: 9//5 + 7//5 + 5//5 = 1 + 1 + 1 = 3 pieces; every L > 5 gives at most 2.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Try every length from the longest ribbon down; the first one that makes k pieces is the answer.",
      time: "O(n · max(ribbons))",
      space: "O(1)",
      pseudocode: [
        "for length from max(ribbons) down to 1:",
        "    pieces = 0",
        "    for r in ribbons:",
        "        pieces += r // length",
        "    if pieces >= k:",
        "        return length",
        "return 0",
      ],
      code: `def max_length(ribbons, k):
    for length in range(max(ribbons), 0, -1):
        pieces = 0
        for r in ribbons:
            pieces += r // length
        if pieces >= k:
            return length
    return 0`,
      steps: [
        {
          title: "Try lengths from long to short",
          body:
            "No piece can be longer than the longest ribbon, so the candidates are `max(ribbons) = 9` down to `1`. Scanning downward means the **first** length that works is automatically the maximum - no comparing of answers needed.\n\nFor each candidate we count how many pieces of that length all ribbons together can produce.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "ribbons", values: [9, 7, 5] },
            { kind: "vars", items: [{ name: "k", value: "3" }, { name: "length", value: "9" }] },
          ],
        },
        {
          title: "Length 9: 1 + 0 + 0 = 1",
          body:
            "Slice every ribbon into pieces of length 9: the 9-ribbon gives one piece, the 7- and 5-ribbons give none. `9//9 + 7//9 + 5//9 = 1 + 0 + 0 = 1`.\n\n1 is far below `k = 3`, so length 9 cannot work - go one shorter.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ribbons",
              values: [9, 7, 5],
              states: { 0: "active", 1: "muted", 2: "muted" },
            },
            {
              kind: "calc",
              label: "pieces of length 9",
              left: "9//9 + 7//9 + 5//9",
              op: "=",
              right: "1 + 0 + 0",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < k = 3 → 9 is too long",
            },
          ],
        },
        {
          title: "Length 8: still 1",
          body:
            "`9//8 + 7//8 + 5//8 = 1 + 0 + 0 = 1`. Only the 9-ribbon is long enough for an 8-piece, so nothing improved.\n\nThat stays true for every length above 7 - only the longest ribbon can contribute.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ribbons",
              values: [9, 7, 5],
              states: { 0: "active", 1: "muted", 2: "muted" },
            },
            {
              kind: "calc",
              label: "pieces of length 8",
              left: "9//8 + 7//8 + 5//8",
              op: "=",
              right: "1 + 0 + 0",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < k = 3 → keep shrinking",
            },
          ],
        },
        {
          title: "Length 7: 2 pieces",
          body:
            "Now the 7-ribbon joins in: `9//7 + 7//7 + 5//7 = 1 + 1 + 0 = 2`.\n\nTwo pieces - closer, but still short of 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ribbons",
              values: [9, 7, 5],
              states: { 0: "active", 1: "active", 2: "muted" },
            },
            {
              kind: "calc",
              label: "pieces of length 7",
              left: "9//7 + 7//7 + 5//7",
              op: "=",
              right: "1 + 1 + 0",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < k = 3 → keep shrinking",
            },
          ],
        },
        {
          title: "Length 6: still 2",
          body:
            "`9//6 + 7//6 + 5//6 = 1 + 1 + 0 = 2`. Length 6 fits only once into 9 and once into 7 - the same two pieces.\n\nShrinking the length does not always add a piece, so every candidate has to be tested.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ribbons",
              values: [9, 7, 5],
              states: { 0: "active", 1: "active", 2: "muted" },
            },
            {
              kind: "calc",
              label: "pieces of length 6",
              left: "9//6 + 7//6 + 5//6",
              op: "=",
              right: "1 + 1 + 0",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < k = 3 → keep shrinking",
            },
          ],
        },
        {
          title: "Length 5: 3 pieces ✓",
          body:
            "Every ribbon is now at least 5 long: `9//5 + 7//5 + 5//5 = 1 + 1 + 1 = 3`.\n\nThat reaches `k = 3`, and since we scanned downward nothing longer worked - 5 is the maximum.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ribbons",
              values: [9, 7, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              label: "pieces of length 5",
              left: "9//5 + 7//5 + 5//5",
              op: "=",
              right: "1 + 1 + 1",
              result: "3",
              verdict: "match",
              verdictText: "3 ≥ k = 3 → 5 works",
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "The first success during the downward scan is returned directly: `5`.\n\nCorrect but slow - with a long ribbon the loop may test every length from `max(ribbons)` down to 1, doing O(n) counting work each time.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ribbons",
              values: [9, 7, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "the largest length giving ≥ 3 pieces" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search on the answer",
      tagline: "The piece count only shrinks as the length grows - binary search the largest length that still yields k pieces.",
      time: "O(n log(max(ribbons)))",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 1, sum(ribbons) // k",
        "best = 0",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    pieces = sum(r // mid for r in ribbons)",
        "    if pieces >= k:",
        "        best = mid",
        "        lo = mid + 1",
        "    else:",
        "        hi = mid - 1",
        "return best",
      ],
      code: `def max_length(ribbons, k):
    lo, hi = 1, sum(ribbons) // k
    best = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        pieces = sum(r // mid for r in ribbons)
        if pieces >= k:
            best = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return best`,
      steps: [
        {
          title: "Bounds: lo = 1, hi = 21 // 3 = 7",
          body:
            "Feasibility is monotone: if length `L` works, every shorter length works too, because each ribbon yields at least as many pieces. The working lengths form a prefix `1..answer`, so we can binary search for its right edge.\n\n`lo = 1` and `hi = sum(ribbons) // k = 21 // 3 = 7` bound the search, and `best = 0` remembers the largest length proven to work.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why hi = sum // k",
            text: "k pieces of length L need at least k·L total length. With 21 available, L can be at most 7. If k exceeded 21 - say k = 22 - the bound would be 0, the loop would never run, and the answer would be 0.",
          },
          visual: [
            {
              kind: "array",
              label: "candidate lengths",
              values: [1, 2, 3, 4, 5, 6, 7],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", label: "hi = sum(ribbons) // k", left: "21", op: "//", right: "3", result: "7" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "mid = (1 + 7) // 2 = 4",
          body:
            "Probe the middle of the range: `(1 + 7) // 2 = 4`.\n\nOnly compute the candidate for now - counting its pieces comes next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidate lengths",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 3: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 6, tone: "mint" },
                { name: "mid", index: 3 },
              ],
            },
            { kind: "calc", label: "mid", left: "(1 + 7)", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "Count at 4: 2 + 1 + 1 = 4",
          body:
            "How many pieces of length 4? `9//4 = 2`, `7//4 = 1`, `5//4 = 1`, so `2 + 1 + 1 = 4` pieces.\n\nThat is at least `k = 3`, so length 4 is achievable.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ribbons",
              values: [9, 7, 5],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "calc",
              label: "pieces of length 4",
              left: "9//4 + 7//4 + 5//4",
              op: "=",
              right: "2 + 1 + 1",
              result: "4",
              verdict: "match",
              verdictText: "4 ≥ k = 3 → 4 works",
            },
          ],
        },
        {
          title: "4 works → best = 4, lo = 5",
          body:
            "Record it: `best = 4`. Since 4 works, 1, 2 and 3 can never beat it - discard them and search higher: `lo = mid + 1 = 5`.\n\nThe range is now `[5, 7]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate lengths",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "hi", index: 6, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "active" }] },
          ],
        },
        {
          title: "mid = (5 + 7) // 2 = 6",
          body: "Middle of `[5, 7]`: `(5 + 7) // 2 = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidate lengths",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 5: "compare" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "hi", index: 6, tone: "mint" },
                { name: "mid", index: 5 },
              ],
            },
            { kind: "calc", label: "mid", left: "(5 + 7)", op: "//", right: "2", result: "6" },
          ],
        },
        {
          title: "Count at 6: 1 + 1 + 0 = 2",
          body:
            "`9//6 = 1`, `7//6 = 1`, `5//6 = 0` - only `1 + 1 + 0 = 2` pieces.\n\n2 is less than `k = 3`, so length 6 is too long.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ribbons",
              values: [9, 7, 5],
              states: { 0: "active", 1: "active", 2: "muted" },
            },
            {
              kind: "calc",
              label: "pieces of length 6",
              left: "9//6 + 7//6 + 5//6",
              op: "=",
              right: "1 + 1 + 0",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < k = 3 → 6 is too long",
            },
          ],
        },
        {
          title: "Too long → hi = 5",
          body:
            "6 fails, and every length above 6 fails even harder - move the upper bound below it: `hi = mid - 1 = 5`.\n\nThe range shrinks to `[5, 5]`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidate lengths",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 5: "out", 6: "out" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "4" },
                { name: "hi", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "mid = (5 + 5) // 2 = 5",
          body: "One candidate left: `(5 + 5) // 2 = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidate lengths",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "compare", 5: "out", 6: "out" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "hi", index: 4, tone: "mint" },
                { name: "mid", index: 4 },
              ],
            },
            { kind: "calc", label: "mid", left: "(5 + 5)", op: "//", right: "2", result: "5" },
          ],
        },
        {
          title: "Count at 5: 1 + 1 + 1 = 3",
          body:
            "`9//5 = 1`, `7//5 = 1`, `5//5 = 1` - exactly `1 + 1 + 1 = 3` pieces, enough for `k = 3`.\n\nWe test `≥ k` rather than `== k` because surplus pieces can always be thrown away - so 5 works, and it is the last untested length.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ribbons",
              values: [9, 7, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              label: "pieces of length 5",
              left: "9//5 + 7//5 + 5//5",
              op: "=",
              right: "1 + 1 + 1",
              result: "3",
              verdict: "match",
              verdictText: "3 ≥ k = 3 → 5 works",
            },
          ],
        },
        {
          title: "5 works → best = 5, lo = 6",
          body:
            "Record `best = 5` and try to go higher: `lo = 6`. But now `lo = 6 > hi = 5` - the range is empty and the loop ends.\n\nNo length above 5 survived, so `best` sits exactly on the boundary.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate lengths",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found", 5: "out", 6: "out" },
              pointers: [
                { name: "lo", index: 5 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "5", state: "active" },
                { name: "lo", value: "6" },
                { name: "hi", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "Return the largest recorded feasible length: `5`.\n\nOnly 3 probes were needed instead of 5 linear checks - and on big inputs the gap is huge: O(n log max) against O(n · max).",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n log max(ribbons)) time · O(1) space" }],
        },
      ],
    },
  ],
};
