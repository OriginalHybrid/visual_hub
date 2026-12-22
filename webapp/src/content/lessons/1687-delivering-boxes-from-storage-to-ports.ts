import type { Lesson } from "../../lib/types";

export const deliveringBoxesFromStorageToPorts: Lesson = {
  question: 1687,
  statement:
    "You have `n` boxes lined up on a conveyor: `boxes[i] = [port_i, weight_i]`. A ship with capacity `maxBoxes` boxes and `maxWeight` weight repeatedly loads a prefix of the remaining boxes, delivers each to its port in order, and sails back to storage. A load costs one trip to its first port, one trip per change of port, and one final trip back to storage. Return the minimum total number of trips needed to deliver every box.",
  example: {
    input: "boxes = [[1,2],[3,3],[1,1],[1,1],[2,2]], portsCount = 3, maxBoxes = 3, maxWeight = 6",
    output: "6",
    explanation:
      "Load [1,2] and [3,3]: storage → 1 → 3 → storage, 3 trips. Then [1,1], [1,1], [2,2]: storage → 1 → 2 → storage, 3 more. Total 6.",
  },
  tags: ["Array", "Dynamic Programming", "Sliding Window"],
  approaches: [
    {
      id: "try-every-last-load",
      name: "Try every last load",
      tagline: "dp[i] = best for the first i boxes; try every possible start of the final load.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] + [infinity] * n",
        "for i from 1 to n:",
        "    weight = count = changes = 0",
        "    j = i - 1",
        "    while j >= 0:",
        "        weight += boxes[j].weight; count += 1",
        "        if count > maxBoxes or weight > maxWeight: break",
        "        if j < i - 1 and boxes[j].port != boxes[j+1].port: changes += 1",
        "        dp[i] = min(dp[i], dp[j] + changes + 2)",
        "        j -= 1",
        "return dp[n]",
      ],
      code: `def box_delivering(boxes, ports_count, max_boxes, max_weight):
    n = len(boxes)
    dp = [0] + [float('inf')] * n
    for i in range(1, n + 1):
        weight = count = changes = 0
        j = i - 1
        while j >= 0:
            weight += boxes[j][1]
            count += 1
            if count > max_boxes or weight > max_weight:
                break
            if j < i - 1 and boxes[j][0] != boxes[j + 1][0]:
                changes += 1
            dp[i] = min(dp[i], dp[j] + changes + 2)
            j -= 1
    return dp[n]`,
      steps: [
        {
          title: "Define dp[i]",
          body:
            "Let `dp[i]` be the minimum trips needed to deliver the first i boxes. With zero boxes nothing is needed, so `dp[0] = 0`; every other entry starts at infinity.\n\nThe last load always delivers a block ending at box `i - 1`, so for each i we try every possible start j of that block.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "found" },
              caption: "dp[i] = best trips for the first i boxes",
            },
            {
              kind: "vars",
              items: [
                { name: "maxBoxes", value: "3" },
                { name: "maxWeight", value: "6" },
                { name: "portsCount", value: "3" },
              ],
            },
          ],
          note: {
            kind: "tip",
            title: "portsCount is never used",
            text: "What matters is not how many ports exist, but where consecutive boxes change port - each change adds one trip.",
          },
        },
        {
          title: "i = 1: box 0 alone",
          body:
            "Deliver only box 0. The last load is the single box [1, 2]: one box, weight 2, no port change inside it.\n\nA load costs 2 trips (out to its first port, back to storage) plus one per change - so 2 here. `dp[1] = dp[0] + 2 = 2`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, "∞", "∞", "∞", "∞"],
              states: { 1: "found" },
            },
            { kind: "calc", label: "dp[0] + load", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "i = 2: last load is box 1",
          body:
            "Now i = 2: the first two boxes must be delivered. Start with j = 1, the shortest possible last load - just box 1 [3, 3].\n\nOne box, no change: the load costs 2, so `dp[2] = dp[1] + 2 = 4`. Provisional - a longer load may beat it.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: { "1,0": "active", "1,1": "active" },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 4, "∞", "∞", "∞"],
              states: { 2: "found" },
            },
            { kind: "calc", label: "dp[1] + load", left: "2", op: "+", right: "2", result: "4" },
          ],
        },
        {
          title: "i = 2: extend to box 0",
          body:
            "Move j left to 0: the load now carries boxes 0 and 1 - weight 5 ≤ 6, two boxes ≤ 3.\n\nThe ports go 1 then 3, one change, so the load costs 2 + 1 = 3. Total `dp[0] + 3 = 3 < 4`, so `dp[2]` improves to 3.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3, "∞", "∞", "∞"],
              states: { 2: "found" },
            },
            { kind: "calc", label: "load cost", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "calc",
              label: "total",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "3 < 4 → replace",
            },
          ],
        },
        {
          title: "i = 3: start at box 2",
          body:
            "i = 3. Shortest last load: box 2 alone [1, 1], so `dp[3] = dp[2] + 2 = 5`.\n\nExtend to box 1: ports 3 then 1, one change, total `dp[1] + 3 = 5` - a tie, so 5 stays.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: { "1,0": "active", "1,1": "active", "2,0": "active", "2,1": "active" },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3, 5, "∞", "∞"],
              states: { 3: "found" },
            },
            { kind: "calc", label: "box 2 alone", left: "3", op: "+", right: "2", result: "5" },
            { kind: "calc", label: "extend to box 1", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "i = 3: extend to box 0",
          body:
            "One more step left: the load becomes boxes 0-2, weight 6 ≤ 6, three boxes ≤ 3. Ports 1, 3, 1 - two changes.\n\nLoad cost 2 + 2 = 4, total `dp[0] + 4 = 4 < 5` → `dp[3] = 4`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "1,0": "active",
                "1,1": "active",
                "2,0": "active",
                "2,1": "active",
              },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3, 4, "∞", "∞"],
              states: { 3: "found" },
            },
            { kind: "calc", label: "load cost", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "calc",
              label: "total",
              left: "0",
              op: "+",
              right: "4",
              result: "4",
              verdict: "match",
              verdictText: "4 < 5 → replace",
            },
          ],
        },
        {
          title: "i = 4: boxes 3 then 2-3",
          body:
            "i = 4: the first four boxes. Box 3 alone gives `dp[3] + 2 = 6`.\n\nExtending to box 2 adds no port change (1 → 1), so the load still costs 2: `dp[2] + 2 = 5` beats 6. `dp[4] = 5`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: { "2,0": "active", "2,1": "active", "3,0": "active", "3,1": "active" },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3, 4, 5, "∞"],
              states: { 4: "found" },
            },
            { kind: "calc", label: "box 3 alone", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "calc",
              label: "boxes 2-3",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "match",
              verdictText: "5 < 6 → replace",
            },
          ],
        },
        {
          title: "i = 4: weight 7 → stop",
          body:
            "Extend to box 1: weight 3 + 1 + 1 = 5, one change, total `dp[1] + 3 = 5` - a tie.\n\nExtend to box 0: weight 5 + 2 = 7 > maxWeight = 6, so the inner loop breaks. `dp[4]` stays 5.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: {
                "0,0": "compare",
                "0,1": "compare",
                "1,0": "active",
                "1,1": "active",
                "2,0": "active",
                "2,1": "active",
                "3,0": "active",
                "3,1": "active",
              },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3, 4, 5, "∞"],
              states: { 4: "found" },
            },
            {
              kind: "calc",
              label: "add box 0",
              left: "5",
              op: "+",
              right: "2",
              result: "7",
              verdict: "too-big",
              verdictText: "maxWeight = 6 → break",
            },
          ],
        },
        {
          title: "i = 5: box 4 alone → 7",
          body:
            "i = 5: all five boxes. Box 4 alone: `dp[4] + 2 = 7`.\n\nExtend to box 3: ports 1 then 2, one change, total `dp[3] + 3 = 7` - still a tie.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: { "3,0": "active", "3,1": "active", "4,0": "active", "4,1": "active" },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3, 4, 5, 7],
              states: { 5: "found" },
            },
            { kind: "calc", label: "box 4 alone", left: "5", op: "+", right: "2", result: "7" },
            { kind: "calc", label: "extend to box 3", left: "4", op: "+", right: "3", result: "7" },
          ],
        },
        {
          title: "i = 5: start at box 2 → 6",
          body:
            "Extend to box 2: ports 1, 1, 2 - the 1 → 1 adds nothing, so still one change. Total `dp[2] + 3 = 6 < 7` → `dp[5] = 6`.\n\nExtend to box 1: weight 3 + 1 + 1 + 2 = 7 > 6 → break.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: {
                "2,0": "active",
                "2,1": "active",
                "3,0": "active",
                "3,1": "active",
                "4,0": "active",
                "4,1": "active",
              },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3, 4, 5, 6],
              states: { 5: "found" },
            },
            {
              kind: "calc",
              label: "boxes 2-4",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdict: "match",
              verdictText: "6 < 7 → replace",
            },
          ],
        },
        {
          title: "Answer: dp[5] = 6",
          body:
            "The table is complete and `dp[5] = 6` is the minimum: load [1,2], [3,3] (3 trips), then [1,1], [1,1], [2,2] (3 trips).\n\nThis DP tries up to n starts for each of n endpoints - O(n²) time.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "3 + 3 trips" },
          ],
        },
      ],
    },
    {
      id: "grow-one-window",
      name: "Grow one window",
      tagline: "Keep the boxes of the current load in one window and update its trip count incrementally.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp[0] = 0; left = 0; cost = 1; weight = 0",
        "for right from 0 to n-1:",
        "    if port changed (or first box): cost += 1",
        "    weight += boxes[right].weight",
        "    while window too big, too heavy, or dp[left+1] == dp[left]:",
        "        remove boxes[left] from the window",
        "    dp[right+1] = dp[left] + cost",
        "return dp[n]",
      ],
      code: `def box_delivering(boxes, ports_count, max_boxes, max_weight):
    n = len(boxes)
    dp = [0] * (n + 1)
    left, cost, weight = 0, 1, 0
    for right in range(n):
        if right == 0 or boxes[right][0] != boxes[right - 1][0]:
            cost += 1
        weight += boxes[right][1]
        while (right - left + 1 > max_boxes or weight > max_weight
               or (left + 1 < right + 1 and dp[left + 1] == dp[left])):
            weight -= boxes[left][1]
            if boxes[left + 1][0] != boxes[left][0]:
                cost -= 1
            left += 1
        dp[right + 1] = dp[left] + cost
    return dp[n]`,
      steps: [
        {
          title: "One growing window",
          body:
            "Same dp, but instead of restarting the inner loop for every i we keep one window `[left, right]` - the boxes of the current load - and update it as `right` advances.\n\n`cost` is the load's trip count: start at 1 (the return to storage), add 1 for the first port, and 1 per port change. `dp[0] = 0`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "cost", value: "1" },
                { name: "weight", value: "0" },
              ],
            },
          ],
          note: {
            kind: "tip",
            title: "What cost means",
            text: "cost = 1 + 1 + changes = changes + 2 - exactly the load cost from the previous approach.",
          },
        },
        {
          title: "right = 0: first box",
          body:
            "Add box 0. It is the first box, so `cost` grows by 1 for the storage → port 1 trip: `cost = 2`. Weight becomes 2.\n\nThe window fits (1 box, 2 ≤ 6), nothing to drop, so `dp[1] = dp[0] + 2 = 2`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, "∞", "∞", "∞", "∞"],
              states: { 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "0" },
                { name: "weight", value: "2" },
                { name: "cost", value: "2" },
              ],
            },
            { kind: "calc", label: "dp[0] + cost", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "right = 1: port changes 1 → 3",
          body:
            "Box 1 has port 3 - different from port 1 - so one more trip: `cost = 3`. Weight is 2 + 3 = 5.\n\nTwo boxes ≤ 3 and 5 ≤ 6, so the window stays. `dp[2] = dp[0] + 3 = 3`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3, "∞", "∞", "∞"],
              states: { 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "1" },
                { name: "weight", value: "5" },
                { name: "cost", value: "3" },
              ],
            },
            { kind: "calc", label: "dp[0] + cost", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "right = 2: port changes 3 → 1",
          body:
            "Box 2 has port 1: another change, `cost = 4`. Weight becomes 6.\n\nStill three boxes ≤ 3 and 6 ≤ 6, so `dp[3] = dp[0] + 4 = 4`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "1,0": "active",
                "1,1": "active",
                "2,0": "active",
                "2,1": "active",
              },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3, 4, "∞", "∞"],
              states: { 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "2" },
                { name: "weight", value: "6" },
                { name: "cost", value: "4" },
              ],
            },
            { kind: "calc", label: "dp[0] + cost", left: "0", op: "+", right: "4", result: "4" },
          ],
        },
        {
          title: "right = 3: weight 7 is too much",
          body:
            "Box 3 has port 1 - no change, `cost` stays 4 - but weight becomes 6 + 1 = 7 > maxWeight.\n\nSo drop box 0 from the front: weight 7 − 2 = 5, and since box 1 (port 3) differs from box 0 (port 1), `cost` drops to 3 and `left = 1`. Now `dp[4] = dp[1] + 3 = 5`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "1,0": "active",
                "1,1": "active",
                "2,0": "active",
                "2,1": "active",
                "3,0": "active",
                "3,1": "active",
              },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3, 4, 5, "∞"],
              states: { 1: "active", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "3" },
                { name: "weight", value: "5" },
                { name: "cost", value: "3" },
              ],
            },
            {
              kind: "calc",
              label: "weight",
              left: "6",
              op: "+",
              right: "1",
              result: "7",
              verdict: "too-big",
              verdictText: "maxWeight = 6 → drop",
            },
            { kind: "calc", label: "dp[1] + cost", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "right = 4: drop again → 6",
          body:
            "Box 4 has port 2: one change, `cost = 4`, and weight 5 + 2 = 7 > 6. Drop box 1: weight 7 − 3 = 4, port 1 vs 3 differs → `cost = 3`, `left = 2`.\n\n`dp[5] = dp[2] + 3 = 6`. The extra condition `dp[left+1] == dp[left]` would drop a box when starting one later costs the same - it never fires in this example.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "boxes",
              rows: [
                [1, 2],
                [3, 3],
                [1, 1],
                [1, 1],
                [2, 2],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "1,0": "out",
                "1,1": "out",
                "2,0": "active",
                "2,1": "active",
                "3,0": "active",
                "3,1": "active",
                "4,0": "active",
                "4,1": "active",
              },
              caption: "box i = [port, weight]",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3, 4, 5, 6],
              states: { 2: "active", 5: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "4" },
                { name: "weight", value: "4" },
                { name: "cost", value: "3" },
              ],
            },
            {
              kind: "calc",
              label: "weight",
              left: "5",
              op: "+",
              right: "2",
              result: "7",
              verdict: "too-big",
              verdictText: "maxWeight = 6 → drop",
            },
            { kind: "calc", label: "dp[2] + cost", left: "3", op: "+", right: "3", result: "6" },
          ],
          note: {
            kind: "tip",
            title: "Why dropping is safe",
            text: "If dp[left+1] == dp[left], the earlier box buys nothing for the prefix, while starting later can only reduce the port changes - so it is never needed.",
          },
        },
        {
          title: "Answer: dp[5] = 6",
          body:
            "Each box enters the window once and leaves at most once, so the whole loop is O(n).\n\n`dp[5] = 6` - the same optimum as before, found in linear time.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
