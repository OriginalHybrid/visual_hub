import type { Lesson } from "../../lib/types";

export const designPhoneDirectory: Lesson = {
  question: 379,
  statement:
    "Design a Phone Directory that hands out numbers from `0` to `maxNumbers - 1`. `get()` returns an available number (or `-1` when none are left), `check(number)` reports whether a number is available, and `release(number)` recycles a number that was handed out.",
  example: {
    input:
      '["PhoneDirectory", "get", "get", "check", "get", "check", "release", "check"]\n[[3], [], [], [2], [], [2], [2], [2]]',
    output: "[null, 0, 1, true, 2, false, null, true]",
    explanation:
      "The directory starts with 0, 1 and 2 free. The first two gets hand out 0 and 1, so check(2) is true. The third get takes 2, so check(2) turns false - until release(2) makes it available again.",
  },
  tags: ["Design", "Hash Table", "Heap"],
  approaches: [
    {
      id: "set-scan",
      name: "Available set + scan",
      tagline: "Keep a set of free numbers and let get() scan from 0 until it finds one.",
      time: "O(n) get · O(1) check / release",
      space: "O(n)",
      pseudocode: [
        "available = set(0 .. n-1)",
        "get():",
        "    for number in 0 .. n-1:",
        "        if number in available:",
        "            available.remove(number)",
        "            return number",
        "    return -1",
        "check(number):",
        "    return number in available",
        "release(number):",
        "    if 0 <= number < n:",
        "        available.add(number)",
      ],
      code: `class PhoneDirectory:
    def __init__(self, maxNumbers):
        self.n = maxNumbers
        self.available = set(range(maxNumbers))
    def get(self):
        for number in range(self.n):
            if number in self.available:
                self.available.remove(number)
                return number
        return -1
    def check(self, number):
        return number in self.available
    def release(self, number):
        if 0 <= number < self.n:
            self.available.add(number)`,
      steps: [
        {
          title: "Three numbers, all available",
          body:
            "The most literal design: one set holding every number that is still free. `maxNumbers = 3` seeds it with `{0, 1, 2}`.\n\n`get` will scan `0, 1, 2` in order and take the first member, `check` is a membership test, and `release` simply adds a number back.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "available", entries: [
              { key: "0", value: "free" },
              { key: "1", value: "free" },
              { key: "2", value: "free" },
            ] },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "get(): the scan stops at 0",
          body:
            "Before handing anything out, test candidates in order. `number = 0`: is `0 in available`? Yes - the row is highlighted.\n\nThat is the number we are about to take.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "available", entries: [
              { key: "0", value: "free", state: "active" },
              { key: "1", value: "free" },
              { key: "2", value: "free" },
            ] },
            { kind: "vars", items: [
              { name: "scan", value: "0" },
              { name: "0 in available", value: "true" },
            ] },
          ],
        },
        {
          title: "Remove 0, then return it",
          body:
            "The set drops 0 - it is handed out - and `get` returns 0. `available` is now `{1, 2}`.\n\nThe next call restarts the scan at 0, even though 0 can never be free again until it is released.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "available", entries: [
              { key: "1", value: "free" },
              { key: "2", value: "free" },
            ] },
            { kind: "vars", items: [{ name: "returned", value: "0", state: "found" }] },
          ],
        },
        {
          title: "get(): 0 is gone, 1 is next",
          body:
            "The scan starts over: `0 in available` is false, `1 in available` is true. Remove 1 and return it - `available` becomes `{2}`.\n\nNotice the wasted probe at 0: the scan always restarts at the bottom.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "available", entries: [
              { key: "1", value: "free", state: "found" },
              { key: "2", value: "free" },
            ] },
            { kind: "vars", items: [
              { name: "0 in available", value: "false", state: "muted" },
              { name: "1 in available", value: "true" },
              { name: "returned", value: "1", state: "found" },
            ] },
          ],
        },
        {
          title: "check(2): available → true",
          body:
            "Membership is the whole check: `2 in {2}` is true.\n\nNo scan, no state change - `check` only reads.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "available", entries: [{ key: "2", value: "free", state: "found" }] },
            { kind: "vars", items: [{ name: "2 in available", value: "true", state: "found" }] },
          ],
        },
        {
          title: "get(): scan 0, 1, 2 → return 2",
          body:
            "The only free number is 2, so the loop tests 0 (no), 1 (no), 2 (yes) before it can return.\n\nAfter removing 2 the set is empty.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "available", entries: [], emptyHint: "all numbers handed out" },
            { kind: "vars", items: [
              { name: "scan", value: "0 → 1 → 2" },
              { name: "returned", value: "2", state: "found" },
            ] },
          ],
        },
        {
          title: "check(2): now false",
          body:
            "The set is empty, so `2 in available` is false.\n\nSame one-line check, opposite answer - because `get` removed 2 a moment ago.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "available", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "2 in available", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "release(2): guard, then add",
          body:
            "`release` only accepts numbers in range. Compute `0 <= 2 < 3` first - true - so 2 is added back.\n\nAn out-of-range number would be silently ignored.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "vars", items: [{ name: "0 <= 2 < 3", value: "true", state: "active" }] },
            { kind: "hash", label: "available", entries: [{ key: "2", value: "free again", state: "new" }] },
          ],
        },
        {
          title: "check(2) → true again",
          body:
            "2 is back in the set, so the final check returns true.\n\nThe output is `[null, 0, 1, true, 2, false, null, true]` - correct, but every `get` may scan up to n numbers.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "available", entries: [{ key: "2", value: "free", state: "found" }] },
            { kind: "answer", label: "output", value: "[null, 0, 1, true, 2, false, null, true]" },
          ],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Min-heap of free numbers",
      tagline: "Keep free numbers in a heap so the smallest one is always at the root - no scanning.",
      time: "O(log n) get / release · O(1) check",
      space: "O(n)",
      pseudocode: [
        "free = min-heap(0 .. n-1)",
        "used = [False] * n",
        "get():",
        "    if free is empty:",
        "        return -1",
        "    number = heappop(free)      # smallest free number",
        "    used[number] = True",
        "    return number",
        "check(number):",
        "    return 0 <= number < n and not used[number]",
        "release(number):",
        "    if 0 <= number < n and used[number]:",
        "        used[number] = False",
        "        heappush(free, number)",
      ],
      code: `import heapq
class PhoneDirectory:
    def __init__(self, maxNumbers):
        self.n = maxNumbers
        self.used = [False] * maxNumbers
        self.free = list(range(maxNumbers))   # min-heap of free numbers
    def get(self):
        if not self.free:
            return -1
        number = heapq.heappop(self.free)
        self.used[number] = True
        return number
    def check(self, number):
        return 0 <= number < self.n and not self.used[number]
    def release(self, number):
        if 0 <= number < self.n and self.used[number]:
            self.used[number] = False
            heapq.heappush(self.free, number)`,
      steps: [
        {
          title: "A heap of free numbers",
          body:
            "The set version paid for scanning. A min-heap keeps the smallest free number at the root, so `get` can read it in O(1) and remove it in O(log n).\n\n`used` remembers which numbers are out, so `check` stays O(1).",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "free (min-heap)",
              values: [0, 1, 2],
              pointers: [{ name: "min", index: 0 }],
              caption: "root = smallest free number",
            },
            {
              kind: "array",
              label: "used",
              values: ["F", "F", "F"],
              caption: "F = free · T = handed out",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "get(): the root is 0",
          body:
            "Before popping, look at the root: `free[0] = 0` is the smallest free number.\n\n`heappop` will remove it and re-heapify, but the choice was already made by the heap order.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "free", values: [0, 1, 2], states: { 0: "active" }, pointers: [{ name: "min", index: 0 }] },
            { kind: "array", label: "used", values: ["F", "F", "F"] },
            { kind: "vars", items: [{ name: "root", value: "0" }] },
          ],
        },
        {
          title: "Pop 0, mark used, return 0",
          body:
            "The pop leaves `[1, 2]` (still a valid heap) and `used[0]` becomes true. Return 0.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "free", values: [1, 2], pointers: [{ name: "min", index: 0 }] },
            { kind: "array", label: "used", values: ["T", "F", "F"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "returned", value: "0", state: "found" }] },
          ],
        },
        {
          title: "get(): root is 1 now",
          body:
            "0 is out of the heap, so the root is 1. Pop it (`[2]` remains), set `used[1] = true`, and return 1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "free", values: [1, 2], states: { 0: "active" }, pointers: [{ name: "min", index: 0 }] },
            { kind: "array", label: "used", values: ["T", "T", "F"], states: { 1: "found" } },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "check(2): range AND not used",
          body:
            "Two conditions joined by `and`, computed left to right. `0 <= 2 < 3` is true. `used[2]` is false, so `not used[2]` is true.\n\nTrue and true → 2 is available.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "used", values: ["T", "T", "F"], states: { 2: "active" } },
            { kind: "vars", items: [
              { name: "0 <= 2 < 3", value: "true" },
              { name: "used[2]", value: "false" },
              { name: "available", value: "true", state: "found" },
            ] },
          ],
        },
        {
          title: "get(): pop the last one",
          body:
            "The heap holds one number, so the emptiness check passes. Pop 2, mark `used[2] = true`, return 2 - the heap is now empty.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "free", values: [], caption: "empty heap" },
            { kind: "array", label: "used", values: ["T", "T", "T"], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "check(2): used → false",
          body:
            "`0 <= 2 < 3` is still true, but `used[2]` is now true, so `not used[2]` is false. True and false → not available.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "used", values: ["T", "T", "T"], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "available", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "release(2): the guard passes",
          body:
            "Compute the guard before changing anything: `0 <= 2 < 3` is true and `used[2]` is true. Both hold, so the release proceeds and `used[2]` becomes false.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "array", label: "used", values: ["T", "T", "F"], states: { 2: "found" } },
            { kind: "vars", items: [
              { name: "0 <= 2 < 3", value: "true" },
              { name: "used[2]", value: "true" },
              { name: "proceed", value: "true", state: "active" },
            ] },
          ],
        },
        {
          title: "Push 2 back into the heap",
          body:
            "`heappush` puts 2 back - it is the only element, so it becomes the root. The directory has one free number again.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "array", label: "free", values: [2], states: { 0: "active" }, pointers: [{ name: "min", index: 0 }] },
            { kind: "vars", items: [{ name: "heap", value: "[2]" }] },
          ],
        },
        {
          title: "check(2) → true again",
          body:
            "`used[2]` is false again, so the check returns true.\n\nEvery operation is now logarithmic or constant - no scan ever visits the whole range.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "used", values: ["T", "T", "F"], states: { 2: "found" } },
            { kind: "answer", label: "output", value: "[null, 0, 1, true, 2, false, null, true]", sub: "O(log n) get · O(1) check" },
          ],
        },
      ],
    },
    {
      id: "free-list",
      name: "Free list + used flags",
      tagline: "Swap free numbers to the front of one array with a cursor - every operation becomes O(1).",
      time: "O(1) get / check / release",
      space: "O(n)",
      pseudocode: [
        "used = [False] * n",
        "free = list(range(n))      # free[curr:] are available",
        "curr = 0",
        "get():",
        "    if curr == n:",
        "        return -1",
        "    number = free[curr]",
        "    curr += 1",
        "    used[number] = True",
        "    return number",
        "check(number):",
        "    return 0 <= number < n and not used[number]",
        "release(number):",
        "    if not 0 <= number < n or not used[number]:",
        "        return",
        "    used[number] = False",
        "    curr -= 1",
        "    free[curr] = number",
      ],
      code: `class PhoneDirectory:
    def __init__(self, maxNumbers):
        self.used = [False] * maxNumbers
        self.free = list(range(maxNumbers))   # free[curr:] are available
        self.curr = 0
    def get(self):
        if self.curr == len(self.free):
            return -1
        number = self.free[self.curr]
        self.curr += 1
        self.used[number] = True
        return number
    def check(self, number):
        return 0 <= number < len(self.free) and not self.used[number]
    def release(self, number):
        if not 0 <= number < len(self.free) or not self.used[number]:
            return
        self.used[number] = False
        self.curr -= 1
        self.free[self.curr] = number`,
      steps: [
        {
          title: "A cursor splits free from used",
          body:
            "`free` holds each number exactly once. Everything from `curr` onward is available; everything before `curr` has been handed out. `used` mirrors that second half.\n\nNo heap, no set - just an array and an index.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "free", values: [0, 1, 2], pointers: [{ name: "curr", index: 0 }], caption: "free[curr:] = available" },
            { kind: "array", label: "used", values: ["F", "F", "F"], caption: "F = free · T = handed out" },
            { kind: "vars", items: [{ name: "curr", value: "0" }, { name: "available", value: "3" }] },
          ],
        },
        {
          title: "get(): read free[curr]",
          body:
            "First the guard: `curr = 0` is not `n = 3`, so something is available. Then read the slot: `free[0] = 0`.\n\nNothing has changed yet - this is the number we will hand out.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "free", values: [0, 1, 2], states: { 0: "active" }, pointers: [{ name: "curr", index: 0 }] },
            { kind: "array", label: "used", values: ["F", "F", "F"] },
            { kind: "vars", items: [{ name: "number", value: "0" }] },
          ],
        },
        {
          title: "Advance curr, mark used, return 0",
          body:
            "`curr` moves to 1 so the slot can never be handed out twice, and `used[0]` becomes true. Return 0.\n\nGetting 0 again requires `release(0)`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "free", values: [0, 1, 2], states: { 0: "visited" }, pointers: [{ name: "curr", index: 1 }] },
            { kind: "array", label: "used", values: ["T", "F", "F"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "returned", value: "0", state: "found" }] },
          ],
        },
        {
          title: "get(): free[1] = 1",
          body:
            "The cursor now points at index 1: `free[1] = 1`. After the call `curr = 2` and `used[1] = true`, so 1 is returned.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "free", values: [0, 1, 2], states: { 0: "visited", 1: "active" }, pointers: [{ name: "curr", index: 1 }] },
            { kind: "array", label: "used", values: ["T", "T", "F"], states: { 1: "found" } },
            { kind: "vars", items: [
              { name: "number", value: "1" },
              { name: "curr after", value: "2" },
              { name: "returned", value: "1", state: "found" },
            ] },
          ],
        },
        {
          title: "check(2): in range and unused",
          body:
            "`0 <= 2 < 3` is true, and `used[2]` is false so `not used[2]` is true. Return true.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "array", label: "used", values: ["T", "T", "F"], states: { 2: "active" } },
            { kind: "vars", items: [
              { name: "0 <= 2 < 3", value: "true" },
              { name: "used[2]", value: "false" },
              { name: "available", value: "true", state: "found" },
            ] },
          ],
        },
        {
          title: "get(): hand out 2 → curr = 3",
          body:
            "Same read as before: `free[2] = 2`, then `curr` becomes 3 and `used[2]` true. Return 2.\n\nNow `curr == n`: the next `get` would hit the guard and return -1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "free", values: [0, 1, 2], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "curr", index: 2 }] },
            { kind: "array", label: "used", values: ["T", "T", "T"], states: { 2: "found" } },
            { kind: "vars", items: [
              { name: "curr after", value: "3 = n" },
              { name: "returned", value: "2", state: "found" },
            ] },
          ],
        },
        {
          title: "check(2): now used → false",
          body:
            "`not used[2]` is false because 2 was just handed out. Return false.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "array", label: "used", values: ["T", "T", "T"], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "available", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "release(2): compute the guard",
          body:
            "The guard is `not in range or not used`. Compute it piece by piece: `0 <= 2 < 3` is true, so `not in range` is false. `used[2]` is true, so `not used[2]` is false.\n\nFalse or false → we do not return early; the release proceeds.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "array", label: "used", values: ["T", "T", "T"], states: { 2: "active" } },
            { kind: "vars", items: [
              { name: "in range", value: "true" },
              { name: "used[2]", value: "true" },
              { name: "return early?", value: "false", state: "muted" },
            ] },
          ],
        },
        {
          title: "Recycle 2: curr 3 → 2",
          body:
            "`used[2] = false`, `curr` drops to 2, and `free[2] = 2`. The slot sits at the front of the available region again.\n\nNothing is ever removed from the array - the cursor alone decides what is free.",
          pseudoLine: 18,
          codeLine: 20,
          visual: [
            { kind: "array", label: "free", values: [0, 1, 2], states: { 2: "active" }, pointers: [{ name: "curr", index: 2 }] },
            { kind: "array", label: "used", values: ["T", "T", "F"], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "curr", value: "2" }, { name: "available", value: "1" }] },
          ],
        },
        {
          title: "check(2) → true again",
          body:
            "2 is free again, so the check returns true.\n\nEvery operation touched a constant number of cells: this is the optimal design.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "array", label: "used", values: ["T", "T", "F"], states: { 2: "found" } },
            { kind: "answer", label: "output", value: "[null, 0, 1, true, 2, false, null, true]", sub: "O(1) get · check · release" },
          ],
        },
      ],
    },
  ],
};
