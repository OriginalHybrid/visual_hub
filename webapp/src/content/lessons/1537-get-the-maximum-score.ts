import type { Lesson } from "../../lib/types";

export const getTheMaximumScore: Lesson = {
  question: 1537,
  statement:
    "You are given two sorted arrays `nums1` and `nums2` of distinct integers. A valid path starts at index 0 of either array, moves forward, may switch from one array to the other at a value that appears in both, and ends at the end of either array. Return the maximum possible sum of a path, modulo `10^9 + 7`.",
  example: {
    input: "nums1 = [2,4,5,8,10], nums2 = [4,6,8,9]",
    output: "30",
    explanation:
      "Path 2 → 4 → 6 → 8 → 10: switch at the shared 4 and again at the shared 8, sum = 30.",
  },
  tags: ["Array", "Two Pointers", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Explore every path",
      tagline: "At every shared value, try both staying and switching - keep the best.",
      time: "O(2^k · (m + n))",
      space: "O(k)",
      pseudocode: [
        "def walk(arr, other, i):",
        "    total = 0",
        "    while i < len(arr):",
        "        total += arr[i]",
        "        if arr[i] in other:            # shared value",
        "            j = other.index(arr[i]) + 1",
        "            stay = walk(arr, other, i + 1)",
        "            jump = walk(other, arr, j)",
        "            return total + max(stay, jump)",
        "        i += 1",
        "    return total",
        "return max(walk(nums1, nums2, 0), walk(nums2, nums1, 0)) % MOD",
      ],
      code: `def max_score(nums1, nums2):
    def walk(arr, other, i):
        total = 0
        while i < len(arr):
            total += arr[i]
            if arr[i] in other:
                j = other.index(arr[i]) + 1
                stay = walk(arr, other, i + 1)
                jump = walk(other, arr, j)
                return total + max(stay, jump)
            i += 1
        return total
    return max(walk(nums1, nums2, 0),
               walk(nums2, nums1, 0)) % (10**9 + 7)`,
      steps: [
        {
          title: "Two possible starting arrays",
          body:
            "A path may start at index 0 of either array, so `walk(nums1, nums2, 0)` and `walk(nums2, nums1, 0)` are both explored and we keep the larger result.\n\n`walk(arr, other, i)` sums from `arr[i]` to the end, and at every shared value it may also jump into `other`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums1", values: [2, 4, 5, 8, 10] },
            { kind: "array", label: "nums2", values: [4, 6, 8, 9] },
            {
              kind: "vars",
              items: [{ name: "candidates", value: "start in nums1 or nums2" }],
            },
          ],
        },
        {
          title: "Walk nums1: 2 + 4 = 6, shared 4",
          body:
            "Starting in `nums1`: add 2, add 4 → `total = 6`. The value 4 also exists in `nums2`, so this is a junction - the path can stay in `nums1` or switch to `nums2`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 4, 5, 8, 10],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [4, 6, 8, 9],
              states: { 0: "found" },
            },
            {
              kind: "frames",
              label: "calls",
              frames: [{ name: "walk(nums1, i=0)", args: "total = 6 at shared 4", state: "active" }],
            },
          ],
        },
        {
          title: "Stay branch returns 23",
          body:
            "Staying in `nums1` after 4: add 5, hit shared 8, where the best continuation is `max(10, 9) = 10` → `8 + 10 = 18`; plus 5 → `23`.\n\nThat is the full path 5 → 8 → 10 from index 2 to the end.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "walk(nums1, i=2)", args: "returns 23", state: "returning" },
                { name: "walk(nums1, i=0)", args: "waiting on the branch", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums1",
              values: [2, 4, 5, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active", 4: "found" },
            },
            { kind: "vars", items: [{ name: "stay", value: "23", state: "new" }] },
          ],
        },
        {
          title: "Switch branch returns 24",
          body:
            "Switching at 4 into `nums2` from index 1: add 6, hit shared 8, best continuation `max(9, 10) = 10` → `8 + 10 = 18`; plus 6 → `24`.\n\nThat path is 6 → 8 → 10.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "walk(nums2, i=1)", args: "returns 24", state: "returning" },
                { name: "walk(nums1, i=0)", args: "waiting on the branch", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums2",
              values: [4, 6, 8, 9],
              states: { 0: "visited", 1: "active", 2: "active", 3: "found" },
            },
            { kind: "vars", items: [{ name: "jump", value: "24", state: "new" }] },
          ],
        },
        {
          title: "Pick the better branch: 6 + 24 = 30",
          body:
            "`max(stay, jump) = max(23, 24) = 24`. Add the 6 already collected → `30`.\n\nThis is the best score for a path that starts in `nums1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "walk(nums1, 0)",
              left: "6",
              op: "+",
              right: "24",
              result: "30",
              verdict: "match",
              verdictText: "24 beats stay = 23",
            },
            {
              kind: "array",
              label: "nums1",
              values: [2, 4, 5, 8, 10],
              states: { 0: "found", 1: "found", 4: "found" },
            },
          ],
        },
        {
          title: "The other start scores 28",
          body:
            "Starting in `nums2`: 4 is shared, stay gives 24 and switch gives 23, so `4 + max(24, 23) = 28`.\n\nBoth starting points are now evaluated.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "walk(nums2, 0)",
              left: "4",
              op: "+",
              right: "24",
              result: "28",
              verdictText: "max(24, 23) = 24",
            },
            {
              kind: "vars",
              items: [
                { name: "start nums1", value: "30" },
                { name: "start nums2", value: "28" },
              ],
            },
          ],
        },
        {
          title: "Overall max(30, 28) = 30",
          body:
            "Take the larger of the two starting choices and apply the modulus (30 is far below `10^9 + 7`).\n\nThe brute force is correct but re-explores the same suffixes again and again - that is what the next approach fixes.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "30",
              sub: "mod 10^9 + 7 · exponential branching",
            },
          ],
        },
      ],
    },
    {
      id: "memoized",
      name: "Memoized paths",
      tagline: "Same branching, but cache each (array, index) result so shared states are computed once.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "arrs = [nums1, nums2]",
        "pos = [{value: index} for each array]",
        "memo = {}",
        "def walk(which, i):",
        "    if (which, i) in memo: return memo[(which, i)]",
        "    total = best = 0",
        "    for k in range(i, len(arrs[which])):",
        "        total += arrs[which][k]",
        "        if arrs[which][k] in pos[other]:",
        "            best = max(best, total + walk(other, pos[other][value] + 1))",
        "    memo[(which, i)] = max(best, total)",
        "    return memo[(which, i)]",
        "return max(walk(0, 0), walk(1, 0)) % MOD",
      ],
      code: `def max_score(nums1, nums2):
    arrs = [nums1, nums2]
    pos = [{v: i for i, v in enumerate(a)} for a in arrs]
    memo = {}
    def walk(which, i):
        if (which, i) in memo:
            return memo[(which, i)]
        arr, other = arrs[which], pos[1 - which]
        total = best = 0
        k = i
        while k < len(arr):
            total += arr[k]
            if arr[k] in other:
                best = max(best, total + walk(1 - which, other[arr[k]] + 1))
            k += 1
        memo[(which, i)] = max(best, total)
        return memo[(which, i)]
    return max(walk(0, 0), walk(1, 0)) % (10**9 + 7)`,
      steps: [
        {
          title: "Same recursion, plus a cache",
          body:
            "Add `memo = {}` keyed by `(which, i)` - which array we are walking and where. Before computing anything, check whether that exact suffix was already solved.\n\n`pos` maps each value to its index, so \"is this value shared?\" costs O(1).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums1", values: [2, 4, 5, 8, 10] },
            { kind: "array", label: "nums2", values: [4, 6, 8, 9] },
            {
              kind: "hash",
              label: "memo",
              entries: [],
              emptyHint: "nothing cached yet",
            },
          ],
        },
        {
          title: "walk(0,0) reaches shared 4",
          body:
            "Same walk as before: 2 + 4 = 6, and 4 is in `nums2` → branch into `walk(0,2)` (stay) and `walk(1,1)` (switch).",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 4, 5, 8, 10],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [4, 6, 8, 9],
              states: { 0: "found" },
            },
            {
              kind: "frames",
              label: "calls",
              frames: [{ name: "walk(0, 0)", args: "total = 6 at shared 4", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
          ],
        },
        {
          title: "Stay branch caches 23",
          body:
            "`walk(0,2)` walks 5 and 8. At 8 it needs `walk(0,4) = 10` and `walk(1,3) = 9`, so `8 + 10 = 18`, plus 5 → 23.\n\nAll three results are stored: `(0,4)→10`, `(1,3)→9`, `(0,2)→23`.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "walk(0, 2)", args: "returns 23", state: "returning" },
                { name: "walk(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 4)", value: "10", state: "new" },
                { key: "(1, 3)", value: "9", state: "new" },
                { key: "(0, 2)", value: "23", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Switch branch hits the cache",
          body:
            "`walk(1,1)` walks 6 and 8 - and at 8 it needs exactly `(1,3)` and `(0,4)`, already cached. Both lookups return instantly: `8 + max(9, 10) = 18`, plus 6 → 24.\n\nOnly `(1,1)` is new: 24.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [{ name: "walk(1, 1)", args: "two cache hits at 8", state: "active" }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 1)", value: "24", state: "new" },
                { key: "(1, 3)", value: "9", state: "found" },
                { key: "(0, 4)", value: "10", state: "found" },
                { key: "(0, 2)", value: "23", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Finish walk(0,0): 6 + 24 = 30",
          body: "With both branches cached, the top call picks the max: `6 + max(23, 24) = 30`, and stores `(0,0) → 30`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "walk(0, 0)",
              left: "6",
              op: "+",
              right: "24",
              result: "30",
              verdict: "match",
              verdictText: "max(23, 24) = 24",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 0)", value: "30", state: "new" },
                { key: "(0, 2)", value: "23" },
                { key: "(1, 1)", value: "24" },
              ],
            },
          ],
        },
        {
          title: "walk(1,0) reuses everything: 28",
          body:
            "Starting in `nums2`: 4 is shared, and both branches are already cached - `walk(1,1) = 24`, `walk(0,2) = 23` → `4 + 24 = 28`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "walk(1, 0)",
              left: "4",
              op: "+",
              right: "24",
              result: "28",
              verdictText: "two cache hits",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 0)", value: "28", state: "new" },
                { key: "(1, 1)", value: "24", state: "found" },
                { key: "(0, 2)", value: "23", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: max(30, 28) = 30",
          body:
            "Each `(array, index)` state is computed at most once, so the exponential tree collapses to O(m + n) work - at the cost of O(m + n) memory.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "30",
              sub: "memoized · O(m + n) time and space",
            },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers with running sums",
      tagline: "Sweep both sorted arrays together; at each shared value bank the larger running sum.",
      time: "O(m + n)",
      space: "O(1)",
      pseudocode: [
        "i = j = 0; sum1 = sum2 = 0; result = 0",
        "while i < len(nums1) or j < len(nums2):",
        "    if nums2 exhausted or nums1[i] < nums2[j]:",
        "        sum1 += nums1[i]; i += 1",
        "    elif nums1 exhausted or nums2[j] < nums1[i]:",
        "        sum2 += nums2[j]; j += 1",
        "    else:                          # shared value",
        "        result += max(sum1, sum2) + nums1[i]",
        "        sum1 = sum2 = 0; i += 1; j += 1",
        "return (result + max(sum1, sum2)) % MOD",
      ],
      code: `def max_score(nums1, nums2):
    MOD = 10**9 + 7
    i = j = 0
    sum1 = sum2 = 0
    result = 0
    while i < len(nums1) or j < len(nums2):
        if j == len(nums2) or (i < len(nums1) and nums1[i] < nums2[j]):
            sum1 += nums1[i]
            i += 1
        elif i == len(nums1) or nums2[j] < nums1[i]:
            sum2 += nums2[j]
            j += 1
        else:
            result = (result + max(sum1, sum2) + nums1[i]) % MOD
            sum1 = sum2 = 0
            i += 1
            j += 1
    return (result + max(sum1, sum2)) % MOD`,
      steps: [
        {
          title: "Walk both arrays together",
          body:
            "Instead of choosing branches, sweep both sorted arrays with `i` and `j`. Keep `sum1` and `sum2` - the sums collected since the last shared value - and `result`, the best score banked so far.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 4, 5, 8, 10],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [4, 6, 8, 9],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "0" },
                { name: "sum2", value: "0" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "2 < 4 → add 2 to sum1",
          body:
            "Compare the fronts: `nums1[0] = 2` is smaller than `nums2[0] = 4`, so 2 can only belong to a nums1 segment. Add it and advance `i`.\n\n`sum1 = 2`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 4, 5, 8, 10],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [4, 6, 8, 9],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "2" },
                { name: "sum2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "4 = 4 → shared value",
          body:
            "Both fronts are 4 - a junction. The running sums are 2 (nums1 side) and 0 (nums2 side); a path can only arrive through one of them, so bank `max(2, 0) = 2` and add the shared 4 → `result = 6`.\n\nThen reset both sums and advance both pointers.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 4, 5, 8, 10],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [4, 6, 8, 9],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "bank",
              left: "2",
              op: "+",
              right: "4",
              result: "6",
              verdict: "match",
              verdictText: "max(2, 0) = 2, plus the shared 4",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "6" },
                { name: "sum1", value: "0" },
                { name: "sum2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "5 < 6 → sum1 = 5",
          body: "`nums1[2] = 5` vs `nums2[1] = 6`: 5 is smaller → `sum1 = 5`, `i = 3`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 4, 5, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [4, 6, 8, 9],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "5" },
                { name: "sum2", value: "0" },
                { name: "result", value: "6" },
              ],
            },
          ],
        },
        {
          title: "8 > 6 → sum2 = 6",
          body: "Now `nums1[3] = 8` vs `nums2[1] = 6`: 6 is smaller → `sum2 = 6`, `j = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 4, 5, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [4, 6, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "5" },
                { name: "sum2", value: "6" },
                { name: "result", value: "6" },
              ],
            },
          ],
        },
        {
          title: "8 = 8 → bank max(5, 6) + 8",
          body:
            "Another junction: `max(5, 6) = 6`, plus the shared 8 = 14 → `result = 6 + 14 = 20`. Reset the sums and advance both pointers.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 4, 5, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [4, 6, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "bank",
              left: "6",
              op: "+",
              right: "8",
              result: "14",
              verdict: "match",
              verdictText: "max(5, 6) = 6",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "20" },
                { name: "sum1", value: "0" },
                { name: "sum2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "10 > 9 → sum2 = 9, j is done",
          body: "`nums1[4] = 10` vs `nums2[3] = 9`: take 9 → `sum2 = 9`, and `j` reaches the end of `nums2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 4, 5, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [4, 6, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              caption: "j is past the end",
            },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "0" },
                { name: "sum2", value: "9" },
              ],
            },
          ],
        },
        {
          title: "nums2 exhausted → take 10",
          body: "When `j` is past the end, the only remaining elements are in `nums1`: add 10 → `sum1 = 10`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [2, 4, 5, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [4, 6, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "sum1", value: "10" },
                { name: "sum2", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Finish: 20 + max(10, 9) = 30",
          body:
            "Both arrays are consumed. The last segment must be added too: `result + max(sum1, sum2) = 20 + 10 = 30`.\n\nEvery element was visited once - O(m + n) time and O(1) extra space.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              label: "final segment",
              left: "20",
              op: "+",
              right: "10",
              result: "30",
              verdict: "match",
              verdictText: "max(10, 9) = 10",
            },
            {
              kind: "answer",
              label: "return",
              value: "30",
              sub: "maximum score mod 10^9 + 7",
            },
          ],
        },
      ],
    },
  ],
};
