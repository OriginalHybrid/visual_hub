import type { Lesson } from "../../lib/types";

export const twoSumIII: Lesson = {
  question: 170,
  statement:
    "Design a data structure that supports adding numbers and asking whether any two of the added numbers sum to a target. Implement the `TwoSum` class: `add(number)` stores one more number (duplicates are allowed), and `find(value)` returns `true` if two stored numbers add up to `value` - each stored occurrence may be used only once.",
  example: {
    input: "add(1), add(3), add(5), find(4), find(7)",
    output: "true, false",
    explanation: "1 + 3 = 4 → true. No pair sums to 7 (1+3=4, 1+5=6, 3+5=8) → false.",
  },
  tags: ["Array", "Hash Table", "Two Pointers", "Design"],
  approaches: [
    {
      id: "brute-pairs",
      name: "List + brute-force pairs",
      tagline: "Store every number in a list and let find try all pairs.",
      time: "O(1) add · O(n²) find",
      space: "O(n)",
      pseudocode: [
        "numbers = []",
        "add(number): numbers.append(number)",
        "find(value):",
        "    for i in range(len(numbers)):",
        "        for j in range(i + 1, len(numbers)):",
        "            if numbers[i] + numbers[j] == value:",
        "                return True",
        "    return False",
      ],
      code: `class TwoSum:
    def __init__(self):
        self.numbers = []
    def add(self, number):
        self.numbers.append(number)
    def find(self, value):
        for i in range(len(self.numbers)):
            for j in range(i + 1, len(self.numbers)):
                if self.numbers[i] + self.numbers[j] == value:
                    return True
        return False`,
      steps: [
        {
          title: "The simplest possible design",
          body:
            "`add` just appends to a list - nothing clever. `find` carries the burden: every pair `(i, j)` with `i < j` is tested, and `i < j` guarantees the two slots are different.\n\nWith n numbers there are n·(n−1)/2 pairs, so find is quadratic.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [{ kind: "vars", label: "TwoSum", items: [{ name: "numbers", value: "[]" }] }],
        },
        {
          title: "add(1)",
          body: "One append: the list is `[1]`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [{ kind: "array", label: "numbers", values: [1], states: { 0: "active" } }],
        },
        {
          title: "add(3) and add(5)",
          body: "Two more appends - no ordering, no checks: `[1, 3, 5]`.\n\nThe structure is now ready for a find call.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
          ],
        },
        {
          title: "find(4): add the first pair",
          body:
            "`i = 0` and `j = 1`: the pair is `1` and `3`. Compute the sum before comparing anything: `1 + 3 = 4`.\n\nThe arc connects exactly the two cells being added.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "1 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "4 == value → return True",
          body:
            "The sum equals the requested value, so a pair exists and find stops immediately: `return True`.\n\nNo other pair needs to be checked.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "found", 1: "found", 2: "muted" },
            },
            { kind: "answer", label: "find(4)", value: "true", sub: "1 + 3 = 4" },
          ],
        },
        {
          title: "find(7): 1 + 3 = 4, too small",
          body:
            "A fresh find call restarts the loops. First pair again `1 + 3 = 4` - computed first, then compared: `4 < 7`, so this pair cannot be the answer and `j` moves right.\n\nNo pair with 1 and 3 needs to be reconsidered.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "1 + 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < 7 · move j",
            },
          ],
        },
        {
          title: "1 + 5 = 6, still too small",
          body:
            "`j` advances to 2: `1 + 5 = 6 < 7`.\n\nNow `j` has run out for `i = 0`, so `i` advances to 1 and `j` restarts at 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "1 + 5", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "5",
              result: "6",
              verdict: "too-small",
              verdictText: "6 < 7 · j exhausted",
            },
          ],
        },
        {
          title: "3 + 5 = 8, too big",
          body:
            "The last pair: `i = 1`, `j = 2` → `3 + 5 = 8 > 7`.\n\nAll n·(n−1)/2 = 3 pairs have been checked and none matched.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "out", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "3 + 5", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "5",
              result: "8",
              verdict: "too-big",
              verdictText: "8 > 7 · no pairs left",
            },
          ],
        },
        {
          title: "Loops done → return False",
          body: "Every pair was tried and nothing summed to 7, so find returns False.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "answer", label: "find(7)", value: "false", sub: "no pair sums to 7" },
          ],
        },
      ],
    },
    {
      id: "sorted-two-pointers",
      name: "Sorted list + two pointers",
      tagline: "Keep the numbers sorted so find can squeeze the extremes together instead of trying every pair.",
      time: "O(n) add · O(n) find",
      space: "O(n)",
      pseudocode: [
        "numbers = []                    # kept sorted",
        "add(number): insort(numbers, number)",
        "find(value):",
        "    left, right = 0, len(numbers) - 1",
        "    while left < right:",
        "        total = numbers[left] + numbers[right]",
        "        if total == value: return True",
        "        if total < value: left += 1",
        "        else: right -= 1",
        "    return False",
      ],
      code: `from bisect import insort
class TwoSum:
    def __init__(self):
        self.numbers = []
    def add(self, number):
        insort(self.numbers, number)
    def find(self, value):
        left, right = 0, len(self.numbers) - 1
        while left < right:
            total = self.numbers[left] + self.numbers[right]
            if total == value:
                return True
            if total < value:
                left += 1
            else:
                right -= 1
        return False`,
      steps: [
        {
          title: "Keep the list sorted",
          body:
            "If `add` keeps the list **sorted** (via `insort`), find can use two pointers: the smallest and the largest remaining numbers.\n\n`insort` does a binary search plus a shift, so add costs O(n) - we trade add time for a smarter find.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [{ kind: "vars", label: "TwoSum", items: [{ name: "numbers", value: "[]" }] }],
        },
        {
          title: "add(1), add(3), add(5)",
          body:
            "Each `insort` drops the number into its sorted position: `[1, 3, 5]`.\n\nAdd 5 first and 3 later and the list would still read `[1, 3, 5]` - order is maintained for free.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers · sorted",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
          ],
        },
        {
          title: "find(4): total = 1 + 5",
          body:
            "`left = 0`, `right = 2`: the two extremes. Compute their sum first: `1 + 5 = 6`.\n\nOnly then compare with 4.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "1 + 5", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "5", result: "6", verdict: "too-big", verdictText: "6 > 4" },
          ],
        },
        {
          title: "6 > 4 → right moves to 1",
          body:
            "5 is the largest remaining number, so every sum that uses it is at least `1 + 5 = 6 > 4`. It can never be part of the answer - discard it and move `right` left.\n\nThis is the step the brute force could not take: one comparison eliminates a whole row of pairs.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "active", 2: "out" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "discarded", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "5",
              result: "6",
              verdict: "too-big",
              verdictText: "still > 4 · move right",
            },
          ],
        },
        {
          title: "total = 1 + 3 = 4",
          body: "New extremes: `1` and `3`. Compute `1 + 3 = 4` - this time it equals the target.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "active", 1: "compare", 2: "out" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "1 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4", verdict: "match", verdictText: "equals 4" },
          ],
        },
        {
          title: "Match → return True",
          body: "The sum equals the value, so find returns True.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            { kind: "answer", label: "find(4)", value: "true", sub: "1 + 3 = 4" },
          ],
        },
        {
          title: "find(7): total = 1 + 5",
          body: "A fresh call: `left = 0`, `right = 2`, and `1 + 5 = 6 < 7`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "1 + 5", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "5", result: "6", verdict: "too-small", verdictText: "6 < 7" },
          ],
        },
        {
          title: "6 < 7 → left moves to 1",
          body:
            "1 is the smallest remaining number: every sum using it is at most `1 + 5 = 6 < 7`. Discard it and move `left` right.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "out", 2: "active" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "discarded", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "5",
              result: "6",
              verdict: "too-small",
              verdictText: "still < 7 · move left",
            },
          ],
        },
        {
          title: "total = 3 + 5 = 8",
          body: "Now `3 + 5 = 8 > 7`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "out", 1: "active", 2: "compare" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "3 + 5", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "+", right: "5", result: "8", verdict: "too-big", verdictText: "8 > 7" },
          ],
        },
        {
          title: "8 > 7 → right = 1, pointers meet",
          body:
            "Discard 5: `right` becomes 1. Now `left == right`, the condition `left < right` fails, and the search ends.\n\nEvery discarded number was proven useless before being dropped, so nothing was missed.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "out", 2: "out" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "5",
              result: "8",
              verdict: "too-big",
              verdictText: "stop: left == right",
            },
          ],
        },
        {
          title: "Return False",
          body: "The pointers met without a match, so find returns False.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 3, 5],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "answer", label: "find(7)", value: "false", sub: "no pair sums to 7" },
          ],
        },
      ],
    },
    {
      id: "hash-counts",
      name: "Hash map of counts",
      tagline: "Store how many times each number was added, then probe for value − key in O(1).",
      time: "O(1) add · O(k) find",
      space: "O(n)",
      pseudocode: [
        "counts = defaultdict(int)      # number -> times added",
        "add(number): counts[number] += 1",
        "find(value):",
        "    for key in counts:",
        "        need = value - key",
        "        if need in counts and (need != key or counts[key] > 1):",
        "            return True",
        "    return False",
      ],
      code: `from collections import defaultdict
class TwoSum:
    def __init__(self):
        self.counts = defaultdict(int)
    def add(self, number):
        self.counts[number] += 1
    def find(self, value):
        for key in self.counts:
            need = value - key
            if need in self.counts and (need != key or self.counts[key] > 1):
                return True
        return False`,
      steps: [
        {
          title: "Counts, not just a set",
          body:
            "For each stored number keep **how many times** it was added. Then find flips the loop: for every stored key, compute the partner `need = value - key` and probe the dictionary - O(1) per probe.\n\nA count (not a plain set) is what makes duplicates work.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "counts", entries: [], emptyHint: "counts is empty" },
            { kind: "vars", label: "TwoSum", items: [{ name: "counts", value: "{}" }] },
          ],
        },
        {
          title: "add(1)",
          body: "`counts[1] += 1` - the first 1.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [{ kind: "hash", label: "counts", entries: [{ key: "1", value: "1", state: "new" }] }],
        },
        {
          title: "add(3)",
          body: "`counts[3] += 1`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "1", value: "1" }, { key: "3", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "add(5)",
          body:
            "`counts[5] += 1`. Adding a number twice would make its count 2 instead of adding a new row - that is how duplicates are remembered.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "1", value: "1" }, { key: "3", value: "1" }, { key: "5", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "find(4): key = 1, need = 4 − 1",
          body:
            "Iterate the keys. For `key = 1` compute the complement **before** any lookup: `need = 4 − 1 = 3`.\n\nOnly now is it meaningful to ask: was 3 ever added?",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "3", value: "1" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "calc", label: "need = value − key", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "3 is in counts → return True",
          body:
            "Probe the dictionary with 3: found. Since `3 != key` (3 ≠ 1), the two numbers are different entries, so `1 + 3 = 4` is a legal pair.\n\nReturn True immediately.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "3", value: "1", state: "found" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4", verdict: "match", verdictText: "equals 4" },
            { kind: "answer", label: "find(4)", value: "true", sub: "1 + 3 = 4" },
          ],
        },
        {
          title: "find(7): key = 1 → need = 6",
          body:
            "A fresh find call. `key = 1` gives `need = 7 − 1 = 6`. Compute it first, then probe: 6 is **not** in counts, so no pair contains 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "need = value − key", left: "7", op: "−", right: "1", result: "6" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "3", value: "1", state: "muted" },
                { key: "5", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "key", value: "1" },
                { name: "need", value: "6" },
                { name: "lookup", value: "miss", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "key = 3 → need = 4",
          body: "`7 − 3 = 4`. Probe: 4 was never added either.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "need = value − key", left: "7", op: "−", right: "3", result: "4" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "3", value: "1", state: "active" },
                { key: "5", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "key", value: "3" },
                { name: "need", value: "4" },
                { name: "lookup", value: "miss", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "key = 5 → need = 2",
          body: "`7 − 5 = 2`. Missing as well - every key has now been tried.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "need = value − key", left: "7", op: "−", right: "5", result: "2" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "3", value: "1", state: "muted" },
                { key: "5", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "key", value: "5" },
                { name: "need", value: "2" },
                { name: "lookup", value: "miss", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "No pair → return False",
          body:
            "No key found a partner, so find returns False.\n\nThe count check also protects the case `need == key`: if only one 1 were stored, `find(2)` would compute `need = 1` but `counts[1] == 1`, so the same element is correctly refused.",
          pseudoLine: 8,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why the count, not a set",
            text: "A set could not tell one stored 1 from two. counts[key] > 1 allows a number to pair with itself only when it was really added twice.",
          },
          visual: [
            {
              kind: "hash",
              label: "counts (final)",
              entries: [{ key: "1", value: "1" }, { key: "3", value: "1" }, { key: "5", value: "1" }],
            },
            { kind: "answer", label: "find(7)", value: "false", sub: "no pair sums to 7" },
          ],
        },
      ],
    },
  ],
};
