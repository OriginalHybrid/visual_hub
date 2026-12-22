import type { Lesson } from "../../lib/types";

export const constructTargetArrayWithMultipleSums: Lesson = {
  question: 1354,
  statement:
    "You start with an array of `n` ones. In one operation you may replace any element with the sum of the whole array. Given `target`, return `true` if `target` can be built this way, otherwise `false`.",
  example: {
    input: "target = [9,3,5]",
    output: "true",
    explanation:
      "From [1,1,1]: sum 3 → [3,1,1]; sum 5 → [3,5,1]; sum 9 → [3,5,9], which is [9,3,5] in another order.",
  },
  tags: ["Array", "Greedy", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "reverse-max-scan",
      name: "Reverse with max() scan",
      tagline: "Undo the last operation: the largest value must be the one that was just written.",
      time: "O(S · n)",
      space: "O(n)",
      pseudocode: [
        "total = sum(target)",
        "while total != len(target):",
        "    y = max(target)",
        "    i = target.index(y)",
        "    x = y - (total - y)",
        "    if x <= 0: return False",
        "    target[i], total = x, total - y + x",
        "return True",
      ],
      code: `def is_possible(target):
    if len(target) == 1:
        return target[0] == 1
    total = sum(target)
    while total != len(target):
        y = max(target)
        i = target.index(y)
        x = y - (total - y)
        if x <= 0:
            return False
        target[i], total = x, total - y + x
    return True`,
      steps: [
        {
          title: "Work backwards",
          body:
            "Forward, every state branches: from `[1,1,1]` any of the three cells could be replaced next. Backwards it is deterministic - the **largest** value must have been written last, because an operation sets one cell to the sum of everything, which is at least as large as any single cell.\n\nSo undo the last operation instead of guessing the next one. Target `[9,3,5]` has `total = 17` and `n = 3`.",
          pseudoLine: 1,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why backwards wins",
            text: "Forward search is exponential: each state has n successors. Backward, each state has exactly one predecessor, because the max value can only be the one that was just written.",
          },
          visual: [
            { kind: "array", label: "target", values: [9, 3, 5] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "17" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "The largest was written last",
          body:
            "`y = max(target) = 9`, at index 0. Everything else - 3 and 5 - sums to `remain = 17 - 9 = 8`.\n\nIf `[9,3,5]` came from one operation, that 9 is the value the operation wrote.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [9, 3, 5],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "max", index: 0 }],
            },
            { kind: "vars", items: [{ name: "y", value: "9" }] },
          ],
        },
        {
          title: "What was there before? x = 9 − 8",
          body:
            "Compute the rest first: `remain = total - y = 8`. Then undo: the cell held `x = y - remain = 1`, because `1 + (3 + 5) = 9`.\n\nThis is the only possible predecessor - no branching.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "remain = total − y", left: "17", op: "−", right: "9", result: "8" },
            { kind: "calc", label: "x = y − remain", left: "9", op: "−", right: "8", result: "1" },
          ],
        },
        {
          title: "Write 1 back → total 9",
          body:
            "Replace the 9 with 1 and refresh the total: `total = 17 - 9 + 1 = 9`. The array is now `[1,3,5]` - exactly the state before that last operation.\n\nIf `x` had been 0 or negative there is no predecessor and we would return False (for `[1,1,1,2]`: y = 2, remain = 2, x = 0).",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 3, 5],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "total", value: "9", state: "new" }] },
          ],
        },
        {
          title: "Next max: 5",
          body: "`total = 9 ≠ 3`, so keep undoing. The largest value is now 5 at index 2, and the rest sums to 4.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 3, 5],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "max", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "y", value: "5" },
                { name: "remain", value: "4" },
              ],
            },
          ],
        },
        {
          title: "x = 5 − 4 = 1",
          body: "The same undo: `x = 5 - 4 = 1`. That cell held 1 before the operation.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [{ kind: "calc", label: "x = y − remain", left: "5", op: "−", right: "4", result: "1" }],
        },
        {
          title: "Write back → [1,3,1]",
          body: "`[1,3,5]` becomes `[1,3,1]`, and `total = 9 - 5 + 1 = 5`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "target", values: [1, 3, 1], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "total", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Next max: 3",
          body: "Largest is 3 at index 1, the rest sums to `5 - 3 = 2`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 3, 1],
              states: { 0: "muted", 1: "active", 2: "muted" },
              pointers: [{ name: "max", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "y", value: "3" },
                { name: "remain", value: "2" },
              ],
            },
          ],
        },
        {
          title: "x = 3 − 2 = 1",
          body: "`x = 1` - the last non-one value is undone.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [{ kind: "calc", label: "x = y − remain", left: "3", op: "−", right: "2", result: "1" }],
        },
        {
          title: "Write back → [1,1,1]",
          body: "`[1,1,1]` with `total = 5 - 3 + 1 = 3`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "total", value: "3", state: "new" }] },
          ],
        },
        {
          title: "total == n → True",
          body:
            "The loop stops when `total == len(target)`. Every value is at least 1, so the total can only equal `n` when every cell is exactly 1 - the starting array. Since every undo step was forced, the target is reachable.\n\nThe cost: each round is O(n) for `max` and `index`, and there can be as many rounds as operations - a billion for `[1, 1000000000]`.",
          pseudoLine: 8,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "The slow part",
            text: "For target = [1, 1000000000] the max shrinks by exactly 1 per round, so this loop runs ~10⁹ times. The next approaches fix both the scan and the number of rounds.",
          },
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(S · n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "max-heap-rounds",
      name: "Max-heap, one round at a time",
      tagline: "Same undo, but the largest value is popped from a heap in O(log n) instead of scanned.",
      time: "O(S log n)",
      space: "O(n)",
      pseudocode: [
        "heap = max-heap of target (negated)",
        "total = sum(target)",
        "while total != len(target):",
        "    y = pop the max",
        "    remain = total - y",
        "    x = y - remain",
        "    if x <= 0: return False",
        "    push x",
        "    total = remain + x",
        "return True",
      ],
      code: `import heapq
def is_possible(target):
    if len(target) == 1:
        return target[0] == 1
    heap = [-v for v in target]
    heapq.heapify(heap)
    total = sum(target)
    while total != len(target):
        y = -heapq.heappop(heap)
        remain = total - y
        x = y - remain
        if x <= 0:
            return False
        heapq.heappush(heap, -x)
        total = remain + x
    return True`,
      steps: [
        {
          title: "Build a max-heap",
          body:
            "Python only has a min-heap, so store the negatives: `[-9, -5, -3]`. The smallest negative is the largest value.\n\nWith a heap, finding and removing the max costs O(log n) instead of a full O(n) scan of the array.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "max-heap",
              values: [9, 5, 3],
              pointers: [{ name: "max", index: 0 }],
              caption: "stored negated - drawn largest first; only index 0 is read",
            },
            { kind: "vars", items: [{ name: "total", value: "17" }] },
          ],
        },
        {
          title: "Pop the max: y = 9",
          body: "`heappop` returns -9, so `y = 9`. The heap becomes `[5, 3]`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "max-heap", values: [5, 3], pointers: [{ name: "max", index: 0 }] },
            { kind: "vars", items: [{ name: "y", value: "9", state: "active" }] },
          ],
        },
        {
          title: "remain = 17 − 9 = 8",
          body: "The rest of the array is `remain = total - y = 8` - the sum the last operation added on top of the old value.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [{ kind: "calc", label: "remain = total − y", left: "17", op: "−", right: "9", result: "8" }],
        },
        {
          title: "x = 9 − 8 = 1",
          body:
            "Undo: `x = y - remain = 1`.\n\nIf `x <= 0` the target is impossible - e.g. `[1,1,1,2]`: y = 2, remain = 2, x = 0 → False.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [{ kind: "calc", label: "x = y − remain", left: "9", op: "−", right: "8", result: "1" }],
        },
        {
          title: "Push 1 back → total 9",
          body: "Push the predecessor and refresh the total: `total = remain + x = 9`. The heap is `[5, 3, 1]`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "max-heap",
              values: [5, 3, 1],
              states: { 2: "found" },
              pointers: [{ name: "max", index: 0 }],
            },
            { kind: "vars", items: [{ name: "total", value: "9", state: "new" }] },
          ],
        },
        {
          title: "Round 2: 5 → 1",
          body:
            "Pop 5, `remain = 9 - 5 = 4`, `x = 5 - 4 = 1`, push it: the heap is `[3, 1, 1]` and `total = 5`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "x = y − remain", left: "5", op: "−", right: "4", result: "1" },
            { kind: "array", label: "max-heap", values: [3, 1, 1], pointers: [{ name: "max", index: 0 }] },
            { kind: "vars", items: [{ name: "total", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Round 3: 3 → 1",
          body:
            "Pop 3, `remain = 5 - 3 = 2`, `x = 3 - 2 = 1`, push it: the heap is `[1, 1, 1]` and `total = 3`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "x = y − remain", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "array",
              label: "max-heap",
              values: [1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "total", value: "3", state: "new" }] },
          ],
        },
        {
          title: "total == n → stop",
          body: "`total = 3 = len(target)`, so the loop ends - every value is 1 and we are back at the starting array.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "=", right: "3", result: "True", verdictText: "loop ends" },
          ],
        },
        {
          title: "Return True",
          body:
            "Each round is O(log n) for the heap - much better than the O(n) scan.\n\nBut the number of rounds is still the number of operations used to build the target, which is ~10⁹ for `[1, 1000000000]`. The last approach attacks that count.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "O(S log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "heap-modulo-jump",
      name: "Heap + modulo jump",
      tagline: "When the max stays the max for many rounds, collapse them all with one modulo.",
      time: "O(log(max) · n log n)",
      space: "O(n)",
      pseudocode: [
        "heap = max-heap of target (negated)",
        "total = sum(target)",
        "while total != len(target):",
        "    y = pop the max",
        "    remain = total - y",
        "    x = y - remain",
        "    if x <= 0: return False",
        "    if x > remain: x = x % remain + remain   # collapse repeats",
        "    push x",
        "    total = remain + x",
        "return True",
      ],
      code: `import heapq
def is_possible(target):
    if len(target) == 1:
        return target[0] == 1
    heap = [-v for v in target]
    heapq.heapify(heap)
    total = sum(target)
    while total != len(target):
        y = -heapq.heappop(heap)
        remain = total - y
        x = y - remain
        if x <= 0:
            return False
        if x > remain:
            x = x % remain + remain
        heapq.heappush(heap, -x)
        total = remain + x
    return True`,
      steps: [
        {
          title: "Build a max-heap",
          body:
            "Start exactly like the previous approach: negate the values and heapify, so the largest value is always at index 0. `total = 17`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "max-heap",
              values: [9, 5, 3],
              pointers: [{ name: "max", index: 0 }],
              caption: "stored negated - drawn largest first",
            },
            { kind: "vars", items: [{ name: "total", value: "17" }] },
          ],
        },
        {
          title: "Pop the max: y = 9",
          body: "`y = 9`, and the heap shrinks to `[5, 3]`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "max-heap", values: [5, 3], pointers: [{ name: "max", index: 0 }] },
            { kind: "vars", items: [{ name: "y", value: "9", state: "active" }] },
          ],
        },
        {
          title: "remain = 17 − 9 = 8",
          body: "The other elements sum to `remain = total - y = 8`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [{ kind: "calc", label: "remain = total − y", left: "17", op: "−", right: "9", result: "8" }],
        },
        {
          title: "x = 9 − 8 = 1",
          body:
            "`x = y - remain = 1` is the value that 9 replaced.\n\nIf `x <= 0` we return False immediately - `[1,1,1,2]` gives y = 2, remain = 2, x = 0.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [{ kind: "calc", label: "x = y − remain", left: "9", op: "−", right: "8", result: "1" }],
        },
        {
          title: "Is a jump needed? 1 > 8?",
          body:
            "If `x` is still bigger than `remain`, the next round would pop `x` again with the **same** remain - the same subtraction over and over. Then we can jump: `x = x % remain + remain` lands on an equivalent value in one step.\n\nHere `1 > 8` is false: 1 is already smaller than everything else, so no jump. For `[1, 1000000000]` this is the branch that turns a billion rounds into one.",
          pseudoLine: 8,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Why modulo is safe",
            text: "Repeated rounds subtract the same remain from x. Every intermediate value is congruent to x modulo remain, and the smallest positive one is x % remain (or remain when it divides exactly). Writing x = x % remain + remain keeps it positive and congruent; at most one more round then brings it below remain.",
          },
          visual: [
            { kind: "calc", left: "1", op: ">", right: "8", result: "False", verdictText: "no jump needed" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "remain", value: "8" },
                { name: "rounds saved", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Push 1 → total 9",
          body: "Push the predecessor: `total = remain + x = 9`, heap `[5, 3, 1]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "max-heap",
              values: [5, 3, 1],
              states: { 2: "found" },
              pointers: [{ name: "max", index: 0 }],
            },
            { kind: "vars", items: [{ name: "total", value: "9", state: "new" }] },
          ],
        },
        {
          title: "Round 2: 5 → 1",
          body:
            "Pop 5, `remain = 9 - 5 = 4`, `x = 5 - 4 = 1`. The jump test `1 > 4` is false again, so push: heap `[3, 1, 1]`, total 5.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "x = y − remain", left: "5", op: "−", right: "4", result: "1" },
            { kind: "array", label: "max-heap", values: [3, 1, 1], pointers: [{ name: "max", index: 0 }] },
            { kind: "vars", items: [{ name: "total", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Round 3: 3 → 1",
          body:
            "Pop 3, `remain = 5 - 3 = 2`, `x = 3 - 2 = 1`, push: heap `[1, 1, 1]`, total 3.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "x = y − remain", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "array",
              label: "max-heap",
              values: [1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "total", value: "3", state: "new" }] },
          ],
        },
        {
          title: "total == n → stop",
          body: "`total = 3 = len(target)`: all ones, the starting array. The loop exits.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "=", right: "3", result: "True", verdictText: "loop ends" },
          ],
        },
        {
          title: "Return True",
          body:
            "Each round still costs O(log n), but the modulo jump removes long runs of identical rounds: the max shrinks by at least a factor of two whenever the jump fires. For `[1, 1000000000]` it is one round instead of a billion - this is the solution to hand in.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(log(max) · n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
