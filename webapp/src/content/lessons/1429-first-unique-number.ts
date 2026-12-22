import type { Lesson } from "../../lib/types";

export const firstUniqueNumber: Lesson = {
  question: 1429,
  statement:
    "You have a queue of integers and need to retrieve the first unique integer in it. Design a `FirstUnique` class: `FirstUnique(nums)` initializes the queue, `showFirstUnique()` returns the value of the first unique integer (or `-1` if none exists), and `add(value)` inserts a value into the queue.",
  example: {
    input:
      '["FirstUnique", "showFirstUnique", "add", "showFirstUnique", "add", "showFirstUnique", "add", "showFirstUnique"] with [[[2, 3, 5]], [], [5], [], [2], [], [3], []]',
    output: "[null, 2, null, 2, null, 3, null, -1]",
    explanation:
      "After add(5) the queue is [2,3,5,5] and 2 is still the first unique. After add(2), 2 is repeated, so the answer becomes 3. After add(3), every value appears twice and the answer is -1.",
  },
  tags: ["Array", "Hash Table", "Design", "Queue", "Data Stream"],
  approaches: [
    {
      id: "rescan",
      name: "Rescan the queue",
      tagline: "Keep the plain queue and recount every value each time the first unique is asked for.",
      time: "O(n) per showFirstUnique",
      space: "O(n)",
      pseudocode: [
        "init(nums): queue = list(nums)",
        "add(value): queue.append(value)",
        "showFirstUnique():",
        "    counts = {}",
        "    for x in queue: counts[x] += 1",
        "    for x in queue:",
        "        if counts[x] == 1: return x",
        "    return -1",
      ],
      code: `class FirstUnique:
    def __init__(self, nums):
        self.queue = list(nums)

    def add(self, value):
        self.queue.append(value)

    def showFirstUnique(self):
        counts = {}
        for x in self.queue:
            counts[x] = counts.get(x, 0) + 1
        for x in self.queue:
            if counts[x] == 1:
                return x
        return -1`,
      steps: [
        {
          title: "Queue starts as [2, 3, 5]",
          body:
            "`FirstUnique([2, 3, 5])` just copies the numbers into a plain list - no analysis yet. The first `showFirstUnique()` call now has to figure out which value is unique.\n\nIt starts by preparing an empty count map.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "filled during showFirstUnique" },
            { kind: "vars", items: [{ name: "call", value: "showFirstUnique()" }] },
          ],
        },
        {
          title: "Count every value",
          body:
            "One pass over the queue tallies occurrences: 2, 3 and 5 each appear once → `{2: 1, 3: 1, 5: 1}`.\n\nThis pass is repeated from scratch on every single call - that is the cost of the naive design.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "5", value: "1" },
              ],
            },
          ],
        },
        {
          title: "First count 1 → return 2",
          body:
            "The second pass walks the queue in order and returns the first value whose count is 1. 2 qualifies immediately, so the answer is 2.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5],
              states: { 0: "found" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "1", state: "muted" },
                { key: "5", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "2" }] },
          ],
        },
        {
          title: "add(5): append only",
          body:
            "`add` does the bare minimum: append to the list. The queue becomes `[2, 3, 5, 5]`.\n\nNote what it does **not** do: touch the counts. They are stale now and will be rebuilt on the next `showFirstUnique()`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5, 5],
              states: { 3: "active" },
            },
            {
              kind: "hash",
              label: "counts (stale)",
              entries: [
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "1", state: "muted" },
                { key: "5", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "counts", value: "not updated by add", state: "muted" }] },
          ],
        },
        {
          title: "Recount: 5 appears twice",
          body:
            "On the next show, the tally restarts: `{2: 1, 3: 1, 5: 2}`. 5 now appears twice, so it is no longer unique.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "5", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return 2 again",
          body:
            "Scanning from the front, 2 has count 1 → return 2. The duplicate 5s never matter because they sit behind 2.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5, 5],
              states: { 0: "found" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "1", state: "muted" },
                { key: "5", value: "2", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "2" }] },
          ],
        },
        {
          title: "add(2): queue [2, 3, 5, 5, 2]",
          body:
            "Append 2. It now appears twice - at index 0 and index 4 - but the counts only learn that on the next recount.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5, 5, 2],
              states: { 4: "active" },
            },
            {
              kind: "hash",
              label: "counts (stale)",
              entries: [
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "1", state: "muted" },
                { key: "5", value: "2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Recount: 2 → 2",
          body: "Fresh tally: `{2: 2, 3: 1, 5: 2}`. The count of 2 went from 1 to 2.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5, 5, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "2", value: "2", state: "active" },
                { key: "3", value: "1" },
                { key: "5", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Skip 2, return 3",
          body:
            "The scan checks the front first: `counts[2] = 2`, not 1 → skip. Next is 3 with count 1 → return 3.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5, 5, 2],
              states: { 0: "muted", 1: "found" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "2", value: "2", state: "muted" },
                { key: "3", value: "1", state: "found" },
                { key: "5", value: "2", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "counts[2]", value: "2 ≠ 1 → skip" },
                { name: "counts[3]", value: "1 → return 3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "add(3), then show → -1",
          body:
            "Append 3 - it now appears twice. The next show recounts `{2: 2, 3: 2, 5: 2}`: every count is 2, the scan finds nothing, and the method returns -1.\n\nEvery show paid a full O(n) recount, even when nothing had changed.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5, 5, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "2", value: "2", state: "muted" },
                { key: "3", value: "2", state: "muted" },
                { key: "5", value: "2", state: "muted" },
              ],
            },
            { kind: "answer", label: "returns", value: "-1", sub: "no unique value left" },
          ],
        },
      ],
    },
    {
      id: "count-lazy-queue",
      name: "Counts + lazy queue",
      tagline: "Count each value once on add, then pop duplicated fronts on demand.",
      time: "O(1) amortized per call",
      space: "O(n)",
      pseudocode: [
        "init(nums):",
        "    count, queue = {}, deque()",
        "    for x in nums: add(x)",
        "add(value):",
        "    queue.append(value)",
        "    count[value] += 1",
        "showFirstUnique():",
        "    while queue and count[queue[0]] > 1:",
        "        queue.popleft()",
        "    return queue[0] if queue else -1",
      ],
      code: `from collections import deque

class FirstUnique:
    def __init__(self, nums):
        self.count = {}
        self.queue = deque()
        for x in nums:
            self.add(x)

    def add(self, value):
        self.queue.append(value)
        self.count[value] = self.count.get(value, 0) + 1

    def showFirstUnique(self):
        while self.queue and self.count[self.queue[0]] > 1:
            self.queue.popleft()
        return self.queue[0] if self.queue else -1`,
      steps: [
        {
          title: "Init: counts and a deque",
          body:
            "The constructor keeps a `count` dict and a `deque` holding every value in arrival order. It feeds `[2, 3, 5]` through `add`, so after construction `count = {2: 1, 3: 1, 5: 1}` and `queue = [2, 3, 5]`.\n\nUnlike the rescan version, the counts are maintained once and stay valid forever.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "array", label: "queue", values: [2, 3, 5] },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "5", value: "1" },
              ],
            },
          ],
        },
        {
          title: "show: front 2 is unique → 2",
          body:
            "The while condition is checked for the front of the queue: `queue[0] = 2` and `count[2] = 1`. Since `1 > 1` is false, the loop body is skipped entirely, and the queue is unchanged.\n\nReturn the front: 2.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "1", state: "active" },
                { key: "3", value: "1", state: "muted" },
                { key: "5", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "queue[0]", value: "2" },
                { name: "count[2] > 1", value: "False" },
                { name: "returns", value: "2" },
              ],
            },
          ],
        },
        {
          title: "add(5): count 5 → 2",
          body:
            "Appending 5 makes the queue `[2, 3, 5, 5]` and bumps `count[5]` from 1 to 2. That increment is the only bookkeeping - no cleanup happens yet.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5, 5],
              states: { 2: "compare", 3: "active" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "5", value: "2", state: "active" },
              ],
            },
            { kind: "calc", label: "count[5] += 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "show: front is still 2",
          body:
            "Check the front again: `count[2] = 1`, so `1 > 1` is false and the loop does not run. Return 2 - the duplicated 5s sit behind it and are simply ignored.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5, 5],
              states: { 0: "active", 3: "muted" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "1", state: "active" },
                { key: "3", value: "1" },
                { key: "5", value: "2", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "2" }] },
          ],
        },
        {
          title: "add(2): count 2 → 2",
          body:
            "Append 2: the queue becomes `[2, 3, 5, 5, 2]` and `count[2]` becomes 2. Now the front itself is duplicated.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5, 5, 2],
              states: { 0: "compare", 4: "active" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "active" },
                { key: "3", value: "1" },
                { key: "5", value: "2" },
              ],
            },
            { kind: "calc", label: "count[2] += 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "show: front 2 is duplicated",
          body:
            "This time the condition is true: `queue[0] = 2` has `count[2] = 2`, and `2 > 1`. The front can never be the answer, so it is about to be dropped.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 3, 5, 5, 2],
              states: { 0: "compare" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "active" },
                { key: "3", value: "1" },
                { key: "5", value: "2" },
              ],
            },
            { kind: "calc", label: "count[queue[0]] > 1", left: "2", op: ">", right: "1", result: "True" },
          ],
        },
        {
          title: "Pop 2 → front 3 → return 3",
          body:
            "`popleft()` removes 2, so the queue is `[3, 5, 5, 2]`. The loop re-checks: `count[3] = 1`, so it stops and the front - 3 - is returned.\n\nThe removed 2 was not special-cased anywhere; it was simply the first duplicated value in line.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [3, 5, 5, 2],
              states: { 0: "found" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "muted" },
                { key: "3", value: "1", state: "found" },
                { key: "5", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "3" }] },
          ],
        },
        {
          title: "add(3): count 3 → 2",
          body:
            "Append 3 - queue `[3, 5, 5, 2, 3]` - and `count[3]` becomes 2. Every value in the queue now has count 2.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [3, 5, 5, 2, 3],
              states: { 0: "compare", 4: "active" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2" },
                { key: "3", value: "2", state: "active" },
                { key: "5", value: "2" },
              ],
            },
            { kind: "calc", label: "count[3] += 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "show: pop five duplicated fronts",
          body:
            "The loop runs five times: front 3 (count 2) → pop; 5 → pop; 5 → pop; 2 → pop; 3 → pop. Each value is discarded at most once in its lifetime, which is why the total work stays O(1) amortized.\n\nEvery front had count 2, so nothing was ever returned.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "queue (each front popped in turn)",
              values: [3, 5, 5, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "muted" },
                { key: "3", value: "2", state: "muted" },
                { key: "5", value: "2", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "popped", value: "3, 5, 5, 2, 3" }] },
          ],
        },
        {
          title: "Queue empty → return -1",
          body:
            "The while stops because the queue is empty, and `queue[0] if queue else -1` yields -1.\n\nThe full return sequence for the example is `[null, 2, null, 2, null, 3, null, -1]`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "returns", value: "-1", sub: "queue is empty" },
          ],
        },
      ],
    },
    {
      id: "ordered-unique-set",
      name: "Counts + ordered set",
      tagline: "Keep only the currently unique values in insertion order - the answer is always the first one.",
      time: "O(1) per call",
      space: "O(n)",
      pseudocode: [
        "init(nums):",
        "    count, unique = {}, {}",
        "    for x in nums: add(x)",
        "add(value):",
        "    count[value] += 1",
        "    if count[value] == 1:",
        "        unique[value] = True",
        "    else:",
        "        unique.pop(value, None)",
        "showFirstUnique():",
        "    return next(iter(unique), -1)",
      ],
      code: `class FirstUnique:
    def __init__(self, nums):
        self.count = {}
        self.unique = {}      # insertion-ordered set of values seen once
        for x in nums:
            self.add(x)

    def add(self, value):
        self.count[value] = self.count.get(value, 0) + 1
        if self.count[value] == 1:
            self.unique[value] = True
        else:
            self.unique.pop(value, None)

    def showFirstUnique(self):
        return next(iter(self.unique), -1)`,
      steps: [
        {
          title: "Init: 2, 3, 5 are unique",
          body:
            "`unique` is a dict used as an insertion-ordered set: it holds exactly the values that currently appear once, in the order they were first seen. During construction each of 2, 3, 5 gets count 1, so all three are inserted.\n\nAfter init: `count = {2: 1, 3: 1, 5: 1}` and `unique = [2, 3, 5]` (its keys, in order).",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "unique (insertion order)",
              values: [2, 3, 5],
              caption: "keys of the ordered set",
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "5", value: "1" },
              ],
            },
          ],
        },
        {
          title: "show: first key is 2",
          body:
            "`next(iter(unique))` reads the first key of the ordered set - 2 - so the default -1 is not needed. Return 2.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "unique (insertion order)",
              values: [2, 3, 5],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "returns", value: "2" }] },
          ],
        },
        {
          title: "add(5): count 1 → 2",
          body:
            "Increment first: `count[5]` becomes 2. The branch condition `count[5] == 1` is therefore false - 5 is no longer unique.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "unique (insertion order)",
              values: [2, 3, 5],
              states: { 2: "compare" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "5", value: "2", state: "active" },
              ],
            },
            { kind: "calc", label: "count[5] += 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Remove 5 from unique",
          body:
            "The else branch runs `unique.pop(5)`, deleting the key in O(1). The ordered set is now `[2, 3]`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "unique (insertion order)",
              values: [2, 3],
              states: { 0: "muted", 1: "muted" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "5", value: "2", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "popped", value: "5", state: "found" }] },
          ],
        },
        {
          title: "show: return 2",
          body: "The first key of the ordered set is still 2.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "unique (insertion order)",
              values: [2, 3],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "returns", value: "2" }] },
          ],
        },
        {
          title: "add(2): count 1 → 2",
          body: "`count[2]` becomes 2, so the branch condition fails for 2 as well.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "unique (insertion order)",
              values: [2, 3],
              states: { 0: "compare" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "active" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "calc", label: "count[2] += 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Remove 2 → unique [3]",
          body: "`unique.pop(2)` leaves only 3 in the ordered set.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "unique (insertion order)",
              values: [3],
              states: { 0: "muted" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "muted" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "popped", value: "2", state: "found" }] },
          ],
        },
        {
          title: "show: return 3",
          body: "The first key is now 3.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "unique (insertion order)",
              values: [3],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "returns", value: "3" }] },
          ],
        },
        {
          title: "add(3): the set becomes empty",
          body:
            "`count[3]` becomes 2, so `unique.pop(3)` removes the last key. `unique` is now empty.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "unique (insertion order)",
              values: [3],
              states: { 0: "out" },
              caption: "3 is popped - the set is now empty",
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "muted" },
                { key: "3", value: "2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "show: nothing left → -1",
          body:
            "`iter(unique)` is exhausted immediately, so the default -1 is returned. The full sequence: `[null, 2, null, 2, null, 3, null, -1]`.\n\nEvery operation was O(1) - no scans, no lazy cleanup.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "returns", value: "-1", sub: "full sequence [null, 2, null, 2, null, 3, null, -1]" },
          ],
        },
      ],
    },
  ],
};
