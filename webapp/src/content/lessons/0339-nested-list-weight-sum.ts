import type { Lesson } from "../../lib/types";

export const nestedListWeightSum: Lesson = {
  question: 339,
  statement:
    "You are given a nested list of integers `nestedList`. Each element is either an integer or a list whose elements may also be integers or other lists. Return the sum of every integer multiplied by its depth: top-level items have depth 1, their children depth 2, and so on.",
  example: {
    input: "nestedList = [[1,1],2,[1,1]]",
    output: "10",
    explanation: "The 2 sits at depth 1: 2 × 1 = 2. The four 1s sit at depth 2: 4 × (1 × 2) = 8. Total 2 + 8 = 10.",
  },
  tags: ["Depth-First Search", "Breadth-First Search", "Tree"],
  approaches: [
    {
      id: "flatten-pairs",
      name: "Flatten into (value, depth) pairs",
      tagline: "First record every integer next to its depth, then do all the multiplications at the end.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "pairs = []",
        "walk(nestedList, depth=1):",
        "    for item in items:",
        "        if isinstance(item, int):",
        "            pairs.append((item, depth))",
        "        else:",
        "            walk(item, depth + 1)",
        "return sum(value * depth for value, depth in pairs)",
      ],
      code: `def depth_sum(nested_list):
    pairs = []
    def walk(items, depth):
        for item in items:
            if isinstance(item, int):
                pairs.append((item, depth))
            else:
                walk(item, depth + 1)
    walk(nested_list, 1)
    return sum(value * depth for value, depth in pairs)`,
      steps: [
        {
          title: "Outer list starts at depth 1",
          body:
            "The nested list is really a tree: the depth is how far down we are. The outermost call starts at depth 1 and looks at `[[1, 1], 2, [1, 1]]`.\n\nThe first item is `[1, 1]` - not an integer - so the walk descends with `depth + 1`.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Plain ints and lists",
            text: "On LeetCode each element is a NestedInteger object; here we use plain Python ints and lists - the same tree shape, easier to read.",
          },
          visual: [
            {
              kind: "array",
              label: "items at depth 1",
              values: ["[1, 1]", "2", "[1, 1]"],
              states: { 0: "active" },
            },
            { kind: "calc", label: "child depth", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "depth", value: "1" }] },
          ],
        },
        {
          title: "Depth 2: record (1, 2)",
          body:
            "The call is now one level deeper, so `depth = 2`. The first item is the integer `1` - record it together with that depth: `(1, 2)`.\n\nNothing is multiplied yet; the depth is simply stored next to the value.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "[1, 1] at depth 2",
              values: [1, 1],
              states: { 0: "active" },
            },
            { kind: "array", label: "pairs", values: ["(1, 2)"] },
            { kind: "vars", items: [{ name: "depth", value: "2" }] },
          ],
        },
        {
          title: "Second 1, then return",
          body:
            "The second item is also `1`, at the same depth: `(1, 2)` again.\n\nThe inner list is exhausted, so the walk returns to the outer loop, which continues with its next item.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "[1, 1] at depth 2",
              values: [1, 1],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "array", label: "pairs", values: ["(1, 2)", "(1, 2)"] },
          ],
        },
        {
          title: "Back at depth 1: the integer 2",
          body:
            "The next outer item is `2` - an integer. It is recorded with the depth of the list it sits in: `(2, 1)`.\n\nThe depth comes from the current call, not from the previous descent: we are back at the outer level.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "items at depth 1",
              values: ["[1, 1]", "2", "[1, 1]"],
              states: { 0: "visited", 1: "active", 2: "muted" },
            },
            { kind: "array", label: "pairs", values: ["(1, 2)", "(1, 2)", "(2, 1)"] },
            { kind: "vars", items: [{ name: "depth", value: "1" }] },
          ],
        },
        {
          title: "Last list → depth 2 again",
          body:
            "`[1, 1]` is a list, so the walk descends again: `1 + 1 = 2`.\n\nBoth of its items will be recorded at depth 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "items at depth 1",
              values: ["[1, 1]", "2", "[1, 1]"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", label: "child depth", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "depth", value: "2" }] },
          ],
        },
        {
          title: "Record (1, 2) twice more",
          body:
            "Two more entries, both `(1, 2)`. `pairs` is complete: five integers, each with the depth where it was found.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "[1, 1] at depth 2",
              values: [1, 1],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "array",
              label: "pairs",
              values: ["(1, 2)", "(1, 2)", "(2, 1)", "(1, 2)", "(1, 2)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Weight every pair → 10",
          body:
            "Only after collecting do we multiply each value by its depth: `1×2 + 1×2 + 2×1 + 1×2 + 1×2`.\n\nEvery term happens to be 2 here - four 1s doubled, and the single 2 at depth 1 - so the total is `5 × 2 = 10`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["(1, 2)", "(1, 2)", "(2, 1)", "(1, 2)", "(1, 2)"],
            },
            {
              kind: "vars",
              items: [
                { name: "sum", value: "2 + 2 + 2 + 2 + 2 = 10", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "10", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "bfs-queue",
      name: "BFS with a queue of depths",
      tagline: "Carry the depth inside each queue entry and settle every integer the moment it is popped.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "total = 0",
        "queue = deque((item, 1) for item in nestedList)",
        "while queue:",
        "    item, depth = queue.popleft()",
        "    if isinstance(item, int):",
        "        total += item * depth",
        "    else:",
        "        for child in item:",
        "            queue.append((child, depth + 1))",
        "return total",
      ],
      code: `from collections import deque
def depth_sum(nested_list):
    total = 0
    queue = deque((item, 1) for item in nested_list)
    while queue:
        item, depth = queue.popleft()
        if isinstance(item, int):
            total += item * depth
        else:
            for child in item:
                queue.append((child, depth + 1))
    return total`,
      steps: [
        {
          title: "Queue holds (item, depth) pairs",
          body:
            "BFS processes items in arrival order. Each queue entry carries its own depth, so nothing has to be remembered globally.\n\nSeed the queue with the three top-level items, all at depth 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "queue (front first)",
              values: ["([1, 1], 1)", "(2, 1)", "([1, 1], 1)"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pop ([1, 1], 1): it is a list",
          body:
            "The front entry is a list at depth 1. Its children are one level deeper, so each one is pushed with `depth + 1 = 2`.\n\nQueue now: `(2, 1), ([1, 1], 1), (1, 2), (1, 2)`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "queue (front first)",
              values: ["(2, 1)", "([1, 1], 1)", "(1, 2)", "(1, 2)"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", label: "child depth", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Pop (2, 1): 2 × 1 = 2",
          body:
            "`2` is an integer. Depth first, then weight: `2 × 1 = 2`. Only after that computation do we add: `total = 0 + 2 = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queue (front first)",
              values: ["([1, 1], 1)", "(1, 2)", "(1, 2)"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "0 + 2 = 2", state: "new" }] },
          ],
        },
        {
          title: "Pop ([1, 1], 1): push two more",
          body:
            "Another list at depth 1 → its children join the back of the queue at depth `1 + 1 = 2`.\n\nThe queue now holds four integers, all at depth 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "queue (front first)",
              values: ["(1, 2)", "(1, 2)", "(1, 2)", "(1, 2)"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", label: "child depth", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Pop (1, 2): 1 × 2 = 2",
          body:
            "Now the depth matters: this 1 sits two levels deep, so it counts twice: `1 × 2 = 2`.\n\n`total = 2 + 2 = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queue (front first)",
              values: ["(1, 2)", "(1, 2)", "(1, 2)"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2 + 2 = 4", state: "new" }] },
          ],
        },
        {
          title: "Three more (1, 2): +6",
          body:
            "Each remaining entry is also `1` at depth 2: `1 × 2 = 2` each, three times, so `total = 4 + 6 = 10`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "queue (front first)", values: [] },
            { kind: "calc", left: "4", op: "+", right: "3 × 2", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Queue empty → return 10",
          body:
            "Every element was enqueued once and dequeued once - O(n) time. At worst a whole level waits in the queue at the same time, so the space is O(w), the widest level.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "10", sub: "O(n) time · O(w) space" },
          ],
        },
      ],
    },
    {
      id: "dfs-recursion",
      name: "DFS recursion",
      tagline: "One call per list, carrying its depth - weight integers on the way down, no queue at all.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def depth_sum(items, depth=1):",
        "    total = 0",
        "    for item in items:",
        "        if isinstance(item, int):",
        "            total += item * depth",
        "        else:",
        "            total += depth_sum(item, depth + 1)",
        "    return total",
      ],
      code: `def depth_sum(nested_list, depth=1):
    total = 0
    for item in nested_list:
        if isinstance(item, int):
            total += item * depth
        else:
            total += depth_sum(item, depth + 1)
    return total`,
      steps: [
        {
          title: "Call depth_sum(outer, depth=1)",
          body:
            "Each call knows the depth of the list it was given. The outermost list is depth 1, so `depth` is a parameter - never guessed from the values.\n\n`total` starts at 0 in this frame.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "depth_sum([...])", args: "depth=1 · total=0", state: "active" }],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "A list → recurse at depth 2",
          body:
            "`[1, 1]` is not an integer, so the frame calls itself with the inner list and `depth + 1 = 2`.\n\nThe parent frame freezes, waiting for a result.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "depth_sum([1, 1])", args: "depth=2 · total=0", state: "active" },
                { name: "depth_sum([...])", args: "depth=1 · waiting", state: "waiting" },
              ],
            },
            { kind: "calc", label: "child depth", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "First 1: 1 × 2 = 2",
          body:
            "Inside the depth-2 call, the first item is `1`. Multiply by the depth of this frame: `1 × 2 = 2`.\n\n`total = 0 + 2 = 2`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "depth_sum([1, 1])", args: "depth=2 · total=2", state: "active" },
                { name: "depth_sum([...])", args: "depth=1 · waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
          ],
        },
        {
          title: "Second 1 → the call returns 4",
          body:
            "The other `1` adds another `1 × 2 = 2`, so the inner total is `2 + 2 = 4`. The inner list is finished, so this frame returns `4` to its parent.\n\nThe parent's total becomes 4.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "depth_sum([1, 1])", args: "returns 4", state: "returning" },
                { name: "depth_sum([...])", args: "depth=1 · total=4", state: "active" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
          ],
        },
        {
          title: "Middle 2: 4 + 2 × 1 = 6",
          body:
            "The parent meets the integer `2`. Its depth is 1, so it contributes `2 × 1 = 2`.\n\n`total = 4 + 2 = 6`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "depth_sum([...])", args: "depth=1 · total=6", state: "active" }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
          ],
        },
        {
          title: "Last list → depth 2 again",
          body:
            "The second `[1, 1]` triggers another call with `depth + 1 = 2`. It starts from zero and will compute `1 × 2 + 1 × 2 = 4` on its own.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "depth_sum([1, 1])", args: "depth=2 · total=0", state: "active" },
                { name: "depth_sum([...])", args: "depth=1 · total=6", state: "waiting" },
              ],
            },
            { kind: "calc", label: "child depth", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Inner call returns 4 → total 10",
          body:
            "Both 1s were weighted by 2, so the call returns 4. The outer frame adds it: `6 + 4 = 10`, and the whole recursion returns 10.",
          pseudoLine: 8,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why O(h) space",
            text: "Only one frame per nesting level is alive at a time - the recursion depth equals the nesting depth, not the number of integers.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "depth_sum([...])", args: "depth=1 · total=10", state: "returning" }],
            },
            { kind: "calc", left: "6", op: "+", right: "4", result: "10" },
            { kind: "answer", label: "return", value: "10", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
