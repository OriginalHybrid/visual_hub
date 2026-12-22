import type { Lesson } from "../../lib/types";

export const maximumNumberOfNonOverlappingSubarraysWithSumEqualsTarget: Lesson = {
  question: 1546,
  statement:
    "Given an integer array `nums` and an integer `target`, return the maximum number of **non-overlapping** subarrays of `nums` such that every one of them sums to exactly `target`.",
  example: {
    input: "nums = [1,1,1,1,1], target = 2",
    output: "2",
    explanation: "Take nums[0..1] = [1,1] and nums[2..3] = [1,1]; no third disjoint subarray of sum 2 fits.",
  },
  tags: ["Array", "Hash Table", "Prefix Sum", "Greedy"],
  approaches: [
    {
      id: "prefix-sums-dp",
      name: "Prefix sums + DP",
      tagline: "For every end, try every start and let dp remember the best count so far.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "pref = prefix sums of nums      # pref[i] = sum(nums[:i])",
        "dp = [0] * (n + 1)              # dp[i] = best using nums[:i]",
        "for end in 1..n:",
        "    dp[end] = dp[end - 1]       # option: skip nums[end - 1]",
        "    for start in 0..end - 1:",
        "        if pref[end] - pref[start] == target:",
        "            dp[end] = max(dp[end], dp[start] + 1)",
        "return dp[n]",
      ],
      code: `def max_non_overlapping(nums, target):
    n = len(nums)
    pref = [0]
    for num in nums:
        pref.append(pref[-1] + num)
    dp = [0] * (n + 1)
    for end in range(1, n + 1):
        dp[end] = dp[end - 1]
        for start in range(end):
            if pref[end] - pref[start] == target:
                dp[end] = max(dp[end], dp[start] + 1)
    return dp[n]`,
      steps: [
        {
          title: "Prefix sums of nums",
          body:
            "`pref[i]` is the sum of the first `i` numbers, with `pref[0] = 0`. Then the sum of `nums[start:end]` is just `pref[end] - pref[start]` - one subtraction instead of a loop.\n\nFor `[1,1,1,1,1]` that is `[0,1,2,3,4,5]`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 1, 1, 1] },
            {
              kind: "array",
              label: "pref",
              values: [0, 1, 2, 3, 4, 5],
              caption: "pref[i] = sum of the first i numbers",
            },
          ],
        },
        {
          title: "end = 1: no subarray yet",
          body:
            "`dp[1] = dp[0] = 0` (we may always skip). The only start is 0: `pref[1] - pref[0] = 1 - 0 = 1 ≠ 2`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "pref", values: [0, 1, 2, 3, 4, 5], states: { 0: "compare", 1: "active" } },
            { kind: "array", label: "dp", values: [0, 0, 0, 0, 0, 0], states: { 1: "active" } },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "end = 2: [1,1] sums to 2",
          body:
            "`dp[2] = dp[1] = 0` first. Then scan starts: `start = 0` gives `pref[2] - pref[0] = 2 - 0 = 2` - a match! So `dp[2] = max(0, dp[0] + 1) = 1`.\n\n(`start = 1` gives 1, no improvement.)",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "pref", values: [0, 1, 2, 3, 4, 5], states: { 0: "found", 2: "active" } },
            { kind: "array", label: "dp", values: [0, 0, 1, 0, 0, 0], states: { 2: "found" } },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2", verdict: "match", verdictText: "equals target 2" },
          ],
        },
        {
          title: "end = 3: dp stays 1",
          body:
            "`dp[3] = dp[2] = 1`. The scan finds `pref[3] - pref[1] = 3 - 1 = 2`, so `dp[3] = max(1, dp[1] + 1) = 1` - taking that subarray is no better than keeping the earlier best.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "pref", values: [0, 1, 2, 3, 4, 5], states: { 1: "found", 3: "active" } },
            { kind: "array", label: "dp", values: [0, 0, 1, 1, 0, 0], states: { 3: "active" } },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdict: "match", verdictText: "but dp[3] stays 1" },
          ],
        },
        {
          title: "end = 4: a second subarray",
          body:
            "`dp[4] = dp[3] = 1`, then `pref[4] - pref[2] = 4 - 2 = 2` matches. `dp[4] = max(1, dp[2] + 1) = 2` - the best answer before index 2, plus this subarray.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "pref", values: [0, 1, 2, 3, 4, 5], states: { 2: "found", 4: "active" } },
            { kind: "array", label: "dp", values: [0, 0, 1, 1, 2, 0], states: { 4: "found" } },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2", verdict: "match", verdictText: "dp[2] + 1 = 2" },
          ],
        },
        {
          title: "end = 5: still 2",
          body:
            "`dp[5] = dp[4] = 2`; `pref[5] - pref[3] = 5 - 3 = 2` matches, but `dp[3] + 1 = 2`, so nothing improves.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "pref", values: [0, 1, 2, 3, 4, 5], states: { 3: "found", 5: "active" } },
            { kind: "array", label: "dp", values: [0, 0, 1, 1, 2, 2], states: { 5: "active" } },
            { kind: "calc", left: "5", op: "−", right: "3", result: "2", verdict: "match", verdictText: "dp[3] + 1 = 2" },
          ],
        },
        {
          title: "Return dp[5]",
          body:
            "The last cell holds the answer: at most 2 non-overlapping subarrays with sum 2.\n\nO(n²) time (every end scans every start) and O(n) space for the two arrays.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "dp", values: [0, 0, 1, 1, 2, 2], states: { 5: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "two subarrays of sum 2" },
          ],
        },
      ],
    },
    {
      id: "prefix-map-boundary",
      name: "Prefix map + boundary",
      tagline: "A hash map of prefix sums finds subarrays instantly; a moving boundary forbids overlaps.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "lookup = {0: -1}          # prefix sum -> last index seen",
        "count = total = 0, right = -1",
        "for i, num in enumerate(nums):",
        "    total += num",
        "    if total - target in lookup and lookup[total - target] >= right:",
        "        right = i         # the new subarray ends here",
        "        count += 1",
        "    lookup[total] = i     # remember this prefix",
        "return count",
      ],
      code: `def max_non_overlapping(nums, target):
    lookup = {0: -1}
    count = 0
    total = 0
    right = -1
    for i, num in enumerate(nums):
        total += num
        if total - target in lookup and lookup[total - target] >= right:
            right = i
            count += 1
        lookup[total] = i
    return count`,
      steps: [
        {
          title: "Remember prefix sums",
          body:
            "`lookup` maps each prefix sum to the last index where it appeared; `{0: -1}` handles subarrays that start at index 0. `right` marks the end of the last taken subarray, so any new one must start after it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "lookup", entries: [{ key: "0", value: "-1" }] },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "total", value: "0" },
                { name: "right", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "i = 0: total 1, need −1",
          body:
            "Running prefix is `1`. A subarray ending here sums to 2 only if an earlier prefix equals `1 - 2 = -1` - it is not in `lookup`.\n\nSo just remember `1` at index 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 1, 1, 1], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "hash", label: "lookup", entries: [{ key: "0", value: "-1" }, { key: "1", value: "0", state: "new" }] },
            { kind: "calc", left: "1", op: "−", right: "2", result: "−1" },
          ],
        },
        {
          title: "i = 1: need 0 - take it",
          body:
            "`total = 2`; `2 - 2 = 0` is in `lookup` at index −1, which is ≥ `right = -1`. So `nums[0..1]` sums to 2 - commit to it: `right = 1`, `count = 1`.\n\nThen `lookup[2] = 1` is recorded.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 1, 1],
              window: { from: 0, to: 1 },
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "-1", state: "found" },
                { key: "1", value: "0" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdict: "match", verdictText: "0 is in lookup" },
          ],
        },
        {
          title: "i = 2: found but overlapping",
          body:
            "`total = 3`; `3 - 2 = 1` is in `lookup` at index 0. But `0 < right = 1` - that subarray would reuse index 1, which is already taken.\n\nReject it. This boundary check is what makes the greedy safe.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 1, 1, 1], states: { 0: "out", 1: "out", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "-1" },
                { key: "1", value: "0", state: "active" },
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "0 ≥ right = 1?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "i = 3: take the second",
          body:
            "`total = 4`; `4 - 2 = 2`, stored at index 1, and `1 ≥ right = 1`. Take `nums[2..3]`: `count = 2`, `right = 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 1, 1],
              window: { from: 2, to: 3 },
              states: { 0: "out", 1: "out", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "-1" },
                { key: "1", value: "0" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "2" },
                { key: "4", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2", verdict: "match", verdictText: "2 found at index 1" },
          ],
        },
        {
          title: "i = 4: overlapping again",
          body:
            "`total = 5`; `5 - 2 = 3` is at index 2, but `2 < right = 3`. Reject - index 3 is already inside the second subarray.\n\nFinal map entry: `lookup[5] = 4`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 1, 1, 1], states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active" }, pointers: [{ name: "i", index: 4 }] },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "-1" },
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "active" },
                { key: "4", value: "3" },
                { key: "5", value: "4", state: "new" },
              ],
            },
            { kind: "calc", left: "5", op: "−", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "2 ≥ right = 3?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Return count",
          body:
            "Two subarrays were taken. Each number enters the loop once and each dictionary probe is O(1) on average: O(n) time, O(n) space.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "prefix-set-reset",
      name: "Prefix set + reset",
      tagline: "Cut as soon as a prefix difference hits target, then wipe the set - no boundary bookkeeping.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = {0}, total = 0, count = 0",
        "for num in nums:",
        "    total += num",
        "    if total - target in seen:",
        "        count += 1",
        "        seen, total = {0}, 0   # cut: forget everything before",
        "    else:",
        "        seen.add(total)",
        "return count",
      ],
      code: `def max_non_overlapping(nums, target):
    seen = {0}
    total = 0
    count = 0
    for num in nums:
        total += num
        if total - target in seen:
            count += 1
            seen = {0}
            total = 0
        else:
            seen.add(total)
    return count`,
      steps: [
        {
          title: "Seen prefixes start empty",
          body:
            "`seen` holds the running prefix sums since the last cut; `{0}` represents the empty prefix. `total` is the current prefix and `count` the subarrays taken so far.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First 1: total 1, need −1",
          body:
            "`total = 1`. A subarray ending here sums to 2 only if an earlier prefix was `1 - 2 = -1` - not in `seen`.\n\nNo cut, so remember `1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 1, 1, 1], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓", state: "new" }] },
            { kind: "calc", left: "1", op: "−", right: "2", result: "−1" },
          ],
        },
        {
          title: "Second 1: need 0 - cut",
          body:
            "`total = 2`; `2 - 2 = 0` is in `seen` (the empty prefix). So `nums[0..1]` sums to 2 - count it.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 1, 1],
              window: { from: 0, to: 1 },
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓", state: "found" },
                { key: "1", value: "✓" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdict: "match", verdictText: "0 is in seen" },
          ],
        },
        {
          title: "Reset after the cut",
          body:
            "Everything before index 1 is now off-limits - any later subarray must start after it. Clearing `seen` back to `{0}` and `total` to 0 enforces exactly that.\n\nTaking the earliest-ending subarray is always safe: it leaves the most room for the rest.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "found" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Third 1: seen = {0, 1}",
          body: "Fresh start: `total = 1`; `1 - 2 = -1` is missing again, so add `1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 1, 1, 1], states: { 0: "out", 1: "out", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓", state: "new" }] },
            { kind: "calc", left: "1", op: "−", right: "2", result: "−1" },
          ],
        },
        {
          title: "Fourth 1: need 0 again",
          body: "`total = 2`; `0` is in `seen`, so `nums[2..3]` sums to 2. `count = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 1, 1],
              window: { from: 2, to: 3 },
              states: { 0: "out", 1: "out", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓", state: "found" },
                { key: "1", value: "✓" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdict: "match", verdictText: "0 is in seen" },
          ],
        },
        {
          title: "Reset again",
          body: "Same rule: the second subarray is taken, so the map restarts at `{0}` with `total = 0`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2", state: "found" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Last 1: no partner",
          body: "`total = 1`; `-1` is not in `seen`, so no subarray ends here. The last element is simply left over.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 1, 1, 1], states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active" }, pointers: [{ name: "i", index: 4 }] },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓", state: "new" }] },
            { kind: "calc", left: "1", op: "−", right: "2", result: "−1" },
          ],
        },
        {
          title: "Return count",
          body:
            "Two disjoint subarrays were taken. Each number is visited once and each set probe is O(1) on average: O(n) time, O(n) space.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
