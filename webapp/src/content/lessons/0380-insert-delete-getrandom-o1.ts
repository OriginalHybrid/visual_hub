import type { Lesson } from "../../lib/types";

export const insertDeleteGetRandomO1: Lesson = {
  question: 380,
  statement:
    "Design a `RandomizedSet`: `insert(val)` adds a value and returns true if it was not already present, `remove(val)` deletes a value and returns true if it was present, and `getRandom()` returns a uniformly random element (it is only called when the set is non-empty). All operations must run in average O(1).",
  example: {
    input:
      '["RandomizedSet", "insert", "remove", "insert", "getRandom", "remove", "insert", "getRandom"]\n[[], [1], [2], [2], [], [1], [2], []]',
    output: "[null, true, false, true, 2, true, false, 2]",
    explanation:
      "insert(1) adds 1. remove(2) fails because 2 is absent. insert(2) adds it, then getRandom returns 2. remove(1) deletes 1, insert(2) fails because 2 is still there, and the last getRandom returns 2 - the only element left.",
  },
  tags: ["Design", "Array", "Hash Table", "Randomized"],
  approaches: [
    {
      id: "list-scan",
      name: "Plain list + scan",
      tagline: "Store values in a list and answer every membership question by scanning it.",
      time: "O(n) insert / remove · O(1) getRandom",
      space: "O(n)",
      pseudocode: [
        "nums = []",
        "insert(val):",
        "    if val in nums:",
        "        return False",
        "    nums.append(val)",
        "    return True",
        "remove(val):",
        "    if val not in nums:",
        "        return False",
        "    nums.remove(val)",
        "    return True",
        "getRandom():",
        "    return random.choice(nums)",
      ],
      code: `import random
class RandomizedSet:
    def __init__(self):
        self.nums = []
    def insert(self, val):
        if val in self.nums:
            return False
        self.nums.append(val)
        return True
    def remove(self, val):
        if val not in self.nums:
            return False
        self.nums.remove(val)
        return True
    def getRandom(self):
        return random.choice(self.nums)`,
      steps: [
        {
          title: "One plain list",
          body:
            "Store the values in a list, in insertion order. Nothing else - membership will be answered by scanning.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [] },
            { kind: "vars", items: [{ name: "size", value: "0" }] },
          ],
        },
        {
          title: "insert(1): scan for 1",
          body:
            "Before adding, check whether 1 is already there: `1 in []` compares against zero elements → false.\n\nOnly then may the append happen.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [] },
            { kind: "vars", items: [{ name: "1 in nums", value: "false" }] },
          ],
        },
        {
          title: "Append 1 → true",
          body:
            "Not present, so append: `nums = [1]`. Return true.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "returned", value: "true", state: "found" }] },
          ],
        },
        {
          title: "remove(2): nothing matches",
          body:
            "`2 in [1]` compares against 1 - no match → false. Return false, the list is unchanged.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [1], states: { 0: "compare" } },
            { kind: "vars", items: [
              { name: "2 in nums", value: "false", state: "muted" },
              { name: "returned", value: "false" },
            ] },
          ],
        },
        {
          title: "insert(2): not there → append",
          body:
            "`2 in [1]` is false, so 2 is appended: `[1, 2]`. Return true.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2], states: { 1: "active" } },
            { kind: "vars", items: [{ name: "returned", value: "true", state: "found" }] },
          ],
        },
        {
          title: "getRandom(): pick an index",
          body:
            "The list supports O(1) indexing, so `random.choice` just picks a random index: say index 1 → `nums[1] = 2`.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "array", label: "nums", values: [1, 2], pointers: [{ name: "pick", index: 1 }] },
            { kind: "vars", items: [
              { name: "random index", value: "1" },
              { name: "returned", value: "2", state: "found" },
            ] },
          ],
        },
        {
          title: "remove(1): scan, find, delete",
          body:
            "`1 in [1, 2]` is true, so the value is located at index 0 and removed - every later element shifts left: `[2]`. Return true.\n\nThat shifting is O(n) per removal.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums", values: [1, 2], states: { 0: "found" } },
            { kind: "vars", items: [
              { name: "index of 1", value: "0" },
              { name: "returned", value: "true", state: "found" },
            ] },
          ],
        },
        {
          title: "insert(2): already present → false",
          body:
            "`2 in [2]` is true → return false, no append.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [2], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "returned", value: "false" }] },
          ],
        },
        {
          title: "getRandom() → 2",
          body:
            "Only one value is left; the random pick is forced: 2.\n\nThe output is right, but `insert` and `remove` each paid an O(n) scan.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "array", label: "nums", values: [2] },
            { kind: "answer", label: "output", value: "[null, true, false, true, 2, true, false, 2]", sub: "O(n) insert / remove" },
          ],
        },
      ],
    },
    {
      id: "set-only",
      name: "Set only",
      tagline: "A hash set makes insert and remove O(1) - but a set has no index, so getRandom must copy it.",
      time: "O(1) insert / remove · O(n) getRandom",
      space: "O(n)",
      pseudocode: [
        "items = set()",
        "insert(val):",
        "    if val in items:",
        "        return False",
        "    items.add(val)",
        "    return True",
        "remove(val):",
        "    if val not in items:",
        "        return False",
        "    items.remove(val)",
        "    return True",
        "getRandom():",
        "    return random.choice(tuple(items))",
      ],
      code: `import random
class RandomizedSet:
    def __init__(self):
        self.items = set()
    def insert(self, val):
        if val in self.items:
            return False
        self.items.add(val)
        return True
    def remove(self, val):
        if val not in self.items:
            return False
        self.items.remove(val)
        return True
    def getRandom(self):
        return random.choice(tuple(self.items))`,
      steps: [
        {
          title: "A set: O(1) membership",
          body:
            "A Python set answers `val in items`, `add` and `remove` in average O(1). Insert and remove become instant - the opposite trade-off from the list.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "items", entries: [], emptyHint: "empty set" },
          ],
        },
        {
          title: "insert(1): add → true",
          body:
            "`1 in {}` is false → `items.add(1)` → `{1}`. Return true.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "items", entries: [{ key: "1", value: "member", state: "new" }] },
            { kind: "vars", items: [{ name: "returned", value: "true", state: "found" }] },
          ],
        },
        {
          title: "remove(2): not there → false",
          body:
            "`2 in {1}` is false → return false without touching the set.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "items", entries: [{ key: "1", value: "member" }] },
            { kind: "vars", items: [{ name: "returned", value: "false" }] },
          ],
        },
        {
          title: "insert(2): add → true",
          body:
            "`2 in {1}` is false → add → `{1, 2}`. Return true.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "items", entries: [
              { key: "1", value: "member" },
              { key: "2", value: "member", state: "new" },
            ] },
            { kind: "vars", items: [{ name: "returned", value: "true", state: "found" }] },
          ],
        },
        {
          title: "getRandom(): the set has no index",
          body:
            "A set cannot be indexed, so it must first be copied into a sequence: `tuple({1, 2}) = (1, 2)`. Then pick: index 1 → 2.\n\nThat copy is O(n) - the set made two operations fast and broke the third.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "array", label: "tuple(items)", values: [1, 2], pointers: [{ name: "pick", index: 1 }] },
            { kind: "hash", label: "items", entries: [{ key: "1", value: "member" }, { key: "2", value: "member" }] },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "remove(1): delete → {2}",
          body:
            "`1 in {1, 2}` is true → remove it → `{2}`. Return true.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "items", entries: [{ key: "2", value: "member" }] },
            { kind: "vars", items: [{ name: "returned", value: "true", state: "found" }] },
          ],
        },
        {
          title: "insert(2): present → false",
          body:
            "`2 in {2}` is true → return false.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "items", entries: [{ key: "2", value: "member", state: "found" }] },
            { kind: "vars", items: [{ name: "returned", value: "false" }] },
          ],
        },
        {
          title: "getRandom() → 2",
          body:
            "The tuple is `(2,)`, so the pick is 2.\n\nThe output matches, but each `getRandom` pays O(n) to materialize the set.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "items", entries: [{ key: "2", value: "member" }] },
            { kind: "answer", label: "output", value: "[null, true, false, true, 2, true, false, 2]", sub: "O(n) getRandom" },
          ],
        },
      ],
    },
    {
      id: "list-index-map",
      name: "List + index map (swap with last)",
      tagline: "Keep values in a dense list and their positions in a map; delete by moving the last value into the hole.",
      time: "O(1) average for all operations",
      space: "O(n)",
      pseudocode: [
        "nums = []           # the values",
        "index = {}          # value -> position in nums",
        "insert(val):",
        "    if val in index:",
        "        return False",
        "    index[val] = len(nums)",
        "    nums.append(val)",
        "    return True",
        "remove(val):",
        "    if val not in index:",
        "        return False",
        "    i = index[val]",
        "    last = nums[-1]",
        "    nums[i] = last",
        "    index[last] = i",
        "    nums.pop()",
        "    del index[val]",
        "    return True",
        "getRandom():",
        "    return random.choice(nums)",
      ],
      code: `import random
class RandomizedSet:
    def __init__(self):
        self.nums = []
        self.index = {}
    def insert(self, val):
        if val in self.index:
            return False
        self.index[val] = len(self.nums)
        self.nums.append(val)
        return True
    def remove(self, val):
        if val not in self.index:
            return False
        i, last = self.index[val], self.nums[-1]
        self.nums[i] = last
        self.index[last] = i
        self.nums.pop()
        del self.index[val]
        return True
    def getRandom(self):
        return random.choice(self.nums)`,
      steps: [
        {
          title: "A list plus a position map",
          body:
            "`nums` keeps the values for O(1) random access; `index` maps each value to where it lives. Both must stay in sync - that is the whole design.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [] },
            { kind: "hash", label: "index", entries: [], emptyHint: "value → position" },
          ],
        },
        {
          title: "insert(1): 1 in index?",
          body:
            "The map is empty, so `1 in index` is false - 1 is new. Nothing is modified yet.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [] },
            { kind: "hash", label: "index", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "1 in index", value: "false" }] },
          ],
        },
        {
          title: "Store 1 at position 0",
          body:
            "`index[1] = len(nums) = 0`, then append: `nums = [1]`. Return true.\n\nThe map is written before the append, using the old length as the new position.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1], states: { 0: "active" } },
            { kind: "hash", label: "index", entries: [{ key: "1", value: "0", state: "new" }] },
            { kind: "vars", items: [{ name: "returned", value: "true", state: "found" }] },
          ],
        },
        {
          title: "remove(2): not in index → false",
          body:
            "`2 in {1: 0}` is false → return false immediately. Nothing to swap, nothing to pop.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums", values: [1] },
            { kind: "hash", label: "index", entries: [{ key: "1", value: "0" }] },
            { kind: "vars", items: [{ name: "returned", value: "false" }] },
          ],
        },
        {
          title: "insert(2): position 1",
          body:
            "`2 in index` is false → `index[2] = len(nums) = 1`, then `nums = [1, 2]`. Return true.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2], states: { 1: "active" } },
            { kind: "hash", label: "index", entries: [
              { key: "1", value: "0" },
              { key: "2", value: "1", state: "new" },
            ] },
            { kind: "vars", items: [{ name: "returned", value: "true", state: "found" }] },
          ],
        },
        {
          title: "getRandom(): index the list",
          body:
            "The list is dense - every index 0..len-1 holds a value - so `random.choice` is uniform: index 1 → 2.",
          pseudoLine: 20,
          codeLine: 22,
          visual: [
            { kind: "array", label: "nums", values: [1, 2], pointers: [{ name: "pick", index: 1 }] },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "remove(1): look up i and last",
          body:
            "Compute before touching anything: `i = index[1] = 0` and `last = nums[-1] = 2`.\n\nWe want to delete 1 without shifting the list - fill its hole with the last value instead.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "array", label: "nums", values: [1, 2], pointers: [{ name: "i", index: 0 }, { name: "last", index: 1, tone: "mint" }] },
            { kind: "hash", label: "index", entries: [
              { key: "1", value: "0", state: "active" },
              { key: "2", value: "1", state: "active" },
            ] },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "last", value: "2" }] },
          ],
        },
        {
          title: "Overwrite slot 0 with 2, then pop",
          body:
            "`nums[0] = last = 2` → `[2, 1]`; the map follows the moved value: `index[2] = 0`. Then `nums.pop()` drops the tail and `del index[1]` forgets the deleted value. Return true.\n\nEvery operation was O(1).",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "array", label: "nums", values: [2], states: { 0: "found" } },
            { kind: "hash", label: "index", entries: [{ key: "2", value: "0", state: "found" }] },
            { kind: "vars", items: [{ name: "returned", value: "true", state: "found" }] },
          ],
        },
        {
          title: "insert(2): already present → false",
          body:
            "`2 in {2: 0}` is true → return false.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "index", entries: [{ key: "2", value: "0", state: "found" }] },
            { kind: "vars", items: [{ name: "returned", value: "false" }] },
          ],
        },
        {
          title: "getRandom() → 2",
          body:
            "One value left, so the pick is 2. All operations stayed O(1) - the list gives random access, the map gives instant lookups.",
          pseudoLine: 20,
          codeLine: 22,
          visual: [
            { kind: "array", label: "nums", values: [2] },
            { kind: "answer", label: "output", value: "[null, true, false, true, 2, true, false, 2]", sub: "O(1) average for all operations" },
          ],
        },
      ],
    },
  ],
};
