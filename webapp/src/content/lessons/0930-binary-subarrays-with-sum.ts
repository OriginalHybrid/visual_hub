import type { Lesson } from "../../lib/types";

export const binarySubarraysWithSum: Lesson = {
  question: 930,
  statement:
    "Given a binary array `nums` and an integer `goal`, return the number of non-empty subarrays whose sum is exactly `goal`.",
  example: {
    input: "nums = [1,0,1,0,1], goal = 2",
    output: "4",
    explanation:
      "The valid subarrays are [0..2] = [1,0,1], [0..3] = [1,0,1,0], [1..4] = [0,1,0,1] and [2..4] = [1,0,1].",
  },
  tags: ["Array", "Prefix Sum", "Sliding Window", "Hash Table"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Pin every start, extend the end, and count whenever the running sum hits goal.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in 0..n-1:",
        "    total = 0",
        "    for j in i..n-1:",
        "        total += nums[j]",
        "        if total == goal: count += 1",
        "return count",
      ],
      code: `def num_subarrays_with_sum(nums, goal):
    count = 0
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            if total == goal:
                count += 1
    return count`,
      steps: [
        {
          title: "Every start, every end",
          body:
            "A subarray is fixed by a start `i` and an end `j ≥ i`. The most literal plan: for each start, walk the end to the right while keeping the running sum, and count whenever the sum equals `goal`.\n\nWith `n = 5` there are 5·6/2 = 15 subarrays, so at most 15 additions - fine here, painful for large inputs.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "i pins the start of the current subarray",
            },
            {
              kind: "vars",
              items: [
                { name: "goal", value: "2" },
                { name: "n", value: "5" },
                { name: "subarrays", value: "15" },
              ],
            },
          ],
        },
        {
          title: "j = 0: total = 0 + 1 = 1",
          body:
            "`total` resets to 0 for each start, then absorbs `nums[j]` as `j` grows.\n\nFirst addition: `0 + 1 = 1`. Compare with `goal = 2` - not equal, so nothing is counted.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < goal 2",
            },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "j = 1: total = 1 + 0 = 1",
          body:
            "Extend the same window: `nums[1] = 0`, so the sum does not move.\n\nStill 1 ≠ 2. A zero can never push the sum toward the goal - it just makes the subarray longer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < goal 2",
            },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "j = 2: total = 1 + 1 = 2 → count 1",
          body:
            "Adding `nums[2] = 1` makes the sum exactly 2.\n\n`[0..2] = [1, 0, 1]` is the first valid subarray, so `count` becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "equals goal 2",
            },
            { kind: "vars", items: [{ name: "total", value: "2" }, { name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "j = 3: total = 2 + 0 = 2 → count 2",
          body:
            "The next value is another 0, so the sum stays 2 and the check passes again - the longer subarray `[0..3] = [1, 0, 1, 0]` also sums to 2.\n\n`count` becomes 2. One extra zero created one extra valid subarray.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "0",
              result: "2",
              verdict: "match",
              verdictText: "equals goal 2",
            },
            { kind: "vars", items: [{ name: "total", value: "2" }, { name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "j = 4: total = 2 + 1 = 3 → too big",
          body:
            "The last 1 pushes the sum to 3. Every value is non-negative, so extending this window can never bring it back down to 2 - yet the naive loop would keep scanning.\n\nNo count here. Then `i` moves to 1 and everything restarts.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > goal 2",
            },
            { kind: "vars", items: [{ name: "total", value: "3" }, { name: "count", value: "2" }] },
          ],
        },
        {
          title: "i = 1, j = 4: total = 1 + 1 = 2 → count 3",
          body:
            "Restart from `i = 1` with `total = 0`. The running sums are 0, 1, 1, 2: the first three ends miss and `[1..4] = [0, 1, 0, 1]` finally hits 2.\n\n`count` becomes 3 - and all the work from `i = 0` was thrown away and redone.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "equals goal 2",
            },
            { kind: "vars", items: [{ name: "total", value: "2" }, { name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 2, j = 4: total = 1 + 1 = 2 → count 4",
          body:
            "Start at 2: `nums[2] = 1`, the 0 keeps it at 1, and the final 1 brings it to 2.\n\n`[2..4] = [1, 0, 1]` counts - `count` becomes 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 4 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "equals goal 2",
            },
            { kind: "vars", items: [{ name: "total", value: "2" }, { name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Starts 3 and 4 add nothing",
          body:
            "From `i = 3` the running sums are 0 and 1; from `i = 4` only 1. Neither start can reach 2.\n\nAll 15 subarrays have now been examined.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active", 4: "active" },
              pointers: [{ name: "i", index: 3 }],
              caption: "no start from here can reach goal 2",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "4" },
                { name: "checked", value: "15" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "The four subarrays summing to 2 are `[0..2]`, `[0..3]`, `[1..4]` and `[2..4]`.\n\nThe nested loop spent ~n²/2 additions to find them - the next approaches cut that to one pass.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "prefix-count",
      name: "Prefix sum + count map",
      tagline: "A subarray sums to goal exactly when two prefixes differ by goal - count matching prefixes in a map.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count = {0: 1}          # prefix value → how often seen",
        "prefix = 0",
        "result = 0",
        "for x in nums:",
        "    prefix += x",
        "    result += count.get(prefix - goal, 0)",
        "    count[prefix] = count.get(prefix, 0) + 1",
        "return result",
      ],
      code: `def num_subarrays_with_sum(nums, goal):
    count = {0: 1}
    prefix = 0
    result = 0
    for x in nums:
        prefix += x
        result += count.get(prefix - goal, 0)
        count[prefix] = count.get(prefix, 0) + 1
    return result`,
      steps: [
        {
          title: "A sum is a difference of prefixes",
          body:
            "A subarray ending here sums to `goal` exactly when an earlier prefix equalled `prefix - goal`. So instead of rescanning starts, remember every prefix value in a map.\n\n`count` maps prefix value → how many times it appeared. It is seeded with `{0: 1}` so subarrays that start at index 0 are counted too.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              caption: "we walk left to right, one pass",
            },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "0" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: prefix = 0 + 1 = 1",
          body:
            "Add the first value to the running prefix.\n\nThe partner we need is `1 - 2 = -1`. Only 0 is in the map, so `result` gains nothing. Then store the new prefix: `count[1] = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", label: "prefix", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "need = prefix − goal", left: "1", op: "−", right: "2", result: "−1" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup −1", value: "miss", state: "muted" }, { name: "result", value: "0" }] },
          ],
        },
        {
          title: "x = 0: prefix = 1 + 0 = 1",
          body:
            "A zero leaves the prefix unchanged. The partner is still `1 - 2 = -1`, still missing.\n\nBut prefix 1 already exists, so its counter grows to 2 - two different subarrays end here with the same prefix value.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "prefix", left: "1", op: "+", right: "0", result: "1" },
            { kind: "calc", label: "need = prefix − goal", left: "1", op: "−", right: "2", result: "−1" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup −1", value: "miss", state: "muted" }, { name: "result", value: "0" }] },
          ],
        },
        {
          title: "x = 1: prefix = 1 + 1 = 2",
          body:
            "The prefix becomes 2. This time the partner `2 - 2 = 0` **is** in the map, with count 1.\n\nOne occurrence means one subarray ending here sums to 2 (it is `[0..2]`), so `result` becomes 1. Store `count[2] = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "prefix", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "need = prefix − goal", left: "2", op: "−", right: "2", result: "0" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1", state: "found" },
                { key: "1", value: "2" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup 0", value: "hit ×1", state: "found" }, { name: "result", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 0: prefix = 2 + 0 = 2",
          body:
            "The prefix stays 2, the partner 0 is found again, and `result` grows to 2 - the subarray `[0..3]`.\n\n`count[2]` becomes 2: two prefixes equal 2 now, so a future lookup of 2 would add 2 at once.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", label: "prefix", left: "2", op: "+", right: "0", result: "2" },
            { kind: "calc", label: "need = prefix − goal", left: "2", op: "−", right: "2", result: "0" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1", state: "found" },
                { key: "1", value: "2" },
                { key: "2", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup 0", value: "hit ×1", state: "found" }, { name: "result", value: "2", state: "found" }] },
          ],
        },
        {
          title: "x = 1: prefix = 2 + 1 = 3",
          body:
            "The last prefix is 3 and the partner is `3 - 2 = 1`, which was seen **twice**.\n\nEach occurrence is the start of a valid subarray (`[1..4]` and `[2..4]`), so `result = 2 + 2 = 4`. Store `count[3] = 1` and the loop ends.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "calc", label: "prefix", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "need = prefix − goal", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "2" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup 1", value: "hit ×2", state: "found" }, { name: "result", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "One pass: each element triggers one addition, one lookup and one store. `O(n)` time, `O(n)` space for the map.\n\nCompare with the brute force, which redid the same additions from every start.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count (final)",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers (at most k)",
      tagline: "Count subarrays with sum ≤ k in one sliding window, then subtract k = goal − 1 from k = goal.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count_at_most(nums, limit):       # subarrays with sum ≤ limit",
        "    if limit < 0: return 0",
        "    left = total = count = 0",
        "    for right, x in enumerate(nums):",
        "        total += x",
        "        while total > limit:       # window too big → shrink",
        "            total -= nums[left]; left += 1",
        "        count += right - left + 1  # all starts left..right fit",
        "    return count",
        "answer = count_at_most(nums, goal) - count_at_most(nums, goal - 1)",
      ],
      code: `def count_at_most(nums, limit):
    if limit < 0:
        return 0
    left = total = count = 0
    for right, x in enumerate(nums):
        total += x
        while total > limit:
            total -= nums[left]
            left += 1
        count += right - left + 1
    return count

def num_subarrays_with_sum(nums, goal):
    return count_at_most(nums, goal) - count_at_most(nums, goal - 1)`,
      steps: [
        {
          title: "Count at most k, then subtract",
          body:
            "Counting subarrays with sum **exactly** `goal` is awkward for a sliding window. Counting those with sum **at most** `k` is easy - the window only ever shrinks when it gets too big.\n\nLet `f(k)` be that count. Every subarray with sum ≤ goal either has sum ≤ goal−1 or exactly goal, so `exactly goal = f(goal) - f(goal - 1)`.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
              caption: "window [left..right], sum = total",
            },
            {
              kind: "vars",
              items: [
                { name: "goal", value: "2" },
                { name: "f(2)", value: "?" },
                { name: "f(1)", value: "?" },
              ],
            },
          ],
        },
        {
          title: "f(2), right = 0: total = 0 + 1 = 1",
          body:
            "`total` is the sum of the window `[left..right]`. Adding `nums[0] = 1` gives 1 ≤ 2, so the window fits.\n\nEvery window ending at 0 that fits: just `[0..0]`. Add `right - left + 1 = 1`, so `count = 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "limit = 2", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "f(2), right = 2: total = 1 + 1 = 2",
          body:
            "At `right = 1` the 0 kept the total at 1 and added 2 windows (count 3). Now add `nums[2] = 1`: `total = 2`, still ≤ 2.\n\nAll windows ending at 2 that fit start at 0, 1 or 2, so add 3: `count = 6`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "limit = 2", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2" }, { name: "count", value: "6" }] },
          ],
        },
        {
          title: "f(2), right = 4: total = 2 + 1 = 3 → shrink",
          body:
            "At `right = 3` a 0 kept the total at 2 (count 10). The last 1 now makes `total = 3 > 2`, so the while loop drops `nums[left] = 1`: `3 - 1 = 2` and `left` becomes 1.\n\nWindow `[1..4]` fits, and its 4 possible starts (1, 2, 3, 4) are added: `count = 14`. That is `f(2)`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            { kind: "calc", label: "limit = 2", left: "2", op: "+", right: "1", result: "3", verdict: "too-big", verdictText: "3 > 2 → shrink" },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2" }, { name: "count", value: "14" }] },
          ],
        },
        {
          title: "f(1), right = 2: total = 2 → shrink to 1",
          body:
            "Reset for `limit = 1`. Rights 0 and 1 gave counts 1 and then 3. At `right = 2` adding the 1 makes `total = 2 > 1`.\n\nDrop `nums[0] = 1`: `2 - 1 = 1`, `left = 1`. Add `right - left + 1 = 2`, so `count = 5`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "limit = 1", left: "1", op: "+", right: "1", result: "2", verdict: "too-big", verdictText: "2 > 1 → shrink" },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "count", value: "5" }] },
          ],
        },
        {
          title: "f(1), right = 4: shrink twice",
          body:
            "At `right = 3` the total stayed 1 (count 8). The last 1 makes `total = 2 > 1` again - and this time the window shrinks twice:\n\n`2 - nums[1] = 2 - 0 = 2` - a zero changes nothing, `left` → 2. Still too big: `2 - nums[2] = 2 - 1 = 1`, `left` → 3. Add `4 - 3 + 1 = 2`, so `count = 10` = `f(1)`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 0, 1],
              states: { 1: "out", 2: "out", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2", verdict: "too-big", verdictText: "still > 1" },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "count", value: "10" }] },
          ],
        },
        {
          title: "14 − 10 = 4 → answer",
          body:
            "`f(2) = 14` subarrays have sum ≤ 2 and `f(1) = 10` have sum ≤ 1. Their difference is exactly the count with sum 2.\n\nEach index enters and leaves each window at most once, so both passes are `O(n)`; the extra storage is a few counters, `O(1)`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "14", op: "−", right: "10", result: "4", verdict: "match", verdictText: "sum exactly 2" },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
