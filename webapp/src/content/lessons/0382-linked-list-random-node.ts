import type { Lesson } from "../../lib/types";

export const linkedListRandomNode: Lesson = {
  question: 382,
  statement:
    "Given the `head` of a singly linked list, return the value of a uniformly random node. Every one of the `n` nodes must be chosen with the same probability `1/n`. The constructor is `Solution(head)` and `getRandom()` does the picking.",
  example: {
    input: "head = [1, 2, 3]",
    output: "e.g. 2 - each of 1, 2, 3 with probability 1/3",
    explanation:
      "getRandom() may return any of the three values, but across many calls each node must appear one third of the time. There is no fixed expected value - only the distribution is checked.",
  },
  tags: ["Linked List", "Math", "Reservoir Sampling", "Randomized"],
  approaches: [
    {
      id: "copy-to-array",
      name: "Copy to array",
      tagline: "Walk the list once, store the values, then pick a uniform index.",
      time: "O(n) constructor, O(1) getRandom",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "while head:",
        "    values.append(head.val)",
        "    head = head.next",
        "getRandom():",
        "    i = random integer in [0, len(values) - 1]",
        "    return values[i]",
      ],
      code: `from random import randint

class Solution:
    def __init__(self, head):
        self.values = []
        while head:
            self.values.append(head.val)
            head = head.next

    def getRandom(self):
        return self.values[randint(0, len(self.values) - 1)]`,
      steps: [
        {
          title: "Flatten the list into an array",
          body:
            "A linked list cannot be indexed, but a Python list can. The constructor simply walks the list and copies every value into `values`.\n\nAfter that, `getRandom` is a one-liner: pick a uniform index. `head = [1, 2, 3]` and `values = []` to start.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "vars", items: [{ name: "values", value: "[]" }] },
          ],
        },
        {
          title: "Visit 1: append 1",
          body:
            "Read `head.val` and append it, then advance: `values = [1]`, `head` now points at node 2.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "head", index: 1 }],
            },
            { kind: "array", label: "values", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Visit 2: append 2",
          body: "Same move: `values = [1, 2]`, `head` moves to node 3.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "head", index: 2 }],
            },
            { kind: "array", label: "values", values: [1, 2], states: { 1: "found" } },
          ],
        },
        {
          title: "Visit 3: append 3, loop ends",
          body:
            "`values = [1, 2, 3]` and `head = None`, so the `while` stops. The list is fully copied.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "head", index: 2, tone: "muted" }],
            },
            { kind: "array", label: "values", values: [1, 2, 3], states: { 0: "visited", 1: "visited", 2: "found" } },
          ],
        },
        {
          title: "getRandom: draw an index",
          body:
            "`randint(0, 2)` gives each index probability 1/3, so each node is equally likely - exactly the requirement.\n\nSuppose the draw is `i = 1`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "P(each i)", value: "1/3" }] },
          ],
        },
        {
          title: "Return values[1] = 2",
          body:
            "Index 1 holds 2, so this call returns 2. Any other draw would return its own node with the same probability.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3],
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "uniform over 3 nodes · O(n) extra space" },
          ],
        },
      ],
    },
    {
      id: "count-then-walk",
      name: "Count, then walk",
      tagline: "Two passes and no array: count the nodes, draw a target, step to it.",
      time: "O(n) constructor, O(n) getRandom",
      space: "O(1)",
      pseudocode: [
        "n = 0",
        "while head: n += 1; head = head.next",
        "getRandom():",
        "    target = random integer in [0, n - 1]",
        "    curr = head",
        "    repeat target times: curr = curr.next",
        "    return curr.val",
      ],
      code: `from random import randint

class Solution:
    def __init__(self, head):
        self.head = head
        self.n = 0
        while head:
            self.n += 1
            head = head.next

    def getRandom(self):
        target = randint(0, self.n - 1)
        curr = self.head
        for _ in range(target):
            curr = curr.next
        return curr.val`,
      steps: [
        {
          title: "Keep the head, start counting",
          body:
            "If we know the length `n`, we can draw a target index and walk to it - no array needed. The constructor stores `head` and counts, `n = 0` at the start.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "vars", items: [{ name: "n", value: "0" }] },
          ],
        },
        {
          title: "Walk once: n = 3",
          body:
            "Each visited node increments `n`: 1, 2, 3. After the walk `n = 3`, and only the head pointer was kept.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "n", value: "3", state: "found" }] },
          ],
        },
        {
          title: "getRandom: draw target",
          body:
            "`randint(0, n - 1)` = `randint(0, 2)`, each value with probability 1/3. Suppose the draw is `target = 2`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "vars", items: [{ name: "target", value: "2" }, { name: "P(each)", value: "1/3" }] },
          ],
        },
        {
          title: "Start at the head, 2 steps to go",
          body:
            "`curr = head` puts us on node 1. The loop will run `target = 2` times.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "curr", index: 0 }],
            },
            { kind: "vars", items: [{ name: "steps left", value: "2" }] },
          ],
        },
        {
          title: "Step 1 of 2 → node 2",
          body: "`curr = curr.next` once: one step done, one left.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "curr", index: 1 }],
            },
            { kind: "vars", items: [{ name: "steps left", value: "1" }] },
          ],
        },
        {
          title: "Step 2 of 2 → node 3",
          body: "One more step: `curr` lands on node 3, which is index 2 - exactly the target.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "vars", items: [{ name: "steps left", value: "0" }] },
          ],
        },
        {
          title: "Return curr.val = 3",
          body:
            "Every node got the same chance at the draw, so the choice is uniform. The trade: O(n) time per call and no extra memory.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(1) space · O(n) per getRandom" },
          ],
        },
      ],
    },
    {
      id: "reservoir-sampling",
      name: "Reservoir sampling",
      tagline: "One pass, no length: keep a candidate and replace it with probability 1/(n+1).",
      time: "O(1) constructor, O(n) getRandom",
      space: "O(1)",
      pseudocode: [
        "reservoir = -1",
        "curr, n = head, 0",
        "while curr:",
        "    draw = random integer in [1, n + 1]",
        "    if draw == 1:",
        "        reservoir = curr.val",
        "    curr, n = curr.next, n + 1",
        "return reservoir",
      ],
      code: `from random import randint

class Solution:
    def __init__(self, head):
        self.head = head

    def getRandom(self):
        reservoir = -1
        curr, n = self.head, 0
        while curr:
            draw = randint(1, n + 1)
            if draw == 1:
                reservoir = curr.val
            curr, n = curr.next, n + 1
        return reservoir`,
      steps: [
        {
          title: "Keep one candidate, no counting",
          body:
            "Reservoir sampling answers the problem in a single pass: keep one `reservoir` value, and when node number `n + 1` arrives, replace the reservoir with probability `1/(n+1)`.\n\nThe magic is that this leaves every node seen so far with probability exactly `1/(n+1)` - so at the end all `n` nodes are equally likely. Start with `reservoir = -1`.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              pointers: [{ name: "curr", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "reservoir", value: "empty" },
                { name: "n", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Node 1: draw from [1, 1]",
          body:
            "`n = 0`, so `randint(1, n + 1) = randint(1, 1)` - the only possible draw is 1. Compute it before deciding anything.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "curr", index: 0 }],
            },
            { kind: "vars", items: [{ name: "n", value: "0" }, { name: "draw", value: "1" }, { name: "P(replace)", value: "1/1 = 1" }] },
          ],
        },
        {
          title: "draw = 1 → reservoir = 1",
          body:
            "The draw is 1, so the reservoir takes node 1's value. Then advance: `curr` to node 2, `n = 1`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "curr", index: 1 }],
            },
            { kind: "vars", items: [{ name: "reservoir", value: "1", state: "found" }, { name: "n", value: "1" }] },
          ],
        },
        {
          title: "Node 2: draw from [1, 2]",
          body:
            "`n = 1`, so the draw is uniform over `{1, 2}`: replace with probability 1/2, keep with probability 1/2. Suppose the draw is 2.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "curr", index: 1 }],
            },
            { kind: "vars", items: [{ name: "n", value: "1" }, { name: "draw", value: "2" }, { name: "P(replace)", value: "1/2" }] },
          ],
        },
        {
          title: "draw = 2 → keep 1",
          body:
            "Only a draw of 1 replaces, so the reservoir keeps 1. Advance: `curr` to node 3, `n = 2`.\n\nNote 1 survived even though node 2 arrived - that is the 1/2 keep branch.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "vars", items: [{ name: "reservoir", value: "1" }, { name: "n", value: "2" }] },
          ],
        },
        {
          title: "Node 3: draw from [1, 3]",
          body:
            "`n = 2`, so replace with probability 1/3. Suppose the draw is 1 this time.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "vars", items: [{ name: "n", value: "2" }, { name: "draw", value: "1" }, { name: "P(replace)", value: "1/3" }] },
          ],
        },
        {
          title: "draw = 1 → reservoir = 3",
          body:
            "The draw is 1, so node 3 replaces 1. Advance to `curr = None`, `n = 3` - the loop ends.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 2: "found" },
            },
            { kind: "vars", items: [{ name: "reservoir", value: "3", state: "found" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Why each node wins with probability 1/3",
          body:
            "Track the survival of each node: node 1 survives if node 2 does not replace (1/2) and node 3 does not replace (2/3) → 1/2 × 2/3 = 1/3. Node 2 must first be chosen at node 2 (1/2) and then survive node 3 (2/3) → 1/3. Node 3 replaces with 1/3.\n\nAll three equal 1/3, and the argument generalizes: after `k` nodes the survivor is uniform, so the next node replaces it with probability `1/(k+1)`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              label: "final probability per node",
              items: [
                { name: "P(1)", value: "1/2 × 2/3 = 1/3" },
                { name: "P(2)", value: "1/2 × 2/3 = 1/3" },
                { name: "P(3)", value: "1/3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "one pass · O(1) space · each node 1/3" },
          ],
        },
      ],
    },
  ],
};
