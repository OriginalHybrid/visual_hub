import type { Lesson } from "../../lib/types";

export const contiguousArray: Lesson = {
  question: 525,
  statement:
    "Given a binary array `nums`, return the maximum length of a contiguous subarray with an equal number of `0`s and `1`s.",
  example: {
    input: "nums = [0, 1, 0]",
    output: "2",
    explanation:
      "The subarrays [0, 1] and [1, 0] both contain one 0 and one 1; the whole array has two 0s but only one 1.",
  },
  tags: ["Array", "Hash Table", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every start and end, recounting zeros and ones as the end grows.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    zeros = ones = 0",
        "    for j in i..n-1:",
        "        if nums[j] == 0: zeros += 1",
        "        else: ones += 1",
        "        if zeros == ones:",
        "            best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def find_max_length(nums):
    best = 0
    for i in range(len(nums)):
        zeros = ones = 0
        for j in range(i, len(nums)):
            if nums[j] == 0:
                zeros += 1
            else:
                ones += 1
            if zeros == ones:
                best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "Pin the start i = 0",
          body:
            "Every subarray is fixed by a start `i` and an end `j`. For each start we reset two counters and let `j` grow, so the counters always describe exactly `nums[i..j]`.\n\nNo window has been measured yet, so `best = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "zeros", value: "0" },
                { name: "ones", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: a 0 makes zeros = 1",
          body:
            "`j` walks from `i` to the end. `nums[0] = 0`, so `zeros` goes from 0 to 1 while `ones` stays 0.\n\nA window is balanced only when the counters are equal - compare them: 1 ≠ 0.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "1", state: "active" },
                { name: "ones", value: "0" },
                { name: "best", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "balanced?",
              left: "1",
              op: "==",
              right: "0",
              result: "False",
              verdictText: "counts differ → nothing to record",
            },
          ],
        },
        {
          title: "j = 1: 1 == 1 → best = 2",
          body:
            "`nums[1] = 1` increments `ones` to 1. Now `zeros == ones == 1`, so `[0, 1]` is balanced.\n\nIts length is `j - i + 1 = 1 - 0 + 1 = 2`, which beats `best = 0`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
              connectors: [{ from: 0, to: 1, label: "0 + 1", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "1" },
                { name: "ones", value: "1" },
                { name: "best", value: "2", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "balanced?",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "length 2 → best = 2",
            },
          ],
        },
        {
          title: "j = 2: two 0s, one 1 → not balanced",
          body:
            "`nums[2] = 0` raises `zeros` to 2 while `ones` stays 1. The window `[0, 1, 0]` has one more 0 than 1s.\n\nUnequal counters → `best` is untouched.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "2", state: "active" },
                { name: "ones", value: "1" },
                { name: "best", value: "2" },
              ],
            },
            {
              kind: "calc",
              label: "balanced?",
              left: "2",
              op: "==",
              right: "1",
              result: "False",
              verdictText: "counts differ → keep best",
            },
          ],
        },
        {
          title: "i = 1: reset the counters",
          body:
            "The start at 0 is exhausted, so `i` advances to 1 and `zeros = ones = 0` again. The window is empty and will regrow from index 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "0" },
                { name: "ones", value: "0" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 1: [1, 0] is balanced, length 2",
          body:
            "`j = 1` gives `ones = 1, zeros = 0` - not balanced. At `j = 2`, `nums[2] = 0` lifts `zeros` to 1, matching `ones`.\n\nThe candidate length is `2 - 1 + 1 = 2`, which only ties `best`, so `best` stays 2.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
              connectors: [{ from: 1, to: 2, label: "1 + 0", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "1" },
                { name: "ones", value: "1" },
                { name: "best", value: "2" },
              ],
            },
            {
              kind: "calc",
              label: "new length vs best",
              left: "2",
              op: ">",
              right: "2",
              result: "False",
              verdictText: "no improvement → keep 2",
            },
          ],
        },
        {
          title: "i = 2: a lone 0",
          body: "Last start: only `j = 2` remains. One zero, no ones - never balanced.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 2, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "1" },
                { name: "ones", value: "0" },
                { name: "best", value: "2" },
              ],
            },
            {
              kind: "calc",
              label: "balanced?",
              left: "1",
              op: "==",
              right: "0",
              result: "False",
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Every start/end pair was examined, so `best = 2` is exact. The price: the same elements were recounted for every start - O(n²) counter updates.",
          pseudoLine: 9,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "The cost",
            text: "For n = 100,000 elements that is about 5 billion updates. The next approaches reuse work instead of repeating it.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "found", 1: "found", 2: "muted" },
              window: { from: 0, to: 1 },
            },
            { kind: "answer", label: "return", value: "2", sub: "[0, 1] has one 0 and one 1" },
          ],
        },
      ],
    },
    {
      id: "prefix-balance-pairs",
      name: "Prefix balance + all pairs",
      tagline: "Turn 0 into -1 and 1 into +1: a subarray is balanced exactly when two prefix sums are equal.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0] * (n + 1)",
        "for i, num in enumerate(nums):",
        "    prefix[i + 1] = prefix[i] + (1 if num == 1 else -1)",
        "best = 0",
        "for i in 0..n:",
        "    for j in i+1..n:",
        "        if prefix[i] == prefix[j]:",
        "            best = max(best, j - i)",
        "return best",
      ],
      code: `def find_max_length(nums):
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, num in enumerate(nums):
        prefix[i + 1] = prefix[i] + (1 if num == 1 else -1)
    best = 0
    for i in range(n + 1):
        for j in range(i + 1, n + 1):
            if prefix[i] == prefix[j]:
                best = max(best, j - i)
    return best`,
      steps: [
        {
          title: "Balance: +1 for a 1, -1 for a 0",
          body:
            "A subarray `[i..j)` is balanced exactly when it has as many 1s as 0s. Give 1 the value +1 and 0 the value -1: the sum over the subarray is then `#1s - #0s`, which is 0 exactly when balanced.\n\n`prefix[k]` is the balance of the first `k` elements, so for `[0, 1, 0]` we get `prefix = [0, -1, 0, -1]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, -1, 0, -1],
              indexLabels: [0, 1, 2, 3],
              caption: "prefix[k] = balance of nums[0..k-1]",
            },
          ],
        },
        {
          title: "prefix[0] vs prefix[1]: 0 vs -1",
          body:
            "A balanced subarray `[i..j)` needs `prefix[i] == prefix[j]`. Check the first pair: `prefix[0] = 0` and `prefix[1] = -1`.\n\nNot equal → `[0]` is not balanced.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "compare" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, -1, 0, -1],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 1: "compare" },
            },
            { kind: "calc", label: "equal?", left: "0", op: "==", right: "-1", result: "False" },
          ],
        },
        {
          title: "prefix[0] vs prefix[2]: 0 == 0 → length 2",
          body:
            "Next pair: `prefix[0] = 0` and `prefix[2] = 0` - equal! The window between them is `nums[0..2)` = `[0, 1]`.\n\nLength `2 - 0 = 2`, so `best = 2`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "found", 1: "found", 2: "out" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, -1, 0, -1],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 2: "compare" },
            },
            {
              kind: "calc",
              label: "equal? length = j - i",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "2 - 0 = 2 → best = 2",
            },
          ],
        },
        {
          title: "prefix[0] vs prefix[3]: 0 vs -1",
          body:
            "`prefix[3] = -1` differs from `prefix[0] = 0`, so the whole array `[0..3)` is not balanced - it has two 0s and one 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 2: "compare" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, -1, 0, -1],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 3: "compare" },
            },
            { kind: "calc", label: "equal?", left: "0", op: "==", right: "-1", result: "False" },
          ],
        },
        {
          title: "i = 1: prefix[1] == prefix[3] → ties 2",
          body:
            "Shift `i` to 1. The pair `(1, 3)` gives `-1 == -1` → balanced, with length `3 - 1 = 2`. It only ties `best`, so nothing changes.\n\nThe other remaining pairs `(1, 2)` and `(2, 3)` compare `-1` with `0` and `0` with `-1` - both unequal.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "out", 1: "found", 2: "found" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, -1, 0, -1],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "active", 3: "compare" },
            },
            {
              kind: "calc",
              label: "equal? length = j - i",
              left: "-1",
              op: "==",
              right: "-1",
              result: "True",
              verdictText: "3 - 1 = 2 → ties best",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "All pairs of prefix positions were compared and the longest balanced window is 2. The idea is right, but there are O(n²) pairs - the next approach checks them all in one pass.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "[0, 1] or [1, 0]" }],
        },
      ],
    },
    {
      id: "first-occurrence",
      name: "First-occurrence map",
      tagline: "One pass: store where each balance first appeared, and a repeat instantly gives a balanced window.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "first = {0: -1}          # balance 0 before any element",
        "balance = best = 0",
        "for i, num in enumerate(nums):",
        "    balance += 1 if num == 1 else -1",
        "    if balance in first:",
        "        best = max(best, i - first[balance])",
        "    else:",
        "        first[balance] = i",
        "return best",
      ],
      code: `def find_max_length(nums):
    first = {0: -1}
    balance = best = 0
    for i, num in enumerate(nums):
        balance += 1 if num == 1 else -1
        if balance in first:
            best = max(best, i - first[balance])
        else:
            first[balance] = i
    return best`,
      steps: [
        {
          title: "Remember where each balance first appeared",
          body:
            "The pairwise scan re-compares the same balances over and over. Instead, walk once and store the **first** index of every balance: when a balance reappears at `i`, the window between the two occurrences is balanced and has length `i - first[balance]`. The earliest occurrence is always the best partner for that balance.\n\nSeed the map with `0: -1` - the balance before any element - so a balanced prefix starting at 0 is measured as `i - (-1)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "first", entries: [{ key: "0", value: "-1" }] },
            {
              kind: "vars",
              items: [
                { name: "balance", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: balance = 0 - 1 = -1",
          body:
            "`nums[0] = 0` contributes -1, so the running balance drops from 0 to -1. Compute it first - the next step acts on it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "first", entries: [{ key: "0", value: "-1" }] },
            {
              kind: "calc",
              label: "num = 0 → balance += -1",
              left: "0",
              op: "-",
              right: "1",
              result: "-1",
            },
          ],
        },
        {
          title: "-1 is new → first[-1] = 0",
          body:
            "Look -1 up in the map: it is absent, so index 0 is the earliest place with balance -1. Store it; any later -1 will measure its window from here.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "visited" },
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "-1", value: "0", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "balance", value: "-1" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: balance = -1 + 1 = 0",
          body: "`nums[1] = 1` adds +1, lifting the balance back to 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "-1", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "num = 1 → balance += +1",
              left: "-1",
              op: "+",
              right: "1",
              result: "0",
            },
          ],
        },
        {
          title: "0 is known → length 1 - (-1) = 2",
          body:
            "Balance 0 was first seen at index -1. Everything between that index and now sums to 0: the window `[0, 1]`.\n\nLength `i - first[0] = 1 - (-1) = 2` beats `best = 0`, so `best = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
              connectors: [{ from: 0, to: 1, label: "balanced", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1", state: "found" },
                { key: "-1", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "length = i - first[0]",
              left: "1",
              op: "-",
              right: "(-1)",
              result: "2",
              verdict: "match",
              verdictText: "longer than 0 → best = 2",
            },
            {
              kind: "vars",
              items: [
                { name: "balance", value: "0" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: balance = 0 - 1 = -1",
          body: "The last element is another 0, so the balance drops back to -1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "-1", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "num = 0 → balance += -1",
              left: "0",
              op: "-",
              right: "1",
              result: "-1",
            },
          ],
        },
        {
          title: "-1 is known → length 2 - 0 = 2",
          body:
            "This balance appeared first at index 0, so `[1, 2]` = `[1, 0]` is balanced. Length `2 - 0 = 2` only ties `best`.\n\nEvery index was visited once with O(1) map work - the optimal O(n).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "out", 1: "found", 2: "found" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "-1", value: "0", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "length = i - first[-1]",
              left: "2",
              op: "-",
              right: "0",
              result: "2",
              verdictText: "ties best → keep 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The longest balanced subarray has length 2. Each balance is stored at most once and each element is processed once: O(n) time, O(n) space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
