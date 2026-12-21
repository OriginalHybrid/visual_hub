import type { Lesson } from "../../lib/types";

export const jumpGameII: Lesson = {
  question: 45,
  statement:
    "You are given a 0-indexed array `nums` of length `n`, where `nums[i]` is the maximum jump length from index `i`. Return the minimum number of jumps needed to reach index `n - 1`. The test cases guarantee that the last index is reachable.",
  example: {
    input: "nums = [2, 3, 1, 1, 4]",
    output: "2",
    explanation: "Jump 1 step from index 0 to 1, then 3 steps from index 1 to the last index.",
  },
  tags: ["Array", "Dynamic Programming", "Breadth-First Search", "Greedy"],
  approaches: [
    {
      id: "min-jumps-dp",
      name: "Dynamic programming",
      tagline: "dp[i] = fewest jumps to stand exactly on i. Try every earlier index that can reach i.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] + [∞] * (n - 1)        # dp[i] = fewest jumps to reach i",
        "for i in 1..n-1:",
        "    for j in 0..i-1:",
        "        if j + nums[j] >= i:",
        "            dp[i] = min(dp[i], dp[j] + 1)",
        "return dp[n - 1]",
      ],
      code: `def jump(nums):
    n = len(nums)
    dp = [0] + [float('inf')] * (n - 1)
    for i in range(1, n):
        for j in range(i):
            if j + nums[j] >= i:
                dp[i] = min(dp[i], dp[j] + 1)
    return dp[n - 1]`,
      steps: [
        {
          title: "dp[i] = fewest jumps to reach i",
          body:
            "Standing at index 0 costs 0 jumps. Every other index starts at infinity until some earlier index proves it can jump there.\n\nFor each `i`, we look back at every `j < i`: if `j` can reach `i`, the best known way to `i` is `dp[j] + 1`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["0", "∞", "∞", "∞", "∞"],
              states: { 0: "found" },
              caption: "dp[i] = fewest jumps to reach i",
            },
          ],
        },
        {
          title: "i = 1: can 0 reach 1?",
          body:
            "From `j = 0` we can jump up to `nums[0] = 2` steps, so the reachable range is 1..2. Compute it first: `0 + 2 = 2`.\n\nSince `2 >= 1`, index 1 is reachable from 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "j", index: 0 },
                { name: "i", index: 1 },
              ],
              connectors: [{ from: 0, to: 1, label: "≤ 2 steps", tone: "amber" }],
            },
            { kind: "calc", label: "j + nums[j] vs i", left: "0", op: "+", right: "2", result: "2", verdict: "match", verdictText: "2 ≥ i = 1 → reachable" },
          ],
        },
        {
          title: "Fill dp[1] = 1",
          body:
            "The path is one jump: `dp[1] = min(∞, dp[0] + 1) = 1`.\n\nThis is the classic relaxation - a reachable edge improves the target if it offers a shorter path.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "∞", "∞", "∞"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", label: "dp[1]", left: "dp[1]", op: "=", right: "min(∞, 0 + 1)", result: "1" },
          ],
        },
        {
          title: "i = 2: two ways in",
          body:
            "`j = 0`: `0 + 2 = 2 ≥ 2` → candidate `dp[0] + 1 = 1`.\n\n`j = 1`: `1 + 3 = 4 ≥ 2` → candidate `dp[1] + 1 = 2`. The minimum wins, so `dp[2] = 1`: a single jump from 0 lands directly on 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [
                { name: "j", index: 1 },
                { name: "i", index: 2 },
              ],
            },
            { kind: "calc", label: "j = 0", left: "0", op: "+", right: "2", result: "2", verdict: "match", verdictText: "≥ 2 → candidate 1" },
            { kind: "calc", label: "j = 1", left: "1", op: "+", right: "3", result: "4", verdictText: "≥ 2 → candidate 2 (worse)" },
            { kind: "vars", items: [{ name: "dp[2]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 3, j = 0: too far",
          body:
            "`0 + 2 = 2`, and `2 < 3` - index 0 cannot reach index 3, so this edge is skipped entirely.\n\nOnly `j` values whose jump lands on or past `i` are allowed to update `dp[i]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "active" },
              pointers: [
                { name: "j", index: 0 },
                { name: "i", index: 3 },
              ],
            },
            { kind: "calc", label: "j + nums[j] vs i", left: "0", op: "+", right: "2", result: "2", verdict: "too-small", verdictText: "2 < i = 3 → skip" },
          ],
        },
        {
          title: "i = 3: j = 1 and j = 2 both reach",
          body:
            "`j = 1`: `1 + 3 = 4 ≥ 3` → `dp[3] = dp[1] + 1 = 2`.\n\n`j = 2`: `2 + 1 = 3 ≥ 3` → candidate `dp[2] + 1 = 2`, a tie that changes nothing. `dp[3]` stays 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 1: "compare", 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "j = 1", left: "1", op: "+", right: "3", result: "4", verdict: "match", verdictText: "≥ 3 → dp[3] = 2" },
            { kind: "calc", label: "j = 2", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "≥ 3 → candidate 2 (tie)" },
          ],
        },
        {
          title: "i = 4: the answer lands",
          body:
            "`j = 1` reaches the end (`1 + 3 = 4`) → `dp[4] = 2`. `j = 3` also reaches (`3 + 1 = 4`) but offers `dp[3] + 1 = 3`, which is worse.\n\nSo `dp[4] = 2` - two jumps is the minimum.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 1: "compare", 3: "compare", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "1", "2", "2"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "dp[4]" },
          ],
        },
      ],
    },
    {
      id: "level-bfs",
      name: "Level BFS",
      tagline: "The minimum number of jumps is a BFS depth: expand every index reachable with k jumps before k + 1.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "dist = [-1] * n; dist[0] = 0",
        "queue = [0]; head = 0",
        "while head < len(queue):",
        "    i = queue[head]; head += 1",
        "    for j in i+1 .. min(i + nums[i], n-1):",
        "        if dist[j] == -1:",
        "            dist[j] = dist[i] + 1",
        "            queue.append(j)",
        "return dist[n - 1]",
      ],
      code: `def jump(nums):
    n = len(nums)
    dist = [-1] * n
    dist[0] = 0
    queue = [0]
    head = 0
    while head < len(queue):
        i = queue[head]
        head += 1
        for j in range(i + 1, min(i + nums[i], n - 1) + 1):
            if dist[j] == -1:
                dist[j] = dist[i] + 1
                queue.append(j)
    return dist[n - 1]`,
      steps: [
        {
          title: "Treat indices as graph nodes",
          body:
            "From index `i` there are edges to every index in `i+1 .. i + nums[i]`. The minimum jumps is just the shortest path from 0 to `n - 1`, so a BFS computes it directly.\n\n`dist` starts as -1 (unvisited) except `dist[0] = 0`, and the queue holds just index 0.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: ["0", "-1", "-1", "-1", "-1"],
              states: { 0: "found" },
              caption: "dist[i] = min jumps to reach i",
            },
            { kind: "array", label: "queue", values: [0], pointers: [{ name: "head", index: 0 }] },
          ],
        },
        {
          title: "Pop 0: how far can it reach?",
          body:
            "Take the front of the queue, `i = 0`. Its jump length is `nums[0] = 2`, so it can reach indices 1 and 2 - but never past the last index.\n\nCompute the window: `min(0 + 2, 4) = 2`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "i + nums[i]", left: "0", op: "+", right: "2", result: "2", verdictText: "window 1..2" },
            { kind: "array", label: "queue", values: [0], pointers: [{ name: "head", index: 0 }] },
          ],
        },
        {
          title: "Enqueue 1 and 2 at distance 1",
          body:
            "Both indices are unvisited, so `dist[j] = dist[0] + 1 = 1` and both enter the queue. One jump reaches them.\n\n`head` moves to 1 - index 0 is done forever.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: ["0", "1", "1", "-1", "-1"],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "queue", values: [0, 1, 2], pointers: [{ name: "head", index: 1 }] },
          ],
        },
        {
          title: "Pop 1: reach = 1 + 3 = 4",
          body:
            "Next in line is `i = 1`. `1 + nums[1] = 4`, capped at `n - 1 = 4`, so the window is 2..4.\n\nIndex 2 is already visited, but 3 and 4 are new.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 2, to: 4 },
            },
            { kind: "calc", label: "i + nums[i]", left: "1", op: "+", right: "3", result: "4", verdictText: "window 2..4" },
          ],
        },
        {
          title: "Enqueue 3 and 4 at distance 2",
          body:
            "`dist[3] = dist[1] + 1 = 2` and `dist[4] = 2`. Index 2 keeps its better distance 1 - the `if dist[j] == -1` guard is exactly what prevents overwriting it.\n\nThe target 4 now has a distance: 2.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: ["0", "1", "1", "2", "2"],
              states: { 2: "muted", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "dist[4]", left: "dist[1]", op: "+", right: "1", result: "2", verdict: "match", verdictText: "first visit is the shortest" },
            { kind: "array", label: "queue", values: [0, 1, 2, 3, 4], pointers: [{ name: "head", index: 2 }] },
          ],
        },
        {
          title: "Rest of the queue: no changes",
          body:
            "Popping 2, 3 and 4 finds only already-visited neighbours, so nothing is updated. BFS explores in nondecreasing distance order, which is why the first time an index is reached its distance is already minimal.\n\nReturn `dist[4] = 2`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: ["0", "1", "1", "2", "2"],
              states: { 4: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "dist[n - 1]" },
          ],
        },
      ],
    },
    {
      id: "greedy-layers",
      name: "Greedy layers",
      tagline: "One pass: the end of the current jump layer is all you need to know when to jump.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "jumps = 0",
        "curr_end = 0        # end of the range covered by `jumps` jumps",
        "farthest = 0",
        "for i, reach in enumerate(nums):",
        "    if i > curr_end:",
        "        curr_end = farthest",
        "        jumps += 1",
        "    farthest = max(farthest, i + reach)",
        "return jumps",
      ],
      code: `def jump(nums):
    jumps = 0
    curr_end = 0
    farthest = 0
    for i, reach in enumerate(nums):
        if i > curr_end:
            curr_end = farthest
            jumps += 1
        farthest = max(farthest, i + reach)
    return jumps`,
      steps: [
        {
          title: "i = 0: farthest reach is 2",
          body:
            "`curr_end` is the last index reachable with the jumps used so far; `farthest` is the best any scanned index can do. From 0 we can jump 2 steps: `0 + 2 = 2`.\n\n`i > curr_end` is False (0 is not past 0), so no jump is counted yet.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "curr_end", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "i + nums[i]", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "jumps", value: "0" },
                { name: "farthest", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: past the window end",
          body:
            "Now `i = 1` and `curr_end = 0`. Compute the test: `1 > 0` is True - we have left the range that 0 jumps could cover.\n\nThat means one jump must be spent before going further.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "visited", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "curr_end", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "i > curr_end?", left: "1", op: ">", right: "0", result: "True" },
          ],
        },
        {
          title: "Commit the first jump",
          body:
            "Take a jump: `jumps = 1` and the window end becomes the best reach seen so far, `curr_end = 2`.\n\nEverything up to index 2 is now within one jump.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "visited", 1: "active", 2: "found", 3: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "curr_end", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "jumps", value: "1", state: "new" },
                { name: "curr_end", value: "2", state: "new" },
                { name: "farthest", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 1 + 3 = 4 extends the reach",
          body:
            "Even though we are still inside the layer, index 1 can reach much further: `1 + 3 = 4`.\n\n`farthest = max(2, 4) = 4` - the next layer will end at 4, which is already the last index.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "visited", 1: "active", 2: "visited", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 4, label: "3 steps", tone: "amber" }],
            },
            { kind: "calc", label: "i + nums[i]", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "farthest", value: "4", state: "new" }] },
          ],
        },
        {
          title: "i = 2: still inside the layer",
          body:
            "`2 > curr_end = 2` is False - index 2 is the last index of the current layer, still reachable with 1 jump.\n\nSo no jump is added here.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 2 },
                { name: "curr_end", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "i > curr_end?", left: "2", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "i = 2: 2 + 1 = 3 does not beat 4",
          body:
            "Update the reach anyway: `2 + 1 = 3`, but `farthest` is already 4, so `max(4, 3)` keeps 4.\n\nThis is why the greedy is safe: only the maximum reach matters, not every individual jump.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "i + nums[i]", left: "2", op: "+", right: "1", result: "3", verdict: "too-small", verdictText: "3 < farthest 4" },
            { kind: "vars", items: [{ name: "farthest", value: "4 (unchanged)" }] },
          ],
        },
        {
          title: "i = 3: out of the layer again",
          body:
            "`3 > 2` is True, so a second jump is required: `curr_end = 4`, `jumps = 2`.\n\nTwo jumps can now cover the whole array.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "found" },
              pointers: [
                { name: "i", index: 3 },
                { name: "curr_end", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "i > curr_end?", left: "3", op: ">", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "jumps", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 3: 3 + 1 = 4 keeps 4",
          body:
            "Index 3 can only reach 4, which is already the end of the layer: `max(4, 4) = 4`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "i + nums[i]", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "farthest", value: "4 (unchanged)" }] },
          ],
        },
        {
          title: "i = 4: last cell, return 2",
          body:
            "`4 > 4` is False, so no third jump. The reach becomes `max(4, 4 + 4) = 8`, but the loop ends anyway.\n\n`jumps = 2` is the minimum: layers [0..0], [1..2], [3..4].",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 1, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 4 },
                { name: "curr_end", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "i + nums[i]", left: "4", op: "+", right: "4", result: "8", verdictText: "beyond the array - ignored" },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
