import type { Lesson } from "../../lib/types";

const ARR = [3, 3, 3, 3, 5, 5, 5, 2, 2, 7];

export const reduceArraySizeToTheHalf: Lesson = {
  question: 1338,
  statement:
    "You are given an integer array `arr`. You can choose a set of integers and remove all the occurrences of those integers from the array. Return the minimum size of the set so that at least half of the integers of the array are removed.",
  example: {
    input: "arr = [3,3,3,3,5,5,5,2,2,7]",
    output: "2",
    explanation:
      "Frequencies are 3→4, 5→3, 2→2, 7→1. Removing {3, 5} deletes 4 + 3 = 7 ≥ 5 elements (half of 10); a single value deletes at most 4, so 2 is the minimum.",
  },
  tags: ["Array", "Hash Table", "Greedy", "Sorting", "Heap (Priority Queue)", "Counting"],
  approaches: [
    {
      id: "sort-counts",
      name: "Count + sort",
      tagline: "Count every value, sort the counts, and keep removing the most frequent value until half is gone.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "need = (len(arr) + 1) // 2",
        "counts = frequencies of each value, sorted descending",
        "removed = 0",
        "for taken, c in enumerate(counts, start=1):",
        "    removed += c",
        "    if removed >= need: return taken",
      ],
      code: `from collections import Counter

def min_set_size(arr):
    need = (len(arr) + 1) // 2          # at least half, rounded up
    counts = sorted(Counter(arr).values(), reverse=True)
    removed = 0
    for taken, c in enumerate(counts, 1):
        removed += c
        if removed >= need:
            return taken`,
      steps: [
        {
          title: "Count 3s and 5s",
          body:
            "One pass with `Counter` builds a frequency table. The first four elements are 3s → `counts[3] = 4`; the next three are 5s → `counts[5] = 3`.\n\nHighlighted cells are the ones currently being counted.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: ARR,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "visited", 5: "visited", 6: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "3", value: "4", state: "new" },
                { key: "5", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count 2s and 7",
          body:
            "Two 2s and a single 7 finish the table: `{3: 4, 5: 3, 2: 2, 7: 1}` - four distinct values over ten elements.\n\nThe biggest group (the 3s) can delete 4 elements on its own; the 7 deletes just 1.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: ARR,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "3", value: "4" },
                { key: "5", value: "3" },
                { key: "2", value: "2", state: "new" },
                { key: "7", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "4" }, { name: "n", value: "10" }] },
          ],
        },
        {
          title: "How many must go? Half = 5",
          body:
            "At least half of the ten elements must be removed: `(10 + 1) // 2 = 5`. The `+1` makes the formula round up, which matters when the length is odd.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "need", left: "(10 + 1)", op: "//", right: "2", result: "5", verdictText: "at least half of 10, rounded up" },
          ],
        },
        {
          title: "Sort counts: [4, 3, 2, 1]",
          body:
            "Each chosen value deletes exactly its frequency, so the best move is always the largest frequency left. Sort them descending: `4, 3, 2, 1`.\n\nThe value under each count says which group it belongs to.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted counts",
              values: [4, 3, 2, 1],
              indexLabels: ["3", "5", "2", "7"],
              caption: "count · under it: the value it belongs to",
            },
            {
              kind: "bars",
              label: "frequencies",
              values: [4, 3, 2, 1],
              caption: "tallest first - greedy order",
            },
          ],
        },
        {
          title: "Take 4 → 4 < 5",
          body:
            "Remove the 3s: `removed = 0 + 4 = 4`.\n\nFour elements is not half yet, so keep going.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted counts",
              values: [4, 3, 2, 1],
              indexLabels: ["3", "5", "2", "7"],
              states: { 0: "found", 1: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4", verdict: "too-small", verdictText: "4 < 5 · keep going" },
          ],
        },
        {
          title: "Take 3 → 4 + 3 = 7 ≥ 5",
          body:
            "Remove the 5s too: `removed = 4 + 3 = 7`.\n\nSeven is at least five, so the set `{3, 5}` of size 2 is enough - and one value was never enough, so 2 is minimal.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted counts",
              values: [4, 3, 2, 1],
              indexLabels: ["3", "5", "2", "7"],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
            },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7", verdict: "match", verdictText: "7 ≥ 5 · enough" },
          ],
        },
        {
          title: "Return 2",
          body:
            "Two values were taken when the target was reached: `return taken = 2`.\n\nSorting all counts is simple, but it does more work than necessary - the next approaches use the same greedy idea with better machinery.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "the set {3, 5} removes 7 of 10 elements" },
          ],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap",
      tagline: "Same greedy choice, but pop the largest frequency on demand instead of sorting everything.",
      time: "O(n + d log d)",
      space: "O(d)",
      pseudocode: [
        "need = (len(arr) + 1) // 2",
        "heap = negated frequencies of each value",
        "heapify(heap)",
        "removed = taken = 0",
        "while removed < need:",
        "    removed -= heappop(heap)      # pops the most frequent value",
        "    taken += 1",
        "return taken",
      ],
      code: `import heapq
from collections import Counter

def min_set_size(arr):
    need = (len(arr) + 1) // 2
    heap = [-c for c in Counter(arr).values()]
    heapq.heapify(heap)              # most frequent value = smallest negative
    removed = taken = 0
    while removed < need:
        removed -= heapq.heappop(heap)
        taken += 1
    return taken`,
      steps: [
        {
          title: "Store negated counts",
          body:
            "Python's `heapq` is a min-heap. Negating every count turns it into a max-heap on the real counts: the most frequent group is the smallest negative number.\n\nCounts `4, 3, 2, 1` become `-4, -3, -2, -1`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "3", value: "4" },
                { key: "5", value: "3" },
                { key: "2", value: "2" },
                { key: "7", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "heap (negated counts)",
              values: [-4, -3, -2, -1],
              caption: "same numbers, all negated",
            },
          ],
        },
        {
          title: "Heapify: root = most frequent",
          body:
            "`heapify` rearranges the list into heap order in linear time. Here it is already valid: `-4` at the root is smaller than its children.\n\nThe root is always the next value we would remove.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heap (negated counts)",
              values: [-4, -3, -2, -1],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            { kind: "vars", items: [{ name: "need", value: "5" }] },
          ],
        },
        {
          title: "Pop -4 → removed = 4",
          body:
            "`heappop` returns the root `-4`, and `removed -= (-4)` adds 4.\n\nThe heap repairs itself: `-1` moves to the root and sinks below `-3`, leaving `[-3, -1, -2]`. Four is still below five.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap after pop",
              values: [-3, -1, -2],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            { kind: "calc", left: "0", op: "−", right: "(−4)", result: "4", verdict: "too-small", verdictText: "4 < 5 · pop again" },
            { kind: "vars", items: [{ name: "taken", value: "1" }] },
          ],
        },
        {
          title: "Pop -3 → 4 + 3 = 7 ≥ 5",
          body:
            "The next root is `-3`, so `removed = 4 + 3 = 7` and `taken = 2`.\n\nSeven is at least five - the while condition is about to fail.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap after pop",
              values: [-2, -1],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7", verdict: "match", verdictText: "7 ≥ 5 · done" },
            { kind: "vars", items: [{ name: "taken", value: "2" }] },
          ],
        },
        {
          title: "Loop ends: removed = 7",
          body:
            "`removed < need` is now false (`7 < 5` fails), so the loop exits with `taken = 2`.\n\nOnly two pops were needed - the heap never had to order the entire frequency list.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "removed", value: "7", state: "found" },
                { name: "need", value: "5" },
                { name: "taken", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body: "The minimum set size is `2`: no single value removes five elements, and `{3, 5}` removes seven.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n + d log d) with d distinct values" }],
        },
      ],
    },
    {
      id: "counting-sort",
      name: "Counting sort on frequencies",
      tagline: "Frequencies are bounded by n, so bucket them and walk the buckets from high to low - O(n), no comparisons.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "freq = count of each value",
        "bucket[c] = how many values appear exactly c times",
        "need = (n + 1) // 2",
        "removed = taken = 0",
        "for c from n down to 1:",
        "    if bucket[c] == 0: continue",
        "    use = min(bucket[c], ceil((need - removed) / c))",
        "    taken += use",
        "    removed += use * c",
        "    if removed >= need: break",
        "return taken",
      ],
      code: `from collections import Counter

def min_set_size(arr):
    n = len(arr)
    freq = Counter(arr)
    bucket = [0] * (n + 1)            # bucket[c]: values appearing c times
    for c in freq.values():
        bucket[c] += 1
    need = (n + 1) // 2
    removed = taken = 0
    for c in range(n, 0, -1):         # largest frequencies first
        if bucket[c] == 0:
            continue
        use = min(bucket[c], (need - removed + c - 1) // c)
        taken += use
        removed += use * c
        if removed >= need:
            break
    return taken`,
      steps: [
        {
          title: "Count the values",
          body:
            "Start with the frequency table again: `{3: 4, 5: 3, 2: 2, 7: 1}`, over `n = 10` elements.\n\nInstead of sorting these four numbers, we will index them by size.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "3", value: "4" },
                { key: "5", value: "3" },
                { key: "2", value: "2" },
                { key: "7", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "10" }] },
          ],
        },
        {
          title: "Bucket the frequencies",
          body:
            "`bucket[c]` counts how many values occur exactly `c` times. The counts are 4, 3, 2 and 1 - all different - so `bucket[4] = bucket[3] = bucket[2] = bucket[1] = 1`.\n\nA frequency can never exceed `n`, so an array of length `n + 1` is enough.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "bucket[c] = number of values with frequency c",
            },
            { kind: "vars", items: [{ name: "distinct", value: "4" }, { name: "sum of buckets", value: "4" }] },
          ],
        },
        {
          title: "need = 5 again",
          body: "Same target as before: at least half of 10, rounded up, is 5.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "need", left: "(10 + 1)", op: "//", right: "2", result: "5" },
          ],
        },
        {
          title: "Scan down: buckets 10…5 are empty",
          body:
            "Walking `c` from 10 downwards visits the largest frequencies first - exactly the greedy order, without sorting.\n\nNo value appears 5 or more times, so every bucket above 4 is empty and skipped by `continue`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "muted", 6: "muted", 7: "muted", 8: "muted", 9: "muted", 10: "muted" },
              pointers: [{ name: "c", index: 10 }],
            },
          ],
        },
        {
          title: "c = 4: one value of size 4",
          body:
            "`bucket[4] = 1` - the 3s. We still need 5 elements and `ceil(5 / 4) = 2` values would suffice, but only 1 exists, so `use = 1`.\n\n`removed = 1 · 4 = 4`, still below 5.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
              states: { 1: "found", 2: "found", 3: "found", 4: "active", 5: "muted", 6: "muted", 7: "muted", 8: "muted", 9: "muted", 10: "muted" },
              pointers: [{ name: "c", index: 4 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1×4", result: "4", verdict: "too-small", verdictText: "4 < 5 · continue" },
            { kind: "vars", items: [{ name: "taken", value: "1" }, { name: "need − removed", value: "5" }] },
          ],
        },
        {
          title: "c = 3: one more value is enough",
          body:
            "`bucket[3] = 1` - the 5s. Only `5 - 4 = 1` element is still missing, and `ceil(1 / 3) = 1`, so `use = 1`.\n\n`taken` becomes 2 and `removed` becomes 7.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
              states: { 1: "found", 2: "found", 3: "active", 4: "found", 5: "muted", 6: "muted", 7: "muted", 8: "muted", 9: "muted", 10: "muted" },
              pointers: [{ name: "c", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "need − removed", value: "1" },
                { name: "ceil(1 / 3)", value: "1", state: "active" },
                { name: "taken", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "7 ≥ 5 → break",
          body:
            "`removed = 4 + 3 = 7` reaches the target, so the loop breaks with `taken = 2`.\n\nNo comparisons were ever made between frequencies - each bucket was visited at most once.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "3", result: "7", verdict: "match", verdictText: "7 ≥ 5 · break" },
            { kind: "vars", items: [{ name: "taken", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body: "The minimum set size is `2`. Counting sort wins: linear time, because frequencies live in a range of size `n`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
