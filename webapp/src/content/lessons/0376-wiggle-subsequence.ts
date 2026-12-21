import type { Lesson } from "../../lib/types";

export const wiggleSubsequence: Lesson = {
  question: 376,
  statement:
    "A wiggle sequence is a sequence whose consecutive differences alternate strictly between positive and negative: up, down, up, down... Given an integer array `nums`, return the length of the longest wiggle subsequence. A subsequence keeps the original order and may delete any elements.",
  example: {
    input: "nums = [1,7,4,9,2,5]",
    output: "6",
    explanation: "The whole array wiggles: +6, −3, +5, −7, +3 - so the answer is 6.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute-force recursion",
      tagline: "From every index try every next element that continues the wiggle, and keep the longest chain.",
      time: "O(2^n)",
      space: "O(n)",
      pseudocode: [
        "def dfs(i, want_up):        # longest wiggle starting at i",
        "    best = 1",
        "    for j in i+1..n-1:",
        "        if want_up and nums[j] > nums[i]:",
        "            best = max(best, 1 + dfs(j, False))",
        "        elif not want_up and nums[j] < nums[i]:",
        "            best = max(best, 1 + dfs(j, True))",
        "    return best",
        "if n < 2: return n",
        "return max(dfs(0, True), dfs(0, False))",
      ],
      code: `def wiggle_max_length(nums):
    if len(nums) < 2:
        return len(nums)
    def dfs(i, want_up):
        best = 1
        for j in range(i + 1, len(nums)):
            if want_up and nums[j] > nums[i]:
                best = max(best, 1 + dfs(j, False))
            elif not want_up and nums[j] < nums[i]:
                best = max(best, 1 + dfs(j, True))
        return best
    return max(dfs(0, True), dfs(0, False))`,
      steps: [
        {
          title: "A wiggle alternates + and −",
          body:
            "A wiggle sequence's differences flip sign every time: up, down, up... Equal neighbours never help - they break the alternation - so a valid subsequence simply skips them.\n\nIn `[1, 7, 4, 9, 2, 5]` the whole array already alternates: +6, −3, +5, −7, +3.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 4, 9, 2, 5],
              pointers: [{ name: "i", index: 0 }],
              connectors: [
                { from: 0, to: 1, label: "+6", tone: "amber" },
                { from: 1, to: 2, label: "−3", tone: "amber" },
                { from: 2, to: 3, label: "+5", tone: "amber" },
                { from: 3, to: 4, label: "−7", tone: "amber" },
                { from: 4, to: 5, label: "+3", tone: "amber" },
              ],
              caption: "consecutive differences alternate in sign",
            },
            { kind: "vars", items: [{ name: "n", value: "6" }] },
          ],
        },
        {
          title: "dfs(0, up): 7 − 1 = +6 → take 7",
          body:
            "`dfs(i, want_up)` is the longest wiggle starting at `i` when the next move must be up (or down). At `i = 0` we may start in either direction; try up first.\n\nCompute the difference before deciding: `7 − 1 = +6`. It is positive, so jumping to 7 is a legal up-move.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 4, 9, 2, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "+6", tone: "amber" }],
            },
            { kind: "calc", left: "7", op: "−", right: "1", result: "6", verdictText: "6 > 0 → up-move allowed" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, want_up=True)", state: "active" }] },
          ],
        },
        {
          title: "Take it: 1 + dfs(1, down)",
          body:
            "The move is legal, so one candidate is `1 + dfs(1, down)` - this element plus the best chain from 7 that starts with a down-move. Skipping 7 and trying later elements is the other candidate; here taking it wins.\n\nAt `i = 1` the next difference must now be negative.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 4, 9, 2, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, want_up=False)", args: "after taking 7", state: "active" },
                { name: "dfs(0, True)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "4 − 7 = −3 → down-move allowed",
          body:
            "From 7 the next value must be smaller. Compute `4 − 7 = −3`: negative, so 4 is a legal continuation and the direction flips again.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 4, 9, 2, 5],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "−3", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "7", result: "−3", verdictText: "−3 < 0 → down-move allowed" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, want_up=True)", args: "after taking 4", state: "active" },
                { name: "dfs(1, False)", state: "waiting" },
                { name: "dfs(0, True)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "9 − 4 = +5 → keep going",
          body:
            "At 4 we want up again: `9 − 4 = +5` is positive, so take 9. The chain is `1 → 7 → 4 → 9`, length 4.\n\nThe same test continues: 2 gives −7 (down), then 5 gives +3 (up) - the full length 6.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 4, 9, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "+5", tone: "amber" }],
            },
            { kind: "calc", left: "9", op: "−", right: "4", result: "5", verdictText: "5 > 0 → up-move allowed" },
            { kind: "vars", items: [{ name: "chain", value: "1 → 7 → 4 → 9" }, { name: "length", value: "4" }] },
          ],
        },
        {
          title: "Same state, many paths → exponential",
          body:
            "Skipping elements creates many different prefixes that end in the same `(i, want_up)` state, and each one re-explores the same suffix. For n = 6 this recursion already makes 21 calls for only 10 distinct states - `dfs(5, down)` alone runs 6 times.\n\nA subsequence is any subset, so the worst case is exponential: O(2^n).",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5, down)", args: "1st call", state: "active" },
                { name: "dfs(5, down)", args: "again", state: "waiting" },
                { name: "dfs(5, down)", args: "again... 6 times", state: "waiting" },
              ],
            },
            { kind: "answer", label: "return", value: "6", sub: "the whole array wiggles" },
          ],
        },
      ],
    },
    {
      id: "up-down-dp",
      name: "Up/down DP",
      tagline: "Track, for every index, the best wiggle ending there with an up-move or a down-move.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "up = [1] * n      # best ending at i, last move up",
        "down = [1] * n    # best ending at i, last move down",
        "for i in 1..n-1:",
        "    for j in 0..i-1:",
        "        if nums[i] > nums[j]:",
        "            up[i] = max(up[i], down[j] + 1)",
        "        elif nums[i] < nums[j]:",
        "            down[i] = max(down[i], up[j] + 1)",
        "return max(up + down)",
      ],
      code: `def wiggle_max_length(nums):
    n = len(nums)
    up = [1] * n
    down = [1] * n
    for i in range(1, n):
        for j in range(i):
            if nums[i] > nums[j]:
                up[i] = max(up[i], down[j] + 1)
            elif nums[i] < nums[j]:
                down[i] = max(down[i], up[j] + 1)
    return max(max(up), max(down)) if n else 0`,
      steps: [
        {
          title: "Two best lengths per index",
          body:
            "`up[i]` is the longest wiggle ending exactly at `i` whose last move was up; `down[i]` is the same with a last move down. A single element is a wiggle of length 1, so both arrays start as all 1s.\n\nFor every `i` we then look back at every `j < i`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "up", values: [1, 1, 1, 1, 1, 1], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "down", values: [1, 1, 1, 1, 1, 1], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "n", value: "6" }] },
          ],
        },
        {
          title: "i = 1: 7 − 1 = +6 → up",
          body:
            "The difference decides which array grows: `7 − 1 = +6` is positive, so the best chain ending at 7 with an up-move extends the best **down** chain ending at 1: `up[1] = max(1, down[0] + 1) = max(1, 2) = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "up",
              values: [1, 2, 1, 1, 1, 1],
              states: { 1: "found", 0: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "muted" },
              ],
            },
            { kind: "array", label: "down", values: [1, 1, 1, 1, 1, 1], states: { 0: "compare" } },
            { kind: "calc", label: "sign", left: "7", op: "−", right: "1", result: "6", verdictText: "6 > 0 → up-move" },
            { kind: "calc", label: "update", left: "up[1]", op: "=", right: "max(1, 1 + 1)", result: "2" },
          ],
        },
        {
          title: "i = 2: 4 − 7 = −3 → down",
          body:
            "`4 − 7 = −3` is negative, so this is a down-move: `down[2] = max(1, up[1] + 1) = max(1, 3) = 3`.\n\nIt uses `up[1]` - the value computed in the previous step. That is the DP: earlier cells feed later ones.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "up", values: [1, 2, 1, 1, 1, 1], states: { 1: "found" }, pointers: [{ name: "j", index: 1, tone: "muted" }] },
            {
              kind: "array",
              label: "down",
              values: [1, 1, 3, 1, 1, 1],
              states: { 2: "found", 1: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "sign", left: "4", op: "−", right: "7", result: "−3", verdictText: "−3 < 0 → down-move" },
            { kind: "calc", label: "update", left: "down[2]", op: "=", right: "max(1, 2 + 1)", result: "3" },
          ],
        },
        {
          title: "i = 3: 9 − 4 = +5 → up",
          body:
            "Positive again: `up[3] = max(2, down[2] + 1) = max(2, 4) = 4`. The 2 already came from earlier pairs (9 > 1, 9 > 7); the new candidate 4 wins.\n\nThe chain is `1 → 7 → 4 → 9`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "up", values: [1, 2, 2, 4, 1, 1], states: { 3: "found", 2: "compare" }, pointers: [{ name: "i", index: 3 }] },
            { kind: "array", label: "down", values: [1, 1, 3, 1, 1, 1], states: { 2: "found" }, pointers: [{ name: "j", index: 2, tone: "muted" }] },
            { kind: "calc", label: "sign", left: "9", op: "−", right: "4", result: "5", verdictText: "5 > 0 → up-move" },
            { kind: "calc", label: "update", left: "up[3]", op: "=", right: "max(2, 3 + 1)", result: "4" },
          ],
        },
        {
          title: "i = 4: 2 − 9 = −7 → down",
          body:
            "`down[4] = max(3, up[3] + 1) = max(3, 5) = 5` - the best down-wiggle so far, ending at 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "up", values: [1, 2, 2, 4, 2, 1], states: { 3: "found" }, pointers: [{ name: "j", index: 3, tone: "muted" }] },
            { kind: "array", label: "down", values: [1, 1, 3, 1, 5, 1], states: { 4: "found", 3: "compare" }, pointers: [{ name: "i", index: 4 }] },
            { kind: "calc", label: "sign", left: "2", op: "−", right: "9", result: "−7", verdictText: "−7 < 0 → down-move" },
            { kind: "calc", label: "update", left: "down[4]", op: "=", right: "max(3, 4 + 1)", result: "5" },
          ],
        },
        {
          title: "i = 5, j = 2: a weaker candidate",
          body:
            "The inner loop keeps trying older `j` too. For `i = 5, j = 2`: `5 − 4 = +1` is positive, so the candidate is `down[2] + 1 = 4`. `up[5]` is currently 2, so it becomes 4.\n\nOne good `j` does not finish `i` - the loop continues.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "up", values: [1, 2, 2, 4, 2, 4], states: { 5: "found", 2: "compare" }, pointers: [{ name: "i", index: 5 }] },
            { kind: "array", label: "down", values: [1, 1, 3, 1, 5, 1], states: { 2: "found" }, pointers: [{ name: "j", index: 2, tone: "muted" }] },
            { kind: "calc", label: "sign", left: "5", op: "−", right: "4", result: "1", verdictText: "1 > 0 → up-move" },
            { kind: "calc", label: "update", left: "up[5]", op: "=", right: "max(2, 3 + 1)", result: "4" },
          ],
        },
        {
          title: "i = 5, j = 4: best becomes 6",
          body:
            "At `j = 3` the down counter grew to 5 (5 < 9), and then `j = 4`: `5 − 2 = +3` is positive, so `up[5] = max(4, down[4] + 1) = max(4, 6) = 6`.\n\nThe max is the whole point: we keep the best predecessor, not the latest one.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "up", values: [1, 2, 2, 4, 2, 6], states: { 5: "found", 4: "compare" }, pointers: [{ name: "i", index: 5 }] },
            { kind: "array", label: "down", values: [1, 1, 3, 1, 5, 5], states: { 4: "found" }, pointers: [{ name: "j", index: 4, tone: "muted" }] },
            { kind: "calc", label: "sign", left: "5", op: "−", right: "2", result: "3", verdictText: "3 > 0 → up-move" },
            { kind: "calc", label: "update", left: "up[5]", op: "=", right: "max(4, 5 + 1)", result: "6" },
          ],
        },
        {
          title: "Answer: max(up), max(down)",
          body:
            "The longest wiggle can end anywhere, so take the overall maximum: `max(6, 5) = 6`.\n\nO(n²) time - every pair `(j, i)` is visited once - and O(n) extra space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "array", label: "up", values: [1, 2, 2, 4, 2, 6], states: { 5: "found" } },
            { kind: "array", label: "down", values: [1, 1, 3, 1, 5, 5], states: { 4: "found" } },
            { kind: "answer", label: "return", value: "6", sub: "max(up) = 6 · max(down) = 5" },
          ],
        },
      ],
    },
    {
      id: "greedy-counters",
      name: "Greedy up/down counters",
      tagline: "One scan: count sign changes with two counters and keep the best.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if n < 2: return n",
        "up = down = 1",
        "for i in 1..n-1:",
        "    if nums[i] > nums[i-1]:",
        "        up = down + 1",
        "    elif nums[i] < nums[i-1]:",
        "        down = up + 1",
        "return max(up, down)",
      ],
      code: `def wiggle_max_length(nums):
    if len(nums) < 2:
        return len(nums)
    up = down = 1
    for i in range(1, len(nums)):
        if nums[i] > nums[i - 1]:
            up = down + 1
        elif nums[i] < nums[i - 1]:
            down = up + 1
    return max(up, down)`,
      steps: [
        {
          title: "Only the turns matter",
          body:
            "Between two turns the array is monotone, and inside a monotone run every extra element has the same sign - it cannot extend the wiggle. Only local peaks and valleys matter, so one scan can count turns.\n\n`up` = best length ending on an up-move, `down` = best ending on a down-move. Both start at 1; equal neighbours match neither branch, so a flat run changes nothing.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 4, 9, 2, 5],
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "up", value: "1" }, { name: "down", value: "1" }] },
          ],
        },
        {
          title: "i = 1: 7 − 1 = +6 → up = 2",
          body:
            "Compare consecutive values: `7 − 1 = +6` is positive, so this is an up-move. The best up-chain ending here extends the best down-chain: `up = down + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 4, 9, 2, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "+6", tone: "amber" }],
            },
            { kind: "calc", left: "7", op: "−", right: "1", result: "6", verdictText: "6 > 0 → up-move" },
            { kind: "vars", items: [{ name: "up", value: "2", state: "found" }, { name: "down", value: "1" }] },
          ],
        },
        {
          title: "i = 2: 4 − 7 = −3 → down = 3",
          body:
            "Negative: this is a down-move, so `down = up + 1 = 3`.\n\nThe counters swap roles on every turn - exactly what a wiggle is.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 4, 9, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "−3", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "7", result: "−3", verdictText: "−3 < 0 → down-move" },
            { kind: "vars", items: [{ name: "up", value: "2" }, { name: "down", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 3: 9 − 4 = +5 → up = 4",
          body:
            "`9 − 4 = +5` is positive: `up = down + 1 = 4`.\n\nNotice we never look further back than the previous element - the counters already summarise everything before it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 4, 9, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 2, to: 3, label: "+5", tone: "amber" }],
            },
            { kind: "calc", left: "9", op: "−", right: "4", result: "5", verdictText: "5 > 0 → up-move" },
            { kind: "vars", items: [{ name: "up", value: "4", state: "found" }, { name: "down", value: "3" }] },
          ],
        },
        {
          title: "i = 4: 2 − 9 = −7 → down = 5",
          body:
            "`2 − 9 = −7` is negative: `down = up + 1 = 5`.\n\nFive elements already fit into an alternating subsequence.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 4, 9, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 3, to: 4, label: "−7", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "−", right: "9", result: "−7", verdictText: "−7 < 0 → down-move" },
            { kind: "vars", items: [{ name: "up", value: "4" }, { name: "down", value: "5", state: "found" }] },
          ],
        },
        {
          title: "i = 5: 5 − 2 = +3 → up = 6",
          body:
            "Last comparison: `5 − 2 = +3` is positive, so `up = down + 1 = 6` - the whole array.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 4, 9, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              connectors: [{ from: 4, to: 5, label: "+3", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "−", right: "2", result: "3", verdictText: "3 > 0 → up-move" },
            { kind: "vars", items: [{ name: "up", value: "6", state: "found" }, { name: "down", value: "5" }] },
          ],
        },
        {
          title: "Answer: max(6, 5) = 6",
          body:
            "The last element could leave us on an up-move or a down-move, so return the larger counter: `max(up, down) = 6`.\n\nOne pass, two integers: O(n) time, O(1) space - the optimal approach.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 4, 9, 2, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: "the whole array is one wiggle",
            },
            { kind: "calc", left: "max(up, down)", op: "=", right: "max(6, 5)", result: "6" },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
