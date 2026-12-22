import type { Lesson } from "../../lib/types";

export const minimumSidewayJumps: Lesson = {
  question: 1824,
  statement:
    "A 3-lane road has points `0` to `n`, described by `obstacles` of length `n + 1`. `obstacles[i]` is the lane blocked at point `i` (1, 2 or 3; 0 means no obstacle). A frog starts at point 0 in lane 2 and must reach point `n`. Moving forward keeps its lane; a side jump changes lane at the same point and costs 1. It can never stand in a blocked lane. Return the minimum number of side jumps.",
  example: {
    input: "obstacles = [0,1,2,3,0]",
    output: "2",
    explanation:
      "Jump 2 → 3 at point 1, then 3 → 1 at point 2, then run forward to point 4.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "dp-table",
      name: "2D DP table",
      tagline: "One cell per point and lane: the cheapest way to stand there.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp = n × 3 table, all INF",
        "dp[0] = [1, 0, 1]                 # cost per lane at point 0",
        "for i in 1..n-1:",
        "    dp[i] = dp[i-1]               # move forward in the same lane",
        "    if obstacles[i] != 0:",
        "        dp[i][obstacles[i] - 1] = INF",
        "    best = min(dp[i])",
        "    for lane in 0..2:",
        "        if obstacles[i] != lane + 1:",
        "            dp[i][lane] = min(dp[i][lane], best + 1)",
        "return min(dp[n-1])",
      ],
      code: `def min_side_jumps(obstacles):
    n = len(obstacles)
    INF = float("inf")
    dp = [[INF] * 3 for _ in range(n)]
    dp[0] = [1, 0, 1]
    for i in range(1, n):
        dp[i] = dp[i - 1][:]
        if obstacles[i]:
            dp[i][obstacles[i] - 1] = INF
        best = min(dp[i])
        for lane in range(3):
            if obstacles[i] != lane + 1:
                dp[i][lane] = min(dp[i][lane], best + 1)
    return min(dp[n - 1])`,
      steps: [
        {
          title: "A cost for every point and lane",
          body:
            "`dp[i][lane]` is the fewest side jumps needed to stand at point `i` in that lane.\n\nPoint 0 is free and we start in lane 2, so it costs 0 there - while being in a side lane at point 0 would already cost one jump. Every other cell starts at ∞ (unreachable).",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [0, 1, 2, 3, 0],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["p0", 1, 0, 1],
                ["p1", "∞", "∞", "∞"],
                ["p2", "∞", "∞", "∞"],
                ["p3", "∞", "∞", "∞"],
                ["p4", "∞", "∞", "∞"],
              ],
              states: { "0,2": "active" },
              caption: "each row: point label, then lane 1, lane 2, lane 3",
            },
          ],
        },
        {
          title: "Point 1 blocks lane 1",
          body:
            "Copy the row above (moving forward keeps the lane), then knock out lane 1: `dp[1] = [∞, 0, 1]`.\n\nThe cheapest reachable lane is `best = min(∞, 0, 1) = 0`, so a jump from it would cost `0 + 1 = 1`. Lane 3 already costs 1, so the row stays `[∞, 0, 1]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["p0", 1, 0, 1],
                ["p1", "∞", 0, 1],
                ["p2", "∞", "∞", "∞"],
                ["p3", "∞", "∞", "∞"],
                ["p4", "∞", "∞", "∞"],
              ],
              states: { "1,1": "out", "1,2": "active", "1,3": "visited" },
              caption: "lane 1 is blocked at point 1",
            },
            { kind: "calc", left: "min(∞, 0, 1)", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Point 2 blocks lane 2",
          body:
            "The copied row `[∞, 0, 1]` loses lane 2: `[∞, ∞, 1]`.\n\n`best = min(∞, ∞, 1) = 1`. Lane 1 becomes `min(∞, 1 + 1) = 2`, while lane 3 keeps `min(1, 2) = 1`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["p0", 1, 0, 1],
                ["p1", "∞", 0, 1],
                ["p2", 2, "∞", 1],
                ["p3", "∞", "∞", "∞"],
                ["p4", "∞", "∞", "∞"],
              ],
              states: { "2,2": "out", "2,1": "active", "2,3": "visited" },
              caption: "the only way in is lane 3, one jump away",
            },
            { kind: "calc", left: "min(∞, ∞, 1)", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Point 3 blocks lane 3",
          body:
            "Copy `[2, ∞, 1]` and block lane 3: `[2, ∞, ∞]`.\n\n`best = 2`, so lane 1 stays `min(2, 3) = 2` and lane 2 becomes `min(∞, 3) = 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["p0", 1, 0, 1],
                ["p1", "∞", 0, 1],
                ["p2", 2, "∞", 1],
                ["p3", 2, 3, "∞"],
                ["p4", "∞", "∞", "∞"],
              ],
              states: { "3,3": "out", "3,2": "active", "3,1": "visited" },
            },
            { kind: "calc", left: "min(2, ∞, ∞)", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Point 4 is clear",
          body:
            "No obstacle here, so the row is the previous one `[2, 3, ∞]` relaxed with `best + 1 = 3`: lane 3 becomes `min(∞, 3) = 3` and the others stay.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["p0", 1, 0, 1],
                ["p1", "∞", 0, 1],
                ["p2", 2, "∞", 1],
                ["p3", 2, 3, "∞"],
                ["p4", 2, 3, 3],
              ],
              states: { "4,1": "visited", "4,2": "visited", "4,3": "active" },
            },
            { kind: "calc", left: "min(2, 3, ∞)", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Cheapest lane at the end: 2",
          body:
            "The last point can be reached in any lane, so the answer is `min(2, 3, 3) = 2`.\n\nThe table keeps every point × lane state: correct, but `O(n)` memory for just 3 lanes per point.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["p0", 1, 0, 1],
                ["p1", "∞", 0, 1],
                ["p2", 2, "∞", 1],
                ["p3", 2, 3, "∞"],
                ["p4", 2, 3, 3],
              ],
              states: { "4,1": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-lanes",
      name: "Rolling lane DP",
      tagline: "Keep only the three lane costs for the current point and overwrite them.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dp = [1, 0, 1]                   # cost per lane at point 0",
        "for o in obstacles[1:]:",
        "    if o != 0:",
        "        dp[o - 1] = INF         # that lane is blocked here",
        "    best = min(dp)",
        "    for lane in 0..2:",
        "        if lane + 1 != o:",
        "            dp[lane] = min(dp[lane], best + 1)",
        "return min(dp)",
      ],
      code: `def min_side_jumps(obstacles):
    INF = float("inf")
    dp = [1, 0, 1]
    for o in obstacles[1:]:
        if o:
            dp[o - 1] = INF
        best = min(dp)
        for lane in range(3):
            if lane + 1 != o:
                dp[lane] = min(dp[lane], best + 1)
    return min(dp)`,
      steps: [
        {
          title: "Only the current point matters",
          body:
            "The 2D table is only ever read one row at a time, so `dp` can hold just the three lane costs of the current point.\n\nAt point 0: starting in lane 2 costs 0, and being in a side lane costs one jump.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp · cost per lane",
              values: [1, 0, 1],
              indexLabels: ["lane 1", "lane 2", "lane 3"],
            },
          ],
        },
        {
          title: "Point 1: nothing improves",
          body:
            "Point 1 blocks lane 1, so `dp[0] = ∞`: `[∞, 0, 1]`.\n\n`best = min(∞, 0, 1) = 0`, so a jump from the cheapest lane costs `0 + 1 = 1`. Lane 3 already costs 1 - no lane improves.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp · cost per lane",
              values: ["∞", 0, 1],
              indexLabels: ["lane 1", "lane 2", "lane 3"],
              states: { 0: "out", 1: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Point 2: jump costs 1 + 1 = 2",
          body:
            "Point 2 blocks lane 2: `[∞, ∞, 1]`.\n\n`best = 1`, so lane 1 becomes `min(∞, 1 + 1) = 2` while lane 3 stays `min(1, 2) = 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp · cost per lane",
              values: [2, "∞", 1],
              indexLabels: ["lane 1", "lane 2", "lane 3"],
              states: { 1: "out", 0: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Point 3: jump costs 2 + 1 = 3",
          body:
            "Lane 3 is blocked now: `[2, ∞, ∞]`.\n\n`best = 2`, so lane 2 becomes `min(∞, 2 + 1) = 3`; lane 1 stays 2.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp · cost per lane",
              values: [2, 3, "∞"],
              indexLabels: ["lane 1", "lane 2", "lane 3"],
              states: { 2: "out", 1: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Point 4: no obstacle",
          body:
            "Nothing is blocked, `best = 2`, so lane 3 becomes `min(∞, 2 + 1) = 3`. The row ends as `[2, 3, 3]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp · cost per lane",
              values: [2, 3, 3],
              indexLabels: ["lane 1", "lane 2", "lane 3"],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Return min(2, 3, 3) = 2",
          body:
            "The answer is the cheapest lane at the last point: **2**.\n\nSame recurrence as the table, but three numbers of state.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp · cost per lane",
              values: [2, 3, 3],
              indexLabels: ["lane 1", "lane 2", "lane 3"],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "greedy-lanes",
      name: "Greedy reachable lanes",
      tagline: "Track every lane you can afford; jump only when the next point blocks them all.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "jumps = 0",
        "lanes = {2}                        # lanes reachable with `jumps` jumps",
        "for i in 0..len(obstacles)-2:",
        "    lanes.discard(obstacles[i + 1]) # lane blocked at the next point",
        "    if lanes is not empty:",
        "        continue",
        "    jumps += 1",
        "    lanes = {1, 2, 3} - {obstacles[i], obstacles[i + 1]}",
        "return jumps",
      ],
      code: `def min_side_jumps(obstacles):
    jumps = 0
    lanes = {2}
    for i in range(len(obstacles) - 1):
        lanes.discard(obstacles[i + 1])
        if lanes:
            continue
        jumps += 1
        lanes = {1, 2, 3} - {obstacles[i], obstacles[i + 1]}
    return jumps`,
      steps: [
        {
          title: "Start in lane 2",
          body:
            "Instead of tracking costs, track the **set** of lanes we can be in for the current jump count. At the start that is just `{2}` with `jumps = 0`.\n\nThe road is 3 lanes across points 0 to n: X marks the obstacle at each point.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "road",
              rows: [
                ["·", "X", "·", "·", "·"],
                ["·", "·", "X", "·", "·"],
                ["·", "·", "·", "X", "·"],
              ],
              states: { "0,1": "out", "1,2": "out", "2,3": "out", "1,0": "active" },
              caption: "rows = lanes 1-3 · columns = points 0-4 · X = blocked",
            },
            {
              kind: "vars",
              items: [
                { name: "jumps", value: "0" },
                { name: "lanes", value: "{2}" },
              ],
            },
          ],
        },
        {
          title: "Point 1: lane 2 survives",
          body:
            "Look one point ahead: point 1 blocks lane 1. `lanes.discard(1)` leaves `{2}`, which is not empty, so we roll forward for free.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "road",
              rows: [
                ["·", "X", "·", "·", "·"],
                ["·", "·", "X", "·", "·"],
                ["·", "·", "·", "X", "·"],
              ],
              states: { "0,1": "out", "1,2": "out", "2,3": "out", "1,0": "visited", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "jumps", value: "0" },
                { name: "lanes", value: "{2}" },
              ],
            },
          ],
        },
        {
          title: "Point 2 blocks lane 2 → jump",
          body:
            "Ahead at point 2 lane 2 is blocked, so `lanes` becomes empty: with 0 jumps we cannot reach point 2 at all.\n\nSpend one jump and take every lane that is free at both point 1 and point 2: `{1, 2, 3} - {1, 2} = {3}`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "road",
              rows: [
                ["·", "X", "·", "·", "·"],
                ["·", "·", "X", "·", "·"],
                ["·", "·", "·", "X", "·"],
              ],
              states: { "0,1": "out", "1,2": "out", "2,3": "out", "1,1": "active", "2,1": "found" },
              caption: "jump at point 1 into lane 3",
            },
            {
              kind: "vars",
              items: [
                { name: "jumps", value: "1", state: "new" },
                { name: "lanes", value: "{3}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Point 3 blocks lane 3 → jump again",
          body:
            "From lane 3 the obstacle at point 3 is fatal, so `lanes` empties again. A second jump: `{1, 2, 3} - {2, 3} = {1}`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "road",
              rows: [
                ["·", "X", "·", "·", "·"],
                ["·", "·", "X", "·", "·"],
                ["·", "·", "·", "X", "·"],
              ],
              states: { "0,1": "out", "1,2": "out", "2,3": "out", "2,2": "active", "0,2": "found" },
              caption: "jump at point 2 into lane 1",
            },
            {
              kind: "vars",
              items: [
                { name: "jumps", value: "2", state: "new" },
                { name: "lanes", value: "{1}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Point 4 is clear",
          body:
            "`obstacles[4] = 0`, so `discard(0)` removes nothing and `{1}` survives. No more jumps are needed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "road",
              rows: [
                ["·", "X", "·", "·", "·"],
                ["·", "·", "X", "·", "·"],
                ["·", "·", "·", "X", "·"],
              ],
              states: { "0,1": "out", "1,2": "out", "2,3": "out", "0,3": "active", "0,4": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "jumps", value: "2" },
                { name: "lanes", value: "{1}" },
              ],
            },
          ],
        },
        {
          title: "Two jumps is the minimum",
          body:
            "The loop has checked every next point up to `n` and returns `jumps = 2`.\n\nA jump is made only when every affordable lane is blocked ahead - so it is forced - and taking all lanes that are safe at both points keeps the most options. That is why the count is optimal.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why greedy is safe",
            text: "If no reachable lane is free at the next point, any path must jump at or before it - at least one jump is unavoidable. The greedy takes exactly one and keeps every lane that survives the next two points, so it never loses an option.",
          },
          visual: [
            {
              kind: "matrix",
              label: "road",
              rows: [
                ["·", "X", "·", "·", "·"],
                ["·", "·", "X", "·", "·"],
                ["·", "·", "·", "X", "·"],
              ],
              states: {
                "1,0": "found",
                "1,1": "found",
                "2,1": "found",
                "2,2": "found",
                "0,2": "found",
                "0,3": "found",
                "0,4": "found",
              },
              caption: "the winning path: lane 2 → lane 3 → lane 1",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
