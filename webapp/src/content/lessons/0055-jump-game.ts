import type { Lesson } from "../../lib/types";

export const jumpGame: Lesson = {
  question: 55,
  statement:
    "You start at index 0 of `nums`. Each `nums[i]` is the maximum number of steps you may jump from index i. Return `true` if you can reach the last index, and `false` otherwise.",
  example: {
    input: "nums = [2,3,1,1,4]",
    output: "true",
    explanation: "Jump 1 step from index 0 to 1, then 3 steps from index 1 to the last index (4).",
  },
  tags: ["Array", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "try-every-jump",
      name: "Try every jump",
      tagline: "From each index, recursively try every jump length. If any choice reaches the end, return True.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "def reach(i):",
        "    if i >= n - 1: return True",
        "    for step in 1..nums[i]:",
        "        if reach(i + step): return True",
        "    return False",
        "return reach(0)",
      ],
      code: `def can_jump(nums):
    n = len(nums)
    def reach(i):
        if i >= n - 1:
            return True
        for step in range(1, nums[i] + 1):
            if reach(i + step):
                return True
        return False
    return reach(0)`,
      steps: [
        {
          title: "Call reach(0)",
          body:
            "The brute-force reading: from index `i`, try **every** jump length `1..nums[i]` and ask the same question of the landing index. If any choice reaches the end, return True.\n\nStart the recursion at index 0. The target is the last index, 4.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "index 0 is the start",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "reach", args: "i = 0", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "target", value: "index 4" },
              ],
            },
          ],
        },
        {
          title: "i = 0: not the end, try step 1",
          body:
            "`0 >= 4` is false, so the loop over `range(1, 2 + 1)` begins. The first candidate is `i + step = 0 + 1 = 1`.\n\nWe recurse into `reach(1)` - the outer call pauses on the stack.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "step", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reach", args: "i = 1", state: "active" },
                { name: "reach", args: "i = 0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "i + step", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 1: try step 1 first",
          body:
            "`1 >= 4` is false and `nums[1] = 3` allows steps 1, 2 or 3. The first candidate is `1 + 1 = 2`.\n\nThe stack grows again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "step", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reach", args: "i = 2", state: "active" },
                { name: "reach", args: "i = 1", state: "waiting" },
                { name: "reach", args: "i = 0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "i + step", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 2: only one step",
          body:
            "`nums[2] = 1`, so the loop has a single candidate: `2 + 1 = 3`.\n\nFour frames deep now - each call waits for the one above it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "step", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reach", args: "i = 3", state: "active" },
                { name: "reach", args: "i = 2", state: "waiting" },
                { name: "reach", args: "i = 1", state: "waiting" },
                { name: "reach", args: "i = 0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "i + step", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "i = 3: one step to 4",
          body: "`nums[3] = 1` gives `3 + 1 = 4` - the target index itself.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "step", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reach", args: "i = 4", state: "active" },
                { name: "reach", args: "i = 3", state: "waiting" },
                { name: "reach", args: "i = 2", state: "waiting" },
                { name: "reach", args: "i = 1", state: "waiting" },
                { name: "reach", args: "i = 0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "i + step", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "i = 4: base case → True",
          body:
            "`4 >= 4` is true: index 4 is the last index, so `reach(4)` returns True immediately.\n\nEvery waiting caller can now take its `if reach(...): return True` branch.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reach", args: "i = 4", state: "returning" },
                { name: "reach", args: "i = 3", state: "waiting" },
                { name: "reach", args: "i = 2", state: "waiting" },
                { name: "reach", args: "i = 1", state: "waiting" },
                { name: "reach", args: "i = 0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i >= n - 1", value: "4 ≥ 4 ✓" },
                { name: "return", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unwind: every caller returns True",
          body:
            "`reach(3)` sees True and returns True, then `reach(2)`, `reach(1)` and `reach(0)` follow. The answer is True.\n\nOn a bad input this search explores every path - exponential in the worst case.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why it is slow",
            text: "Each call fans out into up to nums[i] calls and no result is remembered. [3,2,1,0,4] forces the search to prove every path dead.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "reach(0) succeeded" },
          ],
        },
      ],
    },
    {
      id: "reachable-table",
      name: "Reachable table",
      tagline: "Mark index 0 reachable, then from every reachable index mark everything within its jump. Bottom-up DP.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "reachable = [False] * n",
        "reachable[0] = True",
        "for i in 0..n-1:",
        "    if reachable[i]:",
        "        for j in i+1 .. i+nums[i]:",
        "            reachable[j] = True",
        "return reachable[n-1]",
      ],
      code: `def can_jump(nums):
    n = len(nums)
    reachable = [False] * n
    reachable[0] = True
    for i in range(n):
        if reachable[i]:
            for j in range(i + 1, min(i + nums[i], n - 1) + 1):
                reachable[j] = True
    return reachable[n - 1]`,
      steps: [
        {
          title: "Only the start is reachable",
          body:
            "Flip the recursion into a table: `reachable[k]` says whether index k can be reached from 0. Initially only `reachable[0]` is True.\n\nThen scan i left to right; from a reachable i, every index up to `i + nums[i]` becomes reachable.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "reachable",
              values: ["T", "F", "F", "F", "F"],
              states: { 0: "found" },
              caption: "index 0 is reachable by definition",
            },
          ],
        },
        {
          title: "i = 0: mark 1..2",
          body:
            "`reachable[0]` is True, so from index 0 we can land anywhere up to `0 + 2 = 2`.\n\nMark indices 1 and 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "i + nums[i]", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "array",
              label: "reachable",
              values: ["T", "T", "T", "F", "F"],
              states: { 0: "found", 1: "compare", 2: "compare" },
            },
          ],
        },
        {
          title: "i = 1: mark 2..4",
          body:
            "`reachable[1]` became True, and `nums[1] = 3` reaches `1 + 3 = 4` - already the last index.\n\nEverything is reachable now.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "min(i + nums[i], n-1)", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "array",
              label: "reachable",
              values: ["T", "T", "T", "T", "T"],
              states: { 2: "compare", 3: "compare", 4: "compare" },
            },
          ],
        },
        {
          title: "i = 2: 2 + 1 = 3, already True",
          body: "Index 2 is reachable and can jump to 3, but `reachable[3]` is already True. Nothing changes.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "i + nums[i]", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "array",
              label: "reachable",
              values: ["T", "T", "T", "T", "T"],
              states: { 3: "found" },
            },
          ],
        },
        {
          title: "i = 3: 3 + 1 = 4, already True",
          body: "The same story: index 3 reaches 4, which was marked long ago.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "i + nums[i]", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "array",
              label: "reachable",
              values: ["T", "T", "T", "T", "T"],
              states: { 4: "found" },
            },
          ],
        },
        {
          title: "i = 4: capped at the last index",
          body:
            "`min(4 + 4, 4) = 4`, so `range(5, 5)` is empty - there is nothing past the end to mark.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "min(i + nums[i], n-1)", left: "4", op: "+", right: "4", result: "4" },
            { kind: "array", label: "reachable", values: ["T", "T", "T", "T", "T"] },
          ],
        },
        {
          title: "Return reachable[4] = True",
          body:
            "The last entry is True, so index 4 can be reached. The double loop is O(n²) in the worst case (a long jump from every index), but no path is ever explored twice.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "reachable",
              values: ["T", "T", "T", "T", "T"],
              states: { 4: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "reachable[4] is True" },
          ],
        },
      ],
    },
    {
      id: "farthest-frontier",
      name: "Farthest frontier",
      tagline: "Scan left to right while tracking the farthest index reachable so far. If the scan passes it, return False.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "farthest = 0",
        "for i, jump in enumerate(nums):",
        "    if i > farthest: return False",
        "    farthest = max(farthest, i + jump)",
        "return True",
      ],
      code: `def can_jump(nums):
    farthest = 0
    for i, jump in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + jump)
    return True`,
      steps: [
        {
          title: "Scan left to right, track the frontier",
          body:
            "Everything we can visit lies at or before `farthest`. If the scan ever steps past it, there is a gap we cannot cross.\n\nStart at index 0 with `farthest = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "farthest", value: "0" }] },
          ],
        },
        {
          title: "i = 0: 0 ≤ 0, farthest = 2",
          body:
            "`i > farthest` is `0 > 0` - false, so index 0 is reachable. From here we can jump 2, giving `0 + 2 = 2`.\n\n`max(0, 2) = 2`: the frontier moves to index 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "i + jump", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "farthest", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 1: 1 ≤ 2, farthest = 4",
          body:
            "Index 1 is inside the frontier. Jumping 3 gives `1 + 3 = 4`, which beats 2 - the frontier becomes 4, the last index.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "i + jump", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "farthest", value: "4", state: "new" }] },
          ],
        },
        {
          title: "i = 2: 2 + 1 = 3 < 4 → no change",
          body:
            "Index 2 is reachable, but its jump only reaches 3 while the frontier already sits at 4. `max(4, 3) = 4`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "i + jump", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "farthest", value: "4 (kept)" }] },
          ],
        },
        {
          title: "i = 3: 3 + 1 = 4, a tie",
          body: "`3 + 1 = 4` equals the frontier, so `max` keeps 4.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "i + jump", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "farthest", value: "4 (kept)" }] },
          ],
        },
        {
          title: "i = 4: 4 ≤ 4, farthest = 8",
          body:
            "The last index is reachable. Its jump would reach 8, but `max` just stores it - the loop then ends.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "i + jump", left: "4", op: "+", right: "4", result: "8" },
            { kind: "vars", items: [{ name: "farthest", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Never fell behind → True",
          body:
            "The scan never met an index greater than `farthest`, so every index was reachable - in particular the last one.\n\nIf `nums = [3, 2, 1, 0, 4]`, the frontier would stop at 3 and `i = 4 > 3` would return False.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why greedy is correct",
            text: "farthest only depends on indices already proven reachable, so it is the true right edge of the reachable prefix at every moment.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 0, to: 4 },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "last-good-index",
      name: "Last good index",
      tagline: "Work backwards: an index is good if it can reach the leftmost good index. If index 0 ends up good, return True.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "last = n - 1",
        "for i from n-2 down to 0:",
        "    if i + nums[i] >= last:",
        "        last = i",
        "return last == 0",
      ],
      code: `def can_jump(nums):
    last = len(nums) - 1
    for i in range(len(nums) - 2, -1, -1):
        if i + nums[i] >= last:
            last = i
    return last == 0`,
      steps: [
        {
          title: "Work backwards from the goal",
          body:
            "Turn the question around: an index is **good** if it can reach a good index. The last index is good by definition.\n\nScan right to left and move `last` to the leftmost index proven good.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              pointers: [
                { name: "i", index: 3 },
                { name: "last", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "last", value: "4" }] },
          ],
        },
        {
          title: "i = 3: 3 + 1 = 4 ≥ 4 → last = 3",
          body: "Index 3 can jump 1 step, landing exactly on 4. Since `4 >= last = 4`, it is good too - `last` moves to 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 3: "active", 4: "found" },
              pointers: [
                { name: "i", index: 3 },
                { name: "last", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "4 ≥ last 4 → good",
            },
            { kind: "vars", items: [{ name: "last", value: "3", state: "new" }] },
          ],
        },
        {
          title: "i = 2: 2 + 1 = 3 ≥ 3 → last = 2",
          body: "Index 2 reaches 3 with its single step, so it is good as well.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 2: "active", 3: "found", 4: "found" },
              pointers: [
                { name: "i", index: 2 },
                { name: "last", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 ≥ last 3 → good",
            },
            { kind: "vars", items: [{ name: "last", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 1: 1 + 3 = 4 ≥ 2 → last = 1",
          body: "Index 1 can overshoot all the way to 4, which certainly covers the good index 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 1: "active", 2: "found", 3: "found", 4: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "last", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "match",
              verdictText: "4 ≥ last 2 → good",
            },
            { kind: "vars", items: [{ name: "last", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 0: 0 + 2 = 2 ≥ 1 → last = 0",
          body: "The start can reach index 1, so `last` lands on 0. The scan is over.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "active", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "last", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "2 ≥ last 1 → good",
            },
            { kind: "vars", items: [{ name: "last", value: "0", state: "new" }] },
          ],
        },
        {
          title: "last == 0 → True",
          body:
            "Because index 0 is good, a chain of jumps leads from the start to the end. The answer is True.\n\nIf some index could not reach the good chain, `last` would stop to its right and the final check would fail.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why one pass works",
            text: "The leftmost good index only ever moves left, and an index is good exactly when it can jump onto it - so the rule never misses a solution.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 0, to: 4 },
            },
            { kind: "answer", label: "return", value: "true", sub: "last == 0 · O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
