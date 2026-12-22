import type { Lesson } from "../../lib/types";

export const minimumNumberOfOperationsToMoveAllBalls: Lesson = {
  question: 1769,
  statement:
    "You are given a binary string `boxes` where `boxes[i] = '1'` means box `i` contains one ball and `'0'` means it is empty. In one operation you can move one ball to an adjacent box. Return an array `answer` where `answer[i]` is the minimum number of operations needed to gather every ball into box `i`.",
  example: {
    input: 'boxes = "110"',
    output: "[1, 1, 3]",
    explanation:
      "Box 0: the ball at 1 moves left once. Box 1: the ball at 0 moves right once. Box 2: 2 moves from box 0 plus 1 move from box 1.",
  },
  tags: ["Array", "String", "Prefix Sum"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "For every target box, walk every ball and add its distance.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "answer = [0] * n",
        "for i in range(n):              # target box",
        "    for j in range(n):          # each ball",
        "        if boxes[j] == '1':",
        "            answer[i] += abs(i - j)",
        "return answer",
      ],
      code: `def min_operations(boxes):
    n = len(boxes)
    answer = [0] * n
    for i in range(n):
        for j in range(n):
            if boxes[j] == '1':
                answer[i] += abs(i - j)
    return answer`,
      steps: [
        {
          title: "Target box 0",
          body:
            "Pick the box that should receive every ball. For `i = 0` the running total `answer[0]` starts at 0.\n\nNow every box `j` is inspected in order - a ball contributes its distance `|i - j|`, an empty box contributes nothing.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "answer", value: "[0, 0, 0]" }] },
          ],
        },
        {
          title: "Measure both balls from 0",
          body:
            "Each ball must reach box 0. The ball at 0 is already there: `|0 - 0| = 0`. The ball at 1 is one box away: `|0 - 1| = 1`.\n\nSo `answer[0] = 0 + 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "|0 − 1| = 1", tone: "amber" }],
            },
            { kind: "calc", left: "0", op: "+", right: "|0 − 0|", result: "0" },
            { kind: "calc", left: "0", op: "+", right: "|0 − 1|", result: "1" },
            { kind: "vars", items: [{ name: "answer", value: "[1, 0, 0]" }] },
          ],
        },
        {
          title: "Box 2 is empty → skip",
          body:
            "`boxes[2] = '0'`, so the inner `if` fails and nothing is added.\n\nTarget 0 is finished with `answer[0] = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "active", 1: "visited", 2: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "answer", value: "[1, 0, 0]" }] },
          ],
        },
        {
          title: "Target box 1",
          body:
            "Move the target to `i = 1`. `answer[1]` starts at 0 and every ball is now measured against box 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "answer", value: "[1, 0, 0]" }] },
          ],
        },
        {
          title: "Distances 1 and 0 → answer 1",
          body:
            "`|1 - 0| = 1` for the ball at 0, and `|1 - 1| = 0` for the ball already at 1.\n\n`answer[1] = 0 + 1 + 0 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 0, label: "|1 − 0| = 1", tone: "amber" }],
            },
            { kind: "calc", left: "0", op: "+", right: "|1 − 0|", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "|1 − 1|", result: "1" },
            { kind: "vars", items: [{ name: "answer", value: "[1, 1, 0]" }] },
          ],
        },
        {
          title: "Target box 2",
          body:
            "Finally `i = 2`. Box 2 is empty itself, so only the two balls from boxes 0 and 1 have to travel.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "answer", value: "[1, 1, 0]" }] },
          ],
        },
        {
          title: "Distances 2 and 1 → answer 3",
          body:
            "`|2 - 0| = 2` and `|2 - 1| = 1`, so `answer[2] = 0 + 2 + 1 = 3`.\n\nEach ball moves toward the target one adjacent step at a time, so the distance is exactly the number of moves.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "compare", 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [
                { from: 2, to: 0, label: "2", tone: "amber" },
                { from: 2, to: 1, label: "1", tone: "amber" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "|2 − 0|", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "|2 − 1|", result: "3" },
            { kind: "vars", items: [{ name: "answer", value: "[1, 1, 3]" }] },
          ],
        },
        {
          title: "Return [1, 1, 3]",
          body:
            "Every target has been scored: `[1, 1, 3]`, matching the canonical example.\n\nEach of the `n` targets scanned all `n` boxes, so the work grows like `n²`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 1, 3]", sub: "n × n distance checks" },
          ],
        },
      ],
    },
    {
      id: "two-passes",
      name: "Left and right sweeps",
      tagline: "Sweep once from each side, carrying the ball count and the moving cost.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "answer = [0] * n",
        "balls = cost = 0",
        "for i in range(n):              # sweep left → right",
        "    answer[i] += cost",
        "    balls += boxes[i] == '1'",
        "    cost += balls",
        "balls = cost = 0",
        "for i in range(n - 1, -1, -1):   # sweep right → left",
        "    answer[i] += cost",
        "    balls += boxes[i] == '1'",
        "    cost += balls",
        "return answer",
      ],
      code: `def min_operations(boxes):
    n = len(boxes)
    answer = [0] * n
    balls = cost = 0
    for i in range(n):
        answer[i] += cost
        balls += boxes[i] == '1'
        cost += balls
    balls = cost = 0
    for i in range(n - 1, -1, -1):
        answer[i] += cost
        balls += boxes[i] == '1'
        cost += balls
    return answer`,
      steps: [
        {
          title: "Left sweep · i = 0",
          body:
            "Instead of recomputing each target from scratch, sweep across the boxes and carry the cost with you. `cost` is the number of moves all balls **to the left** of the current box need to reach it.\n\nAt `i = 0` there is nothing on the left: `answer[0] += 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "balls", value: "0" },
                { name: "cost", value: "0" },
                { name: "answer", value: "[0, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "Box 0 holds a ball",
          body:
            "`boxes[0] = '1'`, so the running ball count rises: `balls = 0 + 1 = 1`.\n\nEvery ball we pass keeps pulling on all boxes to its right.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "balls += boxes[i] == '1'",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            { kind: "vars", items: [{ name: "balls", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Cost grows by the ball count",
          body:
            "Every ball on the left costs one extra move for each box we step into, so `cost += balls`: `0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "cost += balls", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "cost", value: "1", state: "active" }] },
          ],
        },
        {
          title: "i = 1 · bank the cost",
          body:
            "Step to box 1 and add the cost accumulated so far: `answer[1] += 1`, so `answer = [0, 1, 0]`.\n\nThat 1 is exactly the distance the ball at 0 has to travel to box 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "1" },
                { name: "answer", value: "[0, 1, 0]" },
              ],
            },
          ],
        },
        {
          title: "Second ball → cost 3",
          body:
            "`boxes[1]` is another ball, so `balls = 2`. Then `cost += balls`: `1 + 2 = 3`.\n\nTwo balls now sit on the left, and each extra step to the right costs two more moves.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "cost += balls", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "balls", value: "2", state: "active" },
                { name: "cost", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · bank 3",
          body:
            "`answer[2] += 3` → `answer[2] = 3`. Box 2 is empty, so the left sweep ends here.\n\nThe left pass alone gives `[0, 1, 3]` - box 0 still misses the balls on its right, so a second sweep is needed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "answer", value: "[0, 1, 3]" }] },
          ],
        },
        {
          title: "Reset and sweep right",
          body:
            "Mirror the sweep from the right end with fresh counters: `balls = cost = 0`.\n\nAnything the left pass missed for a box comes from balls sitting to its **right** - this pass pays for those.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "balls", value: "0" },
                { name: "cost", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Right sweep · i = 2",
          body:
            "At `i = 2` the cost from the right is 0: `answer[2] += 0` stays 3, and box 2 is empty so nothing is counted.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "balls", value: "0" },
                { name: "cost", value: "0" },
                { name: "answer", value: "[0, 1, 3]" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · ball on the right",
          body:
            "`answer[1] += 0` stays 1. Then `boxes[1]` is a ball: `balls = 1` and `cost = 0 + 1 = 1`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 1: "compare", 2: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "cost += balls", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "balls", value: "1", state: "active" },
                { name: "cost", value: "1", state: "active" },
                { name: "answer", value: "[0, 1, 3]" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · final ball",
          body:
            "`answer[0] += 1` → 1: the ball at 1 finally pays box 0. Then `balls = 2` and `cost = 1 + 2 = 3`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "cost += balls", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "balls", value: "2", state: "active" },
                { name: "cost", value: "3", state: "active" },
                { name: "answer", value: "[1, 1, 3]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Both sweeps combined",
          body:
            "`[0 + 1, 1 + 0, 3 + 0] = [1, 1, 3]`. Every ball is counted once per sweep, so the whole algorithm is two linear passes.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 1, 3]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "running-delta",
      name: "One pass with a running delta",
      tagline: "Start from box 0's cost and slide it: left balls pull back, right balls push forward.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "answer = [0] * n",
        "total = boxes.count('1')",
        "cost = sum of indices of balls      # cost to gather at box 0",
        "answer[0] = cost",
        "left = 0",
        "for i in range(1, n):",
        "    left += boxes[i - 1] == '1'",
        "    right = total - left",
        "    cost += left - right",
        "    answer[i] = cost",
        "return answer",
      ],
      code: `def min_operations(boxes):
    n = len(boxes)
    answer = [0] * n
    total = boxes.count('1')
    cost = sum(i for i in range(n) if boxes[i] == '1')
    answer[0] = cost
    left = 0
    for i in range(1, n):
        left += boxes[i - 1] == '1'
        right = total - left
        cost += left - right
        answer[i] = cost
    return answer`,
      steps: [
        {
          title: "Count the balls: total = 2",
          body:
            "Start by counting every ball once: `total = 2`. That number never changes - it is how many balls can ever be split between the two sides of a box.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "found", 1: "found", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "Cost for box 0: 0 + 1 = 1",
          body:
            "Gathering at box 0 means the ball at index 1 travels one step: `cost = sum of ball indices = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "compare", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "1 step", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "cost = 0·1 + 1·1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "answer[0] = 1",
          body:
            "Store the first cost: `answer[0] = 1`.\n\nFrom here on the cost is **updated**, not recomputed: slide the target one box right and correct the total.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "1" },
                { name: "answer", value: "[1, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · box 0 joins the left",
          body:
            "Moving the target from 0 to 1 changes who is left and who is right. Box 0 is now on the left: `left = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "left += boxes[i − 1] == '1'",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            { kind: "vars", items: [{ name: "left", value: "1", state: "active" }] },
          ],
        },
        {
          title: "right = total − left = 1",
          body: "The balls not on the left must be on the right: `right = 2 - 1 = 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "right = total − left", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Cost change: left − right = 0",
          body:
            "Each left ball gets one step closer, each right ball one step farther: `cost += left - right`. Here `1 - 1 = 0`, so `cost = 1 + 0 = 1` stays the same.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "cost += (1 − 1)", left: "1", op: "+", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "cost", value: "1" }] },
          ],
        },
        {
          title: "answer[1] = 1",
          body: "Store it: `answer[1] = 1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "answer", value: "[1, 1, 0]" }] },
          ],
        },
        {
          title: "i = 2 · box 1 joins the left",
          body:
            "Box 1 also holds a ball: `left = 1 + 1 = 2`. Both balls are now left of box 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "left += boxes[i − 1] == '1'",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "left", value: "2", state: "active" }] },
          ],
        },
        {
          title: "right = 2 − 2 = 0",
          body: "No ball remains on the right: `right = 2 - 2 = 0`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "right", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Cost jumps to 3",
          body:
            "Now every ball is on the left, so the cost grows by `left - right = 2 - 0 = 2`: `cost = 1 + 2 = 3`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "cost += (2 − 0)", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "cost", value: "3", state: "active" }] },
          ],
        },
        {
          title: "answer = [1, 1, 3]",
          body:
            "Store the last cost and return `[1, 1, 3]`.\n\nAfter the initial count, a single sweep over the boxes finishes the job - O(n) time, O(n) output.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "boxes",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 1, 3]", sub: "O(n) time · O(n) output" },
          ],
        },
      ],
    },
  ],
};
