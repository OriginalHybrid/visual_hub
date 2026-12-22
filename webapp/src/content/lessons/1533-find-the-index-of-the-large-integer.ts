import type { Lesson } from "../../lib/types";

export const findTheIndexOfTheLargeInteger: Lesson = {
  question: 1533,
  statement:
    "The integer array `arr` is hidden: every value is equal except one integer that is larger than the rest. An `ArrayReader` gives you `length()` and `compareSub(l, r, x, y)`, which compares the sums of `arr[l..r]` and `arr[x..y]` and returns `1`, `0` or `-1`. Return the index of the largest integer using at most 20 `compareSub` calls.",
  example: {
    input: "arr = [7,7,7,7,10,7,7,7]",
    output: "4",
    explanation:
      "10 sits at index 4 - any compared range that contains it sums higher than an equal-size range without it.",
  },
  tags: ["Array", "Binary Search", "Interactive"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Keep the best index so far and challenge it with every other single element.",
      time: "O(n) compareSub calls",
      space: "O(1)",
      pseudocode: [
        "candidate = 0",
        "for i from 1 to n-1:",
        "    cmp = compareSub(candidate, candidate, i, i)",
        "    if cmp == -1:",
        "        candidate = i",
        "return candidate",
      ],
      code: `def get_index(reader):
    n = reader.length()
    candidate = 0
    for i in range(1, n):
        cmp = reader.compareSub(candidate, candidate, i, i)
        if cmp == -1:
            candidate = i
    return candidate`,
      steps: [
        {
          title: "Challenge every index",
          body:
            "Every value is equal except one larger, so we can keep the index of the best value seen so far and challenge it with each other index.\n\n`compareSub(i, i, j, j)` compares two single cells. With n = 8 the scan needs 7 calls - fine here, but the budget is 20 calls while n can reach 500,000.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr (hidden)",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "active" },
              pointers: [{ name: "candidate", index: 0 }],
              caption: "shown for teaching - the algorithm only ever sees sums",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "compareSub budget", value: "20 calls" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 7 vs 7 → 0",
          body:
            "First challenge: `compareSub(0, 0, 1, 1)` adds `arr[0]` against `arr[1]`. Both are 7, so the answer is 0 - a tie.\n\nA tie never moves the candidate. The same happens at i = 2 and i = 3, where every value is still 7.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "candidate", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "compareSub(0, 0, 1, 1)",
              left: "7",
              op: "vs",
              right: "7",
              result: "0",
              verdict: "match",
              verdictText: "tie → keep the candidate",
            },
          ],
        },
        {
          title: "i = 4: 7 vs 10 → -1",
          body:
            "Now the challenger is the large value: `compareSub(0, 0, 4, 4)` compares 7 with 10 and returns -1, meaning the left sum is smaller.\n\nThis is the first call that can change the candidate.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "active", 4: "compare" },
              pointers: [
                { name: "candidate", index: 0 },
                { name: "i", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "compareSub(0, 0, 4, 4)",
              left: "7",
              op: "vs",
              right: "10",
              result: "-1",
              verdict: "too-small",
              verdictText: "right side is larger",
            },
          ],
        },
        {
          title: "Promote index 4",
          body:
            "`cmp == -1`, so `candidate = i = 4`. Index 0 is ruled out for good - 10 already beat its value.\n\nThis if is the only branch the whole approach needs.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "out", 4: "active" },
              pointers: [{ name: "candidate", index: 4 }],
            },
            { kind: "vars", items: [{ name: "candidate", value: "0 → 4", state: "active" }] },
          ],
        },
        {
          title: "i = 5: 10 vs 7 → 1",
          body:
            "Now the candidate is the large value: `compareSub(4, 4, 5, 5)` returns 1 because 10 > 7.\n\nThe candidate stays. i = 6 and i = 7 return 1 as well - nothing can beat 10.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 4: "active", 5: "compare" },
              pointers: [
                { name: "candidate", index: 4 },
                { name: "i", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "compareSub(4, 4, 5, 5)",
              left: "10",
              op: "vs",
              right: "7",
              result: "1",
              verdict: "too-big",
              verdictText: "left side is larger → keep 4",
            },
          ],
        },
        {
          title: "Return 4 after 7 calls",
          body:
            "The loop ends and the candidate is the answer: index 4.\n\nCorrect but linear: for n = 500,000 that is 499,999 calls, far over the 20-call budget. The next approaches shrink the range instead of walking it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found", 5: "out", 6: "out", 7: "out" },
            },
            { kind: "answer", label: "return", value: "4", sub: "7 compareSub calls · O(n)" },
          ],
        },
      ],
    },
    {
      id: "binary-halves",
      name: "Binary search on halves",
      tagline: "Split the range in half, compare the two sums, keep the heavier half.",
      time: "O(log n) compareSub calls",
      space: "O(1)",
      pseudocode: [
        "left = 0",
        "length = reader.length()",
        "while length > 1:",
        "    length = length // 2",
        "    cmp = compareSub(left, left+length-1, left+length, left+2*length-1)",
        "    if cmp == 0: return left + 2*length   # the odd leftover is the big one",
        "    if cmp < 0: left += length            # big value is in the right half",
        "return left",
      ],
      code: `def get_index(reader):
    left = 0
    length = reader.length()
    while length > 1:
        length //= 2
        cmp = reader.compareSub(left, left + length - 1, left + length, left + 2 * length - 1)
        if cmp == 0:
            return left + 2 * length
        if cmp < 0:
            left += length
    return left`,
      steps: [
        {
          title: "Start with the whole range",
          body:
            "`left = 0` and `length = 8`, so the search range is `[0, 7]`. The loop repeatedly splits it into two equal halves and compares their sums.\n\nIf the halves ever tie, the large value is in neither - which only happens when an odd length leaves one element out of the comparison.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr (hidden)",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              window: { from: 0, to: 7 },
              pointers: [{ name: "left", index: 0 }],
              caption: "compareSub only returns sums - the cells are shown for teaching",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "length", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Halve: length = 4",
          body:
            "`length //= 2` turns 8 into 4. Each half now covers four cells: `[0..3]` on the left and `[4..7]` on the right.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare", 6: "compare", 7: "compare" },
              caption: "left half (active) vs right half (compare)",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "length", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Compare halves: 28 vs 31",
          body:
            "`compareSub(0, 3, 4, 7)` adds each half. Left: 7+7+7+7 = 28. Right: 10+7+7+7 = 31.\n\nThe right half is heavier, so the call returns -1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare", 6: "compare", 7: "compare" },
            },
            {
              kind: "calc",
              label: "compareSub(0, 3, 4, 7)",
              left: "28",
              op: "vs",
              right: "31",
              result: "-1",
              verdict: "too-small",
              verdictText: "right half is heavier",
            },
          ],
        },
        {
          title: "Right half wins → left = 4",
          body:
            "`cmp < 0`, so the large value must be inside the right half: `left += length` moves the start to 4.\n\nEverything before index 4 is discarded - it summed lighter, so the 10 cannot be there.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active", 5: "active", 6: "active", 7: "active" },
              pointers: [{ name: "left", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0 → 4", state: "active" },
                { name: "length", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Halve again: length = 2",
          body: "The range is `[4, 7]`, so the next halving gives length 2: compare `[4, 5]` with `[6, 7]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active", 5: "active", 6: "compare", 7: "compare" },
              pointers: [{ name: "left", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4" },
                { name: "length", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Compare: 17 vs 14 → 1",
          body:
            "Left half: 10+7 = 17. Right half: 7+7 = 14. The call returns 1 - the left half is heavier, so the 10 is on the left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active", 5: "active", 6: "compare", 7: "compare" },
            },
            {
              kind: "calc",
              label: "compareSub(4, 5, 6, 7)",
              left: "17",
              op: "vs",
              right: "14",
              result: "1",
              verdict: "too-big",
              verdictText: "left half is heavier",
            },
          ],
        },
        {
          title: "Halve again: length = 1",
          body: "`length //= 2` gives 1: the halves are now the single cells `[4, 4]` and `[5, 5]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active", 5: "compare", 6: "out", 7: "out" },
              pointers: [{ name: "left", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4" },
                { name: "length", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compare: 10 vs 7 → 1",
          body: "10 against 7 returns 1. `cmp` is neither 0 nor negative, so no branch runs and the loop finishes.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found", 5: "compare", 6: "out", 7: "out" },
            },
            {
              kind: "calc",
              label: "compareSub(4, 4, 5, 5)",
              left: "10",
              op: "vs",
              right: "7",
              result: "1",
              verdict: "too-big",
              verdictText: "candidate 4 wins again",
            },
          ],
        },
        {
          title: "Loop ends: return left = 4",
          body:
            "With `length = 1` the while condition fails, and `left = 4` is returned.\n\nThe range halved 8 → 4 → 2 → 1 in 3 calls: O(log n) calls, at most 19 for n = 500,000 - comfortably inside the budget.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found", 5: "out", 6: "out", 7: "out" },
            },
            { kind: "answer", label: "return", value: "4", sub: "3 compareSub calls · O(log n)" },
          ],
        },
      ],
    },
    {
      id: "ternary-search",
      name: "Ternary search",
      tagline: "One call has three outcomes - split into thirds and keep just one of them.",
      time: "O(log₃ n) compareSub calls",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, n - 1",
        "while left < right:",
        "    third = (right - left) // 3",
        "    a_end, b_end = left + third, left + 2*third + 1",
        "    cmp = compareSub(left, a_end, a_end + 1, b_end)",
        "    if cmp == 0: left = b_end + 1",
        "    elif cmp == 1: right = a_end",
        "    else: left, right = a_end + 1, b_end",
        "return left",
      ],
      code: `def get_index(reader):
    left, right = 0, reader.length() - 1
    while left < right:
        third = (right - left) // 3
        a_end, b_end = left + third, left + 2 * third + 1
        cmp = reader.compareSub(left, a_end, a_end + 1, b_end)
        if cmp == 0:
            left = b_end + 1
        elif cmp == 1:
            right = a_end
        else:
            left, right = a_end + 1, b_end
    return left`,
      steps: [
        {
          title: "One call, three regions",
          body:
            "A single `compareSub` compares two ranges, but its three possible answers can distinguish three regions: left third heavier, middle third heavier, or a tie - and a tie means the large value is in the untouched remainder.\n\nStart with `left = 0`, `right = 7`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr (hidden)",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 7, tone: "mint" },
              ],
              caption: "shown for teaching - the algorithm only ever sees sums",
            },
            { kind: "vars", items: [{ name: "n", value: "8" }] },
          ],
        },
        {
          title: "Slice the range: third = 2",
          body:
            "`(right - left) // 3 = 7 // 3 = 2`, so each compared chunk is about a third of the range.\n\nWith 8 cells the three regions are `[0..2]`, `[3..5]` and `[6..7]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              window: { from: 0, to: 7 },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "7" },
                { name: "third", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Chunk ends: a_end = 2, b_end = 5",
          body:
            "`a_end = left + third = 2` and `b_end = left + 2*third + 1 = 5`. The call will compare the left third `[0..2]` with the middle third `[3..5]`.\n\nThe cells `[6..7]` stay out of this call.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "compare", 5: "compare", 6: "muted", 7: "muted" },
              caption: "left third vs middle third - [6..7] stays out",
            },
            {
              kind: "vars",
              items: [
                { name: "a_end", value: "2" },
                { name: "b_end", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Compare: 21 vs 24 → -1",
          body:
            "Left third: 7+7+7 = 21. Middle third: 7+10+7 = 24.\n\n24 is larger, so the call returns -1 - the middle third is heavier.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "compare", 5: "compare", 6: "muted", 7: "muted" },
            },
            {
              kind: "calc",
              label: "compareSub(0, 2, 3, 5)",
              left: "21",
              op: "vs",
              right: "24",
              result: "-1",
              verdict: "too-small",
              verdictText: "middle third is heavier",
            },
          ],
        },
        {
          title: "Keep only the middle third",
          body:
            "`cmp == -1` falls into the else branch: `left, right = a_end + 1, b_end = 3, 5`.\n\nThe other regions are discarded safely: if the two thirds had tied, the large value would have to be in the remainder - and that case is handled by the first branch.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "active", 5: "active", 6: "out", 7: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0 → 3", state: "active" },
                { name: "right", value: "7 → 5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Next round: third = 0",
          body:
            "For `[3, 5]`: `(5 - 3) // 3 = 0`, so the thirds collapse to single cells - `a_end = 3` and `b_end = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "active", 5: "active", 6: "out", 7: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "5" },
                { name: "third", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Compare: 7 vs 10 → -1",
          body: "`compareSub(3, 3, 4, 4)` compares 7 with 10 and returns -1 - the middle cell is heavier again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare", 4: "active", 5: "muted", 6: "out", 7: "out" },
            },
            {
              kind: "calc",
              label: "compareSub(3, 3, 4, 4)",
              left: "7",
              op: "vs",
              right: "10",
              result: "-1",
              verdict: "too-small",
              verdictText: "middle cell is heavier",
            },
          ],
        },
        {
          title: "Shrink to [4, 4]",
          body: "The else branch runs again: `left, right = 4, 4`. Now `left < right` is false.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [7, 7, 7, 7, 10, 7, 7, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found", 5: "out", 6: "out", 7: "out" },
              pointers: [{ name: "left", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4" },
                { name: "right", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "The loop ends and `left = 4` is the answer - the same index, found with 2 calls instead of the linear 7.\n\nWhy ternary is optimal: one call has three outcomes, so it can cut the range into three parts and the worst case keeps just a third - about log₃ n calls, roughly 12 for n = 500,000.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "2 compareSub calls · O(log₃ n)" }],
        },
      ],
    },
  ],
};
