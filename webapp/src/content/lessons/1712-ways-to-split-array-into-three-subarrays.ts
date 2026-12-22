import type { Lesson } from "../../lib/types";

export const waysToSplitArrayIntoThreeSubarrays: Lesson = {
  question: 1712,
  statement:
    "Given an integer array `nums`, split it into three non-empty contiguous subarrays `[0..i]`, `[i+1..j]`, `[j+1..n-1]` so that the sum of the first part is less than or equal to the sum of the second, and the sum of the second is less than or equal to the sum of the third. Return the number of such splits, modulo `10^9 + 7`.",
  example: {
    input: "nums = [1,2,2,2,5,0]",
    output: "3",
    explanation:
      "The valid splits are [1] | [2] | [2,2,5,0], [1] | [2,2] | [2,5,0] and [1,2] | [2] | [2,5,0].",
  },
  tags: ["Array", "Prefix Sum", "Binary Search", "Two Pointers"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every pair of cut positions and compare the three segment sums.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0]",
        "for x in nums: prefix.append(prefix[-1] + x)",
        "result = 0",
        "for i in range(n - 2):              # first cut after i",
        "    for j in range(i + 1, n - 1):    # second cut after j",
        "        first  = prefix[i + 1]",
        "        second = prefix[j + 1] - prefix[i + 1]",
        "        third  = prefix[n] - prefix[j + 1]",
        "        if first <= second <= third: result += 1",
        "return result % MOD",
      ],
      code: `def ways_to_split(nums):
    MOD = 10**9 + 7
    n = len(nums)
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    result = 0
    for i in range(n - 2):
        for j in range(i + 1, n - 1):
            first = prefix[i + 1]
            second = prefix[j + 1] - prefix[i + 1]
            third = prefix[n] - prefix[j + 1]
            if first <= second <= third:
                result += 1
    return result % MOD`,
      steps: [
        {
          title: "Build the prefix sums",
          body:
            "Every segment sum is a difference of two prefixes, so build `prefix` first: `prefix[k]` is the sum of the first `k` numbers.\n\nThe whole array sums to 12, so the third part always ends at `prefix[6] = 12`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2, 2, 5, 0] },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              caption: "prefix[k] = nums[0] + ... + nums[k-1]",
            },
            { kind: "vars", items: [{ name: "total", value: "12" }] },
          ],
        },
        {
          title: "i = 0, j = 1: the three sums",
          body:
            "First cut after index 0, second after index 1: [1] | [2] | [2,2,5,0]. Compute each part before judging it.\n\nfirst = prefix[1] = 1 · second = prefix[2] − prefix[1] = 3 − 1 = 2 · third = prefix[6] − prefix[2] = 12 − 3 = 9.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 2, 5, 0],
              states: { 0: "found", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              window: { from: 1, to: 1 },
              caption: "first | second | third",
            },
            { kind: "calc", label: "second", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "second", value: "2", state: "active" },
                { name: "third", value: "9" },
              ],
            },
          ],
        },
        {
          title: "1 ≤ 2 ≤ 9 → count it",
          body:
            "Both inequalities hold, so this pair of cuts is a valid split and `result` becomes 1.\n\nNow keep `j` moving right while `i` stays put.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "9",
              result: "True",
              verdict: "match",
              verdictText: "1 ≤ 2 ≤ 9",
            },
            { kind: "vars", items: [{ name: "result", value: "1", state: "found" }] },
          ],
        },
        {
          title: "j = 2: 1 ≤ 4 ≤ 7 → count",
          body:
            "Move the second cut: [1] | [2,2] | [2,5,0]. Now second = 5 − 1 = 4 and third = 12 − 5 = 7.\n\n1 ≤ 4 and 4 ≤ 7, so result becomes 2.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 2, 5, 0],
              states: { 0: "found", 1: "found", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "second", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "calc",
              label: "compare",
              left: "4",
              op: "≤",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "1 ≤ 4 ≤ 7",
            },
            { kind: "vars", items: [{ name: "result", value: "2", state: "found" }] },
          ],
        },
        {
          title: "j = 3: 6 ≤ 5 fails",
          body:
            "One more step right: [1] | [2,2,2] | [5,0]. second = 7 − 1 = 6 and third = 12 − 7 = 5.\n\n6 ≤ 5 is false - the second part already outweighs the third. This j and every larger j are dead, so `i` moves on.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 2, 5, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "out", 5: "out" },
              window: { from: 1, to: 3 },
            },
            {
              kind: "calc",
              label: "second ≤ third",
              left: "6",
              op: "≤",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "6 > 5 → not valid",
            },
            { kind: "vars", items: [{ name: "result", value: "2" }] },
          ],
        },
        {
          title: "i = 1: first grows to 3",
          body:
            "Advance the first cut: first = prefix[2] = 3. Try j = 2: second = prefix[3] − prefix[2] = 5 − 3 = 2.\n\n3 ≤ 2 already fails, so this j is invalid without even looking at the third part.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 2, 5, 0],
              states: { 0: "found", 1: "found", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
              window: { from: 2, to: 2 },
            },
            {
              kind: "calc",
              label: "first ≤ second",
              left: "3",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "3 > 2 → skip",
            },
            { kind: "vars", items: [{ name: "result", value: "2" }] },
          ],
        },
        {
          title: "j = 3: 3 ≤ 4 ≤ 5 → count",
          body:
            "Move j to 3: [1,2] | [2] | [2,5,0]. second = 7 − 3 = 4 and third = 12 − 7 = 5.\n\nBoth inequalities hold, so result becomes 3 - the last valid split in this example.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 2, 5, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "muted", 5: "muted" },
              window: { from: 2, to: 3 },
            },
            { kind: "calc", label: "second", left: "7", op: "−", right: "3", result: "4" },
            {
              kind: "calc",
              label: "compare",
              left: "4",
              op: "≤",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "3 ≤ 4 ≤ 5",
            },
            { kind: "vars", items: [{ name: "result", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Sweep the rest: nothing valid",
          body:
            "i = 1, j = 4: second = 9, third = 0 → fail. i = 2: first = 5 and the smallest possible second is 2 → fail. i = 3: first = 7, second = 5, third = 0 → fail.\n\nAll 10 cut pairs have been checked - 3 of them work.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 2, 5, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "out", 5: "out" },
              window: { from: 2, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "cut pairs tried", value: "10" },
                { name: "valid", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body: "The double loop is done: return `result % MOD = 3`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "3 valid splits out of 10 cut pairs",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-binary-search",
      name: "Prefix sums + binary search",
      tagline: "For each first cut, the valid second cuts form a contiguous range - binary search both ends.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0]",
        "for x in nums: prefix.append(prefix[-1] + x)",
        "total = prefix[-1]",
        "result = 0",
        "for i in range(n - 2):",
        "    first = prefix[i + 1]",
        "    lo = bisect_left(prefix, 2 * first, i + 2, n)",
        "    hi = bisect_right(prefix, (total + first) // 2, lo, n) - 1",
        "    result += max(0, hi - lo + 1)",
        "return result % MOD",
      ],
      code: `from bisect import bisect_left, bisect_right

def ways_to_split(nums):
    MOD = 10**9 + 7
    n = len(nums)
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    total = prefix[-1]
    result = 0
    for i in range(n - 2):
        first = prefix[i + 1]
        lo = bisect_left(prefix, 2 * first, i + 2, n)
        hi = bisect_right(prefix, (total + first) // 2, lo, n) - 1
        result += max(0, hi - lo + 1)
    return result % MOD`,
      steps: [
        {
          title: "Prefix sums, and what m means",
          body:
            "Same prefix array, but now let `m = j + 1` be the prefix index where the second part ends. Then `second = prefix[m] − prefix[i+1]` and `third = total − prefix[m]`.\n\nFor a fixed first cut `i`, the valid `m` are a **contiguous range** - so both ends can be found with binary search instead of a loop.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 2: "active", 3: "active", 4: "active", 5: "active" },
              caption: "for i = 0, m can be 2..5 (both other parts stay non-empty)",
            },
            { kind: "vars", items: [{ name: "total", value: "12" }, { name: "i", value: "0" }, { name: "first", value: "1" }] },
          ],
        },
        {
          title: "Lower bound: second ≥ first",
          body:
            "The first inequality is `prefix[m] − first ≥ first`, i.e. `prefix[m] ≥ 2·first`.\n\nWith first = 1 that is `prefix[m] ≥ 2` - compute the threshold before searching.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "lower bound", left: "2", op: "·", right: "1", result: "2" },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 2: "active", 3: "active", 4: "active", 5: "active" },
              caption: "search only m = 2..5",
            },
          ],
        },
        {
          title: "lo = first m with prefix[m] ≥ 2",
          body:
            "`bisect_left(prefix, 2, 2, 6)` returns the first index in 2..5 whose prefix is at least 2: `prefix[2] = 3` already qualifies, so `lo = 2`.\n\nEvery m from here on satisfies second ≥ first.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 2: "found", 3: "active", 4: "active", 5: "active" },
              pointers: [{ name: "lo", index: 2 }],
            },
            { kind: "calc", left: "3", op: "≥", right: "2", result: "True", verdict: "match", verdictText: "first index that qualifies" },
          ],
        },
        {
          title: "Upper bound: second ≤ third",
          body:
            "The second inequality is `prefix[m] − first ≤ total − prefix[m]`, which rearranges to `2·prefix[m] ≤ total + first`.\n\nSo `prefix[m] ≤ (12 + 1) // 2 = 6` - integer division gives the largest allowed prefix.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "total + first", left: "12", op: "+", right: "1", result: "13" },
            { kind: "calc", label: "upper bound", left: "13", op: "//", right: "2", result: "6" },
          ],
        },
        {
          title: "hi = last m with prefix[m] ≤ 6",
          body:
            "`bisect_right(prefix, 6, lo, 6) − 1` finds the last index whose prefix is at most 6: `prefix[3] = 5` fits, `prefix[4] = 7` does not, so `hi = 3`.\n\nCount the range: hi − lo + 1 = 3 − 2 + 1 = 2 valid splits for i = 0.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 2: "found", 3: "found", 4: "out", 5: "out" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1: search 6..7",
          body:
            "first = prefix[2] = 3 → lower bound `2·3 = 6`, upper bound `(12 + 3) // 2 = 7`. Among m = 3..5 the prefixes are 5, 7, 12.\n\nlo = 4 (7 ≥ 6) and hi = 4 (7 ≤ 7), so exactly 1 split - result becomes 3.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 2: "visited", 3: "out", 4: "found", 5: "out" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 2: the bounds cross",
          body:
            "first = 5 → need `prefix[m] ≥ 10` and `prefix[m] ≤ 8`. No value can satisfy both: `bisect_left` lands at 5, `bisect_right − 1` is 4.\n\n`max(0, hi − lo + 1) = max(0, 0) = 0` - nothing is added.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "lower", left: "2", op: "·", right: "5", result: "10" },
            { kind: "calc", label: "upper", left: "17", op: "//", right: "2", result: "8", verdict: "too-big", verdictText: "8 < 10 → empty range" },
            { kind: "vars", items: [{ name: "result", value: "3" }] },
          ],
        },
        {
          title: "i = 3: empty again",
          body:
            "first = 7 → need `prefix[m] ≥ 14` and `prefix[m] ≤ 9`; the largest remaining prefix is 12 and it is above 9. Zero splits.\n\nEvery first cut has been handled with two binary searches: O(n log n) total.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 2: "visited", 3: "visited", 4: "visited", 5: "out" },
            },
            { kind: "vars", items: [{ name: "result", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body: "All first cuts processed: return 3.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "The valid range only slides right - keep both ends as monotone pointers and count in O(1) per cut.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0]",
        "for x in nums: prefix.append(prefix[-1] + x)",
        "result = left = right = 0",
        "for i in range(n - 2):",
        "    left = max(left, i + 1)",
        "    while left + 1 < n and prefix[i + 1] > prefix[left + 1] - prefix[i + 1]:",
        "        left += 1                  # second < first",
        "    right = max(right, left)",
        "    while right + 1 < n and prefix[right + 1] - prefix[i + 1] <= prefix[n] - prefix[right + 1]:",
        "        right += 1                 # second <= third",
        "    result += right - left",
        "return result % MOD",
      ],
      code: `def ways_to_split(nums):
    MOD = 10**9 + 7
    n = len(nums)
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    result = left = right = 0
    for i in range(n - 2):
        left = max(left, i + 1)
        while left + 1 < n and prefix[i + 1] > prefix[left + 1] - prefix[i + 1]:
            left += 1
        right = max(right, left)
        while right + 1 < n and prefix[right + 1] - prefix[i + 1] <= prefix[n] - prefix[right + 1]:
            right += 1
        result = (result + right - left) % MOD
    return result % MOD`,
      steps: [
        {
          title: "One sliding range instead of two searches",
          body:
            "Keep `m = j + 1` as before. `left` ends up as the last m whose second part is **too small**, and `right` is the last m whose second part still fits under the third. Valid m are exactly `left + 1 .. right`, so the count is `right − left`.\n\nAs `i` grows, both boundaries can only move right - a two-pointer sweep.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "0" }, { name: "left", value: "0" }, { name: "right", value: "0" }] },
          ],
        },
        {
          title: "i = 0: does left need to move?",
          body:
            "`left = max(0, 0 + 1) = 1`. Check the next position: second at m = 2 is `prefix[2] − prefix[1] = 3 − 1 = 2`, and first = 1.\n\n2 ≥ 1, so the second part is not too small - `left` stays 1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "left", index: 1 }],
            },
            { kind: "calc", label: "second at m = 2", left: "3", op: "−", right: "1", result: "2", verdict: "match", verdictText: "2 ≥ first 1" },
          ],
        },
        {
          title: "Extend right: m = 2",
          body:
            "Start from `right = max(0, 1) = 1` and grow while the second part fits under the third: at m = 2, second = 2 and third = 12 − 3 = 9.\n\n2 ≤ 9, so `right` becomes 2.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 1: "active", 2: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "second", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "third", left: "12", op: "−", right: "3", result: "9", verdict: "match", verdictText: "2 ≤ 9 → extend" },
          ],
        },
        {
          title: "right keeps growing to 3",
          body:
            "At m = 3: second = 5 − 1 = 4 and third = 12 − 5 = 7 → extend, `right = 3`.\n\nAt m = 4: second = 7 − 1 = 6 but third = 12 − 7 = 5 → 6 > 5, stop. The range for i = 0 is m = 2..3.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 1: "active", 2: "found", 3: "found", 4: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "at m = 4", left: "6", op: "≤", right: "5", result: "False", verdict: "too-big", verdictText: "second > third" },
          ],
        },
        {
          title: "Count: 3 − 1 = 2",
          body:
            "The valid second cuts are m = 2 and m = 3, exactly `right − left = 3 − 1 = 2` splits. `result` becomes 2.\n\nNote that `left` itself is the first index that is *not* valid.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "count", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1: left advances to 3",
          body:
            "first = prefix[2] = 3, so `left` starts at `max(1, 2) = 2`. At m = 3 the second part is `5 − 3 = 2` - too small - so advance to `left = 3`. At m = 4, second = `7 − 3 = 4 ≥ 3`, stop.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "left", index: 3 }],
            },
            { kind: "calc", label: "second at m = 3", left: "5", op: "−", right: "3", result: "2", verdict: "too-small", verdictText: "2 < first 3 → move" },
          ],
        },
        {
          title: "i = 1: right extends to 4",
          body:
            "`right = max(3, 3) = 3`, then at m = 4: second = 4 ≤ third = 12 − 7 = 5 → `right = 4`. At m = 5: second = 9 > third = 0, stop.\n\nCount = 4 − 3 = 1 → result = 3.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 3: "found", 4: "found", 5: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 2 and i = 3: zero more",
          body:
            "i = 2: first = 5, second at m = 4 is 2 → left = 4; at m = 5 second = 7 but third = 0 → right stays 4, count 0.\n\ni = 3: first = 7 pushes left to 5, right = 5, count 0. The third part is just too small near the end.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 5, 7, 12, 12],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 4: "visited", 5: "active", 6: "out" },
              pointers: [
                { name: "left", index: 5 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Both pointers only ever move forward, so across the whole loop each index is passed at most once - O(n) time after the prefix build. Return 3.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
