import type { Lesson } from "../../lib/types";

export const insertDeleteGetRandomDuplicates: Lesson = {
  question: 381,
  statement:
    "Design `RandomizedCollection`, a collection of numbers that may contain duplicates. `insert(val)` adds one copy and returns `true` if `val` was not already present. `remove(val)` deletes one copy and returns `true` if `val` was present. `getRandom()` returns a uniformly random element - uniform over **slots**, so a value stored twice is twice as likely as a value stored once. All three operations must run in average O(1).",
  example: {
    input:
      'operations = ["RandomizedCollection","insert","insert","insert","getRandom","remove","getRandom"], args = [[],[1],[1],[2],[],[1],[]]',
    output: "[null, true, false, true, 2, true, 1]",
    explanation:
      "insert(1) → true. insert(1) again → false (1 is already present) but a second copy is stored. insert(2) → true. getRandom() → 2 (one valid draw out of the 3 slots). remove(1) → true. getRandom() → 1 (the remaining slots hold 1 and 2).",
  },
  tags: ["Array", "Hash Table", "Design", "Randomized"],
  approaches: [
    {
      id: "list-only",
      name: "Plain list",
      tagline: "One list: append on insert, scan and delete on remove, pick a slot at random.",
      time: "O(n) insert/remove, O(1) getRandom",
      space: "O(n)",
      pseudocode: [
        "items = []                         # every value, duplicates kept",
        "insert(val):",
        "    items.append(val)",
        "    return items.count(val) == 1   # O(n) scan",
        "remove(val):",
        "    if val not in items: return False   # O(n) scan",
        "    items.remove(val)                  # O(n) shift",
        "    return True",
        "getRandom():",
        "    return choice(items)               # uniform over slots",
      ],
      code: `from random import choice

class RandomizedCollection:
    def __init__(self):
        self.items = []

    def insert(self, val):
        self.items.append(val)
        return self.items.count(val) == 1

    def remove(self, val):
        if val not in self.items:
            return False
        self.items.remove(val)
        return True

    def getRandom(self):
        return choice(self.items)`,
      steps: [
        {
          title: "One list holds everything",
          body:
            "The most literal design: `items` keeps every inserted value, duplicates as separate slots. `insert` appends, `remove` deletes one occurrence, `getRandom` picks a slot uniformly.\n\nThe invariant that makes `getRandom` correct is simply that every element occupies exactly one slot - so a uniform slot index is a uniform element.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "items", value: "[]" },
                { name: "getRandom", value: "uniform over slots" },
              ],
            },
          ],
        },
        {
          title: "insert(1): append 1",
          body:
            "Duplicates are allowed, so `insert` always appends - there is no guard that could skip it.\n\n`items` grows from `[]` to `[1]`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "returns", value: "?" }] },
          ],
        },
        {
          title: "count(1) = 1 → True",
          body:
            "Only now decide the return value: count how many copies of 1 are stored. It is exactly one, so 1 did not exist before → return `True`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1],
              states: { 0: "found" },
            },
            { kind: "calc", label: "return", left: "count(1)", op: "=", right: "1", result: "True", verdict: "match", verdictText: "first copy → True" },
          ],
        },
        {
          title: "insert(1) again: append anyway",
          body:
            "A second `insert(1)` appends blindly: `items` becomes `[1, 1]`. The duplicate is a real, separate slot.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1, 1],
              states: { 0: "visited", 1: "active" },
            },
          ],
        },
        {
          title: "count(1) = 2 → False",
          body:
            "The count is now 2, not 1, so `insert` returns `False` - even though the value was appended. That is exactly the LeetCode contract: the copy is stored, the flag only reports whether the value was new.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1, 1],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", label: "return", left: "count(1)", op: "==", right: "1", result: "False", verdictText: "already present → False" },
          ],
        },
        {
          title: "insert(2): append 2",
          body: "One more append: `items = [1, 1, 2]`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
          ],
        },
        {
          title: "count(2) = 1 → True",
          body: "2 appears once → return `True`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1, 1, 2],
              states: { 2: "found" },
            },
            { kind: "calc", label: "return", left: "count(2)", op: "=", right: "1", result: "True", verdict: "match" },
          ],
        },
        {
          title: "getRandom: draw a slot",
          body:
            "Pick a uniform slot index over the 3 positions. Every slot has probability 1/3, so 1 (two slots) has probability 2/3 while 2 has 1/3.\n\nSuppose the draw is slot 2 - it holds 2.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1, 1, 2],
              states: { 2: "found" },
              pointers: [{ name: "random slot", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "P(each slot)", value: "1/3" },
                { name: "P(1)", value: "2/3" },
                { name: "P(2)", value: "1/3" },
              ],
            },
          ],
        },
        {
          title: "remove(1): is 1 present?",
          body:
            "Before deleting anything, `remove` scans for membership: 1 appears in `items`, so it will proceed. This scan alone is O(n).",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1, 1, 2],
              states: { 0: "compare", 1: "compare", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "1 in items", value: "True" }] },
          ],
        },
        {
          title: "Delete the first 1",
          body:
            "`items.remove(1)` deletes the first matching slot and shifts everything after it left: `[1, 1, 2]` → `[1, 2]`.\n\nBoth the membership scan and the shift are O(n), which is why this design is only the warm-up.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1, 2],
              states: { 0: "visited", 1: "visited" },
              caption: "was [1, 1, 2] - the first 1 was removed, 2 shifted left",
            },
            { kind: "vars", items: [{ name: "returns", value: "True" }] },
          ],
        },
        {
          title: "getRandom again: 2 slots",
          body:
            "Two slots remain, each with probability 1/2. Suppose the draw is slot 0 → 1, which matches the example output.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1, 2],
              states: { 0: "found" },
              pointers: [{ name: "random slot", index: 0 }],
            },
            { kind: "vars", items: [{ name: "P(each slot)", value: "1/2" }] },
          ],
        },
        {
          title: "Correct, but O(n) per update",
          body:
            "The returned sequence is `[null, true, false, true, 2, true, 1]` - exactly the expected output.\n\nEverything works; the problem is cost: `insert` counts and `remove` scans, both O(n). To reach average O(1) we need an index from value to slot - that is the next approach.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "returns", value: "[null, true, false, true, 2, true, 1]", sub: "but insert/remove are O(n)" },
          ],
        },
      ],
    },
    {
      id: "list-set-index",
      name: "List + set of indexes",
      tagline: "Keep each value's slots in a set, so lookups are O(1) and swap-remove needs no scan.",
      time: "O(1) average per operation",
      space: "O(n)",
      pseudocode: [
        "items = []                     # every value, duplicates kept",
        "index = {}                     # value -> set of slots",
        "insert(val):",
        "    index[val].add(len(items))",
        "    items.append(val)",
        "    return len(index[val]) == 1",
        "remove(val):",
        "    if index[val] is empty: return False",
        "    i = index[val].pop()            # any slot of val",
        "    last = items.pop()             # value from the last slot",
        "    if i < len(items):             # not the last slot",
        "        items[i] = last",
        "        index[last].discard(len(items))",
        "        index[last].add(i)",
        "    if index[val] is empty: del index[val]",
        "    return True",
        "getRandom():",
        "    return items[random slot]",
      ],
      code: `from collections import defaultdict
from random import randrange

class RandomizedCollection:
    def __init__(self):
        self.items = []                  # values, duplicates kept
        self.index = defaultdict(set)    # value -> slots of items

    def insert(self, val):
        self.index[val].add(len(self.items))
        self.items.append(val)
        return len(self.index[val]) == 1

    def remove(self, val):
        if not self.index.get(val):
            return False
        i = self.index[val].pop()         # any slot holding val
        last = self.items.pop()          # value in the last slot
        if i < len(self.items):           # val was not the last slot
            self.items[i] = last
            self.index[last].discard(len(self.items))
            self.index[last].add(i)
        if not self.index[val]:
            del self.index[val]
        return True

    def getRandom(self):
        return self.items[randrange(len(self.items))]`,
      steps: [
        {
          title: "Two structures, one invariant",
          body:
            "`items` keeps every value in a slot, and `index` maps a value to the **set of slots** that hold it. The invariant: `index[v]` is exactly the set of positions where `items` equals `v`.\n\nWith that map, membership is a hash lookup instead of a scan - and deletion can move the last element into the hole.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "items", value: "[]" }] },
            { kind: "hash", label: "index", entries: [], emptyHint: "no values yet" },
          ],
        },
        {
          title: "insert(1): record slot 0",
          body:
            "Insert first registers the new slot in the index, then appends the value: `index[1] = {0}`, `items = [1]`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "items", values: [1], states: { 0: "active" } },
            { kind: "hash", label: "index", entries: [{ key: "1", value: "{0}", state: "new" }] },
          ],
        },
        {
          title: "Set size 1 → first copy → True",
          body:
            "The set for 1 has one element, so 1 was absent before this call → return `True`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "index", entries: [{ key: "1", value: "{0}", state: "found" }] },
            { kind: "calc", label: "return", left: "len({0})", op: "=", right: "1", result: "True", verdict: "match" },
          ],
        },
        {
          title: "insert(1) again: record slot 1",
          body:
            "The same value is inserted again: its set grows to `{0, 1}` and `items = [1, 1]`. The set never forgets a slot.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "items", values: [1, 1], states: { 1: "active" } },
            { kind: "hash", label: "index", entries: [{ key: "1", value: "{0, 1}", state: "new" }] },
          ],
        },
        {
          title: "Set size 2 → already present → False",
          body: "Two slots hold 1, so the value existed → return `False`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "index", entries: [{ key: "1", value: "{0, 1}", state: "found" }] },
            { kind: "calc", label: "return", left: "len({0, 1})", op: "==", right: "1", result: "False", verdictText: "not 1 → False" },
          ],
        },
        {
          title: "insert(2): record slot 2",
          body: "A new value gets its own set: `index[2] = {2}`, `items = [1, 1, 2]`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "items", values: [1, 1, 2], states: { 2: "active" } },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "{0, 1}" },
                { key: "2", value: "{2}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Set size 1 → True",
          body: "2 is new → `insert` returns `True`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "return", left: "len({2})", op: "=", right: "1", result: "True", verdict: "match" },
          ],
        },
        {
          title: "getRandom: draw slot 2",
          body:
            "Pick a uniform slot over `items` - suppose slot 2. Then `items[2] = 2`.\n\nUniformity over slots is exactly what the problem wants: duplicates occupy several slots, so they are proportionally more likely.",
          pseudoLine: 18,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1, 1, 2],
              states: { 2: "found" },
              pointers: [{ name: "random slot", index: 2 }],
            },
            { kind: "vars", items: [{ name: "P(each slot)", value: "1/3" }] },
          ],
        },
        {
          title: "remove(1): the set is not empty",
          body:
            "Look up `index[1] = {0, 1}`: non-empty, so a copy of 1 exists. This check is one hash lookup - no scan of the list.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "{0, 1}", state: "active" },
                { key: "2", value: "{2}" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "?" }] },
          ],
        },
        {
          title: "Pop a slot: i = 1",
          body:
            "`index[1].pop()` hands us any slot holding 1 - say 1 - and removes it from the set: `index[1]` becomes `{0}`. Slot 1 is now a hole.\n\nThe set was updated **before** touching the list; the next steps decide how to fill the hole.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1, 1, 2],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "last slot", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "{0}", state: "active" },
                { key: "2", value: "{2}" },
              ],
            },
          ],
        },
        {
          title: "Pop the last slot: items = [1, 1]",
          body:
            "`items.pop()` removes and returns 2, so the list shrinks to two slots. Slot 1 is now the final slot.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "array", label: "items", values: [1, 1], states: { 1: "active" } },
            { kind: "vars", items: [{ name: "last", value: "2" }] },
          ],
        },
        {
          title: "Check 1 < 2 → True",
          body:
            "The hole `i = 1` is not the last slot (`len(items) = 2`), so the value 2 must be re-homed. Compute the comparison first - the move happens only because it is true.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "array", label: "items", values: [1, 1], states: { 1: "compare" } },
            { kind: "calc", left: "i", op: "<", right: "len(items)", result: "1 < 2 = True" },
          ],
        },
        {
          title: "Move 2 into slot 1, fix its index",
          body:
            "`items[1] = 2` → `[1, 2]`. The index entry must follow the value: `index[2].discard(2)` drops the stale slot, `index[2].add(1)` records the new home, so `index[2] = {1}`.\n\nThen `index[1] = {0}` is still non-empty, so nothing is deleted, and `remove` returns `True`.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            { kind: "array", label: "items", values: [1, 2], states: { 1: "found" } },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "{0}" },
                { key: "2", value: "{1}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "True", state: "found" }] },
          ],
        },
        {
          title: "getRandom: draw slot 0 → 1",
          body:
            "Two slots remain, each with probability 1/2. Suppose the draw is slot 0 → `1`, matching the example output.\n\nEvery operation touched a constant number of set/dict entries - average O(1).",
          pseudoLine: 18,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1, 2],
              states: { 0: "found" },
              pointers: [{ name: "random slot", index: 0 }],
            },
            { kind: "vars", items: [{ name: "P(each slot)", value: "1/2" }] },
            { kind: "answer", label: "returns", value: "[null, true, false, true, 2, true, 1]", sub: "O(1) average per operation" },
          ],
        },
      ],
    },
    {
      id: "list-slot-map",
      name: "List + slot map",
      tagline: "Each entry remembers its own position in the index list, so swap-remove is O(1) with no set tricks.",
      time: "O(1) per operation",
      space: "O(n)",
      pseudocode: [
        "items = []                    # entries (value, slot in slots[value])",
        "slots = {}                    # value -> indexes in items",
        "insert(val):",
        "    first = slots[val] is empty",
        "    items.append((val, len(slots[val])))",
        "    slots[val].append(len(items) - 1)",
        "    return first",
        "remove(val):",
        "    if slots[val] is empty: return False",
        "    last_val, last_slot = items[-1]",
        "    i = slots[val][-1]",
        "    slots[last_val][last_slot] = i",
        "    swap items[i] and items[-1]",
        "    slots[val].pop()",
        "    if slots[val] is empty: del slots[val]",
        "    items.pop()",
        "    return True",
        "getRandom():",
        "    return items[random slot][0]",
      ],
      code: `from collections import defaultdict
from random import randrange

class RandomizedCollection:
    def __init__(self):
        self.items = []                    # entries: (value, slot #)
        self.slots = defaultdict(list)      # value -> indexes in items

    def insert(self, val):
        first = val not in self.slots
        self.items.append((val, len(self.slots[val])))
        self.slots[val].append(len(self.items) - 1)
        return first

    def remove(self, val):
        if val not in self.slots:
            return False
        last_val, last_slot = self.items[-1]
        i = self.slots[val][-1]
        self.slots[last_val][last_slot] = i    # last entry now lives at i
        self.items[i], self.items[-1] = self.items[-1], self.items[i]
        self.slots[val].pop()
        if not self.slots[val]:
            del self.slots[val]
        self.items.pop()
        return True

    def getRandom(self):
        return self.items[randrange(len(self.items))][0]`,
      steps: [
        {
          title: "Entries carry their own slot number",
          body:
            "The set approach works, but a plain list of indexes can do the same if each entry knows **where it sits inside its value's index list**: store `(value, slot)` in `items` and keep `slots[value]` as a list of indexes.\n\nThen a swap only has to fix one known position - no search, no set iteration.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "items", value: "[]" }] },
            { kind: "hash", label: "slots", entries: [], emptyHint: "value -> [indexes]" },
          ],
        },
        {
          title: "insert(1): first copy",
          body:
            "`1 not in slots` → `first = True`. The entry `(1, 0)` is appended - 0 is its slot inside `slots[1]` - and its list index 0 is recorded: `slots[1] = [0]`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(1, 0)"],
              states: { 0: "active" },
              indexLabels: [0],
            },
            { kind: "hash", label: "slots", entries: [{ key: "1", value: "[0]", state: "new" }] },
            { kind: "vars", items: [{ name: "first", value: "True" }, { name: "returns", value: "True" }] },
          ],
        },
        {
          title: "insert(1) again: second copy",
          body:
            "Now `1` already exists → `first = False`. The new entry is `(1, 1)` (its slot inside `slots[1]` is 1) and it lands at list index 1, so `slots[1] = [0, 1]`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(1, 0)", "(1, 1)"],
              states: { 1: "active" },
              indexLabels: [0, 1],
            },
            { kind: "hash", label: "slots", entries: [{ key: "1", value: "[0, 1]", state: "new" }] },
            { kind: "vars", items: [{ name: "first", value: "False" }, { name: "returns", value: "False" }] },
          ],
        },
        {
          title: "insert(2): first copy",
          body:
            "`2` is new → `first = True`. Entry `(2, 0)` is appended at index 2 and `slots[2] = [2]`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(1, 0)", "(1, 1)", "(2, 0)"],
              states: { 2: "active" },
              indexLabels: [0, 1, 2],
            },
            {
              kind: "hash",
              label: "slots",
              entries: [
                { key: "1", value: "[0, 1]" },
                { key: "2", value: "[2]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "first", value: "True" }, { name: "returns", value: "True" }] },
          ],
        },
        {
          title: "getRandom: draw slot 2",
          body:
            "Choose a uniform list index - suppose 2 - and read its value: `items[2] = (2, 0)` → 2. Every entry is one slot, so each is equally likely.",
          pseudoLine: 19,
          codeLine: 29,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(1, 0)", "(1, 1)", "(2, 0)"],
              states: { 2: "found" },
              pointers: [{ name: "random slot", index: 2 }],
            },
            { kind: "vars", items: [{ name: "P(each entry)", value: "1/3" }] },
          ],
        },
        {
          title: "remove(1): 1 exists",
          body:
            "`1 in slots` → one copy can be removed. This is a dict lookup, O(1).",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "slots",
              entries: [
                { key: "1", value: "[0, 1]", state: "active" },
                { key: "2", value: "[2]" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "?" }] },
          ],
        },
        {
          title: "Read the last entry: (2, 0)",
          body:
            "Before deleting anything, read the entry at the end: its value is 2 and it sits at slot 0 of `slots[2]`. If this entry is moved into the hole, both facts must be updated.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(1, 0)", "(1, 1)", "(2, 0)"],
              states: { 2: "active" },
              pointers: [{ name: "last", index: 2, tone: "mint" }],
              indexLabels: [0, 1, 2],
            },
            {
              kind: "hash",
              label: "slots",
              entries: [
                { key: "1", value: "[0, 1]" },
                { key: "2", value: "[2]" },
              ],
            },
            { kind: "vars", items: [{ name: "last entry", value: "(2, 0)" }] },
          ],
        },
        {
          title: "Pick the hole: i = slots[1][-1] = 1",
          body:
            "`slots[1] = [0, 1]`, so the last index holding 1 is 1. That is the slot to overwrite - computed before anything moves.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(1, 0)", "(1, 1)", "(2, 0)"],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "last", index: 2, tone: "mint" },
              ],
              indexLabels: [0, 1, 2],
            },
            {
              kind: "hash",
              label: "slots",
              entries: [
                { key: "1", value: "[0, 1]", state: "active" },
                { key: "2", value: "[2]" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "Index first: slots[2][0] = 1",
          body:
            "`last_slot = 0`, so write `slots[2][0] = 1`: as soon as the entry moves to index 1, its index entry already points there. `slots[2]` becomes `[1]`.\n\nThis is the whole trick - the index is fixed **before** the swap, using the slot number carried by the entry.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "slots",
              entries: [
                { key: "1", value: "[0, 1]" },
                { key: "2", value: "[1]", state: "new" },
              ],
            },
            { kind: "calc", left: "slots[2][0]", op: "=", right: "i", result: "1" },
          ],
        },
        {
          title: "Swap the two entries",
          body:
            "Exchange `items[1]` and `items[2]`: `[(1, 0), (1, 1), (2, 0)]` → `[(1, 0), (2, 0), (1, 1)]`.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(1, 0)", "(2, 0)", "(1, 1)"],
              states: { 1: "found", 2: "visited" },
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "Pop the tail: slots[1] = [0], items has 2 entries",
          body:
            "`slots[1].pop()` removes the index we deleted, leaving `[0]` (not empty, so the key stays). Then `items.pop()` drops the duplicated tail entry.\n\n`remove` returns `True`. Both structures now describe exactly `[(1, 0), (2, 0)]`.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(1, 0)", "(2, 0)"],
              indexLabels: [0, 1],
            },
            {
              kind: "hash",
              label: "slots",
              entries: [
                { key: "1", value: "[0]" },
                { key: "2", value: "[1]" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "True", state: "found" }] },
          ],
        },
        {
          title: "getRandom: draw slot 0 → 1",
          body:
            "Uniform over the two entries: suppose slot 0 → `1`. The full result matches `[null, true, false, true, 2, true, 1]`.\n\ninsert, remove and getRandom all did a constant amount of work - true O(1), the expected interview answer.",
          pseudoLine: 19,
          codeLine: 29,
          visual: [
            {
              kind: "array",
              label: "items",
              values: ["(1, 0)", "(2, 0)"],
              states: { 0: "found" },
              pointers: [{ name: "random slot", index: 0 }],
            },
            { kind: "vars", items: [{ name: "P(each entry)", value: "1/2" }] },
            { kind: "answer", label: "returns", value: "[null, true, false, true, 2, true, 1]", sub: "O(1) per operation" },
          ],
        },
      ],
    },
  ],
};
