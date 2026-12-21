import type { Lesson } from "../../lib/types";

export const movingAverageFromDataStream: Lesson = {
  question: 346,
  statement:
    "Design a class `MovingAverage` that computes the moving average of the last `size` values of a stream of integers. `next(val)` adds `val` to the stream and returns the average of the values inside the sliding window - or of everything seen so far while the window is not full yet.",
  example: {
    input: "MovingAverage(3); next(1); next(10); next(3); next(5)",
    output: "[1.0, 5.5, 4.66667, 6.0]",
    explanation:
      "After 1, 10, 3 the window is full: (1 + 10 + 3) / 3 = 4.66667. Adding 5 evicts 1: (10 + 3 + 5) / 3 = 6.0.",
  },
  tags: ["Array", "Design", "Queue", "Sliding Window", "Data Stream"],
  approaches: [
    {
      id: "resum-window",
      name: "Store all + re-sum",
      tagline: "Keep the window as a list and add all of its values up again on every call.",
      time: "O(size) per call",
      space: "O(size)",
      pseudocode: [
        "window = []                # last size values",
        "def next(val):",
        "    window.append(val)",
        "    if len(window) > size:",
        "        window.pop(0)       # drop the oldest",
        "    return sum(window) / len(window)",
      ],
      code: `class MovingAverage:
    def __init__(self, size):
        self.size = size
        self.window = []

    def next(self, val):
        self.window.append(val)
        if len(self.window) > self.size:
            self.window.pop(0)
        return sum(self.window) / len(self.window)`,
      steps: [
        {
          title: "next(1): append the first value",
          body:
            "Every call does the same three things: append the value, maybe drop the oldest, then average what is left. With an empty list the first call gives the window `[1]`.\n\nThe average is computed the slow way - add the window up, then divide: `1 / 1 = 1.0`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "window (oldest → newest)",
              values: [1],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "sum", value: "1" }, { name: "len", value: "1" }] },
            { kind: "calc", label: "average = sum / len", left: "1", op: "/", right: "1", result: "1.0" },
          ],
        },
        {
          title: "next(10): still room, no pop",
          body:
            "Append 10, so the window is `[1, 10]` with length 2. The guard is `len(window) > size`, i.e. `2 > 3` - false, so nothing is evicted.\n\nOnly a fourth value will push the oldest one out.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "window (oldest → newest)",
              values: [1, 10],
              states: { 1: "active" },
              window: { from: 0, to: 1 },
            },
            { kind: "vars", items: [{ name: "len(window)", value: "2" }, { name: "size", value: "3" }] },
            {
              kind: "calc",
              label: "is the window overfull?",
              left: "2",
              op: ">",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "keep both values",
            },
          ],
        },
        {
          title: "Sum then divide: 1 + 10",
          body:
            "First the sum of the window: `1 + 10 = 11`. Only then the division: `11 / 2 = 5.5`.\n\nThe code enforces this order - `sum(window)` is fully computed before dividing by `len(window)`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [1, 10],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1", op: "+", right: "10", result: "11" },
            { kind: "calc", left: "11", op: "/", right: "2", result: "5.5" },
          ],
        },
        {
          title: "next(3): the window is exactly full",
          body:
            "Append 3: `[1, 10, 3]`, length 3. Now `3 > 3` is false - the list is exactly at capacity, so 3 stays and no pop happens.\n\nThe next call is different: a fourth value makes the length 4.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "window (oldest → newest)",
              values: [1, 10, 3],
              states: { 2: "active" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "len(window)", value: "3" }, { name: "size", value: "3" }] },
            {
              kind: "calc",
              label: "is the window overfull?",
              left: "3",
              op: ">",
              right: "3",
              result: "False",
              verdict: "match",
              verdictText: "exactly full - nothing to drop",
            },
          ],
        },
        {
          title: "Sum then divide: 1 + 10 + 3",
          body:
            "`1 + 10 + 3 = 14`, then `14 / 3 = 4.66667`.\n\nNotice the waste: 1 and 10 were already added one call ago. The window sum is rebuilt from scratch every time.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [1, 10, 3],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "1 + 10", op: "+", right: "3", result: "14" },
            { kind: "calc", left: "14", op: "/", right: "3", result: "4.66667" },
          ],
        },
        {
          title: "next(5): 4 > 3 → evict 1",
          body:
            "Append 5 → `[1, 10, 3, 5]`, length 4. This time `4 > 3` is true, so `pop(0)` removes the front element 1 and the window becomes `[10, 3, 5]`.\n\nRemoving from the front of a Python list shifts every remaining element - the hidden extra cost.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "window after append(5)",
              values: [1, 10, 3, 5],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              window: { from: 1, to: 3 },
              caption: "pop(0) removes 1 - the window is now the last three",
            },
            {
              kind: "calc",
              label: "is the window overfull?",
              left: "4",
              op: ">",
              right: "3",
              result: "True",
              verdict: "too-big",
              verdictText: "drop the oldest value",
            },
          ],
        },
        {
          title: "Sum then divide: 10 + 3 + 5",
          body:
            "`10 + 3 + 5 = 18`, so the average is `18 / 3 = 6.0`.\n\nThe full trace returns `[1.0, 5.5, 4.66667, 6.0]` - correct, but every call re-adds the whole window: O(size) work.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [10, 3, 5],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            { kind: "calc", left: "10 + 3", op: "+", right: "5", result: "18" },
            { kind: "calc", left: "18", op: "/", right: "3", result: "6.0" },
            { kind: "answer", label: "this call returns", value: "6.0", sub: "full trace: [1.0, 5.5, 4.66667, 6.0]" },
          ],
        },
      ],
    },
    {
      id: "deque-running-sum",
      name: "Deque + running sum",
      tagline: "Keep the window in a deque and update one running sum: subtract what leaves, add what arrives.",
      time: "O(1) per call",
      space: "O(size)",
      pseudocode: [
        "q = deque()            # window, oldest at the left",
        "total = 0",
        "def next(val):",
        "    if len(q) == size:",
        "        total -= q.popleft()",
        "    total += val",
        "    q.append(val)",
        "    return total / len(q)",
      ],
      code: `from collections import deque

class MovingAverage:
    def __init__(self, size):
        self.size = size
        self.q = deque()
        self.total = 0

    def next(self, val):
        if len(self.q) == self.size:
            self.total -= self.q.popleft()
        self.total += val
        self.q.append(val)
        return self.total / len(self.q)`,
      steps: [
        {
          title: "next(1): 0 == 3 is false",
          body:
            "The deque `q` holds the window in arrival order - oldest at the left. Before adding, check whether it is already full: `len(q) == size`.\n\n`0 == 3` is false, so no value is removed and the running total is untouched.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(q)", value: "0" },
                { name: "size", value: "3" },
                { name: "total", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "is the window full?",
              left: "0",
              op: "=",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "nothing to evict",
            },
          ],
        },
        {
          title: "total = 0 + 1 = 1",
          body:
            "Instead of re-adding the whole window, keep one running total. Adding the new value is a single addition: `total = 0 + 1 = 1`.\n\nThen append it - the deque becomes `[1]`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "q (front → back)", values: [1], states: { 0: "active" } },
            { kind: "calc", label: "total += val", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "average = 1 / 1 = 1.0",
          body: "Divide the running total by how many values are actually in the deque: `1 / 1 = 1.0`.\n\nThe first `next` call returns 1.0.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "q", values: [1], states: { 0: "found" } },
            { kind: "calc", label: "average = total / len(q)", left: "1", op: "/", right: "1", result: "1.0" },
          ],
        },
        {
          title: "next(10): total 1 + 10 = 11",
          body:
            "`2 == 3` is false, so nothing leaves. Add 10 to the total: `1 + 10 = 11`, append it, and the deque is `[1, 10]`.\n\nAverage: `11 / 2 = 5.5`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "q (front → back)",
              values: [1, 10],
              states: { 1: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "total += val", left: "1", op: "+", right: "10", result: "11" },
            { kind: "calc", label: "average", left: "11", op: "/", right: "2", result: "5.5" },
          ],
        },
        {
          title: "next(3): total 11 + 3 = 14",
          body:
            "`3 == 3` is false - still not full. `total = 11 + 3 = 14`, and the deque becomes `[1, 10, 3]`.\n\nAverage: `14 / 3 = 4.66667`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "q (front → back)",
              values: [1, 10, 3],
              states: { 2: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "total += val", left: "11", op: "+", right: "3", result: "14" },
            { kind: "calc", label: "average", left: "14", op: "/", right: "3", result: "4.66667" },
          ],
        },
        {
          title: "next(5): 3 == 3 → evict",
          body:
            "Now the deque has exactly `size` values: `3 == 3` is true. The front value, 1, must leave before 5 can enter.\n\n`popleft()` removes the oldest value in O(1) - no shifting, unlike the list version.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "q (front → back)",
              values: [1, 10, 3],
              states: { 0: "compare" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "popleft the front value",
            },
          ],
        },
        {
          title: "total = 14 − 1 = 13",
          body:
            "Subtract the evicted value from the total: `14 − 1 = 13`. The deque is now `[10, 3]` and the front pointer sits on 10.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "q (front → back)",
              values: [1, 10, 3],
              states: { 0: "out", 1: "visited", 2: "visited" },
              pointers: [{ name: "front", index: 1 }],
            },
            { kind: "calc", label: "total -= evicted", left: "14", op: "−", right: "1", result: "13" },
            { kind: "vars", items: [{ name: "total", value: "13", state: "new" }] },
          ],
        },
        {
          title: "total = 13 + 5 = 18 → 18 / 3 = 6.0",
          body:
            "Add the new value: `13 + 5 = 18`, append 5, deque `[10, 3, 5]`. Then `18 / 3 = 6.0`.\n\nEvery call did a constant amount of work: one subtraction, one addition, one division.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "q (front → back)",
              values: [10, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            { kind: "calc", label: "total += val", left: "13", op: "+", right: "5", result: "18" },
            { kind: "calc", label: "average", left: "18", op: "/", right: "3", result: "6.0" },
            { kind: "answer", label: "this call returns", value: "6.0", sub: "full trace: [1.0, 5.5, 4.66667, 6.0]" },
          ],
        },
      ],
    },
    {
      id: "circular-buffer",
      name: "Circular buffer",
      tagline: "A fixed array of size slots reused forever: overwrite the oldest slot and keep the sum up to date.",
      time: "O(1) per call",
      space: "O(size)",
      pseudocode: [
        "buf = [0] * size",
        "idx = 0                  # next slot to overwrite",
        "total = 0",
        "count = 0",
        "def next(val):",
        "    if count == size:",
        "        total -= buf[idx]   # oldest value leaves",
        "    else:",
        "        count += 1",
        "    buf[idx] = val",
        "    total += val",
        "    idx = (idx + 1) % size",
        "    return total / count",
      ],
      code: `class MovingAverage:
    def __init__(self, size):
        self.size = size
        self.buf = [0] * size
        self.idx = 0          # next slot to overwrite
        self.total = 0
        self.count = 0

    def next(self, val):
        if self.count == self.size:
            self.total -= self.buf[self.idx]
        else:
            self.count += 1
        self.buf[self.idx] = val
        self.total += val
        self.idx = (self.idx + 1) % self.size
        return self.total / self.count`,
      steps: [
        {
          title: "next(1): 0 == 3 is false",
          body:
            "The buffer is a fixed list of `size` slots plus an index `idx` pointing at the next slot to overwrite. While the buffer is not full, `count` tracks how many slots hold real values.\n\n`count == size` is `0 == 3` → false, so the `else` branch runs: `count` becomes 1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "buffer (3 slots)",
              values: ["·", "·", "·"],
              pointers: [{ name: "idx", index: 0 }],
              caption: "no value has been written yet",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "size", value: "3" }, { name: "total", value: "0" }] },
            {
              kind: "calc",
              left: "0",
              op: "=",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "grow count to 1",
            },
          ],
        },
        {
          title: "write 1 into slot 0",
          body:
            "`buf[idx] = val` stores 1 in slot 0, and `total += val` makes the sum `0 + 1 = 1`.\n\nThen `idx = (0 + 1) % 3 = 1` - the next write goes to slot 1. Average so far: `1 / 1 = 1.0`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, "·", "·"],
              states: { 0: "active" },
              pointers: [{ name: "idx", index: 0 }],
              caption: "slot 0 written · next idx = 1",
            },
            { kind: "calc", label: "total += val", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "average = total / count", left: "1", op: "/", right: "1", result: "1.0" },
          ],
        },
        {
          title: "next(10): slot 1 gets 10",
          body:
            "`1 == 3` is false, so `count` becomes 2. Write 10 at slot 1: `total = 1 + 10 = 11`, and `idx` moves on to 2.\n\nAverage: `11 / 2 = 5.5`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 10, "·"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "idx", index: 1 }],
              caption: "slot 1 written · next idx = 2",
            },
            { kind: "calc", label: "total += val", left: "1", op: "+", right: "10", result: "11" },
            { kind: "calc", label: "average = total / count", left: "11", op: "/", right: "2", result: "5.5" },
          ],
        },
        {
          title: "next(3): slot 2 gets 3",
          body:
            "`2 == 3` is false → `count` becomes 3 and the buffer is full. Write 3 at slot 2: `total = 11 + 3 = 14`.\n\nAverage: `14 / 3 = 4.66667`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 10, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "idx", index: 2 }],
              caption: "slot 2 written · count is now 3",
            },
            { kind: "calc", label: "total += val", left: "11", op: "+", right: "3", result: "14" },
            { kind: "calc", label: "average = total / count", left: "14", op: "/", right: "3", result: "4.66667" },
          ],
        },
        {
          title: "idx wraps: (2 + 1) % 3 = 0",
          body:
            "After writing, `idx = (idx + 1) % size`. With `idx = 2`: `(2 + 1) % 3 = 0`.\n\nSo the next write lands on slot 0 - which still holds the oldest value, 1. That is the whole trick: the slot being overwritten is exactly the value that must leave.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 10, 3],
              states: { 0: "compare", 1: "visited", 2: "visited" },
              pointers: [{ name: "idx", index: 0, tone: "mint" }],
              caption: "idx points at the oldest value",
            },
            { kind: "calc", left: "2 + 1", op: "%", right: "3", result: "0" },
          ],
        },
        {
          title: "next(5): 3 == 3 → evict",
          body:
            "Now `count == size` is true, so the oldest value is subtracted first: `total -= buf[idx]` with `idx = 0`, i.e. `buf[0] = 1`.\n\nNo shifting and no extra memory - one slot is simply reused.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 10, 3],
              states: { 0: "compare", 1: "visited", 2: "visited" },
              pointers: [{ name: "idx", index: 0 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "evict buf[0] = 1",
            },
          ],
        },
        {
          title: "total = 14 − 1 = 13",
          body: "Subtract the evicted value: `14 − 1 = 13`. Only now can 5 be written.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 10, 3],
              states: { 0: "out", 1: "visited", 2: "visited" },
              pointers: [{ name: "idx", index: 0 }],
            },
            { kind: "calc", label: "total -= buf[idx]", left: "14", op: "−", right: "1", result: "13" },
            { kind: "vars", items: [{ name: "total", value: "13", state: "new" }] },
          ],
        },
        {
          title: "write 5 → total 18 → 18 / 3 = 6.0",
          body:
            "Overwrite slot 0 with 5: `total = 13 + 5 = 18`, `idx` becomes 1, and `count` stays 3.\n\nAverage: `18 / 3 = 6.0`. The buffer `[5, 10, 3]` is not in arrival order, but the average does not care about order.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [5, 10, 3],
              states: { 0: "found", 1: "visited", 2: "visited" },
              pointers: [{ name: "idx", index: 1 }],
              caption: "slot 0 reused for 5 · next idx = 1",
            },
            { kind: "calc", label: "total += val", left: "13", op: "+", right: "5", result: "18" },
            { kind: "calc", label: "average = total / count", left: "18", op: "/", right: "3", result: "6.0" },
            { kind: "answer", label: "this call returns", value: "6.0", sub: "full trace: [1.0, 5.5, 4.66667, 6.0]" },
          ],
        },
      ],
    },
  ],
};
