import type { Lesson } from "../../lib/types";

export const shuffleAnArray: Lesson = {
  question: 384,
  statement:
    "Design a class that holds an integer array `nums`. `reset()` returns the array to its original order and `shuffle()` returns a uniformly random permutation of it - every permutation must be equally likely.",
  example: {
    input: '["Solution", "shuffle", "reset"] [[[1, 2, 3]], [], []]',
    output: "[null, [3, 1, 2], [1, 2, 3]]",
    explanation: "shuffle() returns a random permutation (here [3, 1, 2]); reset() restores the original [1, 2, 3].",
  },
  tags: ["Array", "Math", "Randomized"],
  approaches: [
    {
      id: "pick-and-remove",
      name: "Pick and remove",
      tagline: "Draw a random element from the remaining pool until nothing is left.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "store nums",
        "reset: return a copy of nums",
        "shuffle: pool = copy of nums, out = []",
        "while pool is not empty:",
        "    i = random index into pool",
        "    move pool[i] to the end of out",
        "return out",
      ],
      code: `import random

class Solution:
    def __init__(self, nums):
        self.nums = nums

    def reset(self):
        return list(self.nums)

    def shuffle(self):
        pool = list(self.nums)
        out = []
        while pool:
            i = random.randrange(len(pool))
            out.append(pool.pop(i))
        return out`,
      steps: [
        {
          title: "Work on a copy",
          body:
            "`__init__` stores the original list and `reset()` returns a copy of it - the stored order is never modified.\n\n`shuffle()` builds its own copy `pool = [1, 2, 3]` plus an empty result `out`. All randomness happens on these copies.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "self.nums (untouched)",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            { kind: "array", label: "pool", values: [1, 2, 3] },
            { kind: "vars", items: [{ name: "out", value: "[]" }] },
          ],
        },
        {
          title: "Pick a random index: i = 1",
          body:
            "`random.randrange(len(pool))` is `randrange(3)` here, and it came up **1**. The cell `pool[1]` is highlighted and its value is **2** - that is the element we are about to move.\n\nEach remaining element had the same chance 1/3, which is exactly what makes the final order uniform.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "len(pool)", value: "3" },
                { name: "i = randrange(3)", value: "1" },
                { name: "pool[i]", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Move 2 to out",
          body:
            "`out.append(pool.pop(1))` removes the 2 from the pool and appends it to the result: `pool = [1, 3]`, `out = [2]`.\n\n`pop(1)` shifts the later elements left - that hidden shifting is why this approach costs O(n²).",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [1, 3],
              caption: "index 1 was removed; 3 shifted left",
            },
            { kind: "array", label: "out", values: [2], states: { 0: "found" } },
          ],
        },
        {
          title: "Pick from the 2 left: i = 0",
          body:
            "The pool now has length 2, so `randrange(2)` came up **0**. Before removing anything, read `pool[0]` - it is **1**.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [1, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "out", values: [2] },
            {
              kind: "vars",
              items: [
                { name: "i = randrange(2)", value: "0" },
                { name: "pool[i]", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Move 1 to out",
          body: "Pop index 0: `pool = [3]` and `out = [2, 1]`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            { kind: "array", label: "pool", values: [3] },
            { kind: "array", label: "out", values: [2, 1], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Last pick: i = 0",
          body:
            "One element left, so `randrange(1)` can only return **0** - and `pool[0]` is **3**.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i = randrange(1)", value: "0" },
                { name: "pool[i]", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Move the last one",
          body:
            "`pool` is empty and `out = [2, 1, 3]`. Every element was drawn exactly once, so the result is a true permutation of the input.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            { kind: "vars", items: [{ name: "pool", value: "[]" }] },
            {
              kind: "array",
              label: "out",
              values: [2, 1, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Return out · reset() restores",
          body:
            "`shuffle()` returns `[2, 1, 3]` - one of the 6 equally likely orders of `[1, 2, 3]`.\n\n`reset()` returns a copy of the stored original, so the next shuffle starts fresh from `[1, 2, 3]`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "shuffle()",
              values: [2, 1, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "array", label: "reset()", values: [1, 2, 3] },
            { kind: "answer", label: "shuffle", value: "[2, 1, 3]", sub: "reset() → [1, 2, 3]" },
          ],
        },
      ],
    },
    {
      id: "random-shuffle",
      name: "random.shuffle",
      tagline: "Copy the array and let Python's built-in do the Fisher-Yates work.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "store nums",
        "reset: return a copy of nums",
        "shuffle: arr = copy of nums",
        "random.shuffle(arr)",
        "return arr",
      ],
      code: `import random

class Solution:
    def __init__(self, nums):
        self.nums = nums

    def reset(self):
        return list(self.nums)

    def shuffle(self):
        arr = list(self.nums)
        random.shuffle(arr)
        return arr`,
      steps: [
        {
          title: "Copy, then let the library shuffle",
          body:
            "`random.shuffle` works **in place**, so shuffle a copy and leave `self.nums` alone for `reset()`.\n\n`arr = [1, 2, 3]` is ready.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "self.nums (untouched)",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            { kind: "array", label: "arr", values: [1, 2, 3] },
          ],
        },
        {
          title: "Inside shuffle: i = 2, pick j = 0",
          body:
            "`random.shuffle` is Fisher-Yates running **backwards**: for `i` from `n-1` down to 1 it picks `j` uniformly in `[0, i]` and swaps. First `i = 2`, and `randbelow(3)` came up **0**.\n\nBoth cells and their values are shown before anything moves.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "compare", 2: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }, { name: "i", index: 2 }],
              connectors: [{ from: 0, to: 2, label: "swap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "j = randbelow(3)", value: "0" },
                { name: "arr[i]", value: "3" },
                { name: "arr[j]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Swap 1 and 3 → [3, 2, 1]",
          body: "Exchange the two cells: `arr = [3, 2, 1]`. Index 2 is now final - nothing later touches it.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 1],
              states: { 0: "visited", 2: "found" },
            },
          ],
        },
        {
          title: "i = 1, pick j = 0",
          body:
            "Next `i = 1`: `randbelow(2)` came up **0**. Before the swap, `arr[1] = 2` and `arr[0] = 3`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 1],
              states: { 0: "compare", 1: "active", 2: "found" },
              pointers: [{ name: "j", index: 0, tone: "mint" }, { name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "swap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j = randbelow(2)", value: "0" },
                { name: "arr[i]", value: "2" },
                { name: "arr[j]", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Swap → [2, 3, 1]",
          body:
            "After the swap `arr = [2, 3, 1]`. The loop stops because `i = 0` is never processed - the first cell is already determined by elimination.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Return [2, 3, 1] · reset() restores",
          body:
            "`shuffle()` returns the shuffled copy, and `reset()` returns `[1, 2, 3]` from the untouched original.\n\nUniformity comes for free: at step `i` there are exactly `i + 1` choices, so all `3·2·1 = 6` orders have probability 1/6.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "shuffle()",
              values: [2, 3, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "array", label: "reset()", values: [1, 2, 3] },
            { kind: "answer", label: "shuffle", value: "[2, 3, 1]", sub: "reset() → [1, 2, 3]" },
          ],
        },
      ],
    },
    {
      id: "fisher-yates",
      name: "Fisher-Yates (manual)",
      tagline: "Walk left to right; for each i, swap in a uniformly chosen element from the suffix.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "store nums",
        "reset: return a copy of nums",
        "shuffle: arr = copy of nums",
        "for i from 0 to n-1:",
        "    j = random index in [i, n-1]",
        "    swap arr[i], arr[j]",
        "return arr",
      ],
      code: `import random

class Solution:
    def __init__(self, nums):
        self.nums = nums

    def reset(self):
        return list(self.nums)

    def shuffle(self):
        arr = list(self.nums)
        for i in range(len(arr)):
            j = random.randint(i, len(arr) - 1)
            arr[i], arr[j] = arr[j], arr[i]
        return arr`,
      steps: [
        {
          title: "Copy and start i = 0",
          body:
            "Same skeleton, but now the shuffle is written by hand. `arr = [1, 2, 3]` is a copy, and `i` will run from 0 to n-1.\n\nOn each turn `i` fixes one final position: the element placed there is never touched again.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "self.nums", value: "[1, 2, 3] (stored)" }] },
          ],
        },
        {
          title: "i = 0: pick j in [0, 2] → j = 1",
          body:
            "`random.randint(i, len(arr) - 1)` is `randint(0, 2)` here, and it came up **1**. Before swapping, read both cells: `arr[0] = 1` and `arr[1] = 2`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "swap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j = randint(0, 2)", value: "1" },
                { name: "arr[i]", value: "1" },
                { name: "arr[j]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Swap → [2, 1, 3]",
          body:
            "Exchange the two cells. Index 0 is now final: it holds 2, and each of the three elements had probability 1/3 of landing there.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [{ kind: "array", label: "arr", values: [2, 1, 3], states: { 0: "found" } }],
        },
        {
          title: "i = 1: pick j in [1, 2] → j = 2",
          body:
            "`randint(1, 2)` came up **2**. The two candidates are `arr[1] = 1` and `arr[2] = 3`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3],
              states: { 0: "found", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "swap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j = randint(1, 2)", value: "2" },
                { name: "arr[i]", value: "1" },
                { name: "arr[j]", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Swap → [2, 3, 1]",
          body: "Now index 1 is final. Two positions decided, one left.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "i = 2: only j = 2 is possible",
          body:
            "`randint(2, 2)` can only return **2**, so the last cell swaps with itself - a no-op. The code still performs it.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "j = randint(2, 2)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Swap with itself → unchanged",
          body: "`arr[2], arr[2] = arr[2], arr[2]` changes nothing: `[2, 3, 1]`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Return [2, 3, 1] · reset() restores",
          body:
            "`shuffle()` returns the copy and `reset()` returns the stored `[1, 2, 3]`.\n\nWhy uniform? At `i = 0` there were 3 choices, at `i = 1` there were 2, at `i = 2` there was 1 - exactly `3! = 6` equally likely paths, one per permutation.",
          pseudoLine: 7,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Backwards works too",
            text: "CPython's random.shuffle runs the same loop from n-1 down to 1 with j in [0, i] - another valid direction of the same algorithm.",
          },
          visual: [
            {
              kind: "array",
              label: "shuffle()",
              values: [2, 3, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "array", label: "reset()", values: [1, 2, 3] },
            { kind: "answer", label: "shuffle", value: "[2, 3, 1]", sub: "reset() → [1, 2, 3]" },
          ],
        },
      ],
    },
  ],
};
