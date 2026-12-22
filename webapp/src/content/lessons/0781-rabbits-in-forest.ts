import type { Lesson } from "../../lib/types";

export const rabbitsInForest: Lesson = {
  question: 781,
  statement:
    "In a forest, each rabbit has some color. A subset of the rabbits tell you how many other rabbits of the same color are in the forest. Given their `answers`, return the minimum number of rabbits that could be in the forest.",
  example: {
    input: "answers = [1, 1, 2]",
    output: "5",
    explanation:
      "The two rabbits answering 1 can be the only two of their color. The rabbit answering 2 needs a group of 3, so 2 + 3 = 5 rabbits at least.",
  },
  tags: ["Hash Table", "Math", "Greedy", "Counting"],
  approaches: [
    {
      id: "open-groups",
      name: "Open groups",
      tagline: "Keep one open color group per answer and open a new one only when it is full.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "slots = {}                 # answer k -> free seats in the open group",
        "total = 0",
        "for k in answers:",
        "    if slots.get(k, 0) == 0:",
        "        slots[k] = k + 1   # open a new color group",
        "        total += slots[k]",
        "    slots[k] -= 1          # this rabbit takes a seat",
        "return total",
      ],
      code: `def num_rabbits(answers):
    slots = {}
    total = 0
    for k in answers:
        if slots.get(k, 0) == 0:
            slots[k] = k + 1
            total += slots[k]
        slots[k] -= 1
    return total`,
      steps: [
        {
          title: "Each answer hides a group",
          body:
            "A rabbit answering `k` says there are `k` other rabbits of its color, so its color group holds exactly `k + 1` rabbits. We never need the real colors - only how many seats are left in the group being filled.\n\n`slots[k]` = free seats for answer `k`, `total` = rabbits counted so far. Nothing is open yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "answers", values: [1, 1, 2] },
            { kind: "hash", label: "slots", entries: [], emptyHint: "no groups open yet" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "k = 1: check free seats",
          body:
            "First rabbit: `k = 1`. Before deciding anything, look up its open group: `slots.get(1, 0)` - nothing is stored yet, so **0 free seats**.\n\nZero seats means this rabbit cannot join anyone; a group must be opened.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "answers",
              values: [1, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "hash", label: "slots", entries: [], emptyHint: "slots.get(1, 0) = 0" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "free seats", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Open a group: 1 + 1 = 2 seats",
          body:
            "A group for answer 1 holds `k + 1 = 2` rabbits, so it opens with 2 seats: `slots[1] = 2`.\n\nThe group size is the key number - it is how many rabbits this color will add.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "answers",
              values: [1, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "calc", label: "group size = k + 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "hash", label: "slots", entries: [{ key: "1", value: "2 seats", state: "new" }] },
          ],
        },
        {
          title: "Count the whole group: total = 2",
          body:
            "An opened group adds **all** of its seats to the total, even seats that may stay empty (a silent rabbit could fill them). `total = 0 + 2 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "total", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "The rabbit sits: 2 − 1 = 1",
          body:
            "The rabbit takes one of the seats: `slots[1] = 2 - 1 = 1`. One seat stays free for a possible second rabbit of that color.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "seat taken", left: "2", op: "−", right: "1", result: "1" },
            { kind: "hash", label: "slots", entries: [{ key: "1", value: "1 seat" }] },
          ],
        },
        {
          title: "Second rabbit: 1 seat free → join",
          body:
            "Another rabbit answers 1. Lookup: `slots.get(1, 0) = 1`, which is not 0, so **no new group** opens and `total` stays 2.\n\nIt simply takes the remaining seat.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "answers",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "k", index: 1 }],
            },
            { kind: "hash", label: "slots", entries: [{ key: "1", value: "1 seat", state: "active" }] },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "Group full: 1 − 1 = 0",
          body:
            "After the seat is taken, `slots[1] = 0`: the group is full. A third rabbit answering 1 would have to open a fresh group of 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "hash", label: "slots", entries: [{ key: "1", value: "0 seats · full" }] },
          ],
        },
        {
          title: "k = 2: open a group of 3",
          body:
            "The last rabbit answers 2. `slots.get(2, 0) = 0`, so a new group opens: `slots[2] = 2 + 1 = 3` seats.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "answers",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "k", index: 2 }],
            },
            { kind: "calc", label: "group size = k + 1", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "hash",
              label: "slots",
              entries: [
                { key: "1", value: "0 seats" },
                { key: "2", value: "3 seats", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add it: total = 2 + 3 = 5",
          body:
            "The new group contributes all 3 seats: `total = 2 + 3 = 5`. Every rabbit now has a seat, so 5 is the smallest forest consistent with the answers.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "total", left: "2", op: "+", right: "3", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "Two rabbits of one color (both answered 1) plus three of another color (one answered 2). Return `5`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "answers",
              values: [1, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "one group of 2 + one group of 3" },
          ],
        },
      ],
    },
    {
      id: "sort-runs",
      name: "Sort + scan runs",
      tagline: "Sort so equal answers sit together, then handle each run with the ceiling formula.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "sort answers",
        "total = 0",
        "i = 0",
        "while i < n:",
        "    k = answers[i]",
        "    scan the run of k → count",
        "    groups = ceil(count / (k + 1))",
        "    total += groups * (k + 1)",
        "    i = i + count",
        "return total",
      ],
      code: `def num_rabbits(answers):
    answers.sort()
    total = 0
    i = 0
    while i < len(answers):
        k = answers[i]
        j = i
        while j < len(answers) and answers[j] == k:
            j += 1
        count = j - i
        groups = (count + k) // (k + 1)
        total += groups * (k + 1)
        i = j
    return total`,
      steps: [
        {
          title: "Sort equal answers together",
          body:
            "After sorting, all rabbits that gave the same answer form one contiguous run, so a single formula can process a whole run at a time.\n\n`[1, 1, 2]` is already sorted here.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "answers (sorted)", values: [1, 1, 2] },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "First run: count the 1s",
          body:
            "`i = 0` points at the first 1. The inner loop moves `j` over both 1s, stopping at index 2, so `count = j - i = 2 - 0 = 2`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "answers",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "j", value: "2" }, { name: "count", value: "2" }] },
          ],
        },
        {
          title: "How many groups of 2?",
          body:
            "Each group for answer 1 holds `1 + 1 = 2` rabbits, and we have 2 of them, so 1 group is enough.\n\nThe code computes it as `(count + k) // (k + 1) = (2 + 1) // 2 = 1`: adding `k` before the floor division turns it into a ceiling.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "count + k", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "calc",
              label: "÷ (k + 1)",
              left: "3",
              op: "//",
              right: "2",
              result: "1",
              verdictText: "ceil(2 / 2) = 1 group",
            },
            { kind: "vars", items: [{ name: "k", value: "1" }, { name: "count", value: "2" }] },
          ],
        },
        {
          title: "total = 0 + 1 × 2 = 2",
          body: "One group of 2 rabbits: `total = 0 + 1 × 2 = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "groups × (k + 1)", left: "1", op: "×", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Next run: the single 2",
          body:
            "`i` jumps to 2, the start of the next run. Only one rabbit answered 2, so `count = 3 - 2 = 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "answers",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "j", value: "3" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "Group size 3 → one group",
          body:
            "For answer 2 a group holds 3 rabbits, so `(1 + 2) // 3 = 1` group. One rabbit answering 2 already forces a color group of 3.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "count + k", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "calc",
              label: "÷ (k + 1)",
              left: "3",
              op: "//",
              right: "3",
              result: "1",
              verdictText: "ceil(1 / 3) = 1 group",
            },
          ],
        },
        {
          title: "total = 2 + 1 × 3 = 5",
          body: "One group of 3: `total = 2 + 3 = 5`. No runs are left.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "groups × (k + 1)", left: "1", op: "×", right: "3", result: "3" },
            { kind: "calc", label: "total", left: "2", op: "+", right: "3", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body: "Every run was processed once. Return `5`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n log n) time · O(1) extra space" }],
        },
      ],
    },
    {
      id: "count-answers",
      name: "Count answers",
      tagline: "Tally how many rabbits gave each answer, then add whole groups per distinct answer.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count = frequency of every answer",
        "total = 0",
        "for k, v in count:",
        "    groups = ceil(v / (k + 1))",
        "    total += groups * (k + 1)",
        "return total",
      ],
      code: `from collections import Counter

def num_rabbits(answers):
    count = Counter(answers)
    total = 0
    for k, v in count.items():
        groups = (v + k) // (k + 1)
        total += groups * (k + 1)
    return total`,
      steps: [
        {
          title: "Tally each answer once",
          body:
            "`[1, 1, 2]` becomes `{1: 2, 2: 1}`. From now on the order of the array no longer matters - only how many rabbits gave each answer.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "answers",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2 rabbits", state: "new" },
                { key: "2", value: "1 rabbit", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "k = 1, v = 2 → one group",
          body:
            "For `k = 1` there are `v = 2` rabbits and a group holds `k + 1 = 2`, so `(v + k) // (k + 1) = (2 + 1) // 2 = 1` group.\n\nWhy a ceiling? `(v + k) // (k + 1)` equals `ceil(v / (k + 1))` because `k` is smaller than `k + 1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "group size = k + 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "v + k", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "calc",
              label: "÷ (k + 1)",
              left: "3",
              op: "//",
              right: "2",
              result: "1",
              verdictText: "ceil(2 / 2) = 1 group",
            },
          ],
        },
        {
          title: "total = 0 + 1 × 2 = 2",
          body: "One group of 2 rabbits: `total = 0 + 2 = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2 rabbits", state: "active" },
                { key: "2", value: "1 rabbit" },
              ],
            },
            { kind: "calc", label: "groups × (k + 1)", left: "1", op: "×", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "k = 2, v = 1 → one group of 3",
          body:
            "Next distinct answer: `k = 2`, `v = 1`. A group holds 3, and `(1 + 2) // 3 = 1` group.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2 rabbits", state: "muted" },
                { key: "2", value: "1 rabbit", state: "active" },
              ],
            },
            { kind: "calc", label: "group size = k + 1", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "calc",
              label: "÷ (k + 1)",
              left: "3",
              op: "//",
              right: "3",
              result: "1",
              verdictText: "ceil(1 / 3) = 1 group",
            },
          ],
        },
        {
          title: "total = 2 + 1 × 3 = 5",
          body: "Add the second group: `total = 2 + 3 = 5`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "groups × (k + 1)", left: "1", op: "×", right: "3", result: "3" },
            { kind: "calc", label: "total", left: "2", op: "+", right: "3", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "Every distinct answer contributes `ceil(v / (k + 1)) × (k + 1)` rabbits and the groups never overlap, so the sum is the minimum. Return `5`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count (final)",
              entries: [
                { key: "1", value: "2 rabbits" },
                { key: "2", value: "1 rabbit" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
