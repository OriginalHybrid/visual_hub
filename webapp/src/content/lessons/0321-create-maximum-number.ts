import type { Lesson } from "../../lib/types";

export const createMaximumNumber: Lesson = {
  question: 321,
  statement:
    "You are given two integer arrays `nums1` and `nums2` and an integer `k`. Build the maximum possible number of exactly `k` digits using digits from both arrays: pick a subsequence of `nums1` and a subsequence of `nums2` (keeping their relative order), then merge them. Return the resulting array.",
  example: {
    input: "nums1 = [3,4,6,5], nums2 = [9,1,2,5,8,3], k = 5",
    output: "[9,8,6,5,3]",
    explanation:
      "Take [6,5] from nums1 and [9,8,3] from nums2, then merge: 9, 8, 6, 5, 3. No other split of k beats it.",
  },
  tags: ["Array", "Two Pointers", "Stack", "Greedy"],
  approaches: [
    {
      id: "all-combinations",
      name: "Every subsequence pair",
      tagline: "For each split of k, try all subsequences of both arrays, merge them and keep the maximum.",
      time: "O(2^(m+n) · k)",
      space: "O(k)",
      pseudocode: [
        "merge(a, b):",
        "    while a or b:",
        "        take the front of whichever remaining list is larger",
        "max_number(nums1, nums2, k):",
        "    best = []",
        "    for i in max(0, k - n) .. min(k, m):",
        "        for each subsequence a of nums1 of length i:",
        "            for each subsequence b of nums2 of length k - i:",
        "                best = max(best, merge(a, b))",
        "    return best",
      ],
      code: `from itertools import combinations

def merge(a, b):
    return [max(a, b).pop(0) for _ in range(len(a) + len(b))]

def max_number(nums1, nums2, k):
    best = []
    lo, hi = max(0, k - len(nums2)), min(k, len(nums1))
    for i in range(lo, hi + 1):
        for a in combinations(nums1, i):
            for b in combinations(nums2, k - i):
                best = max(best, merge(list(a), list(b)))
    return best`,
      steps: [
        {
          title: "Split k between the arrays",
          body:
            "Any answer takes `i` digits from `nums1` and `k - i` from `nums2`, keeping each array's order. The bounds: `i ≥ k - n` (nums2 has only n digits) and `i ≤ m` → here `i ∈ [0, 4]` for k = 5, m = 4, n = 6.\n\nFor each split the brute force tries **every** subsequence pair.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums1", values: [3, 4, 6, 5] },
            { kind: "array", label: "nums2", values: [9, 1, 2, 5, 8, 3] },
            {
              kind: "vars",
              items: [
                { name: "m", value: "4" },
                { name: "n", value: "6" },
                { name: "k", value: "5" },
                { name: "i range", value: "0 .. 4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 6 × 20 pairs",
          body:
            "For `i = 2` there are `C(4,2) = 6` subsequences of nums1 and `C(6,3) = 20` of nums2 - 120 merges for this split alone. Summed over all splits: `C(10,5) = 252` pairs.\n\nEach merge is O(k), so the total is exponential - correct, but hopeless for large inputs.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums1 · pick 2 of 4",
              values: [3, 4, 6, 5],
              caption: "C(4,2) = 6 subsequences",
            },
            {
              kind: "array",
              label: "nums2 · pick 3 of 6",
              values: [9, 1, 2, 5, 8, 3],
              caption: "C(6,3) = 20 subsequences",
            },
            { kind: "calc", label: "merges for i = 2", left: "6", op: "×", right: "20", result: "120" },
          ],
        },
        {
          title: "Merge tie: [3,4] vs [3]",
          body:
            "Take a concrete pair: `a = (3,4)`, `b = (9,8,3)`. Merge compares the fronts: 3 < 9 → take 9; 3 < 8 → take 8. Now both fronts are 3.\n\n`[3,4] > [3]` because after the equal 3 the list `a` still has 4 - so take 3 and 4 from `a`, then the last 3 from `b`: `'98433'`.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why compare whole lists",
            text: "On a tie the next digits decide. max(a, b) compares lexicographically, which is exactly the lookahead a human does.",
          },
          visual: [
            { kind: "array", label: "a", values: [3, 4], states: { 0: "compare" } },
            { kind: "array", label: "b", values: [9, 8, 3], states: { 0: "compare" } },
            {
              kind: "calc",
              label: "fronts tie → compare the rest",
              left: "[3, 4]",
              op: ">",
              right: "[3]",
              result: "True",
              verdict: "match",
              verdictText: "4 beats an empty tail → take from a",
            },
            { kind: "array", label: "merged", values: [9, 8, 3, 4, 3] },
          ],
        },
        {
          title: "Best pair at i = 2: 98653",
          body:
            "Another pair: `a = (6,5)`, `b = (9,8,3)`. Fronts: 6 < 9 → 9; 6 < 8 → 8; 6 > 3 → 6; 5 > 3 → 5; then 3 → `98653`.\n\nThis beats the 98433 above, so `best` becomes `[9,8,6,5,3]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "a", values: [6, 5], states: { 0: "found", 1: "found" } },
            { kind: "array", label: "b", values: [9, 8, 3], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "merged", values: [9, 8, 6, 5, 3], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Compare every split",
          body:
            "Each split contributes its best pair, and the overall answer is the largest of them. With `i = 2` giving 98653, no other split reaches higher.\n\nBrute force is only useful as a correctness oracle - it enumerates the literal definition.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "best per split",
              entries: [
                { key: "i = 0", value: "92583" },
                { key: "i = 1", value: "96583" },
                { key: "i = 2", value: "98653", state: "found" },
                { key: "i = 3", value: "98465" },
                { key: "i = 4", value: "93465" },
              ],
            },
          ],
        },
        {
          title: "Return [9,8,6,5,3]",
          body: "The maximum over all splits and all pairs is the answer.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "best", values: [9, 8, 6, 5, 3], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "answer", label: "return", value: "[9, 8, 6, 5, 3]", sub: "brute force - exponential" },
          ],
        },
      ],
    },
    {
      id: "greedy-pick",
      name: "Greedy pick with lookahead",
      tagline: "For a fixed length, choose each digit as the largest one that still leaves room for the remaining digits.",
      time: "O(k² · (m + n))",
      space: "O(k)",
      pseudocode: [
        "max_subsequence(nums, length):",
        "    res, start = [], 0",
        "    for remaining in length .. 1:",
        "        end = len(nums) - remaining + 1     # keep room for the rest",
        "        best = index of max in nums[start:end]",
        "        res.append(nums[best])",
        "        start = best + 1",
        "    return res",
        "max_number(nums1, nums2, k):",
        "    for i in max(0, k-n) .. min(k, m):",
        "        a = max_subsequence(nums1, i)",
        "        b = max_subsequence(nums2, k - i)",
        "        best = max(best, merge(a, b))",
        "    return best",
      ],
      code: `def max_subsequence(nums, length):
    res, start = [], 0
    for remaining in range(length, 0, -1):
        end = len(nums) - remaining + 1
        best = start
        for j in range(start + 1, end):
            if nums[j] > nums[best]:
                best = j
        res.append(nums[best])
        start = best + 1
    return res

def merge(a, b):
    return [max(a, b).pop(0) for _ in range(len(a) + len(b))]

def max_number(nums1, nums2, k):
    best = []
    for i in range(max(0, k - len(nums2)), min(k, len(nums1)) + 1):
        a = max_subsequence(nums1, i)
        b = max_subsequence(nums2, k - i)
        best = max(best, merge(a, b))
    return best`,
      steps: [
        {
          title: "nums1, length 2: scan 0..2",
          body:
            "To pick 2 digits from `[3,4,6,5]`, the first digit may not come from the last cell - one digit must remain after it. So the candidate window is indices 0..2: `end = 4 - 2 + 1 = 3`.\n\nThe largest value in `[3,4,6]` is 6 at index 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [3, 4, 6, 5],
              states: { 0: "compare", 1: "compare", 2: "found", 3: "muted" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 2 },
              caption: "index 3 is reserved for the second digit",
            },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: "2" },
                { name: "end", value: "4 - 2 + 1 = 3" },
                { name: "max in [3, 4, 6]", value: "6 at index 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Second digit: only 5",
          body:
            "`start` moves to 3 and `remaining` drops to 1: the window is just index 3 → 5. The best 2-digit subsequence is `[6,5]`.\n\nPicking the earliest maximum on ties leaves the most room - the same greedy idea, done with a scan.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [3, 4, 6, 5],
              states: { 0: "out", 1: "out", 2: "found", 3: "found" },
              pointers: [{ name: "start", index: 3 }],
              window: { from: 3, to: 3 },
            },
            { kind: "array", label: "a", values: [6, 5], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "nums2, length 3: first is 9",
          body:
            "Same scan on `[9,1,2,5,8,3]`: `end = 6 - 3 + 1 = 4`, so the first digit comes from indices 0..3 = `[9,1,2,5]`. The maximum is 9 at index 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [9, 1, 2, 5, 8, 3],
              states: { 0: "found", 1: "compare", 2: "compare", 3: "compare", 4: "muted", 5: "muted" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: "3" },
                { name: "end", value: "6 - 3 + 1 = 4" },
                { name: "max in [9, 1, 2, 5]", value: "9 at index 0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Second digit: 8",
          body:
            "`start = 1`, `remaining = 2` → `end = 6 - 2 + 1 = 5`, window indices 1..4 = `[1,2,5,8]`. Maximum 8 at index 4.\n\nEven though 5 comes earlier, 8 wins - and one more digit can still follow it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [9, 1, 2, 5, 8, 3],
              states: { 0: "out", 1: "compare", 2: "compare", 3: "compare", 4: "found", 5: "muted" },
              pointers: [{ name: "start", index: 1 }],
              window: { from: 1, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: "2" },
                { name: "end", value: "6 - 2 + 1 = 5", state: "active" },
                { name: "max in [1, 2, 5, 8]", value: "8 at index 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Last digit: 3 → b = [9,8,3]",
          body:
            "`start = 5`, `remaining = 1` → window `[3]`, so `b = [9,8,3]`. Both best subsequences are ready: `a = [6,5]`, `b = [9,8,3]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [9, 1, 2, 5, 8, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found", 5: "found" },
              pointers: [{ name: "start", index: 5 }],
              window: { from: 5, to: 5 },
            },
            { kind: "array", label: "b", values: [9, 8, 3], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Merge → 98653",
          body:
            "Merge the two best subsequences with the same rule as before: 6 < 9 → 9; 6 < 8 → 8; 6 > 3 → 6; 5 > 3 → 5; 3 → `[9,8,6,5,3]`.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            { kind: "array", label: "a", values: [6, 5] },
            { kind: "array", label: "b", values: [9, 8, 3] },
            { kind: "array", label: "merged", values: [9, 8, 6, 5, 3], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Split i = 3: 98465 loses",
          body:
            "For `i = 3` the greedy pick gives `a = [4,6,5]` and `b = [9,8]`, merged `98465` - smaller than 98653, so `best` stays. The scan version is polynomial, but it redoes O(length) work per digit.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "splits so far",
              entries: [
                { key: "i = 2", value: "98653", state: "found" },
                { key: "i = 3", value: "98465", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return [9,8,6,5,3]",
          body: "The best merge over all splits is still the one from i = 2.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            { kind: "array", label: "best", values: [9, 8, 6, 5, 3], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "answer", label: "return", value: "[9, 8, 6, 5, 3]", sub: "greedy pick + merge" },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "One pass per array: drop a smaller digit whenever a bigger one can replace it, as long as drops remain.",
      time: "O(k·(m+n) + k³)",
      space: "O(m+n)",
      pseudocode: [
        "max_subsequence(nums, length):",
        "    drop = len(nums) - length",
        "    stack = []",
        "    for num in nums:",
        "        while drop > 0 and stack and stack[-1] < num:",
        "            stack.pop(); drop -= 1",
        "        stack.append(num)",
        "    return stack[:length]",
        "max_number(nums1, nums2, k):",
        "    best = []",
        "    for i in max(0, k-n) .. min(k, m):",
        "        a = max_subsequence(nums1, i)",
        "        b = max_subsequence(nums2, k - i)",
        "        best = max(best, merge(a, b))",
        "    return best",
      ],
      code: `def max_subsequence(nums, length):
    drop, stack = len(nums) - length, []
    for num in nums:
        while drop and stack and stack[-1] < num:
            stack.pop()
            drop -= 1
        stack.append(num)
    return stack[:length]

def merge(a, b):
    return [max(a, b).pop(0) for _ in range(len(a) + len(b))]

def max_number(nums1, nums2, k):
    best = []
    for i in range(max(0, k - len(nums2)), min(k, len(nums1)) + 1):
        a = max_subsequence(nums1, i)
        b = max_subsequence(nums2, k - i)
        best = max(best, merge(a, b))
    return best`,
      steps: [
        {
          title: "Split range: i = 0..4",
          body:
            "`max_subsequence(nums, i)` returns the largest i-digit subsequence of `nums`, so the only remaining choice is the split: `i` from `max(0, k-n) = 0` to `min(k, m) = 4`.\n\nWe follow `i = 2` - the winning split.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "nums1", values: [3, 4, 6, 5] },
            { kind: "array", label: "nums2", values: [9, 1, 2, 5, 8, 3] },
            {
              kind: "vars",
              items: [
                { name: "i range", value: "0 .. 4" },
                { name: "following", value: "i = 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "drop = 4 - 2 = 2",
          body:
            "Keeping 2 of 4 digits means exactly `4 - 2 = 2` digits must be dropped. `drop` is the budget for the whole pass: every pop spends one.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [3, 4, 6, 5],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "calc", label: "digits to drop", left: "4", op: "−", right: "2", result: "2" },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
          ],
        },
        {
          title: "3 arrives: stack empty → push",
          body:
            "There is nothing to compare against, so 3 is simply pushed: `stack = [3]`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [3, 4, 6, 5],
              states: { 0: "found" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "3", state: "found" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "drop left", value: "2" }] },
          ],
        },
        {
          title: "4 vs 3: 3 < 4 → pop",
          body:
            "Compare the incoming 4 with the stack top: `3 < 4`, and a drop is still available. Popping 3 costs one drop, then 4 is pushed: `stack = [4]`, `drop = 1`.\n\nA smaller digit in front can never be part of the maximum.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [3, 4, 6, 5],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "calc", label: "stack top vs num", left: "3", op: "<", right: "4", result: "True", verdict: "match", verdictText: "pop 3 · drop 2 → 1" },
            { kind: "stack", label: "stack", items: [{ value: "4", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "6 pops 4, then drop is 0",
          body:
            "`4 < 6` → pop 4 and spend the last drop: `drop = 0`, `stack = [6]`.\n\nThe next digit 5 is smaller than the top 6, so no pop - and with drop 0 there is none left anyway. Push 5 → `[6,5]`, the best 2-digit subsequence.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [3, 4, 6, 5],
              states: { 0: "out", 1: "out", 2: "found", 3: "found" },
              pointers: [{ name: "num", index: 3 }],
            },
            { kind: "calc", label: "stack top vs num", left: "4", op: "<", right: "6", result: "True", verdict: "match", verdictText: "pop 4 · drop 1 → 0" },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "found" }, { value: "6", state: "found" }], topLabel: "top" },
            { kind: "array", label: "a = stack[:2]", values: [6, 5], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "nums2: drop = 6 - 3 = 3",
          body:
            "For `nums2` and 3 digits, `drop = 3`. Push 9, then 1: `stack = [9,1]` - 9 is bigger than 1, so nothing is popped.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [9, 1, 2, 5, 8, 3],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "calc", label: "digits to drop", left: "6", op: "−", right: "3", result: "3" },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "found" }, { value: "9", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "2 beats 1 → pop",
          body:
            "`1 < 2` → pop 1 (`drop = 2`) and push 2: `stack = [9,2]`. The 9 stays because `9 > 2`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [9, 1, 2, 5, 8, 3],
              states: { 0: "muted", 1: "out", 2: "found" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdict: "match", verdictText: "pop 1 · drop 3 → 2" },
            { kind: "stack", label: "stack", items: [{ value: "2", state: "found" }, { value: "9" }], topLabel: "top" },
          ],
        },
        {
          title: "5 beats 2 → pop",
          body: "`2 < 5` → pop 2 (`drop = 1`), push 5: `stack = [9,5]`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [9, 1, 2, 5, 8, 3],
              states: { 0: "muted", 1: "out", 2: "out", 3: "found" },
              pointers: [{ name: "num", index: 3 }],
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True", verdict: "match", verdictText: "pop 2 · drop 2 → 1" },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "found" }, { value: "9" }], topLabel: "top" },
          ],
        },
        {
          title: "8 beats 5 → last pop",
          body:
            "`5 < 8` → pop 5 (`drop = 0`), push 8. The final 3 is pushed without any drops left: `stack = [9,8,3]` - exactly the best 3-digit subsequence.\n\nEvery digit is pushed once and popped at most once: O(n) for the whole pass.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [9, 1, 2, 5, 8, 3],
              states: { 0: "muted", 1: "out", 2: "out", 3: "out", 4: "found", 5: "found" },
              pointers: [{ name: "num", index: 5 }],
            },
            { kind: "calc", left: "5", op: "<", right: "8", result: "True", verdict: "match", verdictText: "pop 5 · drop 1 → 0" },
            { kind: "stack", label: "stack", items: [{ value: "3" }, { value: "8", state: "found" }, { value: "9" }], topLabel: "top" },
            { kind: "array", label: "b = stack[:3]", values: [9, 8, 3], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Merge [6,5] and [9,8,3]",
          body:
            "With `a = [6,5]` and `b = [9,8,3]` the merge compares fronts: 6 < 9 → take 9; 6 < 8 → take 8; 6 > 3 → take 6; 5 > 3 → take 5; then 3.\n\nThe whole merge is `[9,8,6,5,3]`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "array", label: "a", values: [6, 5], states: { 0: "active" } },
            { kind: "array", label: "b", values: [9, 8, 3], states: { 0: "compare" } },
            {
              kind: "hash",
              label: "front comparisons",
              entries: [
                { key: "6 vs 9", value: "take 9" },
                { key: "6 vs 8", value: "take 8" },
                { key: "6 vs 3", value: "take 6" },
                { key: "5 vs 3", value: "take 5" },
                { key: "left", value: "3" },
              ],
            },
            { kind: "array", label: "merged", values: [9, 8, 6, 5, 3], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "i = 3: 98465 < 98653",
          body:
            "`max_subsequence(nums1, 3) = [4,6,5]` and `max_subsequence(nums2, 2) = [9,8]` merge to `98465`, which is smaller than the current best `98653`, so `best` keeps its value.\n\nAfter trying all splits, `[9,8,6,5,3]` wins.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "best per split",
              entries: [
                { key: "i = 0", value: "92583" },
                { key: "i = 1", value: "96583" },
                { key: "i = 2", value: "98653", state: "found" },
                { key: "i = 3", value: "98465", state: "muted" },
                { key: "i = 4", value: "93465" },
              ],
            },
          ],
        },
        {
          title: "Return [9,8,6,5,3]",
          body:
            "Each array is scanned in O(m + n) per split and the merge adds O(k²) worst case, so the stack solution is far below the exponential brute force.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            { kind: "array", label: "best", values: [9, 8, 6, 5, 3], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "answer", label: "return", value: "[9, 8, 6, 5, 3]", sub: "monotonic stack + greedy merge" },
          ],
        },
      ],
    },
  ],
};
