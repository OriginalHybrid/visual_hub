import type { Lesson } from "../../lib/types";

export const majorityElementII: Lesson = {
  question: 229,
  statement:
    "Given an integer array `nums` of size `n`, return every element that appears more than `⌊n / 3⌋` times. There can be at most two such elements, and the answer may be returned in any order.",
  example: {
    input: "nums = [3, 2, 3]",
    output: "[3]",
    explanation:
      "3 appears 2 times, more than ⌊3/3⌋ = 1. In [1,1,1,3,3,2,2,2] the values 1 and 2 each appear 3 times, more than ⌊8/3⌋ = 2, so the answer there is [1, 2].",
  },
  tags: ["Array", "Hash Table", "Counting"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "For every element, rescan the whole array and count its copies.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "n = len(nums)",
        "limit = n // 3",
        "result = []",
        "for x in nums:",
        "    count = 0",
        "    for y in nums:",
        "        if y == x: count += 1",
        "    if count > limit and x not in result:",
        "        result.append(x)",
        "return result",
      ],
      code: `def majority_element_ii(nums):
    n = len(nums)
    limit = n // 3
    result = []
    for x in nums:
        count = 0
        for y in nums:
            if y == x:
                count += 1
        if count > limit and x not in result:
            result.append(x)
    return result`,
      steps: [
        {
          title: "Limit: 3 // 3 = 1",
          body:
            "With `n = 3`, a winner must appear **more than** `⌊n / 3⌋` times. Compute the bar once: `3 // 3 = 1`.\n\nSo any value counted at least twice qualifies. `result` starts empty and will collect the winners.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [3, 2, 3] },
            { kind: "calc", label: "limit = n // 3", left: "3", op: "//", right: "3", result: "1" },
            { kind: "hash", label: "result", entries: [], emptyHint: "no winners yet" },
          ],
        },
        {
          title: "Candidate x = 3, count = 0",
          body:
            "The outer loop tries every element as a candidate. For `x = 3` reset `count` to 0 and prepare to rescan the whole array for it.\n\nNothing is remembered between candidates - each one pays for a full scan.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "y = 3: 3 == 3 → count = 0 + 1 = 1",
          body:
            "The inner loop compares each cell `y` with the candidate. First cell: `3 == 3` is true, so the count grows by one: `0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "compare" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "y == x", value: "3 == 3 → true" }] },
            { kind: "calc", label: "count", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "y = 2: 2 == 3 → count stays 1",
          body:
            "Next cell: `2 == 3` is false. The increment line is skipped entirely, so `count` is still 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "compare" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "y == x", value: "2 == 3 → false" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "y = 3: 3 == 3 → count = 1 + 1 = 2",
          body:
            "Last cell matches again: `3 == 3` is true, so `count = 1 + 1 = 2`.\n\nThe full rescan is done - 3 was counted twice.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "y == x", value: "3 == 3 → true" }] },
            { kind: "calc", label: "count", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Is 2 > limit 1? Yes",
          body:
            "Now the decision. Compare the finished count with the limit: `2 > 1` is true. The second half of the condition, `x not in result`, is also true because `result` is still empty.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "calc", label: "count > limit", left: "2", op: ">", right: "1", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "limit", value: "1" },
                { name: "3 in result", value: "false" },
              ],
            },
          ],
        },
        {
          title: "Append 3 → result = [3]",
          body: "Both conditions held, so the candidate is recorded: `result.append(3)`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "found", 1: "muted", 2: "found" },
            },
            { kind: "array", label: "result", values: [3], states: { 0: "found" } },
          ],
        },
        {
          title: "Next candidate 2: 1 > 1 is false",
          body:
            "For `x = 2` the rescan finds it once, and `1 > 1` is false - no append. The last 3 is already in `result`, so it is skipped too.\n\nEvery one of the n candidates rescanned n cells: O(n²) time. Correct, but only a starting point.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "muted", 1: "active", 2: "muted" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "count > limit", left: "1", op: ">", right: "1", result: "False" },
            { kind: "answer", label: "return", value: "[3]", sub: "only 3 passes the bar" },
          ],
        },
      ],
    },
    {
      id: "hash-counts",
      name: "Hash map counts",
      tagline: "Count every value once in a dictionary, then filter the tallies against n / 3.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}",
        "for x in nums:",
        "    counts[x] = counts.get(x, 0) + 1",
        "limit = len(nums) // 3",
        "result = []",
        "for x, c in counts.items():",
        "    if c > limit:",
        "        result.append(x)",
        "return result",
      ],
      code: `def majority_element_ii(nums):
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    limit = len(nums) // 3
    result = []
    for x, c in counts.items():
        if c > limit:
            result.append(x)
    return result`,
      steps: [
        {
          title: "x = 3: counts[3] = 0 + 1 = 1",
          body:
            "One pass with a dictionary removes the rescanning. `counts.get(3, 0)` finds nothing and falls back to 0, so the new tally is `0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "counts", entries: [{ key: "3", value: "1", state: "new" }] },
          ],
        },
        {
          title: "x = 2: counts[2] = 0 + 1 = 1",
          body: "2 is new as well: `counts.get(2, 0) + 1 = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "3", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 3 again: counts[3] = 1 + 1 = 2",
          body:
            "The stored tally for 3 is 1, so it becomes `1 + 1 = 2`.\n\nEvery occurrence is visited exactly once - no cell is ever scanned twice.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "3", value: "2", state: "active" },
                { key: "2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Limit: 3 // 3 = 1",
          body:
            "Counting is done - now compute the bar before filtering anything: `len(nums) // 3 = 3 // 3 = 1`. A value must be **strictly greater** than this.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "limit = len(nums) // 3", left: "3", op: "//", right: "3", result: "1" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "3", value: "2" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "3: 2 > 1 → keep",
          body: "First entry: `c = 2` and `limit = 1`, so `2 > 1` is true. 3 is appended to the result.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "3", value: "2", state: "active" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "calc", label: "c > limit", left: "2", op: ">", right: "1", result: "True" },
          ],
        },
        {
          title: "2: 1 > 1 → drop",
          body:
            "Second entry: `1 > 1` is false - a count exactly at the limit is not enough. 2 stays out.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "3", value: "2", state: "found" },
                { key: "2", value: "1", state: "muted" },
              ],
            },
            { kind: "calc", label: "c > limit", left: "1", op: ">", right: "1", result: "False" },
          ],
        },
        {
          title: "Return [3]",
          body:
            "The filtered map gives `result = [3]`.\n\nThe same code on `[1,1,1,3,3,2,2,2]` builds counts 1 → 3, 3 → 2, 2 → 3 with limit `8 // 3 = 2`: both 1 and 2 pass, returning `[1, 2]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts (final)",
              entries: [
                { key: "3", value: "2", state: "found" },
                { key: "2", value: "1", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "[3]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "boyer-moore-two",
      name: "Boyer-Moore (two candidates)",
      tagline: "Generalize the voting trick: at most two values can beat n / 3, so keep two candidates and cancel pairs.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "c1 = c2 = None",
        "k1 = k2 = 0",
        "for x in nums:",
        "    if x == c1: k1 += 1",
        "    elif x == c2: k2 += 1",
        "    elif k1 == 0: c1, k1 = x, 1",
        "    elif k2 == 0: c2, k2 = x, 1",
        "    else: k1 -= 1; k2 -= 1",
        "for c in (c1, c2):        # verify!",
        "    if c not in result and count(c) > n // 3:",
        "        result.append(c)",
        "return result",
      ],
      code: `def majority_element_ii(nums):
    c1 = c2 = None
    k1 = k2 = 0
    for x in nums:
        if x == c1:
            k1 += 1
        elif x == c2:
            k2 += 1
        elif k1 == 0:
            c1, k1 = x, 1
        elif k2 == 0:
            c2, k2 = x, 1
        else:
            k1 -= 1
            k2 -= 1
    result = []
    for c in (c1, c2):
        if c not in result and nums.count(c) > len(nums) // 3:
            result.append(c)
    return result`,
      steps: [
        {
          title: "Two candidates, two counters",
          body:
            "With a `⌊n/3⌋` bar at most **two** values can win, so Boyer-Moore is generalized to two candidates. `c1, c2` start as `None` and both counters as 0.\n\nThe invariant: different values cancel each other in pairs, and a true winner survives every cancellation.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [3, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "c1", value: "None" },
                { name: "c2", value: "None" },
                { name: "k1", value: "0" },
                { name: "k2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 3: no match → c1 = 3",
          body:
            "Compare 3 with both candidates: `3 == None` is false and `3 == None` is false. Then the counters are checked in order: `k1 == 0` is true, so 3 becomes `c1` with `k1 = 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x == c1", value: "3 == None → false", state: "muted" },
                { name: "x == c2", value: "3 == None → false", state: "muted" },
                { name: "k1 == 0", value: "true", state: "active" },
                { name: "c1", value: "3", state: "new" },
                { name: "k1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 2: no match → c2 = 2",
          body:
            "`2 == c1 (3)` is false. `2 == c2 (None)` is false. `k1 == 0` is false because `k1 = 1`. But `k2 == 0` is true, so 2 becomes `c2` with `k2 = 1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x == c1", value: "2 == 3 → false", state: "muted" },
                { name: "x == c2", value: "2 == None → false", state: "muted" },
                { name: "k1 == 0", value: "false", state: "muted" },
                { name: "k2 == 0", value: "true", state: "active" },
                { name: "c2", value: "2", state: "new" },
                { name: "k2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 3: matches c1 → k1 = 1 + 1 = 2",
          body:
            "`3 == c1 (3)` is true, so the first branch fires and the rest of the chain is skipped: `k1 = 1 + 1 = 2`.\n\nNo cancellation happened in this short array - both counters are still positive.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "k1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "c1", value: "3" },
                { name: "k1", value: "2" },
                { name: "c2", value: "2" },
                { name: "k2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Verify: candidates are 3 and 2",
          body:
            "The loop ends with `c1 = 3` and `c2 = 2`. Voting alone proves nothing - a value can survive with a positive counter and still be no majority - so **every candidate must be recounted**.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "array", label: "nums", values: [3, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "c1", value: "3" },
                { name: "k1", value: "2" },
                { name: "c2", value: "2" },
                { name: "k2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Count 3: nums.count(3) = 2",
          body:
            "Recount the first candidate over the whole array: 3 sits at indices 0 and 2, so `count = 2`. The bar is `len(nums) // 3 = 3 // 3 = 1`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "compare", 1: "muted", 2: "compare" },
            },
            { kind: "calc", label: "limit", left: "3", op: "//", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "count(3)", value: "2" }] },
          ],
        },
        {
          title: "2 > 1 → result = [3]",
          body: "`2 > 1` is true, and 3 is not in `result` yet, so it is appended.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "count > limit", left: "2", op: ">", right: "1", result: "True" },
            { kind: "array", label: "result", values: [3], states: { 0: "found" } },
          ],
        },
        {
          title: "Count 2: nums.count(2) = 1 → skip",
          body:
            "Recount the second candidate: 2 appears once, and `1 > 1` is false. It is dropped even though its counter `k2` was positive - exactly why verification cannot be skipped.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "muted", 1: "compare", 2: "muted" },
            },
            { kind: "calc", label: "count > limit", left: "1", op: ">", right: "1", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "count(2)", value: "1" },
                { name: "limit", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return [3]",
          body:
            "Both candidates are checked and only 3 qualifies: `[3]`.\n\nThe run is O(n) time and O(1) space - two candidates, two counters, one verification pass. On `[1,1,1,3,3,2,2,2]` the cancellations leave candidates 1 and 2, and each count `3 > 8 // 3 = 2` keeps both → `[1, 2]`.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            { kind: "answer", label: "return", value: "[3]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
