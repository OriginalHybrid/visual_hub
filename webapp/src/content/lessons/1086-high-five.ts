import type { Lesson } from "../../lib/types";

export const highFive: Lesson = {
  question: 1086,
  statement:
    "Given `items`, a list of `[student_id, score]` pairs, return each student's ID paired with the average of their five highest scores. The average uses integer division (it is truncated, not rounded), and the answer must be sorted by ID.",
  example: {
    input: "items = [[1,91],[1,92],[2,93],[2,97],[1,60],[2,77],[1,65],[1,87],[1,100],[2,100],[2,76]]",
    output: "[[1,87],[2,88]]",
    explanation:
      "Student 1: top five 100, 92, 91, 87, 65 → 435 // 5 = 87. Student 2: top five 100, 97, 93, 77, 76 → 443 // 5 = 88.",
  },
  tags: ["Array", "Hash Table", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "group-sort",
      name: "Group + sort",
      tagline: "Collect every score per student, sort each list descending, average the first five.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "scores = {}                   # id -> all scores",
        "for i, val in items:",
        "    scores.setdefault(i, []).append(val)",
        "result = []",
        "for i in sorted(scores):",
        "    top = sorted(scores[i], reverse=True)[:5]",
        "    result.append([i, sum(top) // len(top)])",
        "return result",
      ],
      code: `def high_five(items):
    scores = {}
    for i, val in items:
        scores.setdefault(i, []).append(val)
    result = []
    for i in sorted(scores):
        top = sorted(scores[i], reverse=True)[:5]
        result.append([i, sum(top) // len(top)])
    return result`,
      steps: [
        {
          title: "Group every score by student",
          body:
            "`items` holds `[id, score]` pairs and one student appears many times, so the first job is to put all scores of each student in one list.\n\nStart with an empty dictionary `scores`; the loop appends each pair's score to its student's list.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                [1, 91],
                [1, 92],
                [2, 93],
                [2, 97],
                [1, 60],
                [2, 77],
                [1, 65],
                [1, 87],
                [1, 100],
                [2, 100],
                [2, 76],
              ],
            },
            { kind: "hash", label: "scores", entries: [], emptyHint: "no students yet" },
            { kind: "vars", items: [{ name: "pairs", value: "11" }] },
          ],
        },
        {
          title: "First pair: 1 → 91",
          body:
            "Take `items[0] = [1, 91]`. `setdefault(1, [])` finds no list yet and creates an empty one, then `append(91)` makes it `[91]`.\n\nOne row appears in `scores`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                [1, 91],
                [1, 92],
                [2, 93],
                [2, 97],
                [1, 60],
                [2, 77],
                [1, 65],
                [1, 87],
                [1, 100],
                [2, 100],
                [2, 76],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "hash", label: "scores", entries: [{ key: "1", value: "[91]", state: "new" }] },
            { kind: "vars", items: [{ name: "scores[1]", value: "[] + 91 → [91]" }] },
          ],
        },
        {
          title: "After the pass: two students",
          body:
            "Repeating for all 11 pairs gives student 1 six scores and student 2 five scores.\n\nThe order inside each list is the item order - nothing is sorted yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "scores",
              entries: [
                { key: "1", value: "91, 92, 60, 65, 87, 100" },
                { key: "2", value: "93, 97, 77, 100, 76" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(scores[1])", value: "6" },
                { name: "len(scores[2])", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Student 1: sort, keep top five",
          body:
            "Sort student 1's six scores descending and slice `[:5]`: `[100, 92, 91, 87, 65, 60] → [100, 92, 91, 87, 65]`. The lowest score 60 is dropped.\n\nAdd the five kept scores: 100 + 92 + 91 + 87 + 65 = 435.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted(scores[1], reverse=True)[:5]",
              values: [100, 92, 91, 87, 65, 60],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "out" },
              caption: "top five sum: 100 + 92 + 91 + 87 + 65 = 435",
            },
            {
              kind: "hash",
              label: "scores",
              entries: [
                { key: "1", value: "91, 92, 60, 65, 87, 100", state: "active" },
                { key: "2", value: "93, 97, 77, 100, 76" },
              ],
            },
          ],
        },
        {
          title: "Average: 435 // 5 = 87",
          body:
            "`sum(top) // len(top)` divides the total by the number of kept scores. 435 / 5 = 87 exactly, so student 1 gets `[1, 87]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "average for student 1", left: "435", op: "//", right: "5", result: "87" },
            { kind: "hash", label: "result", entries: [{ key: "1", value: "87", state: "new" }] },
          ],
        },
        {
          title: "Student 2: all five count",
          body:
            "Student 2 has exactly five scores, so `[:5]` keeps every one: `[100, 97, 93, 77, 76]`.\n\nSum: 100 + 97 + 93 + 77 + 76 = 443.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted(scores[2], reverse=True)[:5]",
              values: [100, 97, 93, 77, 76],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "five scores → nothing is dropped",
            },
            { kind: "hash", label: "result", entries: [{ key: "1", value: "87" }] },
          ],
        },
        {
          title: "Average: 443 // 5 = 88",
          body:
            "443 / 5 = 88.6, and `//` truncates to 88 - it does not round. Append `[2, 88]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "average for student 2",
              left: "443",
              op: "//",
              right: "5",
              result: "88",
              verdictText: "88.6 is truncated to 88",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "1", value: "87" },
                { key: "2", value: "88", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return in ID order",
          body:
            "`sorted(scores)` visits the students from smallest ID to largest, so the answer is already ordered: `[[1, 87], [2, 88]]`.\n\nEvery score is collected once and each list is sorted once - O(n log n).",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "1", value: "87" },
                { key: "2", value: "88" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1, 87], [2, 88]]",
              sub: "top-five average per student, ordered by ID",
            },
          ],
        },
      ],
    },
    {
      id: "bounded-sorted-list",
      name: "Bounded sorted list",
      tagline: "Keep each student's list sorted with bisect and never let it grow past five.",
      time: "O(n · 5)",
      space: "O(ids · 5)",
      pseudocode: [
        "best = {}",
        "for i, val in items:",
        "    lst = best.setdefault(i, [])",
        "    bisect.insort(lst, val)      # stays sorted",
        "    if len(lst) > 5:",
        "        lst.pop(0)              # smallest leaves",
        "result = []",
        "for i in sorted(best):",
        "    result.append([i, sum(best[i]) // len(best[i])])",
        "return result",
      ],
      code: `import bisect

def high_five(items):
    best = {}
    for i, val in items:
        lst = best.setdefault(i, [])
        bisect.insort(lst, val)
        if len(lst) > 5:
            lst.pop(0)
    result = []
    for i in sorted(best):
        result.append([i, sum(best[i]) // len(best[i])])
    return result`,
      steps: [
        {
          title: "Keep a sorted shortlist per student",
          body:
            "Instead of storing every score and sorting at the end, keep each student's list sorted at all times and capped at five. `bisect.insort` inserts a value at its sorted position; `pop(0)` removes the smallest.\n\nFirst score: `bisect` finds position 0 in the empty list and inserts 91.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                [1, 91],
                [1, 92],
                [2, 93],
                [2, 97],
                [1, 60],
                [2, 77],
                [1, 65],
                [1, 87],
                [1, 100],
                [2, 100],
                [2, 76],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "array", label: "best[1]", values: [91], states: { 0: "found" } },
            { kind: "hash", label: "best", entries: [{ key: "1", value: "[91]", state: "new" }] },
          ],
        },
        {
          title: "Insert 92 → position 1",
          body:
            "`bisect.insort([91], 92)` binary-searches where 92 belongs: it is greater than 91, so index 1. The list becomes `[91, 92]` - sorted and still short.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                [1, 91],
                [1, 92],
                [2, 93],
                [2, 97],
                [1, 60],
                [2, 77],
                [1, 65],
                [1, 87],
                [1, 100],
                [2, 100],
                [2, 76],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
            },
            { kind: "vars", items: [{ name: "insert pos", value: "1" }] },
            { kind: "array", label: "best[1]", values: [91, 92], states: { 1: "found" } },
          ],
        },
        {
          title: "60, 65, 87 arrive → length 5",
          body:
            "Each insert keeps the list sorted: after 60, 65 and 87 the shortlist is `[60, 65, 87, 91, 92]`.\n\nCheck the cap: length 5 is not greater than 5, so nothing is removed.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "best[1]",
              values: [60, 65, 87, 91, 92],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "len", value: "5" },
                { name: "5 > 5", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Insert 100 → position 5",
          body:
            "The sixth score is 100, the largest so far, so `bisect` puts it at the end: `[60, 65, 87, 91, 92, 100]`.\n\nThe list is now longer than five.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "best[1]",
              values: [60, 65, 87, 91, 92, 100],
              states: { 5: "found" },
              caption: "100 lands after every stored score",
            },
            {
              kind: "vars",
              items: [
                { name: "insert pos", value: "5" },
                { name: "len", value: "6" },
              ],
            },
          ],
        },
        {
          title: "6 > 5 → the smallest leaves",
          body:
            "The cap check is now true. The list is sorted, so the smallest score sits at index 0: 60. `pop(0)` removes it, leaving exactly the top five: `[65, 87, 91, 92, 100]`.\n\nSum: 65 + 87 + 91 + 92 + 100 = 435.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "6 > 5", value: "true", state: "found" },
                { name: "pop(0)", value: "60", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "best[1]",
              values: [65, 87, 91, 92, 100],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "sum = 435",
            },
          ],
        },
        {
          title: "Student 2 never overflows",
          body:
            "Student 2 has exactly five scores: 93, 97, 77, 100, 76 sort to `[76, 77, 93, 97, 100]`. Every insert happened while the length was below 5, so the cap never triggered.\n\nSum: 76 + 77 + 93 + 97 + 100 = 443.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "best[2]",
              values: [76, 77, 93, 97, 100],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "sum = 443",
            },
            {
              kind: "vars",
              items: [
                { name: "len", value: "5" },
                { name: "5 > 5", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Average both shortlists",
          body:
            "For each ID in sorted order: `sum(best[i]) // len(best[i])`.\n\nStudent 1: 435 // 5 = 87. Student 2: 443 // 5 = 88.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "435", op: "//", right: "5", result: "87" },
            { kind: "calc", left: "443", op: "//", right: "5", result: "88" },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "1", value: "87" },
                { key: "2", value: "88", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return two rows",
          body:
            "Each insert touches a list of at most six values and each pop is O(1) from the front of a tiny list, so the pass is O(n · 5) - effectively linear, with no heap needed.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "1", value: "87" },
                { key: "2", value: "88" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1, 87], [2, 88]]",
              sub: "O(n · 5) time · O(ids · 5) space",
            },
          ],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Min-heap of five",
      tagline: "A heap per student: push every score, and when a sixth arrives the minimum pops itself out.",
      time: "O(n log 5) ≈ O(n)",
      space: "O(ids · 5)",
      pseudocode: [
        "heaps = {}",
        "for i, val in items:",
        "    heapq.heappush(heaps.setdefault(i, []), val)",
        "    if len(heaps[i]) > 5:",
        "        heapq.heappop(heaps[i])    # removes the minimum",
        "result = []",
        "for i in sorted(heaps):",
        "    heap = heaps[i]",
        "    result.append([i, sum(heap) // len(heap)])",
        "return result",
      ],
      code: `import heapq

def high_five(items):
    heaps = {}
    for i, val in items:
        heapq.heappush(heaps.setdefault(i, []), val)
        if len(heaps[i]) > 5:
            heapq.heappop(heaps[i])
    result = []
    for i in sorted(heaps):
        heap = heaps[i]
        result.append([i, sum(heap) // len(heap)])
    return result`,
      steps: [
        {
          title: "A min-heap per student",
          body:
            "A min-heap always keeps its **smallest** element on top - exactly the score we want to throw away once a student has more than five. No sorting needed.\n\n`heaps` maps each ID to its heap; it starts empty.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                [1, 91],
                [1, 92],
                [2, 93],
                [2, 97],
                [1, 60],
                [2, 77],
                [1, 65],
                [1, 87],
                [1, 100],
                [2, 100],
                [2, 76],
              ],
            },
            { kind: "hash", label: "heaps", entries: [], emptyHint: "no heaps yet" },
            { kind: "vars", items: [{ name: "cap", value: "5" }] },
          ],
        },
        {
          title: "Push 91, 92, 60",
          body:
            "Each push sifts the new value up while it is smaller than its parent:\n\n91 → `[91]`, then 92 → `[91, 92]`, then 60 → `[60, 92, 91]` (60 bubbles above 91). The array form is not sorted - only the root is guaranteed minimal.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "heap for id 1",
              values: [60, 92, 91],
              pointers: [{ name: "min", index: 0, tone: "mint" }],
              caption: "array form of the heap",
            },
            { kind: "vars", items: [{ name: "pushed", value: "91, 92, 60" }] },
          ],
        },
        {
          title: "Push 65, 87 → exactly five",
          body:
            "65 lands under 60: `[60, 65, 91, 92]`. Then 87: `[60, 65, 91, 92, 87]`.\n\nLength 5 is not greater than 5, so every score stays.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heap for id 1",
              values: [60, 65, 91, 92, 87],
              pointers: [{ name: "min", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "len", value: "5" },
                { name: "5 > 5", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Push 100 → six elements",
          body:
            "100 is larger than its parent 91, so it stays at the end: `[60, 65, 91, 92, 87, 100]`.\n\nThe length is now 6 - one score too many.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "heap for id 1",
              values: [60, 65, 91, 92, 87, 100],
              states: { 5: "found" },
              pointers: [{ name: "min", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "len", value: "6" }] },
          ],
        },
        {
          title: "6 > 5 → pop the minimum 60",
          body:
            "The check `6 > 5` is true. The root holds the smallest kept score - 60 - so `heappop` removes exactly it and re-sifts: `[65, 87, 91, 92, 100]`.\n\nThe heap now holds the top five; its internal order does not matter for the sum: 65 + 87 + 91 + 92 + 100 = 435.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "6 > 5", value: "true", state: "found" },
                { name: "popped", value: "60", state: "active" },
                { name: "len", value: "5" },
              ],
            },
            {
              kind: "array",
              label: "heap for id 1",
              values: [65, 87, 91, 92, 100],
              pointers: [{ name: "min", index: 0, tone: "mint" }],
              caption: "sum = 435",
            },
          ],
        },
        {
          title: "Student 2: five pushes, no pop",
          body:
            "Pushing 93, 97, 77, 100, 76 gives `[76, 77, 93, 100, 97]`. The root is 76, the minimum.\n\nLength 5, so `5 > 5` is false and nothing is popped. Sum: 76 + 77 + 93 + 100 + 97 = 443.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heap for id 2",
              values: [76, 77, 93, 100, 97],
              pointers: [{ name: "min", index: 0, tone: "mint" }],
              caption: "sum = 443",
            },
            {
              kind: "vars",
              items: [
                { name: "len", value: "5" },
                { name: "5 > 5", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Average the heaps",
          body:
            "For each ID in sorted order: `sum(heap) // len(heap)`.\n\n435 // 5 = 87 and 443 // 5 = 88.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "435", op: "//", right: "5", result: "87" },
            { kind: "calc", left: "443", op: "//", right: "5", result: "88" },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "1", value: "87" },
                { key: "2", value: "88", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return [[1, 87], [2, 88]]",
          body:
            "Every score is pushed once and popped at most once, and each heap operation costs O(log 5) - constant. The whole pass is O(n), optimal since every score must be read at least once.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "1", value: "87" },
                { key: "2", value: "88" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1, 87], [2, 88]]",
              sub: "O(n log 5) ≈ O(n) time · O(ids · 5) space",
            },
          ],
        },
      ],
    },
  ],
};
