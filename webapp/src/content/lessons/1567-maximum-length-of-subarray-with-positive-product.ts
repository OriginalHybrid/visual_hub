import type { Lesson } from "../../lib/types";

export const maximumLengthOfSubarrayWithPositiveProduct: Lesson = {
  question: 1567,
  statement:
    "Given an array of integers `nums`, return the maximum length of a subarray whose product is positive. A single `0` has product 0, which is not positive, so it never counts.",
  example: {
    input: "nums = [1,-2,-3,4]",
    output: "4",
    explanation: "The whole array has product 1 · (−2) · (−3) · 4 = 24, which is positive.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every start, extend the end while multiplying and keep the longest positive product.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(len(nums)):",
        "    prod = 1",
        "    for j in range(i, len(nums)):",
        "        prod *= nums[j]",
        "        if prod > 0: best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def get_max_len(nums):
    best = 0
    for i in range(len(nums)):
        prod = 1
        for j in range(i, len(nums)):
            prod *= nums[j]
            if prod > 0:
                best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "Every subarray, no shortcuts",
          body:
            "A subarray is a pair `(i, j)` with `i <= j`. For a fixed start `i`, extending `j` by one only multiplies one new value into the running `prod` - so all `n(n+1)/2 = 10` subarrays can be checked cheaply.\n\n`best` remembers the longest one whose product was positive.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, -2, -3, 4] },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "subarrays", value: "10" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: prod = 1 × 1",
          body:
            "The first subarray is just `[1]`. The running product starts at 1 and absorbs the cell under `j`: `prod = 1 × 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "prod", left: "1", op: "×", right: "1", result: "1" },
          ],
        },
        {
          title: "1 > 0 → best = 1",
          body:
            "The product is positive, so the window length `j − i + 1 = 1` is a candidate: `best = max(0, 1) = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "prod", value: "1", state: "found" },
                { name: "length", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 1: prod = 1 × (−2)",
          body:
            "Extend the window to `[1, −2]`. One multiplication: `prod = 1 × (−2) = −2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "visited", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "prod", left: "1", op: "×", right: "(−2)", result: "−2" },
          ],
        },
        {
          title: "−2 < 0 → skip",
          body:
            "The product is negative, so `[1, −2]` is not a valid subarray. `best` stays 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "visited", 1: "out" },
              window: { from: 0, to: 1 },
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "j = 2: prod = (−2) × (−3)",
          body:
            "Extend to `[1, −2, −3]`. Two negatives cancel: `prod = (−2) × (−3) = 6`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "prod", left: "(−2)", op: "×", right: "(−3)", result: "6" },
          ],
        },
        {
          title: "6 > 0 → best = 3",
          body:
            "Positive again: `best = max(1, 3) = 3`. The window `[1, −2, −3]` is now the champion.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
              caption: "product 6 · length 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "j = 3: prod = 6 × 4",
          body: "The last extension multiplies by 4: `prod = 6 × 4 = 24`, still positive.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "prod", left: "6", op: "×", right: "4", result: "24" },
          ],
        },
        {
          title: "24 > 0 → best = 4",
          body:
            "`best = max(3, 4) = 4` - the entire array is positive. Start `i = 0` is finished.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 1, 2, 3: nothing longer",
          body:
            "The remaining starts only look at suffixes of the same array: `[−2]`, `[−2, −3]`, `[−2, −3, 4]`, then `[−3]`, `[−3, 4]`, then `[4]`. Their best products are 6, 24 and 4 - none gives a length above 4.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              caption: "the outer loop advances one start at a time",
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every subarray was tested, but there are O(n²) of them - fine for small inputs, too slow for n = 100 000.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "[1, −2, −3, 4] · product 24" },
          ],
        },
      ],
    },
    {
      id: "dp-ending-here",
      name: "DP ending here",
      tagline: "Track the longest positive and negative products ending at each index - a negative flips them.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = pos = neg = 0",
        "for x in nums:",
        "    if x == 0:",
        "        pos = neg = 0",
        "    elif x > 0:",
        "        pos += 1",
        "        neg = neg + 1 if neg else 0",
        "    else:",
        "        pos, neg = (neg + 1 if neg else 0), pos + 1",
        "    best = max(best, pos)",
        "return best",
      ],
      code: `def get_max_len(nums):
    best = pos = neg = 0
    for x in nums:
        if x == 0:
            pos = neg = 0
        elif x > 0:
            pos += 1
            neg = neg + 1 if neg else 0
        else:
            pos, neg = (neg + 1 if neg else 0), pos + 1
        best = max(best, pos)
    return best`,
      steps: [
        {
          title: "Two lengths ending here",
          body:
            "For each index keep two numbers: `pos` - the longest subarray **ending here** with a positive product - and `neg` - the longest ending here with a negative product.\n\nMultiplying by a positive value keeps signs; multiplying by a negative one swaps them. A `0` kills both.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, -2, -3, 4] },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0" },
                { name: "neg", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1 · positive run grows",
          body:
            "`1 > 0`, so the positive run extends by one: `pos = 0 + 1 = 1`. There is no negative run to extend, so `neg` stays 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", label: "pos", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "neg", value: "0" }] },
          ],
        },
        {
          title: "best = max(0, 1) = 1",
          body: "The best answer so far is the positive run of length 1.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = −2 · signs swap",
          body:
            "A negative multiplies every ending subarray, so positive becomes negative and negative becomes positive. There was no negative run (`neg = 0`), so the new positive run is 0; the old positive run of length 1 becomes negative: `neg = 1 + 1 = 2` for `[1, −2]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "neg = old pos + 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0", state: "muted" },
                { name: "neg", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = −3 · swap again",
          body:
            "The negative run of length 2 becomes positive: `pos = 2 + 1 = 3` for `[1, −2, −3]`. The old positive run (0) becomes negative: `neg = 0 + 1 = 1` for `[−3]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "pos = old neg + 1", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "neg", value: "1", state: "new" }] },
          ],
        },
        {
          title: "best = max(1, 3) = 3",
          body: "The positive run is now length 3.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "x = 4 · positive extends both",
          body:
            "`4 > 0`: the positive run grows to `3 + 1 = 4` and the negative run to `1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", label: "pos", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "neg", value: "1 + 1 = 2" }] },
          ],
        },
        {
          title: "best = max(3, 4) = 4",
          body: "The whole array ends with a positive product of length 4.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "One pass with two lengths: O(n) time, O(1) space.\n\nA `0` would simply reset both runs to 0 - nothing ending at a zero can be part of a positive product.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "one-pass-negative-bookkeeping",
      name: "One pass with negatives",
      tagline: "Between zeros, an even negative count means the whole segment works; odd means drop through the first negative.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = neg_cnt = 0",
        "last_zero = first_neg = -1",
        "for i, x in enumerate(nums):",
        "    if x == 0:",
        "        neg_cnt = 0",
        "        last_zero = i",
        "        first_neg = -1",
        "        continue",
        "    if x < 0:",
        "        if first_neg == -1:",
        "            first_neg = i",
        "        neg_cnt += 1",
        "    cut = last_zero if neg_cnt % 2 == 0 else first_neg",
        "    best = max(best, i - cut)",
        "return best",
      ],
      code: `def get_max_len(nums):
    best, neg_cnt = 0, 0
    last_zero, first_neg = -1, -1
    for i, x in enumerate(nums):
        if x == 0:
            neg_cnt = 0
            last_zero = i
            first_neg = -1
            continue
        if x < 0:
            if first_neg == -1:
                first_neg = i
            neg_cnt += 1
        cut = last_zero if neg_cnt % 2 == 0 else first_neg
        best = max(best, i - cut)
    return best`,
      steps: [
        {
          title: "A zero-free segment around i",
          body:
            "The product of a segment is positive when it contains an **even** number of negatives. So between two zeros, keep three facts: the position of the last zero, how many negatives came after it, and the position of the first of those negatives.\n\nThe subarray `(cut, i]` is always positive - `cut` is chosen so that it has an even number of negatives. Initially there is no zero and no negative, hence both are −1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, -2, -3, 4] },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "neg_cnt", value: "0" },
                { name: "last_zero", value: "−1" },
                { name: "first_neg", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · even negatives → cut = −1",
          body:
            "`x = 1` is neither zero nor negative, so nothing changes. `neg_cnt = 0` is even, so the entire segment after the last zero works: `cut = last_zero = −1`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "cut", value: "−1" }] },
          ],
        },
        {
          title: "best = 0 − (−1) = 1",
          body: "The positive subarray is `(cut, i] = (−1, 0] = [1]`, of length `i − cut = 1`.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "i − cut", left: "0", op: "−", right: "(−1)", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 1 · first negative at 1",
          body:
            "`x = −2 < 0`. Since `first_neg` was −1, it becomes 1, and `neg_cnt` grows to 1.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "first_neg", value: "1", state: "new" },
                { name: "neg_cnt", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Odd count → cut = first_neg = 1",
          body:
            "With one negative in the segment, any subarray ending at 1 must drop everything up to and including that negative to become positive: `cut = first_neg = 1`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "cut", value: "1" }] },
          ],
        },
        {
          title: "best = max(1, 1 − 1) = 1",
          body:
            "Length `i − cut = 0` - no positive subarray ends here, so `best` keeps 1.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "out", 1: "compare" },
            },
            { kind: "calc", label: "i − cut", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "i = 2 · even count → cut = −1",
          body:
            "`x = −3` is the second negative, so `neg_cnt = 2` is even again. The whole zero-free segment `[1, −2, −3]` has a positive product: `best = max(1, 2 − (−1)) = 3`.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "i − cut", left: "2", op: "−", right: "(−1)", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "neg_cnt", value: "2" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3 · still even → best = 4",
          body:
            "`4` changes nothing, `neg_cnt` is still even, so `cut = −1` and `best = max(3, 3 − (−1)) = 4`.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "i − cut", left: "3", op: "−", right: "(−1)", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "One pass, constant state: O(n) time and O(1) space - the reference solution.\n\nA `0` would reset `neg_cnt`, move `last_zero` and clear `first_neg`, so the next segment starts fresh after it.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -2, -3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
