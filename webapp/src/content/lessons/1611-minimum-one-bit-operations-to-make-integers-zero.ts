import type { Lesson } from "../../lib/types";

export const minimumOneBitOperations: Lesson = {
  question: 1611,
  statement:
    "Given an integer `n`, transform it into 0 with these moves, any number of times: flip the rightmost (0th) bit, or flip the i-th bit when the (i-1)-th bit is 1 and every bit below it - (i-2) down to 0 - is 0. Return the minimum number of moves needed.",
  example: {
    input: "n = 3",
    output: "2",
    explanation:
      "3 = 011 → 010 (flip bit 0) → 000 (bit 0 is 1, so bit 1 may flip). For n = 6 the answer is 4.",
  },
  tags: ["Bit Manipulation", "Math", "Recursion"],
  approaches: [
    {
      id: "bfs",
      name: "BFS over bit states",
      tagline:
        "Treat every integer as a node and every legal flip as an edge - breadth-first search reaches 0 in the fewest moves.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dist, queue = {n: 0}, [n]",
        "while queue has unprocessed nodes:",
        "    x = next node in queue",
        "    if x == 0: return dist[x]",
        "    low = lowest set bit of x",
        "    for y in (x XOR 1, x XOR (low << 1)):",
        "        if y not in dist:",
        "            dist[y] = dist[x] + 1",
        "            queue.append(y)",
      ],
      code: `def min_ops(n):
    dist, queue, head = {n: 0}, [n], 0
    while head < len(queue):
        x = queue[head]
        head += 1
        if x == 0:
            return dist[x]
        low = x & -x
        for y in (x ^ 1, x ^ (low << 1)):
            if y not in dist:
                dist[y] = dist[x] + 1
                queue.append(y)`,
      steps: [
        {
          title: "Search outward from n",
          body:
            "Every integer is a state and every legal bit flip is an edge of cost 1. BFS visits states in order of distance, so the first time 0 leaves the queue its distance is the minimum.\n\nStart from n = 3 with distance 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "n = 3 in binary",
              chars: true,
              values: ["0", "1", "1"],
              indexLabels: [2, 1, 0],
              caption: "the small label under each cell is its bit position - the rightmost bit is bit 0",
            },
            { kind: "hash", label: "dist", entries: [{ key: "3", value: "0", state: "new" }] },
            { kind: "vars", items: [{ name: "queue", value: "[3]" }] },
          ],
        },
        {
          title: "Pop x = 3 - not 0",
          body:
            "The queue holds only 3, so pop it: `x = 3`. The check `x == 0` fails, which means 3 is not the target - we expand it instead of returning.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "x = 3",
              chars: true,
              values: ["0", "1", "1"],
              indexLabels: [2, 1, 0],
            },
            { kind: "hash", label: "dist", entries: [{ key: "3", value: "0", state: "active" }] },
            { kind: "vars", items: [{ name: "x", value: "3" }, { name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "Two moves from 3",
          body:
            "`low = 3 & -3 = 1`, the lowest set bit, which sits at bit 0. The second move may flip the bit just above it - bit 1 - and the first move always flips bit 0.\n\nSo the neighbors are `3 XOR 1 = 2` and `3 XOR 2 = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "x = 3",
              chars: true,
              values: ["0", "1", "1"],
              indexLabels: [2, 1, 0],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "low", index: 2 }],
              connectors: [{ from: 2, to: 1, label: "flip bit 1", tone: "amber" }],
            },
            { kind: "calc", label: "flip bit 0", left: "011", op: "XOR", right: "001", result: "010", verdictText: "010 = 2" },
            { kind: "calc", label: "flip bit 1", left: "011", op: "XOR", right: "010", result: "001", verdictText: "001 = 1" },
          ],
        },
        {
          title: "Enqueue both at distance 1",
          body:
            "Neither 2 nor 1 has been seen, so each gets `dist[x] + 1 = 1` and joins the queue.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "3", value: "0" },
                { key: "2", value: "1", state: "new" },
                { key: "1", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[2, 1]" }] },
          ],
        },
        {
          title: "Pop 2 - compute its moves",
          body:
            "Next in line is 2 = 010. `low = 2`, the lowest set bit, sits at bit 1 - so bit 2 is the only other bit that may flip, and the first move always flips bit 0.\n\nThe two candidates are `2 XOR 1 = 3` and `2 XOR 4 = 6`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "x = 2",
              chars: true,
              values: ["0", "1", "0"],
              indexLabels: [2, 1, 0],
              states: { 1: "active" },
              pointers: [{ name: "low", index: 1 }],
              connectors: [{ from: 1, to: 0, label: "flip bit 2", tone: "amber" }],
            },
            { kind: "calc", left: "010", op: "XOR", right: "001", result: "011", verdictText: "011 = 3 - already seen" },
            { kind: "calc", left: "010", op: "XOR", right: "100", result: "110", verdictText: "110 = 6 - new" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "3", value: "0" },
                { key: "2", value: "1" },
                { key: "1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "6 is new → distance 2",
          body:
            "3 already has distance 0, so it is skipped. 6 is unseen: `dist[6] = dist[2] + 1 = 2`, and it joins the queue behind 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "3", value: "0" },
                { key: "2", value: "1" },
                { key: "1", value: "1" },
                { key: "6", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[1, 6]" }] },
          ],
        },
        {
          title: "Pop 1 - 0 appears",
          body:
            "Pop 1 = 001. `low = 1` sits at bit 0, so bit 1 may flip: `1 XOR 2 = 3`, already seen. Bit 0 flips too: `1 XOR 1 = 0` - the target.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "x = 1",
              chars: true,
              values: ["0", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
              pointers: [{ name: "low", index: 2 }],
            },
            { kind: "calc", left: "001", op: "XOR", right: "010", result: "011", verdictText: "011 = 3 - already seen" },
            { kind: "calc", left: "001", op: "XOR", right: "001", result: "000", verdict: "match", verdictText: "000 = 0 - the target!" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "3", value: "0" },
                { key: "2", value: "1" },
                { key: "1", value: "1" },
                { key: "6", value: "2" },
              ],
            },
          ],
        },
        {
          title: "0 is new → distance 2",
          body:
            "3 is skipped again; 0 gets `dist[0] = dist[1] + 1 = 2` and joins the queue behind 6.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "3", value: "0" },
                { key: "2", value: "1" },
                { key: "1", value: "1" },
                { key: "6", value: "2" },
                { key: "0", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[6, 0]" }] },
          ],
        },
        {
          title: "Pop 0 → return 2",
          body:
            "0 leaves the queue. BFS guarantees its distance is the smallest possible, so return `dist[0] = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why 2 is minimal",
            text: "6 was queued before 0, but it also has distance 2 - its neighbors can only be at distance 3. Nothing can reach 0 faster than the layer order allows.",
          },
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "3", value: "0" },
                { key: "2", value: "1" },
                { key: "1", value: "1" },
                { key: "6", value: "2" },
                { key: "0", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "minimum moves from 3 to 0" },
          ],
        },
      ],
    },
    {
      id: "highest-bit-recursion",
      name: "Recursion on the highest bit",
      tagline:
        "Clearing a lone top bit takes a full round trip below it, and the path is symmetric - so subtract the smaller answer.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "def f(n):",
        "    if n == 0:",
        "        return 0",
        "    top = 1 << (n.bit_length() - 1)",
        "    return (2 * top - 1) - f(n - top)",
      ],
      code: `def min_ops(n):
    if n == 0:
        return 0
    top = 1 << (n.bit_length() - 1)
    return (2 * top - 1) - min_ops(n - top)`,
      steps: [
        {
          title: "Call f(3): top bit is bit 1",
          body:
            "`top = 1 << (3.bit_length() - 1) = 1 << 1 = 2` - the highest power of two that fits in 3. The rest is `3 - 2 = 1`.\n\nThe key fact: clearing a lone bit k takes `f(2^k) = 2^(k+1) - 1` moves, a full round trip of the Gray path below it.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "n = 3",
              chars: true,
              values: ["0", "1", "1"],
              indexLabels: [2, 1, 0],
              states: { 1: "active" },
              pointers: [{ name: "top", index: 1 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "f(3)", args: "n = 3", state: "active" }] },
            { kind: "vars", items: [{ name: "top", value: "2" }, { name: "rest", value: "1" }] },
          ],
        },
        {
          title: "f(3) = 3 − f(1)",
          body:
            "The path of states is symmetric: the distance from `2^k + m` to 0 is the full length `2^(k+1) - 1` minus the distance from `m` to 0. Here `2 * top - 1 = 3`, so `f(3) = 3 - f(1)`.\n\nRecurse on the rest, 1.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2·2", op: "−", right: "1", result: "3", verdictText: "f(3) = 3 − f(1)" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(1)", args: "n = 1", state: "active" },
                { name: "f(3)", args: "3 − f(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside f(1): top = 1",
          body:
            "For n = 1, `top = 1 << 0 = 1` and the rest is 0. This is the last level before the base case.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "n = 1",
              chars: true,
              values: ["0", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
              pointers: [{ name: "top", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(1)", args: "n = 1", state: "active" },
                { name: "f(3)", args: "3 − f(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "f(1) = 1 − f(0)",
          body:
            "`2 * top - 1 = 1`, so `f(1) = 1 - f(0)`. One more call, on 0.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2·1", op: "−", right: "1", result: "1", verdictText: "f(1) = 1 − f(0)" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(0)", args: "n = 0", state: "active" },
                { name: "f(1)", args: "1 − f(0)", state: "waiting" },
                { name: "f(3)", args: "3 − f(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: f(0) = 0",
          body:
            "n is 0, so the recursion returns 0 immediately. Now every waiting frame can unwind.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(0)", args: "returns 0", state: "returning" },
                { name: "f(1)", args: "1 − f(0)", state: "waiting" },
                { name: "f(3)", args: "3 − f(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind f(1) = 1 − 0",
          body:
            "The top frame resolves: `f(1) = 1 - 0 = 1`. Its result is handed to the frame below.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(1)", args: "returns 1", state: "returning" },
                { name: "f(3)", args: "3 − f(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind f(3) = 3 − 1",
          body:
            "The last frame finishes: `f(3) = 3 - 1 = 2`. That is the answer for n = 3.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdict: "match", verdictText: "f(3) = 2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "f(3)", args: "returns 2", state: "done" }],
            },
          ],
        },
        {
          title: "Cross-check: f(6) = 4",
          body:
            "6 = 110, so `top = 4` and `f(6) = 7 - f(2)`. Since 2 is a power of two, `f(2) = 2^2 - 1 = 3`, giving `7 - 3 = 4`.\n\nSame recursion, no search - the bit length shrinks by one on every call.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "n = 6",
              chars: true,
              values: ["1", "1", "0"],
              indexLabels: [2, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
            { kind: "calc", left: "7", op: "−", right: "3", result: "4", verdictText: "f(6) = 4" },
          ],
        },
        {
          title: "Return 2",
          body:
            "The recursion has fully unwound. For n = 3 the minimum number of moves is 2.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(log n) time · O(log n) stack" },
          ],
        },
      ],
    },
    {
      id: "gray-code",
      name: "Gray code inverse",
      tagline:
        "The legal moves trace the Gray-code path exactly - so the answer is the number whose Gray code is n.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "while n > 0:",
        "    result ^= n",
        "    n >>= 1",
        "return result",
      ],
      code: `def min_ops(n):
    result = 0
    while n:
        result ^= n
        n >>= 1
    return result`,
      steps: [
        {
          title: "Moves trace the Gray path",
          body:
            "The legal moves turn the integers into one long path: 0 - 1 - 3 - 2 - 6 - 7 - 5 - 4 - … Every step flips exactly one bit, and every allowed flip is an edge of this path.\n\nSo `f(n)` is just n's position on it - the inverse of the Gray code `g(x) = x XOR (x >> 1)`. The table shows the first positions: f(3) = 2 and f(6) = 4.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "position f(n) for each n",
              rows: [
                ["n", 0, 1, 2, 3, 4, 5, 6, 7],
                ["f(n)", 0, 1, 3, 2, 7, 6, 4, 5],
              ],
              states: { "1,4": "found", "1,7": "active" },
              caption: "f(3) = 2 and f(6) = 4 - both are the inverse Gray code",
            },
            { kind: "vars", items: [{ name: "result", value: "0" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Fold n in: 0 XOR 3",
          body:
            "The XOR fold decodes Gray to binary. Start with `result = 0` and n = 3: `result ^= n` gives `0 XOR 3 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "0", op: "XOR", right: "3", result: "3", verdictText: "011 in binary" },
            { kind: "vars", items: [{ name: "result", value: "3", state: "active" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Shift: 3 >> 1 = 1",
          body:
            "Halve n by shifting right: `3 >> 1 = 1`. The next fold will mix in the remaining high bits.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "3", op: ">>", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "result", value: "3" }, { name: "n", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Fold again: 3 XOR 1",
          body:
            "`result ^= n` now: `3 XOR 1 = 2`. In binary `011 XOR 001 = 010` - the bits have been folded together.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "3", op: "XOR", right: "1", result: "2", verdictText: "011 XOR 001 = 010" },
            { kind: "vars", items: [{ name: "result", value: "2", state: "active" }, { name: "n", value: "1" }] },
          ],
        },
        {
          title: "Shift: 1 >> 1 = 0",
          body:
            "`1 >> 1 = 0`, so the while loop is finished - there are no bits left to fold in.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: ">>", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "result", value: "2" }, { name: "n", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Return result = 2",
          body:
            "The decoded value is 2, matching position 2 in the table. Two operations, no search, no recursion - the optimal approach.\n\nFor n = 6 the same fold gives `6 XOR 3 XOR 1 = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "inverse Gray code of 3 · O(log n) time, O(1) space" },
          ],
        },
      ],
    },
  ],
};
