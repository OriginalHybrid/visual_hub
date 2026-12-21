import type { Lesson } from "../../lib/types";

export const candy: Lesson = {
  question: 135,
  statement:
    "There are `n` children standing in a line, each with a `ratings` value. Give every child at least one candy, and if a child's rating is higher than an adjacent child's, they must get strictly more candies than that neighbor. Return the minimum total number of candies needed.",
  example: {
    input: "ratings = [1, 0, 2]",
    output: "5",
    explanation:
      "Give 2, 1, 2: the middle child has the lowest rating, and both ends outrank a neighbor. (For ratings = [1, 2, 2] the answer is 4: 1, 2, 1.)",
  },
  tags: ["Array", "Greedy"],
  approaches: [
    {
      id: "scan-each-child",
      name: "Scan every child",
      tagline: "For each child, walk the ratings left and right and take the longest staircase.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in range(n):",
        "    left = 0",
        "    while i - left > 0 and ratings[i-left-1] < ratings[i-left]:",
        "        left += 1",
        "    right = 0",
        "    while i + right < n - 1 and ratings[i+right+1] < ratings[i+right]:",
        "        right += 1",
        "    total += max(left, right) + 1",
        "return total",
      ],
      code: `def candy(ratings):
    n = len(ratings)
    total = 0
    for i in range(n):
        left = 0
        while i - left > 0 and ratings[i - left - 1] < ratings[i - left]:
            left += 1
        right = 0
        while i + right < n - 1 and ratings[i + right + 1] < ratings[i + right]:
            right += 1
        total += max(left, right) + 1
    return total`,
      steps: [
        {
          title: "The rule is a staircase",
          body:
            "If ratings rise 1, 2, 3, the candies must rise too: 1, 2, 3. So a child at the top of a staircase of length L needs at least L + 1 candies.\n\nFor each child we measure the strictly rising run to the left and to the right, take the longer one, and add 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "left", value: "-" },
                { name: "right", value: "-" },
              ],
            },
          ],
        },
        {
          title: "i = 0: walk right - 0 < 1, then stop",
          body:
            "There is no left neighbor (`i - left = 0`), so the left walk stops immediately: `left = 0`.\n\nWalking right: `ratings[1] = 0` is lower than `ratings[0] = 1`, so `right` becomes 1. Next, `ratings[2] = 2` is not lower than 0 - stop. So `right = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "0 < 1", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 0: max(0, 1) + 1 = 2",
          body:
            "Score the child: `max(left, right) + 1 = max(0, 1) + 1 = 2`. Child 0 gets 2 candies.\n\n`total = 0 + 2 = 2`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 0: "found", 1: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "candies = max(left, right) + 1", left: "max(0, 1)", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1: both walks stop → 1 candy",
          body:
            "Left: `ratings[0] = 1` is not lower than `ratings[1] = 0`. Right: `ratings[2] = 2` is not lower than 0. Both runs are 0.\n\nScore `max(0, 0) + 1 = 1` - the valley child needs only the minimum. `total = 2 + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 0: "visited", 1: "active", 2: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "candies = max(left, right) + 1", left: "max(0, 0)", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "0" },
                { name: "total", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: walk left - 0 < 2, then stop",
          body:
            "Now the interesting side is the left one: `ratings[1] = 0` is lower than `ratings[2] = 2`, so `left = 1`. Next, `ratings[0] = 1` is not lower than 0 - stop.\n\nRight: no neighbor, `right = 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "0 < 2", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1", state: "found" },
                { name: "right", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2: max(1, 0) + 1 = 2",
          body:
            "Score: `max(1, 0) + 1 = 2`. `total = 3 + 2 = 5`.\n\nEvery child is done - and the work per child was a walk in each direction, which is why this is O(n²).",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "candies = max(left, right) + 1", left: "max(1, 0)", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body: "The final total is 5, matching the assignment 2, 1, 2.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
            },
            {
              kind: "array",
              label: "candies",
              values: [2, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "2 + 1 + 2" },
          ],
        },
      ],
    },
    {
      id: "two-passes",
      name: "Left then right pass",
      tagline: "Give everyone 1, fix the rising edges left-to-right, then the falling edges right-to-left.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "candies = [1] * n",
        "for i in range(1, n):",
        "    if ratings[i] > ratings[i-1]:",
        "        candies[i] = candies[i-1] + 1",
        "for i in range(n-2, -1, -1):",
        "    if ratings[i] > ratings[i+1] and candies[i] <= candies[i+1]:",
        "        candies[i] = candies[i+1] + 1",
        "return sum(candies)",
      ],
      code: `def candy(ratings):
    n = len(ratings)
    candies = [1] * n
    for i in range(1, n):
        if ratings[i] > ratings[i - 1]:
            candies[i] = candies[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if ratings[i] > ratings[i + 1] and candies[i] <= candies[i + 1]:
            candies[i] = candies[i + 1] + 1
    return sum(candies)`,
      steps: [
        {
          title: "Start with one candy each",
          body:
            "Every child needs at least 1, so initialize `candies = [1, 1, 1]`.\n\nThe two passes that follow only ever raise a value - never lower it - so the result stays valid and minimal.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "ratings", values: [1, 0, 2] },
            { kind: "array", label: "candies", values: [1, 1, 1] },
          ],
        },
        {
          title: "Left pass, i = 1: 0 > 1? No",
          body:
            "The left-to-right pass enforces only the rule for `ratings[i] > ratings[i - 1]`. Here `0 > 1` is false, so `candies[1]` stays 1.\n\nNothing changes - but we checked the pair before deciding.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 0: "compare", 1: "active" },
            },
            {
              kind: "array",
              label: "candies",
              values: [1, 1, 1],
              states: { 0: "compare", 1: "active" },
            },
            { kind: "calc", label: "ratings[1] > ratings[0]", left: "0", op: ">", right: "1", result: "false" },
          ],
        },
        {
          title: "Left pass, i = 2: 2 > 0 → candies[2] = 1 + 1 = 2",
          body:
            "`2 > 0` is true, so child 2 must beat child 1: `candies[2] = candies[1] + 1 = 1 + 1 = 2`.\n\nAfter this pass, every child outranks its left neighbor correctly: `[1, 1, 2]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 1: "compare", 2: "active" },
            },
            {
              kind: "array",
              label: "candies",
              values: [1, 1, 2],
              states: { 1: "compare", 2: "found" },
            },
            { kind: "calc", label: "ratings[2] > ratings[1]", left: "2", op: ">", right: "0", result: "true" },
            { kind: "calc", label: "candies[2] = candies[1] + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Right pass, i = 1: 0 > 2? No",
          body:
            "The right-to-left pass enforces the other direction: `ratings[i] > ratings[i + 1]`. Here `0 > 2` is false, so nothing changes.\n\nStill `[1, 1, 2]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 1: "active", 2: "compare" },
            },
            {
              kind: "array",
              label: "candies",
              values: [1, 1, 2],
              states: { 1: "active", 2: "compare" },
            },
            { kind: "calc", label: "ratings[1] > ratings[2]", left: "0", op: ">", right: "2", result: "false" },
          ],
        },
        {
          title: "Right pass, i = 0: 1 > 0 → candies[0] = 1 + 1 = 2",
          body:
            "`1 > 0` is true, and `candies[0] = 1` is not larger than `candies[1] = 1`, so child 0 must be raised: `candies[0] = candies[1] + 1 = 2`.\n\nFinal assignment: `[2, 1, 2]`. Both neighbors are now satisfied in both directions.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 0: "active", 1: "compare" },
            },
            {
              kind: "array",
              label: "candies",
              values: [2, 1, 2],
              states: { 0: "found", 1: "compare" },
            },
            { kind: "calc", label: "ratings[0] > ratings[1]", left: "1", op: ">", right: "0", result: "true" },
            { kind: "calc", label: "candies[0] = candies[1] + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Sum: 2 + 1 + 2 = 5",
          body:
            "Finally `return sum(candies)` = 2 + 1 + 2 = 5.\n\nEach pass is O(n), and the extra array makes the space O(n). The next approach drops that array.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candies",
              values: [2, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "slope-counting",
      name: "Count the slopes",
      tagline: "Track the lengths of the rising and falling runs and add up the candies as you go - no array.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total, up, down, peak = 1, 0, 0, 0",
        "for i in range(1, n):",
        "    if ratings[i] > ratings[i-1]:",
        "        up += 1",
        "        down = 0",
        "        peak = up",
        "        total += up + 1",
        "    elif ratings[i] < ratings[i-1]:",
        "        up = 0",
        "        down += 1",
        "        total += down + 1 - (1 if peak >= down else 0)",
        "    else:",
        "        up = down = peak = 0",
        "        total += 1",
        "return total",
      ],
      code: `def candy(ratings):
    total = 1
    up = down = peak = 0
    for i in range(1, len(ratings)):
        if ratings[i] > ratings[i - 1]:
            up += 1
            down = 0
            peak = up
            total += up + 1
        elif ratings[i] < ratings[i - 1]:
            up = 0
            down += 1
            total += down + 1 - (1 if peak >= down else 0)
        else:
            up = down = peak = 0
            total += 1
    return total`,
      steps: [
        {
          title: "Think in mountains and valleys",
          body:
            "The two-pass solution stores n candies, but the requirement only depends on the shape of the ratings. Track the current slope: `up` = length of the rising run, `down` = length of the falling run, `peak` = height of the last peak.\n\n`total` starts at 1 (child 0) and is extended as the slope is walked.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "ratings", values: [1, 0, 2] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1" },
                { name: "up", value: "0" },
                { name: "down", value: "0" },
                { name: "peak", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 0 < 1 → falling",
          body:
            "`ratings[1] = 0` is below `ratings[0] = 1`, so this is a descent: `down = down + 1 = 1` and the previous ascent resets to `up = 0`.\n\n`peak` is still 0 - we have not seen a peak yet.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "ratings[1] < ratings[0]", left: "0", op: "<", right: "1", result: "true" },
            {
              kind: "vars",
              items: [
                { name: "up", value: "0" },
                { name: "down", value: "1", state: "found" },
                { name: "peak", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: add down + 1 = 2 → total 3",
          body:
            "The child just added sits at the bottom of a descent of length 1, so commit candies for both children seen so far: the valley child gets 1, and the child above it must get 2 - three in total.\n\nA correction term appears only when the descent grows deeper than the last peak - here `peak = 0 < down = 1`, so nothing is subtracted: `total = 1 + (1 + 1 - 0) = 3`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "down + 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "1 → 3", state: "found" }] },
          ],
        },
        {
          title: "i = 2: 2 > 0 → rising, up = 1",
          body:
            "`ratings[2] = 2` is above `ratings[1] = 0`, so the slope turns upward: `up = up + 1 = 1` and the descent counter resets to `down = 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "ratings[2] > ratings[1]", left: "2", op: ">", right: "0", result: "true" },
            {
              kind: "vars",
              items: [
                { name: "up", value: "1", state: "found" },
                { name: "down", value: "0" },
              ],
            },
          ],
        },
        {
          title: "peak = up = 1",
          body:
            "Store the height of this mountain in `peak`. If a descent later goes deeper than the peak, the peak child will need an extra candy - that is exactly what `peak` is kept for.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "peak", value: "1", state: "found" },
                { name: "up", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 2: add up + 1 = 2 → total 5",
          body:
            "On a rise, the new child is one step above the previous one, so add `up + 1 = 2`. `total = 3 + 2 = 5`.\n\nThat is the whole assignment 2, 1, 2 without ever storing it.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "up + 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "3 → 5", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "The loop is over: `return total` = 5, with only four integer variables. That is O(n) time and O(1) space.\n\nThe `else` branch handles equal ratings - for `[1, 2, 2]` it resets the slopes at the plateau and adds exactly 1, giving 1 + 2 + 1 = 4.",
          pseudoLine: 15,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "The correction term",
            text: "When a descent is longer than the peak before it, the peak child itself needs an extra candy - that is the (1 if peak >= down else 0) subtraction being skipped.",
          },
          visual: [
            {
              kind: "array",
              label: "ratings",
              values: [1, 0, 2],
            },
            {
              kind: "array",
              label: "implied candies",
              values: [2, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
