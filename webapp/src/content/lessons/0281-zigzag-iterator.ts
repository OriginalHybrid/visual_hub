import type { Lesson } from "../../lib/types";

export const zigzagIterator: Lesson = {
  question: 281,
  statement:
    "Design a `ZigzagIterator` over two lists `v1` and `v2`. `next()` returns the next value in zigzag order - `v1[0]`, `v2[0]`, `v1[1]`, `v2[1]`, ... - skipping any exhausted list, and `hasNext()` returns `True` while values remain.",
  example: {
    input: "v1 = [1, 2], v2 = [3, 4, 5, 6]",
    output: "[1, 3, 2, 4, 5, 6]",
    explanation:
      "Six next() calls return 1, 3, 2, 4, 5, 6: alternate the lists, and once v1 is empty keep draining v2. Then hasNext() is False.",
  },
  tags: ["Array", "Design", "Queue", "Iterator"],
  approaches: [
    {
      id: "precompute-order",
      name: "Precompute the whole order",
      tagline: "Build the zigzag sequence once in the constructor with two cursors, then next() is a plain array read.",
      time: "O(n) init · O(1) per call",
      space: "O(n)",
      pseudocode: [
        "__init__(v1, v2):",
        "    order, i, j = [], 0, 0",
        "    while i < len(v1) or j < len(v2):",
        "        if i < len(v1): append v1[i]; i += 1",
        "        if j < len(v2): append v2[j]; j += 1",
        "    pos = 0",
        "next():",
        "    value = order[pos]; pos += 1",
        "    return value",
        "hasNext():",
        "    return pos < len(order)",
      ],
      code: `class ZigzagIterator:
    def __init__(self, v1, v2):
        self.order, i, j = [], 0, 0
        while i < len(v1) or j < len(v2):
            if i < len(v1):
                self.order.append(v1[i]); i += 1
            if j < len(v2):
                self.order.append(v2[j]); j += 1
        self.pos = 0
    def next(self):
        value = self.order[self.pos]
        self.pos += 1
        return value
    def hasNext(self):
        return self.pos < len(self.order)`,
      steps: [
        {
          title: "Constructor: two cursors",
          body:
            "The most literal design: build the entire zigzag order once, then `next()` is a plain array read. Two cursors `i` and `j` walk `v1` and `v2`, and `order` collects the values.\n\nAt the start both lists are untouched and `order` is empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "v1", values: [1, 2], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "v2", values: [3, 4, 5, 6], pointers: [{ name: "j", index: 0, tone: "mint" }] },
            { kind: "array", label: "order (built so far)", values: [] },
            { kind: "vars", items: [{ name: "pos", value: "0" }] },
          ],
        },
        {
          title: "Round 1: append 1 and 3",
          body:
            "Check `i < len(v1)`: `0 < 2` → take `v1[0] = 1` and move `i` to 1. Then the second `if` checks `j < len(v2)`: `0 < 4` → take `v2[0] = 3` and move `j` to 1.\n\nBoth checks are `if`s, not a `while`: each round takes at most one value from each list.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "v1", values: [1, 2], states: { 0: "visited" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "v2", values: [3, 4, 5, 6], states: { 0: "visited" }, pointers: [{ name: "j", index: 1, tone: "mint" }] },
            { kind: "array", label: "order", values: [1, 3], states: { 0: "active", 1: "active" } },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "j", value: "1" }] },
          ],
        },
        {
          title: "Round 2: append 2 and 4",
          body:
            "`i = 1 < 2` → append `v1[1] = 2`, `i` becomes 2. `j = 1 < 4` → append `v2[1] = 4`, `j` becomes 2.\n\n`order` is [1, 3, 2, 4] - the first four zigzag values in exactly the right places.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "v1", values: [1, 2], states: { 0: "visited", 1: "visited" } },
            { kind: "array", label: "v2", values: [3, 4, 5, 6], states: { 0: "visited", 1: "visited" }, pointers: [{ name: "j", index: 2, tone: "mint" }] },
            { kind: "array", label: "order", values: [1, 3, 2, 4], states: { 2: "active", 3: "active" } },
          ],
        },
        {
          title: "Round 3: v1 is empty",
          body:
            "Compute the first check: `i < len(v1)` is `2 < 2` → False, so v1 contributes nothing this round. But the second check is independent: `j = 2 < 4` → append `v2[2] = 5`, `j` becomes 3.\n\nBecause the two lists have separate `if`s, an exhausted list never blocks the other one.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "v1", values: [1, 2], states: { 0: "visited", 1: "visited" } },
            { kind: "array", label: "v2", values: [3, 4, 5, 6], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "j", index: 2, tone: "mint" }] },
            { kind: "calc", label: "i < len(v1)", left: "2", op: "<", right: "2", result: "False", verdictText: "v1 exhausted → skip" },
            { kind: "array", label: "order", values: [1, 3, 2, 4, 5], states: { 4: "active" } },
          ],
        },
        {
          title: "Round 4: append 6, loop ends",
          body:
            "`2 < 2` is False for v1, but `3 < 4` is True for v2 → append 6, `j` becomes 4.\n\nNow `while` re-checks `2 < 2 or 4 < 4` → False and the constructor finishes with `order = [1, 3, 2, 4, 5, 6]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "v1", values: [1, 2], states: { 0: "visited", 1: "visited" } },
            { kind: "array", label: "v2", values: [3, 4, 5, 6], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" }, caption: "j = 4 - past the end" },
            { kind: "array", label: "order", values: [1, 3, 2, 4, 5, 6], states: { 5: "active" }, caption: "the complete zigzag sequence" },
          ],
        },
        {
          title: "next() and hasNext() are now trivial",
          body:
            "`next()` returns `order[pos]` and increments `pos`; after six calls `pos = 6`. `hasNext()` computes `pos < len(order)`: `6 < 6` → False.\n\nAll the real work happened once, in the constructor - which is exactly the waste this approach has: it never stops early and stores every value.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "order", values: [1, 3, 2, 4, 5, 6], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" } },
            { kind: "vars", items: [{ name: "pos", value: "6" }, { name: "hasNext()", value: "False", state: "muted" }] },
            { kind: "answer", label: "next() sequence", value: "[1, 3, 2, 4, 5, 6]", sub: "precomputed in the constructor" },
          ],
        },
      ],
    },
    {
      id: "two-pointers-turn",
      name: "Two pointers with a turn flag",
      tagline: "Keep one index per list and alternate the turn; when the chosen list is empty, hand the turn to the other.",
      time: "O(1) per call",
      space: "O(1) extra",
      pseudocode: [
        "__init__(v1, v2):",
        "    lists = [v1, v2]; idx = [0, 0]; turn = 0",
        "next():",
        "    if idx[turn] == len(lists[turn]):   # that list is empty",
        "        turn = 1 - turn               # hand the turn over",
        "    value = lists[turn][idx[turn]]",
        "    idx[turn] += 1",
        "    turn = 1 - turn                   # alternate",
        "    return value",
        "hasNext():",
        "    return idx[0] < len(lists[0]) or idx[1] < len(lists[1])",
      ],
      code: `class ZigzagIterator:
    def __init__(self, v1, v2):
        self.lists = [v1, v2]
        self.idx = [0, 0]
        self.turn = 0
    def next(self):
        if self.idx[self.turn] == len(self.lists[self.turn]):
            self.turn = 1 - self.turn
        value = self.lists[self.turn][self.idx[self.turn]]
        self.idx[self.turn] += 1
        self.turn = 1 - self.turn
        return value
    def hasNext(self):
        return self.idx[0] < len(self.lists[0]) or self.idx[1] < len(self.lists[1])`,
      steps: [
        {
          title: "State: two cursors and a turn",
          body:
            "Instead of precomputing, keep the state minimal: `idx[0]` and `idx[1]` mark the next value in each list, and `turn` says whose turn it is to speak next.\n\n`turn = 0` means v1 goes now.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "v1", values: [1, 2], pointers: [{ name: "idx[0]", index: 0 }] },
            { kind: "array", label: "v2", values: [3, 4, 5, 6], pointers: [{ name: "idx[1]", index: 0, tone: "mint" }] },
            { kind: "vars", items: [{ name: "turn", value: "0" }] },
          ],
        },
        {
          title: "next() #1: turn 0 → 1",
          body:
            "First the guard: `idx[turn] == len(lists[turn])` computes `0 == 2` → False, so v1 is not empty and `turn` stays 0. Only then take `v1[0] = 1`, bump `idx[0]` to 1, and flip the turn.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "v1", values: [1, 2], states: { 0: "found" }, pointers: [{ name: "idx[0]", index: 1 }] },
            { kind: "array", label: "v2", values: [3, 4, 5, 6], pointers: [{ name: "idx[1]", index: 0, tone: "mint" }] },
            { kind: "calc", label: "idx[turn] == len(lists[turn])", left: "0", op: "==", right: "2", result: "False", verdictText: "v1 not empty" },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }, { name: "turn", value: "1" }] },
          ],
        },
        {
          title: "next() #2: turn 1 → 3",
          body:
            "Guard: `0 == 4` → False. Take `v2[0] = 3`, `idx[1]` becomes 1, turn flips back to 0.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "v1", values: [1, 2], states: { 0: "visited" }, pointers: [{ name: "idx[0]", index: 1 }] },
            { kind: "array", label: "v2", values: [3, 4, 5, 6], states: { 0: "found" }, pointers: [{ name: "idx[1]", index: 1, tone: "mint" }] },
            { kind: "calc", label: "idx[turn] == len(lists[turn])", left: "0", op: "==", right: "4", result: "False", verdictText: "v2 not empty" },
            { kind: "vars", items: [{ name: "returned", value: "3", state: "found" }, { name: "turn", value: "0" }] },
          ],
        },
        {
          title: "next() #3: turn 0 → 2",
          body:
            "Guard: `1 == 2` → False. Take `v1[1] = 2`, `idx[0]` becomes 2, turn flips to 1.\n\nv1 is now used up - the next time it is v1's turn, the guard will finally fire.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "v1", values: [1, 2], states: { 0: "visited", 1: "found" } },
            { kind: "array", label: "v2", values: [3, 4, 5, 6], states: { 0: "visited" }, pointers: [{ name: "idx[1]", index: 1, tone: "mint" }] },
            { kind: "calc", label: "idx[turn] == len(lists[turn])", left: "1", op: "==", right: "2", result: "False", verdictText: "v1 not empty yet" },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }, { name: "turn", value: "1" }, { name: "idx[0]", value: "2 (end)", state: "muted" }] },
          ],
        },
        {
          title: "next() #4: turn 1 → 4",
          body:
            "Guard: `1 == 4` → False. Take `v2[1] = 4`, `idx[1]` becomes 2, turn flips to 0.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "v1", values: [1, 2], states: { 0: "visited", 1: "visited" } },
            { kind: "array", label: "v2", values: [3, 4, 5, 6], states: { 0: "visited", 1: "found" }, pointers: [{ name: "idx[1]", index: 2, tone: "mint" }] },
            { kind: "calc", label: "idx[turn] == len(lists[turn])", left: "1", op: "==", right: "4", result: "False", verdictText: "v2 not empty" },
            { kind: "vars", items: [{ name: "returned", value: "4", state: "found" }, { name: "turn", value: "0" }, { name: "idx[0]", value: "2 (end)", state: "muted" }] },
          ],
        },
        {
          title: "next() #5: turn 0 is empty",
          body:
            "Now the guard matters. Compute it first: `idx[0] == len(v1)` is `2 == 2` → True.\n\nNo value can come from v1, so the turn must move to the other list before anything is read.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "v1", values: [1, 2], states: { 0: "visited", 1: "visited" } },
            { kind: "array", label: "v2", values: [3, 4, 5, 6], states: { 0: "visited", 1: "visited" }, pointers: [{ name: "idx[1]", index: 2, tone: "mint" }] },
            { kind: "calc", label: "idx[turn] == len(lists[turn])", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "v1 is empty → hand over" },
            { kind: "vars", items: [{ name: "turn", value: "0 (about to flip)" }] },
          ],
        },
        {
          title: "Hand over → return 5",
          body:
            "`turn = 1 - 0 = 1`. Now `v2[2] = 5` is taken, `idx[1]` becomes 3, and turn flips back to 0.\n\nThe zigzag order is preserved: v2's values keep their own order even after v1 disappears.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "v1", values: [1, 2], states: { 0: "out", 1: "out" } },
            { kind: "array", label: "v2", values: [3, 4, 5, 6], states: { 0: "visited", 1: "visited", 2: "found" }, pointers: [{ name: "idx[1]", index: 3, tone: "mint" }] },
            { kind: "vars", items: [{ name: "returned", value: "5", state: "found" }, { name: "turn", value: "0" }] },
          ],
        },
        {
          title: "Last call → 6, then hasNext() False",
          body:
            "Call #6 repeats the same hand-over (v1 is still empty), takes `v2[3] = 6`, and `idx[1]` becomes 4. `hasNext()` computes `2 < 2 or 4 < 4` → False.\n\nEvery call does O(1) work and the extra memory is two indexes plus a flag.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "array", label: "v1", values: [1, 2], states: { 0: "out", 1: "out" } },
            { kind: "array", label: "v2", values: [3, 4, 5, 6], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" }, caption: "idx[1] = 4 - past the end" },
            { kind: "calc", label: "hasNext()", left: "2 < 2 or 4 < 4", op: "→", right: "False or False", result: "False", verdictText: "both lists exhausted" },
            { kind: "answer", label: "next() sequence", value: "[1, 3, 2, 4, 5, 6]", sub: "O(1) per call · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "iterator-queue",
      name: "Queue of iterators",
      tagline: "One iterator per list in a deque: pop the front, take one value, push it back while it still has more.",
      time: "O(1) per call",
      space: "O(k)",
      pseudocode: [
        "__init__(v1, v2):",
        "    q = deque((len(v), iter(v)) for v in (v1, v2) if v)",
        "next():",
        "    length, it = q.popleft()",
        "    if length > 1:               # iterator has more values",
        "        q.append((length - 1, it))",
        "    return next(it)",
        "hasNext():",
        "    return bool(q)",
      ],
      code: `from collections import deque
class ZigzagIterator:
    def __init__(self, v1, v2):
        self.q = deque((len(v), iter(v)) for v in (v1, v2) if v)
    def next(self):
        length, it = self.q.popleft()
        if length > 1:
            self.q.append((length - 1, it))
        return next(it)
    def hasNext(self):
        return bool(self.q)`,
      steps: [
        {
          title: "Init: one entry per non-empty list",
          body:
            "Store each list as a pair `(values left, iterator)` in a deque. Empty lists are filtered out immediately, so the front of the queue is always a list that can still speak.\n\nHere `q = [(2, v1), (4, v2)]` - front at the left.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "v1", values: [1, 2] },
            { kind: "array", label: "v2", values: [3, 4, 5, 6] },
            { kind: "array", label: "q (front at left)", values: ["(2, v1)", "(4, v2)"], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "next() #1: how many are left?",
          body:
            "Look at the front entry before touching anything: it is v1 with 2 values left. Compute the condition that decides whether it goes back into the queue: `2 > 1` → True.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "q (front at left)", values: ["(2, v1)", "(4, v2)"], states: { 0: "active" }, pointers: [{ name: "front", index: 0 }] },
            { kind: "calc", label: "length > 1", left: "2", op: ">", right: "1", result: "True", verdictText: "v1 still has values" },
          ],
        },
        {
          title: "Pop, push back, return 1",
          body:
            "`popleft()` removes v1 from the front; since `2 > 1`, push `(1, v1)` to the back with one value consumed. Then `next(it)` returns 1.\n\nThe queue rotated: v2 is now in front, so the next call automatically comes from v2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "q (front at left)", values: ["(4, v2)", "(1, v1)"], states: { 1: "active" }, pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }, { name: "v1 left", value: "1" }] },
          ],
        },
        {
          title: "next() #2: v2 is in front",
          body:
            "Front entry is v2 with 4 values left. Compute first: `4 > 1` → True, so it will be pushed back after its value is taken.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "q (front at left)", values: ["(4, v2)", "(1, v1)"], states: { 0: "active" }, pointers: [{ name: "front", index: 0 }] },
            { kind: "calc", label: "length > 1", left: "4", op: ">", right: "1", result: "True", verdictText: "v2 still has values" },
          ],
        },
        {
          title: "Pop v2, push (3, v2), return 3",
          body:
            "q becomes `[(1, v1), (3, v2)]` and `next(it)` returns 3. Alternation is just queue rotation - no turn flag to maintain.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "q (front at left)", values: ["(1, v1)", "(3, v2)"], states: { 1: "active" }, pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "returned", value: "3", state: "found" }] },
          ],
        },
        {
          title: "next() #3: 1 value left",
          body:
            "Front is v1 with exactly 1 value left. Compute: `1 > 1` → False - so this time it will NOT be pushed back.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "q (front at left)", values: ["(1, v1)", "(3, v2)"], states: { 0: "active" }, pointers: [{ name: "front", index: 0 }] },
            { kind: "calc", label: "length > 1", left: "1", op: ">", right: "1", result: "False", verdictText: "last value of v1" },
          ],
        },
        {
          title: "No push back → v1 leaves, return 2",
          body:
            "Pop `(1, v1)`, skip the append because the condition was False, and return `next(it) = 2`.\n\nv1 is gone from the queue for good - exactly what the guard is for.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "q (front at left)", values: ["(3, v2)"], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }, { name: "pushed back", value: "nothing", state: "muted" }] },
          ],
        },
        {
          title: "Drain v2: 4, 5, 6, then hasNext() False",
          body:
            "The remaining calls repeat the same rotation on v2 alone: `(3, v2)` → return 4, `(2, v2)` → return 5, `(1, v2)` → return 6 and no push back. The queue ends empty, so `bool(q)` → False.\n\nEach call does one pop and at most one append: O(1), with O(k) memory for k lists - and the code works unchanged for three or more lists, which is what makes it the general solution.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "q (front at left)", values: [] },
            { kind: "hash", label: "returns", entries: [{ key: "next()", value: "4, 5, 6" }] },
            { kind: "answer", label: "next() sequence", value: "[1, 3, 2, 4, 5, 6]", sub: "O(1) per call · O(k) space" },
          ],
        },
      ],
    },
  ],
};
