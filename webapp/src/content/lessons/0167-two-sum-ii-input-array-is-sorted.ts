import type { Lesson } from "../../lib/types";

export const twoSumII: Lesson = {
  question: 167,
  statement:
    "Given a **1-indexed** array `numbers`, sorted in non-decreasing order, and a `target`, return the 1-indexed positions `[index1, index2]` of the two numbers that add up to `target`, with `index1 < index2`. Exactly one solution exists and you may not use the same element twice.",
  example: {
    input: "numbers = [2, 7, 11, 15], target = 9",
    output: "[1, 2]",
    explanation: "numbers[0] + numbers[1] = 2 + 7 = 9, and 0, 1 become 1, 2 when positions are 1-indexed.",
  },
  tags: ["Array", "Two Pointers", "Binary Search"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Try every pair i < j and test its sum. Ignore that the array is sorted.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        if numbers[i] + numbers[j] == target:",
        "            return [i + 1, j + 1]",
        "return []",
      ],
      code: `def two_sum(numbers, target):
    for i in range(len(numbers)):
        for j in range(i + 1, len(numbers)):
            if numbers[i] + numbers[j] == target:
                return [i + 1, j + 1]
    return []`,
      steps: [
        {
          title: "Pin i = 0, j starts at 1",
          body:
            "Exactly one pair works, so the most literal plan is fine: try every pair with `i < j` and test its sum. With n = 4 that is 4·3/2 = 6 pairs.\n\nThe array being sorted is ignored - this would run on any input.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "9" },
                { name: "pairs", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Add the pair: 2 + 7",
          body:
            "Compute the sum of the two pointed cells before deciding anything: `2 + 7 = 9`.\n\nThe arc connects exactly the pair being tested.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 7", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "7", result: "9" },
          ],
        },
        {
          title: "9 equals target → pair found",
          body:
            "Compare the computed sum with `target = 9`: they are equal, so the pair `(0, 1)` is the unique answer.\n\nHad they differed, `j` would advance to 2 and 3, then `i` would move to 1 and the scan would continue.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 7", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "7",
              result: "9",
              verdict: "match",
              verdictText: "equals target 9",
            },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "Return the 0-based indexes shifted by one: `[i + 1, j + 1] = [1, 2]`.\n\nThis was the luckiest case - in the worst case all 6 pairs are checked, and with n elements that is n(n−1)/2 additions.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
            },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "1-indexed positions of 2 and 7" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search the complement",
      tagline: "The array is sorted, so for each number the complement can be found with binary search.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "for i, num in enumerate(numbers):",
        "    need = target - num",
        "    lo, hi = i + 1, len(numbers) - 1",
        "    while lo <= hi:",
        "        mid = (lo + hi) // 2",
        "        if numbers[mid] == need:",
        "            return [i + 1, mid + 1]",
        "        elif numbers[mid] < need:",
        "            lo = mid + 1",
        "        else:",
        "            hi = mid - 1",
        "return []",
      ],
      code: `def two_sum(numbers, target):
    for i, num in enumerate(numbers):
        need = target - num
        lo, hi = i + 1, len(numbers) - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            if numbers[mid] == need:
                return [i + 1, mid + 1]
            elif numbers[mid] < need:
                lo = mid + 1
            else:
                hi = mid - 1
    return []`,
      steps: [
        {
          title: "i = 0: need = 9 − 2",
          body:
            "For the current number, the perfect partner is `need = target − num`. Compute it first: `9 − 2 = 7`.\n\nNow the question becomes: does 7 appear after index 0?",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "need = target − num", left: "9", op: "−", right: "2", result: "7" },
          ],
        },
        {
          title: "Search only the suffix [1..3]",
          body:
            "A partner must come **after** `i`, so the search window is `lo = 1` to `hi = 3`. Sorted order means we can binary search inside it.\n\nThis is the whole advantage over brute force: half the window disappears on every probe.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "visited" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "7" },
                { name: "lo", value: "1" },
                { name: "hi", value: "3" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 3) // 2 = 2",
          body:
            "Probe the middle of the window: `(1 + 3) // 2 = 2`, so look at `numbers[2] = 11`.\n\nThis single cell decides which half survives.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "visited", 2: "compare" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "mid", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", label: "mid", left: "(1 + 3)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "11 > 7 → hi = mid − 1 = 1",
          body:
            "Compute the comparison: `11 > need = 7`. In a sorted array everything from `mid` rightward is at least 11, so all of it is too big.\n\nDiscard it: `hi = 2 − 1 = 1`. The window shrinks to `[1..1]`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "visited", 2: "out", 3: "out" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            {
              kind: "calc",
              left: "11",
              op: ">",
              right: "7",
              result: "True",
              verdict: "too-big",
              verdictText: "discard mid and the right half",
            },
          ],
        },
        {
          title: "mid = (1 + 1) // 2 = 1",
          body:
            "Probe again: `mid = 1`, and `numbers[1] = 7`.\n\nThe window is a single cell now, so this probe must settle it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "visited", 1: "compare", 2: "out", 3: "out" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "mid", index: 1 },
                { name: "hi", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", label: "mid", left: "(1 + 1)", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "7 == 7 → return [1, 2]",
          body:
            "`numbers[mid] = 7` equals `need = 7`. Return the 1-indexed positions: `[i + 1, mid + 1] = [1, 2]`.\n\nEach of the n numbers triggers an O(log n) search - O(n log n) in total, with no extra memory.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
            },
            {
              kind: "calc",
              left: "7",
              op: "==",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "return [i+1, mid+1]",
            },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "i + 1 = 1 · mid + 1 = 2" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Squeeze the ends together: every sum either matches or proves one end useless.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, len(numbers) - 1",
        "while left < right:",
        "    total = numbers[left] + numbers[right]",
        "    if total == target: return [left + 1, right + 1]",
        "    elif total < target: left += 1",
        "    else: right -= 1",
        "return []",
      ],
      code: `def two_sum(numbers, target):
    left, right = 0, len(numbers) - 1
    while left < right:
        total = numbers[left] + numbers[right]
        if total == target:
            return [left + 1, right + 1]
        elif total < target:
            left += 1
        else:
            right -= 1
    return []`,
      steps: [
        {
          title: "Pointers at both ends",
          body:
            "Sorted order is the superpower here: the smallest value sits at the left end, the largest at the right end.\n\nStart with `left = 0` and `right = 3` and look at the extreme pair first.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "target", value: "9" }] },
          ],
        },
        {
          title: "Add the ends: 2 + 15",
          body:
            "Compute the sum of the two pointed cells: `2 + 15 = 17`. Nothing is decided yet - the number comes first.\n\nThe arc marks exactly the pair that was added.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "2 + 15", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "15",
              result: "17",
              verdict: "too-big",
              verdictText: "17 > target 9",
            },
          ],
        },
        {
          title: "17 > 9 → move right inward",
          body:
            "Now use the sorted order. 15 is the largest remaining value, so any pair containing it sums to at least `2 + 15 = 17` - never 9.\n\nDiscard 15 and move `right` to 2.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "active", 3: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "discarded", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "15",
              result: "17",
              verdict: "too-big",
              verdictText: "still > 9 · move right",
            },
          ],
        },
        {
          title: "Add again: 2 + 11",
          body: "With `right` on 11 the new pair is `2 + 11 = 13`.\n\nAgain, compute before deciding.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "active", 2: "compare", 3: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "2 + 11", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "11",
              result: "13",
              verdict: "too-big",
              verdictText: "13 > target 9",
            },
          ],
        },
        {
          title: "13 > 9 → move right again",
          body:
            "Same reasoning: 11 is now the largest remaining value and even paired with 2 it overshoots. Discard it, `right = 1`.\n\nTwo values eliminated with two additions.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "active", 2: "out", 3: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "discarded", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "11",
              result: "13",
              verdict: "too-big",
              verdictText: "still > 9 · move right",
            },
          ],
        },
        {
          title: "Add: 2 + 7 = 9 → match",
          body:
            "`2 + 7 = 9` equals the target. Both pointers stay where they are - this pair is the answer.\n\nNotice the pattern: every sum either matched or threw one value away forever.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
              pointers: [
                { name: "left", index: 0, tone: "mint" },
                { name: "right", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 7", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "7",
              result: "9",
              verdict: "match",
              verdictText: "equals target 9",
            },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "Shift to 1-indexed positions: `[left + 1, right + 1] = [1, 2]`.\n\nEach step moves one pointer, so at most n sums are computed - O(n) time, O(1) space, the optimal solution.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [2, 7, 11, 15],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
            },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
