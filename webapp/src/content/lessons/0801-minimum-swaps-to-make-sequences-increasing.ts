import type { Lesson } from "../../lib/types";

export const minSwapsToMakeSequencesIncreasing: Lesson = {
  question: 801,
  statement:
    "You are given two integer arrays `nums1` and `nums2` of equal length. In one operation you may swap `nums1[i]` with `nums2[i]` at the same index `i`. Return the minimum number of swaps needed to make both arrays strictly increasing.",
  example: {
    input: "nums1 = [1,3,5,4], nums2 = [1,2,3,7]",
    output: "1",
    explanation: "Swap at index 3: nums1 becomes [1,3,5,7] and nums2 becomes [1,2,3,4] - both strictly increasing.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force recursion",
      tagline: "At every index try keep and swap, recurse on both, and return the cheaper one.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "def dfs(i, prev1, prev2):",
        "    if i == n: return 0",
        "    best = inf",
        "    if prev1 < nums1[i] and prev2 < nums2[i]:",
        "        best = min(best, dfs(i+1, nums1[i], nums2[i]))",
        "    if prev1 < nums2[i] and prev2 < nums1[i]:",
        "        best = min(best, 1 + dfs(i+1, nums2[i], nums1[i]))",
        "    return best",
        "return dfs(0, -1, -1)",
      ],
      code: `def min_swap(nums1, nums2):
    n = len(nums1)

    def dfs(i, prev1, prev2):
        if i == n:
            return 0
        best = float("inf")
        if prev1 < nums1[i] and prev2 < nums2[i]:
            best = min(best, dfs(i + 1, nums1[i], nums2[i]))
        if prev1 < nums2[i] and prev2 < nums1[i]:
            best = min(best, 1 + dfs(i + 1, nums2[i], nums1[i]))
        return best

    return dfs(0, -1, -1)`,
      steps: [
        {
          title: "Enter dfs(0, -1, -1)",
          body:
            "`dfs(i, prev1, prev2)` asks one question: from index `i` on, given the last chosen values `prev1` and `prev2`, what is the cheapest way to finish? At the root nothing is chosen, so both are -1 - the arrays are non-negative, so -1 behaves like -∞.\n\nFirst the base check: is `i` already past the end? 0 ≠ 4, so we continue.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, -1, -1)", args: "prev1 = prev2 = -1", state: "active" }],
            },
          ],
        },
        {
          title: "i = 0 · both orders are legal",
          body:
            "Compute the keep check before choosing anything: `prev1 < nums1[0]` is -1 < 1 and `prev2 < nums2[0]` is -1 < 1 - both true. The swap check reads the same two cells crossed: -1 < 1 and -1 < 1, also true because `nums1[0] = nums2[0] = 1`.\n\nTwo legal branches. Follow keep first; swap is tried after it returns.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "keep · prev1 < nums1[0]", left: "-1", op: "<", right: "1", result: "True", verdict: "match", verdictText: "keep allowed" },
            { kind: "calc", label: "keep · prev2 < nums2[0]", left: "-1", op: "<", right: "1", result: "True", verdict: "match", verdictText: "keep allowed" },
          ],
        },
        {
          title: "Keep index 0 → dfs(1, 1, 1)",
          body:
            "Keeping index 0 leaves `nums1[0] = 1` and `nums2[0] = 1` as the new previous values and advances to index 1. The recursive call is pushed on the stack while the caller waits for its result.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1, 1)", args: "kept index 0", state: "active" },
                { name: "dfs(0, -1, -1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · keep passes again",
          body:
            "Previous values are 1 and 1. Keep check: `1 < nums1[1] = 3` and `1 < nums2[1] = 2` - both true.\n\nThe crossed check `1 < 2` and `1 < 3` would pass too, but the keep branch is explored first.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "<", right: "3", result: "True" },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "Keep index 1 → dfs(2, 3, 2)",
          body:
            "The previous pair becomes `(nums1[1], nums2[1]) = (3, 2)` and the search moves to index 2. The stack is now three frames deep.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 3, 2)", args: "kept index 1", state: "active" },
                { name: "dfs(1, 1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, -1, -1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · keep passes once more",
          body:
            "Keep check at index 2: `3 < nums1[2] = 5` and `2 < nums2[2] = 3` - both true, so keep is allowed again. (The crossed check `3 < 3` is false, but we do not need it on this branch.)",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: "<", right: "5", result: "True" },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True" },
          ],
        },
        {
          title: "Keep index 2 → dfs(3, 5, 3)",
          body:
            "Previous pair `(5, 3)`, next index 3. Four frames, and the last index is the only one left to decide.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 5, 3)", args: "kept index 2", state: "active" },
                { name: "dfs(2, 3, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, -1, -1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 3 · keep fails: 5 < 4",
          body:
            "Now the previous pair is `(5, 3)` and the current values are 4 and 7. Keep check: `5 < 4` is **false**, so the keep branch dies and returns infinity.\n\nThat dead end is the point of the search: three keeps in a row cannot make the arrays increasing.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "keep · prev1 < nums1[3]", left: "5", op: "<", right: "4", result: "False", verdict: "too-big", verdictText: "keep branch dies → ∞" },
          ],
        },
        {
          title: "i = 3 · swap works: 5 < 7 and 3 < 4",
          body:
            "The second option crosses the pair: compare `prev1 = 5` with `nums2[3] = 7` and `prev2 = 3` with `nums1[3] = 4`. Both comparisons are true, so swapping index 3 is legal here.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "swap · prev1 < nums2[3]", left: "5", op: "<", right: "7", result: "True", verdict: "match" },
            { kind: "calc", label: "swap · prev2 < nums1[3]", left: "3", op: "<", right: "4", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Swap returns 1 + dfs(4, 7, 4) = 1",
          body:
            "The swap costs one operation plus the rest of the search: `1 + dfs(4, 7, 4)`. But `i = 4` is the end, so the base case returns 0.\n\nThis branch returns 1 - the first complete solution found.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 7, 4)", args: "i == n → return 0", state: "returning" },
                { name: "dfs(3, 5, 3)", args: "1 + 0 = 1", state: "active" },
                { name: "dfs(2, 3, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, -1, -1)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "dfs(4, 7, 4)", result: "1", verdict: "match", verdictText: "= 1 + 0" },
          ],
        },
        {
          title: "Every branch settles: answer 1",
          body:
            "Keeping indices 0, 1 and 2 and swapping only index 3 gives 1. The swap-at-0 path costs `1 + dfs(1, 1, 1) = 1 + 1 = 2`, and no path can cost 0 because `[1,3,5,4]` is already not increasing.\n\nSo the minimum is 1 - swap `nums1[3]` with `nums2[3]`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums1 after the swap",
              values: [1, 3, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "nums2 after the swap",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "swap nums1[3] and nums2[3]" },
          ],
        },
      ],
    },
    {
      id: "memoized",
      name: "Memoized recursion",
      tagline: "The same search, but every state (i, prev1, prev2) is computed once and cached.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "memo = {}",
        "def dfs(i, prev1, prev2):",
        "    if i == n: return 0",
        "    if (i, prev1, prev2) in memo: return memo[(i, prev1, prev2)]",
        "    best = inf",
        "    if prev1 < nums1[i] and prev2 < nums2[i]:",
        "        best = min(best, dfs(i+1, nums1[i], nums2[i]))",
        "    if prev1 < nums2[i] and prev2 < nums1[i]:",
        "        best = min(best, 1 + dfs(i+1, nums2[i], nums1[i]))",
        "    memo[(i, prev1, prev2)] = best",
        "    return best",
        "return dfs(0, -1, -1)",
      ],
      code: `def min_swap(nums1, nums2):
    n = len(nums1)
    memo = {}

    def dfs(i, prev1, prev2):
        if i == n:
            return 0
        key = (i, prev1, prev2)
        if key in memo:
            return memo[key]
        best = float("inf")
        if prev1 < nums1[i] and prev2 < nums2[i]:
            best = min(best, dfs(i + 1, nums1[i], nums2[i]))
        if prev1 < nums2[i] and prev2 < nums1[i]:
            best = min(best, 1 + dfs(i + 1, nums2[i], nums1[i]))
        memo[key] = best
        return best

    return dfs(0, -1, -1)`,
      steps: [
        {
          title: "Same recursion, plus a notebook",
          body:
            "The brute force recomputes the same situations over and over. A state here is fully described by `(i, prev1, prev2)` - so store each answer the first time and reuse it.\n\nStart with an empty `memo` and the root call.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no cached states yet" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, -1, -1)", state: "active" }] },
          ],
        },
        {
          title: "i = 0 · keep check passes",
          body:
            "Compute the keep condition first: -1 < 1 and -1 < 1, both true. So `dfs(0, -1, -1)` will first ask its keep child.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "-1", op: "<", right: "1", result: "True" },
            { kind: "calc", left: "-1", op: "<", right: "1", result: "True" },
          ],
        },
        {
          title: "Keep index 0 → dfs(1, 1, 1)",
          body:
            "Push the keep child. Nothing is cached yet - the first visit to a state always does the full work.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1, 1)", state: "active" },
                { name: "dfs(0, -1, -1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · keep passes",
          body:
            "1 < 3 and 1 < 2 - keep is legal again, so recurse to index 2 with prev pair `(3, 2)`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "<", right: "3", result: "True" },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "Keep index 1 → dfs(2, 3, 2)",
          body: "One more frame on the stack, still no cached state.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 3, 2)", state: "active" },
                { name: "dfs(1, 1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, -1, -1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · keep passes: 3 < 5, 2 < 3",
          body:
            "3 < 5 and 2 < 3 - keep index 2. (The crossed check 3 < 3 fails, so swap is not even an option here.) Recurse to index 3 with prev pair `(5, 3)`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: "<", right: "5", result: "True" },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True" },
          ],
        },
        {
          title: "Keep index 2 → dfs(3, 5, 3)",
          body: "The last index is now in charge. The stack has four frames.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 5, 3)", state: "active" },
                { name: "dfs(2, 3, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, -1, -1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 3 · keep fails: 5 < 4",
          body:
            "5 < 4 is false, so keep is forbidden at the last index and contributes infinity.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "5", op: "<", right: "4", result: "False", verdict: "too-big", verdictText: "keep branch dies" },
          ],
        },
        {
          title: "i = 3 · swap check passes",
          body:
            "The crossed comparison: 5 < 7 and 3 < 4 - both true. Swapping index 3 is legal.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "5", op: "<", right: "7", result: "True", verdict: "match" },
            { kind: "calc", left: "3", op: "<", right: "4", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Store memo[(3, 5, 3)] = 1",
          body:
            "The swap child is `1 + dfs(4, 7, 4) = 1 + 0 = 1`, so this state's best is 1. Before returning, write it into the notebook: any later visit to `(3, 5, 3)` gets 1 for free.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "dfs(4, 7, 4)", result: "1", verdict: "match", verdictText: "= 1 + 0" },
            { kind: "hash", label: "memo", entries: [{ key: "(3, 5, 3)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Unwind: each caller caches its min",
          body:
            "Back at `i = 2`, the only legal child returned 1, so `min(∞, 1) = 1` is stored for `(2, 3, 2)`. At `i = 1`, the keep child already returned 1 and every swap child costs one extra, so `(1, 1, 1)` also stores 1.\n\nEvery finished state is now reusable.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3, 5, 3)", value: "1" },
                { key: "(2, 3, 2)", value: "1", state: "new" },
                { key: "(1, 1, 1)", value: "1", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1, 1)", args: "min(1, 2) = 1 → cached", state: "returning" },
                { name: "dfs(0, -1, -1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at i = 0: the memo hit",
          body:
            "Now the swap branch at index 0 runs: `1 + dfs(1, 1, 1)`. That state is already in the notebook - no recursion, one dictionary lookup returns 1.\n\nSo the two branches score 1 (keep) and `1 + 1 = 2` (swap); the minimum is 1.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 1, 1)", value: "1", state: "found" },
                { key: "(2, 3, 2)", value: "1" },
                { key: "(3, 5, 3)", value: "1" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "memo[(1, 1, 1)]", result: "2", verdictText: "swap-at-0 branch" },
            { kind: "answer", label: "return", value: "1", sub: "min(keep 1, swap 2)" },
          ],
        },
      ],
    },
    {
      id: "swap-keep-dp",
      name: "Swap / keep DP",
      tagline: "Two rolling costs - ending index i without a swap or with one - updated from the previous index in O(1) space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "keep, swap = 0, 1",
        "for i in 1..n-1:",
        "    new_keep = new_swap = inf",
        "    if nums1[i-1] < nums1[i] and nums2[i-1] < nums2[i]:",
        "        new_keep = min(new_keep, keep)",
        "        new_swap = min(new_swap, swap + 1)",
        "    if nums1[i-1] < nums2[i] and nums2[i-1] < nums1[i]:",
        "        new_keep = min(new_keep, swap)",
        "        new_swap = min(new_swap, keep + 1)",
        "    keep, swap = new_keep, new_swap",
        "return min(keep, swap)",
      ],
      code: `def min_swap(nums1, nums2):
    keep, swap = 0, 1
    for i in range(1, len(nums1)):
        new_keep = new_swap = float("inf")
        if nums1[i-1] < nums1[i] and nums2[i-1] < nums2[i]:
            new_keep = min(new_keep, keep)
            new_swap = min(new_swap, swap + 1)
        if nums1[i-1] < nums2[i] and nums2[i-1] < nums1[i]:
            new_keep = min(new_keep, swap)
            new_swap = min(new_swap, keep + 1)
        keep, swap = new_keep, new_swap
    return min(keep, swap)`,
      steps: [
        {
          title: "Two costs per index",
          body:
            "`keep` = cheapest way to fix indices `0..i` when index `i` is **not** swapped; `swap` = same but index `i` **is** swapped. At index 0 there is no previous constraint, so `keep = 0` and `swap = 1`.\n\nThe loop extends this pair one index at a time.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "dp at i = 0",
              items: [
                { name: "keep", value: "0" },
                { name: "swap", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · same-order check: 1 < 3, 1 < 2",
          body:
            "First condition: if index 0 was not swapped, can index 1 also be unswapped? It needs `nums1[0] < nums1[1]` and `nums2[0] < nums2[1]` - that is 1 < 3 and 1 < 2, both true.\n\nCompute the comparisons before touching any dp value.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i-1", index: 0 }, { name: "i", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i-1", index: 0 }, { name: "i", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "same order", left: "1", op: "<", right: "3", result: "True" },
            { kind: "calc", label: "same order", left: "1", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "i = 1 · crossed check: 1 < 2, 1 < 3",
          body:
            "Second condition: if index 0 **was** swapped, can index 1 be unswapped? The previous values are read crossed: `nums1[0] < nums2[1]` and `nums2[0] < nums1[1]` - 1 < 2 and 1 < 3, both true as well.\n\nBoth transition families are open at i = 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i-1", index: 0 }, { name: "i", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i-1", index: 0 }, { name: "i", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "crossed", left: "1", op: "<", right: "2", result: "True" },
            { kind: "calc", label: "crossed", left: "1", op: "<", right: "3", result: "True" },
          ],
        },
        {
          title: "i = 1 · take the minimums and commit",
          body:
            "Now spend the computed truths: `new_keep = min(∞, keep 0, swap 1) = 0` and `new_swap = min(∞, swap+1 2, keep+1 1) = 1`.\n\nCommit `keep, swap = 0, 1` - the costs at index 1.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "new_keep", left: "min(∞, keep, swap)", op: "=", right: "min(∞, 0, 1)", result: "0" },
            { kind: "calc", label: "new_swap", left: "min(∞, swap+1, keep+1)", op: "=", right: "min(∞, 2, 1)", result: "1" },
            {
              kind: "vars",
              label: "dp at i = 1",
              items: [
                { name: "keep", value: "0", state: "found" },
                { name: "swap", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · same-order check: 3 < 5, 2 < 3",
          body:
            "Previous pair `(3, 2)`, current pair `(5, 3)`. Same order: 3 < 5 and 2 < 3 - both true.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 0: "muted", 1: "visited", 2: "active" },
              pointers: [{ name: "i-1", index: 1 }, { name: "i", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 0: "muted", 1: "visited", 2: "active" },
              pointers: [{ name: "i-1", index: 1 }, { name: "i", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "same order", left: "3", op: "<", right: "5", result: "True" },
            { kind: "calc", label: "same order", left: "2", op: "<", right: "3", result: "True" },
          ],
        },
        {
          title: "i = 2 · crossed check fails: 3 < 3",
          body:
            "Crossed: `nums1[1] < nums2[2]` is 3 < 3 - **false**. Even though 2 < 5 is true, the `and` fails, so swapping at index 2 after swapping at index 1 is impossible.\n\nOnly the same-order family contributes this round.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i-1", index: 1 }, { name: "i", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i-1", index: 1 }, { name: "i", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "crossed", left: "3", op: "<", right: "3", result: "False", verdict: "too-big", verdictText: "condition fails" },
          ],
        },
        {
          title: "i = 2 · commit keep = 0, swap = 2",
          body:
            "From the same-order branch: `new_keep = min(∞, keep 0) = 0` and `new_swap = min(∞, swap+1 2) = 2`.\n\nThe crossed branch contributed nothing, so these are the final values for index 2.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "new_keep", left: "min(∞, keep)", op: "=", right: "min(∞, 0)", result: "0" },
            { kind: "calc", label: "new_swap", left: "min(∞, swap+1)", op: "=", right: "min(∞, 1+1)", result: "2" },
            {
              kind: "vars",
              label: "dp at i = 2",
              items: [
                { name: "keep", value: "0", state: "found" },
                { name: "swap", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 3 · same-order check fails: 5 < 4",
          body:
            "Previous pair `(5, 3)`, current `(4, 7)`. Same order would need 5 < 4 - false. Keeping index 3 after keeping index 2 is impossible.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 1: "muted", 2: "visited", 3: "active" },
              pointers: [{ name: "i-1", index: 2 }, { name: "i", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 1: "muted", 2: "visited", 3: "active" },
              pointers: [{ name: "i-1", index: 2 }, { name: "i", index: 3, tone: "mint" }],
            },
            { kind: "calc", label: "same order", left: "5", op: "<", right: "4", result: "False", verdict: "too-big", verdictText: "condition fails" },
          ],
        },
        {
          title: "i = 3 · crossed check passes: 5 < 7, 3 < 4",
          body:
            "Crossed: 5 < 7 and 3 < 4 - both true. Swapping index 3 while index 2 stayed unswapped is the only way forward.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 3, 5, 4],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i-1", index: 2 }, { name: "i", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 2, 3, 7],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i-1", index: 2 }, { name: "i", index: 3, tone: "mint" }],
            },
            { kind: "calc", label: "crossed", left: "5", op: "<", right: "7", result: "True", verdict: "match" },
            { kind: "calc", label: "crossed", left: "3", op: "<", right: "4", result: "True", verdict: "match" },
          ],
        },
        {
          title: "i = 3 · commit keep = 2, swap = 1",
          body:
            "From the crossed branch: `new_keep = min(∞, swap 2) = 2` (leave index 3, but index 2 must have been swapped) and `new_swap = min(∞, keep+1 1) = 1` (swap index 3, index 2 untouched).\n\nFinal row: `keep = 2`, `swap = 1`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "new_keep", left: "min(∞, swap)", op: "=", right: "min(∞, 2)", result: "2" },
            { kind: "calc", label: "new_swap", left: "min(∞, keep+1)", op: "=", right: "min(∞, 0+1)", result: "1" },
            {
              kind: "vars",
              label: "dp at i = 3",
              items: [
                { name: "keep", value: "2", state: "active" },
                { name: "swap", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return min(keep, swap) = 1",
          body:
            "The last index either ends swapped (1) or not (2) - the cheaper is 1. One swap at index 3 makes both arrays strictly increasing.\n\nEvery index is processed once with constant work, so this is O(n) time and O(1) extra space.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums1 after the swap",
              values: [1, 3, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "nums2 after the swap",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "min(keep 2, swap 1)" },
          ],
        },
      ],
    },
  ],
};
