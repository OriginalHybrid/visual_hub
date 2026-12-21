import type { Lesson } from "../../lib/types";

export const longestIncreasingSubsequence: Lesson = {
  question: 300,
  statement:
    "Given an integer array `nums`, return the length of the longest strictly increasing subsequence. A subsequence keeps the original order but may skip elements, and strictly increasing means every value is larger than the one before it.",
  example: {
    input: "nums = [10,9,2,5,3,7,101,18]",
    output: "4",
    explanation: "The longest increasing subsequences have length 4, for example [2,3,7,101] or [2,3,7,18].",
  },
  tags: ["Array", "Dynamic Programming", "Binary Search"],
  approaches: [
    {
      id: "recursive-starts",
      name: "Recursive from every start",
      tagline: "For each start, try every larger later value - the most literal reading of the definition.",
      time: "O(2ⁿ)",
      space: "O(n) call stack",
      pseudocode: [
        "best_from(i):                  # longest run starting at i",
        "    best = 1",
        "    for j from i + 1 to n - 1:",
        "        if nums[j] > nums[i]:",
        "            cand = 1 + best_from(j)",
        "            best = max(best, cand)",
        "    return best",
        "return max(best_from(i) for every i)",
      ],
      code: `def length_of_lis(nums):
    def best_from(i):
        best = 1
        for j in range(i + 1, len(nums)):
            if nums[j] > nums[i]:
                cand = 1 + best_from(j)
                best = max(best, cand)
        return best
    return max(best_from(i) for i in range(len(nums)))`,
      steps: [
        {
          title: "Every start is a candidate",
          body:
            "A longest increasing subsequence starts somewhere. `best_from(i)` answers: how long is the longest increasing run that begins exactly at `nums[i]`?\n\nIt tries to extend with every later, larger value. The outer line takes the maximum over all starts.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "best_from(0)", args: "nums[0] = 10", state: "active" }] },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "101 > 10 → recurse into 6",
          body:
            "Inside `best_from(0)`, `j` scans 1…7. Values 9, 2, 5, 3 and 7 are all ≤ 10 - the first greater value is `nums[6] = 101` (18 at index 7 would pass too).\n\nThe comparison is computed first: `101 > 10 = True`, so extending is legal and `best_from(6)` is called.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              states: { 0: "active", 6: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 6, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 6, label: "101 > 10", tone: "amber" }],
            },
            { kind: "calc", left: "101", op: ">", right: "10", result: "True", verdict: "match", verdictText: "can extend the run" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best_from(6)", args: "nums[6] = 101", state: "active" },
                { name: "best_from(0)", args: "waiting on j = 6", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "best_from(6) = 1 → best = 2",
          body:
            "Nothing after index 6 is larger than 101, so `best_from(6)` returns 1. Back in `best_from(0)`: `cand = 1 + 1 = 2`, and `best = max(1, 2) = 2`.\n\nNo other `j` can beat that, so `best_from(0)` returns 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "cand", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              states: { 0: "active", 6: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "best_from(0)", args: "returns 2", state: "returning" }] },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Start 2: 5 > 2 → recurse into 3",
          body:
            "Now the next start, `i = 2` with `nums[2] = 2`. The first later value that is bigger is `5` at index 3.\n\n`5 > 2 = True`, so `best_from(3)` is pushed: how far can a run starting at 5 go?",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "5 > 2", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: ">", right: "2", result: "True", verdict: "match" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best_from(3)", args: "nums[3] = 5", state: "active" },
                { name: "best_from(2)", args: "waiting on j = 3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside 3: 7 > 5 → recurse into 5",
          body:
            "Inside `best_from(3)`, `j` scans 4…7. Only `7` at index 5 (and 101, 18) are larger than 5 - the first hit is `j = 5`.\n\n`7 > 5 = True`, so another frame is pushed. Each frame now waits for the one above it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              states: { 2: "visited", 3: "active", 5: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 5, label: "7 > 5", tone: "amber" }],
            },
            { kind: "calc", left: "7", op: ">", right: "5", result: "True", verdict: "match" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best_from(5)", args: "nums[5] = 7", state: "active" },
                { name: "best_from(3)", args: "waiting on j = 5", state: "waiting" },
                { name: "best_from(2)", args: "waiting on j = 3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Deepest: 18 > 7 → candidate 2",
          body:
            "In the deepest frame `i = 5` (`nums[5] = 7`). At `j = 7`: `18 > 7 = True`, and `best_from(7)` is a leaf returning 1.\n\nSo `cand = 1 + 1 = 2`, and since 101 gave the same, `best_from(5)` returns 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              states: { 5: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 5 },
                { name: "j", index: 7, tone: "mint" },
              ],
              connectors: [{ from: 5, to: 7, label: "18 > 7", tone: "amber" }],
            },
            { kind: "calc", left: "18", op: ">", right: "7", result: "True", verdict: "match" },
            { kind: "calc", label: "cand", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best_from(5)", args: "returns 2", state: "returning" },
                { name: "best_from(3)", args: "waiting", state: "waiting" },
                { name: "best_from(2)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: best_from(3) = 1 + 2 = 3",
          body:
            "`best_from(5)` returned 2, so `best_from(3)` computes `cand = 1 + 2 = 3`. No later `j` beats it, so it returns 3 - the run `5 → 7 → 18`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "cand", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              states: { 3: "active", 5: "visited", 7: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best_from(3)", args: "returns 3", state: "returning" },
                { name: "best_from(2)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: best_from(2) = 1 + 3 = 4",
          body:
            "`best_from(3)` returned 3, so `best_from(2)` gets `cand = 1 + 3 = 4` - the run `2 → 5 → 7 → 18`.\n\nEvery other start returns at most 3 (for example `3 → 7 → 18`), so 4 wins.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "cand", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              states: { 2: "active", 3: "visited", 5: "visited", 7: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "best_from(2)", args: "returns 4", state: "returning" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "The outer `max` over all starts picks `best_from(2) = 4`. One witness run is `[2, 5, 7, 18]`.\n\nThe catch: the same suffixes are recomputed through many paths - `best_from(5)` alone is reached several times. The next approach removes exactly that waste.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "winning run",
              values: [2, 5, 7, 18],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "e.g. [2, 5, 7, 18]" },
          ],
        },
      ],
    },
    {
      id: "dp-quadratic",
      name: "DP ending at i",
      tagline: "Store the best chain ending at each index, then extend it from every smaller predecessor.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [1] * n                  # dp[i]: longest chain ending at i",
        "for i in range(n):",
        "    for j in range(i):        # every predecessor",
        "        if nums[j] < nums[i]:",
        "            cand = dp[j] + 1",
        "            dp[i] = max(dp[i], cand)",
        "return max(dp)",
      ],
      code: `def length_of_lis(nums):
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                cand = dp[j] + 1
                dp[i] = max(dp[i], cand)
    return max(dp) if dp else 0`,
      steps: [
        {
          title: "dp[i] = best chain ending at i",
          body:
            "Memoize the recursion: `dp[i]` is the length of the longest increasing subsequence that ends exactly at `nums[i]`.\n\nEvery element alone is a chain of length 1, so `dp` starts as all ones. For each `i`, every earlier `j` is a potential predecessor.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [10, 9, 2, 5, 3, 7, 101, 18] },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1, 1, 1, 1, 1, 1],
              caption: "dp[i] = longest increasing chain ending at index i",
            },
            { kind: "vars", items: [{ name: "best answer", value: "max(dp) = 1" }] },
          ],
        },
        {
          title: "i = 2: 10 < 2 and 9 < 2 both fail",
          body:
            "For `i = 2` (`nums[2] = 2`) look back at `j = 0` and `j = 1`. Compute both guards first: `10 < 2 = False` and `9 < 2 = False`.\n\nNeither predecessor is smaller, so no candidate is even computed - `dp[2]` stays 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              states: { 0: "compare", 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "10", op: "<", right: "2", result: "False", verdict: "too-big", verdictText: "10 is not smaller than 2" },
            { kind: "calc", left: "9", op: "<", right: "2", result: "False", verdict: "too-big", verdictText: "9 is not smaller than 2" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1, 1, 1, 1, 1, 1],
              states: { 2: "active" },
              caption: "unchanged",
            },
          ],
        },
        {
          title: "i = 3: 2 < 5 → True",
          body:
            "Now `i = 3` (`nums[3] = 5`) with `j = 2` (`nums[2] = 2`). Compute the guard: `2 < 5 = True`.\n\nOnly because it is true do we get to compute a candidate - the update comes one step later.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              states: { 2: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "2 < 5", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True", verdict: "match", verdictText: "j can be a predecessor" },
            { kind: "array", label: "dp", values: [1, 1, 1, 1, 1, 1, 1, 1], states: { 2: "active", 3: "active" } },
          ],
        },
        {
          title: "candidate = dp[2] + 1 = 2",
          body:
            "The chain ending at index 2 has length `dp[2] = 1`. Appending 5 makes it one longer: `1 + 1 = 2`.\n\nThis candidate is computed before `dp[3]` is touched.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "cand", left: "1", op: "+", right: "1", result: "2" },
            { kind: "array", label: "dp", values: [1, 1, 1, 1, 1, 1, 1, 1], states: { 2: "compare", 3: "compare" } },
          ],
        },
        {
          title: "dp[3] = max(1, 2) = 2",
          body:
            "Compare the candidate with the current `dp[3]`: `1 < 2` is true, so the candidate wins and `dp[3] = 2`.\n\nMeaning: the longest chain ending at 5 is `2 → 5`, length 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdict: "match", verdictText: "candidate wins" },
            { kind: "array", label: "dp", values: [1, 1, 1, 2, 1, 1, 1, 1], states: { 3: "found" } },
            { kind: "vars", items: [{ name: "dp[3]", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 4: 2 < 3 → dp[4] = 2",
          body:
            "Same pattern at `i = 4` (`nums[4] = 3`): only `j = 2` is smaller (`2 < 3 = True`), so `cand = 1 + 1 = 2` and `dp[4] = 2`.\n\n`j = 3` holds 5, which is not smaller than 3 - rejected by the guard.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              states: { 2: "compare", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "match" },
            { kind: "calc", label: "cand", left: "1", op: "+", right: "1", result: "2" },
            { kind: "array", label: "dp", values: [1, 1, 1, 2, 2, 1, 1, 1], states: { 4: "found" } },
          ],
        },
        {
          title: "i = 5: 5 < 7 → candidate 3",
          body:
            "Jump to `i = 5` (`nums[5] = 7`). At `j = 3` (value 5): `5 < 7 = True`, and `dp[3] = 2`, so `cand = 2 + 1 = 3`.\n\nBoth numbers are computed before anything is written.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              states: { 3: "compare", 5: "active" },
              pointers: [
                { name: "i", index: 5 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 5, label: "5 < 7", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "<", right: "7", result: "True", verdict: "match" },
            { kind: "calc", label: "cand", left: "2", op: "+", right: "1", result: "3" },
            { kind: "array", label: "dp", values: [1, 1, 1, 2, 2, 1, 1, 1], states: { 3: "active", 5: "compare" } },
          ],
        },
        {
          title: "dp[5] = 3, then j = 4 ties",
          body:
            "`max(1, 3) = 3` → `dp[5] = 3`.\n\nThe next predecessor `j = 4` (value 3) also passes `3 < 7` and gives `dp[4] + 1 = 2 + 1 = 3` - but `3 < 3` is false, so nothing changes.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "cand from j = 4", left: "2", op: "+", right: "1", result: "3", verdictText: "ties dp[5] = 3 → keep" },
            { kind: "array", label: "dp", values: [1, 1, 1, 2, 2, 3, 1, 1], states: { 5: "found" } },
            { kind: "vars", items: [{ name: "dp[5]", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 6: dp[6] = 3 + 1 = 4",
          body:
            "`101` is bigger than every earlier value, so all `j` pass the guard and the best one is the `j` with the largest `dp` - index 5 with `dp[5] = 3`.\n\n`cand = 3 + 1 = 4` → `dp[6] = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              states: { 5: "compare", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", label: "cand", left: "3", op: "+", right: "1", result: "4" },
            { kind: "array", label: "dp", values: [1, 1, 1, 2, 2, 3, 4, 1], states: { 6: "found" } },
          ],
        },
        {
          title: "i = 7: 7 < 18 → 3 + 1 = 4",
          body:
            "For `i = 7` (`nums[7] = 18`), `j = 5` gives `7 < 18 = True` and `cand = 3 + 1 = 4`, so `dp[7] = 4`.\n\nThen `j = 6`: `101 < 18 = False` - the largest element is not a legal predecessor of a smaller one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 2, 5, 3, 7, 101, 18],
              states: { 6: "compare", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "calc", left: "7", op: "<", right: "18", result: "True", verdict: "match" },
            { kind: "calc", label: "cand", left: "3", op: "+", right: "1", result: "4" },
            { kind: "calc", left: "101", op: "<", right: "18", result: "False", verdict: "too-big", verdictText: "101 cannot extend 18" },
            { kind: "array", label: "dp", values: [1, 1, 1, 2, 2, 3, 4, 4], states: { 7: "found" } },
          ],
        },
        {
          title: "Return max(dp) = 4",
          body:
            "The longest chain may end anywhere, so the answer is the largest entry: `max([1, 1, 1, 2, 2, 3, 4, 4]) = 4`.\n\nEvery pair `(j, i)` is compared once: O(n²) time and O(n) space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1, 2, 2, 3, 4, 4],
              states: { 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "patience-tails",
      name: "Patience sorting + bisect",
      tagline: "Keep the smallest possible tail for every run length - one binary search per value.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "tails = []                    # tails[k]: smallest tail of a run of length k+1",
        "for x in nums:",
        "    pos = first index with tails[pos] >= x",
        "    if pos == len(tails):",
        "        tails.append(x)       # x extends the longest run",
        "    else:",
        "        tails[pos] = x        # x is a smaller tail for that length",
        "return len(tails)",
      ],
      code: `import bisect

def length_of_lis(nums):
    tails = []
    for x in nums:
        pos = bisect.bisect_left(tails, x)
        if pos == len(tails):
            tails.append(x)
        else:
            tails[pos] = x
    return len(tails)`,
      steps: [
        {
          title: "tails[k] = smallest tail of runs of length k+1",
          body:
            "Flip the question: for each run length, what is the smallest value a run of that length can end with? Store those tails in one array - it is always sorted.\n\nA smaller tail is always at least as good, because anything that extends a big tail also extends the small one. `tails` starts empty.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [10, 9, 2, 5, 3, 7, 101, 18] },
            { kind: "vars", items: [{ name: "tails", value: "[]" }] },
          ],
        },
        {
          title: "x = 10: append to empty tails",
          body:
            "`pos` is the first index where `tails[pos] >= x`. With `tails` empty there is no such index, so `pos = 0` - and `0 == len(tails)`, hence append.\n\n`tails = [10]`: a run of length 1 can end at 10.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [10, 9, 2, 5, 3, 7, 101, 18], pointers: [{ name: "x", index: 0 }] },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "pos = len → append" },
            { kind: "array", label: "tails", values: [10], states: { 0: "found" }, indexLabels: [1] },
          ],
        },
        {
          title: "x = 9: 10 ≥ 9 → pos 0",
          body:
            "Binary search for the first tail that is not smaller than 9. The only tail is 10, and `10 >= 9`, so the answer index is 0.\n\nBut `pos = 0` is not the end of the array - the next step acts on that.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [10, 9, 2, 5, 3, 7, 101, 18], pointers: [{ name: "x", index: 1 }] },
            { kind: "calc", left: "10", op: "≥", right: "9", result: "True", verdict: "match", verdictText: "first tail ≥ 9 is at 0" },
            { kind: "array", label: "tails", values: [10], states: { 0: "compare" }, indexLabels: [1] },
          ],
        },
        {
          title: "Replace tails[0] = 9",
          body:
            "`pos = 0` is inside the array (`0 < 1`), so overwrite instead of appending: `tails = [9]`.\n\nWhy is that safe? A length-1 run ending in 9 is at least as extendable as one ending in 10 - we lose nothing.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "0", op: "<", right: "1", result: "True", verdictText: "pos is inside → replace" },
            { kind: "array", label: "tails", values: [9], states: { 0: "found" }, indexLabels: [1] },
          ],
        },
        {
          title: "x = 2: same move → tails = [2]",
          body:
            "`9 >= 2`, so `pos = 0` again, and again we replace: `tails = [2]`. The array stays sorted and every tail only shrinks.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "9", op: "≥", right: "2", result: "True", verdict: "match" },
            { kind: "array", label: "tails", values: [2], states: { 0: "found" }, indexLabels: [1] },
          ],
        },
        {
          title: "x = 5: nothing ≥ 5 → append",
          body:
            "Now `2 < 5`: the only tail is smaller, so the search runs off the end: `pos = 1 = len(tails)`. Append.\n\n`tails = [2, 5]` - there is now a run of length 2 ending at 5.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [10, 9, 2, 5, 3, 7, 101, 18], pointers: [{ name: "x", index: 3 }] },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True", verdictText: "every tail is smaller → pos = len" },
            { kind: "array", label: "tails", values: [2, 5], states: { 1: "found" }, indexLabels: [1, 2] },
          ],
        },
        {
          title: "x = 3: binary search between 2 and 5",
          body:
            "Search 3 in `tails = [2, 5]`. Midpoint 1 holds 5: `5 >= 3 = True`, so the position is at most 1. Midpoint 0 holds 2: `2 < 3`, so it is not 0.\n\n`pos = 1`, exactly the index of 5.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "5", op: "≥", right: "3", result: "True", verdictText: "pos ≤ 1" },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdictText: "pos ≠ 0 → pos = 1" },
            { kind: "array", label: "tails", values: [2, 5], states: { 0: "visited", 1: "compare" }, indexLabels: [1, 2] },
          ],
        },
        {
          title: "Replace tails[1] = 3 → [2, 3]",
          body: "Overwrite index 1: a run of length 2 can now end at 3 instead of 5. `tails = [2, 3]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "array", label: "tails", values: [2, 3], states: { 1: "found" }, indexLabels: [1, 2] }],
        },
        {
          title: "x = 7 and 101: both extend",
          body:
            "7 is bigger than every tail, so `pos = 2 = len` → append → `[2, 3, 7]`. Then 101 is bigger still → append → `[2, 3, 7, 101]`.\n\nTwo appends in a row: the longest run is now 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "<", right: "7", result: "True", verdictText: "nothing ≥ 7 → append" },
            { kind: "array", label: "tails", values: [2, 3, 7, 101], states: { 2: "found", 3: "found" }, indexLabels: [1, 2, 3, 4] },
          ],
        },
        {
          title: "x = 18: 7 < 18 but 101 ≥ 18",
          body:
            "Search 18 in `[2, 3, 7, 101]`: 7 is smaller than 18, 101 is not. So the first tail ≥ 18 sits at index 3.\n\n`pos = 3` is not `len(tails) = 4` → replace.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "101", op: "≥", right: "18", result: "True", verdictText: "pos ≤ 3" },
            { kind: "calc", left: "7", op: "<", right: "18", result: "True", verdictText: "pos ≠ 2 → pos = 3" },
            { kind: "array", label: "tails", values: [2, 3, 7, 101], states: { 2: "visited", 3: "compare" }, indexLabels: [1, 2, 3, 4] },
          ],
        },
        {
          title: "Replace tails[3] = 18",
          body:
            "`tails = [2, 3, 7, 18]` - the length-4 slot can end at 18 now, still 4 slots.\n\nCareful: `tails` is not itself the LIS. It can mix elements that never appeared together; only its length is guaranteed.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "array", label: "tails", values: [2, 3, 7, 18], states: { 3: "found" }, indexLabels: [1, 2, 3, 4] }],
        },
        {
          title: "Return len(tails) = 4",
          body:
            "The answer is the number of slots, not their values: 4.\n\nEach value costs one binary search over at most n tails, so the whole scan is O(n log n) - and `tails` is always sorted, which is what makes `bisect` legal.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "tails", values: [2, 3, 7, 18], states: { 0: "found", 1: "found", 2: "found", 3: "found" }, indexLabels: [1, 2, 3, 4] },
            { kind: "answer", label: "return", value: "4", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
