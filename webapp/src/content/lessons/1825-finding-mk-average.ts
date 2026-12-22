import type { Lesson } from "../../lib/types";

export const findingMkAverage: Lesson = {
  question: 1825,
  statement:
    "Design a class `MKAverage` that keeps the last `m` integers of a stream: `addElement(num)` appends a number and `calculateMKAverage()` returns the average of those `m` numbers after removing the `k` smallest and the `k` largest, rounded down - or `-1` while fewer than `m` numbers have arrived.",
  example: {
    input:
      'operations = ["MKAverage","addElement","addElement","calculateMKAverage","addElement","calculateMKAverage","addElement","addElement","addElement","calculateMKAverage"], args = [[3,1],[3],[1],[],[10],[],[5],[5],[5],[]]',
    output: "[null, null, null, -1, null, 3, null, null, null, 5]",
    explanation:
      "With m = 3 and k = 1: after [3, 1, 10] the middle element is 3; after the last three 5s the window is [5, 5, 5] and the middle element is 5. Before m numbers arrive the answer is -1.",
  },
  tags: ["Design", "Queue", "Sorting", "Heap (Priority Queue)", "Ordered Set", "Data Stream"],
  approaches: [
    {
      id: "sort-on-demand",
      name: "Sort on demand",
      tagline: "Keep the last m numbers in a deque and re-sort them every time the average is asked for.",
      time: "O(m log m) per calculate",
      space: "O(m)",
      pseudocode: [
        "window = empty deque",
        "",
        "add_element(num):",
        "    window.append(num)",
        "    if len(window) > m: window.popleft()",
        "",
        "calculate_mk_average():",
        "    if len(window) < m: return -1",
        "    ordered = sorted(window)",
        "    middle = ordered[k : m-k]",
        "    return sum(middle) // len(middle)",
      ],
      code: `from collections import deque

class MKAverage:
    def __init__(self, m, k):
        self.m, self.k = m, k
        self.window = deque()

    def addElement(self, num):
        self.window.append(num)
        if len(self.window) > self.m:
            self.window.popleft()

    def calculateMKAverage(self):
        if len(self.window) < self.m:
            return -1
        ordered = sorted(self.window)
        middle = ordered[self.k:self.m - self.k]
        return sum(middle) // len(middle)`,
      steps: [
        {
          title: "MKAverage(3, 1) sets the rules",
          body:
            "`m = 3` means only the three most recent numbers matter; `k = 1` means one value is stripped from each end before averaging.\n\nThe window starts as an empty deque - nothing has arrived yet.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "k", value: "1" },
                { name: "window", value: "empty deque" },
              ],
            },
          ],
        },
        {
          title: "Add 3 and 1",
          body:
            "Appending is the whole add: the window becomes `[3, 1]`.\n\nIt holds fewer than `m` values, so the size check does nothing yet.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 1],
              states: { 1: "active" },
              caption: "newest on the right",
            },
            { kind: "vars", items: [{ name: "len(window)", value: "2" }] },
          ],
        },
        {
          title: "Calculate too early → -1",
          body:
            "Only two numbers are in the window, but the average needs all `m = 3`. The guard returns `-1` immediately.\n\nNo sorting happens - there is nothing trustworthy to average yet.",
          pseudoLine: 8,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "The guard",
            text: "This early return is exactly what the -1 entries in the output array represent.",
          },
          visual: [
            { kind: "array", label: "window", values: [3, 1], states: { 0: "muted", 1: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "len(window)", value: "2" },
                { name: "m", value: "3" },
                { name: "result", value: "-1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Add 10 - window is full",
          body:
            "`[3, 1, 10]` now has exactly three elements, so `len(window) > m` is false and nothing is evicted.\n\nFrom now on every add pushes one number out.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 1, 10],
              states: { 2: "active" },
            },
            { kind: "vars", items: [{ name: "len(window)", value: "3 = m" }] },
          ],
        },
        {
          title: "Sort a copy of the window",
          body:
            "`sorted(window)` returns `[1, 3, 10]` - the window itself keeps arrival order.\n\nSorting is the expensive part, and this approach repeats it on every single query.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [1, 3, 10],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            { kind: "array", label: "window (unchanged)", values: [3, 1, 10], states: { 0: "muted", 1: "muted", 2: "muted" } },
          ],
        },
        {
          title: "Slice off the k ends",
          body:
            "`ordered[k : m-k]` is `ordered[1:2]`, so the smallest value 1 and the largest 10 are discarded and only `[3]` survives.\n\nThe highlighted range is the “middle” that the MK average averages.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [1, 3, 10],
              states: { 0: "out", 1: "found", 2: "out" },
              window: { from: 1, to: 1 },
            },
            { kind: "vars", items: [{ name: "middle", value: "[3]" }] },
          ],
        },
        {
          title: "Average: 3 ÷ 1 = 3",
          body:
            "`sum(middle) // len(middle)` is `3 // 1 = 3`.\n\nFloor division gives the rounded-down answer the problem asks for.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              label: "sum(middle) // len(middle)",
              left: "3",
              op: "÷",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "MK average = 3",
            },
          ],
        },
        {
          title: "Add 5 - 3 expires",
          body:
            "The window is full, so append 5 and immediately pop the oldest value 3: `[1, 10, 5]`.\n\nThe dimmed cell is gone; the highlighted range is the new window.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 1, 10, 5],
              states: { 0: "out", 3: "active" },
              window: { from: 1, to: 3 },
              caption: "3 expired · window = [1, 10, 5]",
            },
          ],
        },
        {
          title: "Two more 5s roll the window",
          body:
            "Each add evicts the oldest and keeps the newest: `[1, 10, 5]` → `[10, 5, 5]` → `[5, 5, 5]`.\n\nAfter the last add the window is three equal values.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [5, 5, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
          ],
        },
        {
          title: "Sort the final window",
          body:
            "`sorted([5, 5, 5])` is, of course, `[5, 5, 5]`.\n\nEverything is already ordered - but the code still had to do the work to find out.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [5, 5, 5],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "Strip one 5 from each end and average the single remaining 5: `5 // 1 = 5`.\n\nThe full output is `[null, null, null, -1, null, 3, null, null, null, 5]` - correct, but every query paid O(m log m) to sort.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [5, 5, 5],
              states: { 0: "out", 1: "found", 2: "out" },
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "5", op: "÷", right: "1", result: "5", verdict: "match", verdictText: "middle of [5, 5, 5]" },
            { kind: "answer", label: "calculateMKAverage() returns", value: "5", sub: "after the window became [5, 5, 5]" },
          ],
        },
      ],
    },
    {
      id: "sorted-window",
      name: "Keep the window sorted",
      tagline: "Maintain one SortedList beside the deque so the middle is a slice away - no re-sorting per query.",
      time: "O(log m) per add, O(m) per calculate",
      space: "O(m)",
      pseudocode: [
        "window = deque() ; ordered = SortedList()",
        "",
        "add_element(num):",
        "    if window is full:",
        "        ordered.remove(window.popleft())",
        "    window.append(num)",
        "    ordered.add(num)",
        "",
        "calculate_mk_average():",
        "    if len(ordered) < m: return -1",
        "    middle = ordered[k : m-k]",
        "    return sum(middle) // (m - 2k)",
      ],
      code: `from collections import deque
from sortedcontainers import SortedList

class MKAverage:
    def __init__(self, m, k):
        self.m, self.k = m, k
        self.window, self.ordered = deque(), SortedList()

    def addElement(self, num):
        if len(self.window) == self.m:
            self.ordered.remove(self.window.popleft())
        self.window.append(num)
        self.ordered.add(num)

    def calculateMKAverage(self):
        if len(self.ordered) < self.m:
            return -1
        middle = self.ordered[self.k:self.m - self.k]
        return sum(middle) // (self.m - 2 * self.k)`,
      steps: [
        {
          title: "One deque, one sorted list",
          body:
            "`window` keeps arrival order so the oldest value can be evicted; `ordered` keeps the same values sorted so the middle is one slice away.\n\nBoth start empty.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "k", value: "1" },
                { name: "window", value: "deque()" },
                { name: "ordered", value: "SortedList()" },
              ],
            },
          ],
        },
        {
          title: "Add 3, then 1",
          body:
            "Every add goes into both structures. `ordered` inserts in sorted position: 3, then 1 lands before it → `[1, 3]`.\n\nThe window still shows arrival order `[3, 1]`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "window", values: [3, 1], states: { 1: "active" } },
            {
              kind: "array",
              label: "ordered",
              values: [1, 3],
              states: { 0: "active" },
              caption: "always sorted",
            },
          ],
        },
        {
          title: "Fewer than m → -1",
          body:
            "`len(ordered) = 2 < 3`, so the method returns `-1` without touching the sorted data.\n\nSame guard as before - but the data is already prepared for a cheap query.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(ordered)", value: "2" },
                { name: "m", value: "3" },
                { name: "result", value: "-1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Add 10 → ordered [1, 3, 10]",
          body:
            "`SortedList.add` binary-searches the position and inserts there: 10 goes last.\n\nThe window is `[3, 1, 10]` and now full.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "ordered", values: [1, 3, 10], states: { 2: "active" } },
            { kind: "array", label: "window", values: [3, 1, 10], states: { 2: "active" } },
          ],
        },
        {
          title: "The middle is already a slice",
          body:
            "`ordered[k : m-k]` is `ordered[1:2]` → `[3]`. No sort call at all: the list has been ordered all along.\n\nThe ends are dimmed exactly like in the previous approach.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [1, 3, 10],
              states: { 0: "out", 1: "found", 2: "out" },
              window: { from: 1, to: 1 },
            },
            { kind: "vars", items: [{ name: "middle", value: "[3]" }] },
          ],
        },
        {
          title: "Average: 3 // 1 = 3",
          body:
            "Same arithmetic, on data that was ready in advance: `sum([3]) // (3 - 2) = 3`.\n\nThe query is O(m) only because of the slice sum - the ordering work already happened at insert time.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "3", op: "÷", right: "1", result: "3", verdict: "match", verdictText: "MK average = 3" },
          ],
        },
        {
          title: "Add 5 → evict 3",
          body:
            "The window is full, so the oldest value 3 leaves the deque and `ordered.remove(3)` deletes it from the sorted list: `[1, 10]`.\n\nRemoval is O(log m): binary search for 3, then close the gap.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [1, 3, 10],
              states: { 1: "out" },
              caption: "remove 3 → [1, 10]",
            },
            { kind: "vars", items: [{ name: "evicted", value: "3" }] },
          ],
        },
        {
          title: "Insert 5 in sorted position",
          body:
            "Binary search puts 5 between 1 and 10: `ordered = [1, 5, 10]`, while the window becomes `[1, 10, 5]`.\n\nNotice the window order and the sorted order have nothing to do with each other.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "ordered", values: [1, 5, 10], states: { 1: "found" } },
            { kind: "array", label: "window", values: [1, 10, 5], states: { 2: "active" } },
          ],
        },
        {
          title: "Two more 5s → ordered [5, 5, 5]",
          body:
            "Each add evicts the oldest and inserts the new 5: `[5, 10]` → `[5, 5, 10]` → `[5, 5, 5]`.\n\nThe window ends as `[5, 5, 5]`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "ordered", values: [5, 5, 5], states: { 2: "active" } },
            { kind: "array", label: "window", values: [5, 5, 5] },
          ],
        },
        {
          title: "Return 5",
          body:
            "Slice `ordered[1:2]` → `[5]`, average → `5`.\n\nCompared with approach 1, sorting is gone from the query - but slicing and summing the middle is still O(m) per call.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [5, 5, 5],
              states: { 0: "out", 1: "found", 2: "out" },
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "5", op: "÷", right: "1", result: "5", verdict: "match", verdictText: "middle of [5, 5, 5]" },
            { kind: "answer", label: "calculateMKAverage() returns", value: "5", sub: "same answer, no re-sort" },
          ],
        },
      ],
    },
    {
      id: "three-sorted-buckets",
      name: "Three sorted buckets",
      tagline: "Split the window into the k smallest, the middle and the k largest, and keep the middle sum ready.",
      time: "O(log m) per add, O(1) per calculate",
      space: "O(m)",
      pseudocode: [
        "lo, mid, hi = sorted buckets ; mid_sum = 0",
        "",
        "add_element(num):",
        "    if q is full: remove q.popleft() from its bucket",
        "    q.append(num) ; insert num into the right bucket",
        "    rebalance()",
        "",
        "rebalance(): while sizes are off, move values between lo / mid / hi",
        "",
        "calculate_mk_average():",
        "    if len(q) < m: return -1",
        "    return mid_sum // len(mid)",
      ],
      code: `from collections import deque
from sortedcontainers import SortedList

class MKAverage:
    def __init__(self, m, k):
        self.m, self.k = m, k
        self.q = deque()
        self.lo, self.mid, self.hi = SortedList(), SortedList(), SortedList()
        self.mid_sum = 0

    def addElement(self, num):
        if len(self.q) == self.m:
            self._remove(self.q.popleft())
        self.q.append(num)
        self._insert(num)
        self._balance()

    def _remove(self, num):
        for part in (self.lo, self.mid, self.hi):
            if num in part:
                part.remove(num)
                if part is self.mid:
                    self.mid_sum -= num
                return

    def _insert(self, num):
        if self.lo and num <= self.lo[-1]:
            self.lo.add(num)
        elif self.hi and num >= self.hi[0]:
            self.hi.add(num)
        else:
            self.mid.add(num)
            self.mid_sum += num

    def _balance(self):
        if len(self.q) < self.m:
            return
        while len(self.lo) > self.k:
            v = self.lo.pop(); self.mid.add(v); self.mid_sum += v
        while len(self.hi) > self.k:
            v = self.hi.pop(0); self.mid.add(v); self.mid_sum += v
        while len(self.lo) < self.k:
            v = self.mid.pop(0); self.lo.add(v); self.mid_sum -= v
        while len(self.hi) < self.k:
            v = self.mid.pop(); self.hi.add(v); self.mid_sum -= v

    def calculateMKAverage(self):
        if len(self.q) < self.m:
            return -1
        return self.mid_sum // len(self.mid)`,
      steps: [
        {
          title: "Three sorted buckets",
          body:
            "Split the window into `lo` (the k smallest), `hi` (the k largest) and `mid` (everything between). `mid_sum` tracks the middle sum so the query becomes one division.\n\nAll three buckets and the sum start empty.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "k", value: "1" },
                { name: "mid_sum", value: "0" },
                { name: "q", value: "empty" },
              ],
            },
          ],
        },
        {
          title: "Warm-up: add 3 and 1",
          body:
            "Until `m` numbers have arrived, `_balance` returns early - there is no meaningful middle yet. Values are inserted by value, so 1 goes before 3 in `lo`.\n\nThe buckets may be lopsided during warm-up; that is fine.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "lo",
              values: [1, 3],
              states: { 1: "active" },
              caption: "not balanced yet - the window is not full",
            },
            { kind: "vars", items: [{ name: "q", value: "[3, 1]" }, { name: "mid_sum", value: "0" }] },
          ],
        },
        {
          title: "Add 10 → first rebalance",
          body:
            "10 is larger than everything, so it enters `mid` (hi is empty). The window is now full, so `_balance` runs: lo's max 3 moves to mid, then mid's max 10 moves to hi.\n\nResult: `lo = [1]`, `mid = [3]`, `hi = [10]`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "array", label: "lo · k smallest", values: [1] },
            { kind: "array", label: "mid · to average", values: [3], states: { 0: "found" } },
            { kind: "array", label: "hi · k largest", values: [10] },
            { kind: "vars", items: [{ name: "mid_sum", value: "3" }] },
          ],
        },
        {
          title: "Query: mid_sum // len(mid)",
          body:
            "`3 // 1 = 3`. No sorting, no slicing - both numbers are already maintained.\n\nThat is the whole point of the buckets: the work happens on insert and evict, O(log m) each.",
          pseudoLine: 12,
          codeLine: 50,
          visual: [
            { kind: "calc", left: "3", op: "÷", right: "1", result: "3", verdict: "match", verdictText: "mid_sum // len(mid)" },
            { kind: "vars", items: [{ name: "mid_sum", value: "3" }, { name: "len(mid)", value: "1" }] },
          ],
        },
        {
          title: "Add 5 → evict 3 from mid",
          body:
            "The window is full, so the oldest value 3 is removed from whichever bucket holds it - here `mid` - and `mid_sum` drops to 0.\n\nThe middle bucket is now empty until the new value is placed.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "array", label: "lo", values: [1] },
            { kind: "array", label: "hi", values: [10] },
            { kind: "vars", items: [{ name: "evicted", value: "3", state: "muted" }, { name: "mid", value: "empty" }, { name: "mid_sum", value: "0" }] },
          ],
        },
        {
          title: "Insert 5 into mid",
          body:
            "5 is bigger than `lo`'s max (1) and smaller than `hi`'s min (10), so it belongs in `mid`: `mid = [5]` and `mid_sum = 5`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            { kind: "array", label: "lo", values: [1] },
            { kind: "array", label: "mid", values: [5], states: { 0: "found" } },
            { kind: "array", label: "hi", values: [10] },
            { kind: "vars", items: [{ name: "mid_sum", value: "5" }] },
          ],
        },
        {
          title: "Add 5 → evict 1 from lo",
          body:
            "The oldest value is now 1, and it sits in `lo`. Removing it leaves `lo` empty.\n\nThe new 5 is smaller than `hi`'s min (10), so it lands in `mid`: `mid = [5, 5]` and `mid_sum = 10`. The next step rebalances.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "array", label: "lo", values: [1], states: { 0: "out" }, caption: "1 removed · lo is now empty" },
            { kind: "array", label: "mid", values: [5, 5], caption: "after inserting the new 5" },
            { kind: "array", label: "hi", values: [10] },
            { kind: "vars", items: [{ name: "q", value: "[1, 10, 5]" }, { name: "mid_sum", value: "10", state: "active" }] },
          ],
        },
        {
          title: "Rebalance: mid → lo",
          body:
            "After inserting the second 5, `mid = [5, 5]`. `_balance` sees `lo` is empty and moves the smallest middle value into it.\n\nFinal state: `lo = [5]`, `mid = [5]`, `hi = [10]`, `mid_sum = 5`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "array", label: "lo", values: [5], states: { 0: "found" } },
            { kind: "array", label: "mid", values: [5] },
            { kind: "array", label: "hi", values: [10] },
            { kind: "vars", items: [{ name: "mid_sum", value: "5" }] },
          ],
        },
        {
          title: "Add the last 5 → buckets settle",
          body:
            "10 is evicted from `hi`, the last 5 is inserted, and `_balance` shifts one value from `lo` to `mid` and one from `mid` to `hi`.\n\nEvery bucket ends with exactly `[5]`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "array", label: "lo", values: [5] },
            { kind: "array", label: "mid", values: [5], states: { 0: "found" } },
            { kind: "array", label: "hi", values: [5] },
            { kind: "vars", items: [{ name: "mid_sum", value: "5" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "`mid_sum // len(mid)` = `5 // 1 = 5`.\n\nEach addElement touched only O(log m) bucket entries, and the query is O(1) - the optimal split.",
          pseudoLine: 12,
          codeLine: 50,
          visual: [
            { kind: "calc", left: "5", op: "÷", right: "1", result: "5", verdict: "match", verdictText: "mid_sum // len(mid)" },
            { kind: "answer", label: "calculateMKAverage() returns", value: "5", sub: "O(log m) per add · O(1) per query" },
          ],
        },
      ],
    },
  ],
};
