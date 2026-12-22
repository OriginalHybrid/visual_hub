import type { Lesson } from "../../lib/types";

export const largestValuesFromLabels: Lesson = {
  question: 1090,
  statement:
    "You are given `n` items: item `i` has value `values[i]` and label `labels[i]`. Pick at most `num_wanted` items so that each label is used at most `use_limit` times, and maximize the sum of the picked values. Return that maximum sum.",
  example: {
    input: "values = [5,4,3,2,1], labels = [1,1,2,2,3], num_wanted = 3, use_limit = 1",
    output: "9",
    explanation:
      "Take 5 (label 1), 3 (label 2) and 1 (label 3): 5 + 3 + 1 = 9. The 4 and the 2 are skipped because labels 1 and 2 are already used once.",
  },
  tags: ["Array", "Hash Table", "Greedy", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "brute-subsets",
      name: "Brute force (all subsets)",
      tagline: "Try every subset of items and keep the best one that respects both limits.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for every subset S of the n items:",
        "    if len(S) > num_wanted: skip",
        "    count how often each label appears in S",
        "    if any label count > use_limit: skip",
        "    best = max(best, sum of values in S)",
        "return best",
      ],
      code: `def largest_vals_from_labels(values, labels, num_wanted, use_limit):
    n = len(values)
    best = 0
    for mask in range(1 << n):
        picked = [i for i in range(n) if mask >> i & 1]
        if len(picked) > num_wanted:
            continue
        counts = {}
        for i in picked:
            counts[labels[i]] = counts.get(labels[i], 0) + 1
        if any(c > use_limit for c in counts.values()):
            continue
        best = max(best, sum(values[i] for i in picked))
    return best`,
      steps: [
        {
          title: "2⁵ = 32 subsets to try",
          body:
            "`n = 5`, so `mask` runs from 0 to `(1 << 5) - 1 = 31`: every mask is one subset, and bit `i` says whether item `i` is inside. Each subset is filtered by the two limits and the best legal sum is kept.\n\nHere `num_wanted = 3` and `use_limit = 1`, so a legal subset holds at most three items and at most one item per label.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "values", values: [5, 4, 3, 2, 1] },
            { kind: "array", label: "labels", values: [1, 1, 2, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "num_wanted", value: "3" },
                { name: "use_limit", value: "1" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Subset {0, 1}: tally the labels",
          body:
            "`mask = 3` selects items 0 and 1 - values 5 and 4 - and both carry label 1. Count before judging: the tally says label 1 appears **twice**.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "values", values: [5, 4, 3, 2, 1], states: { 0: "active", 1: "active" } },
            { kind: "array", label: "labels", values: [1, 1, 2, 2, 3], states: { 0: "active", 1: "active" } },
            { kind: "hash", label: "counts", entries: [{ key: "label 1", value: "2", state: "new" }] },
          ],
        },
        {
          title: "2 > use_limit 1 → discard",
          body:
            "Now compare the tally with the limit: `2 > 1`, so the subset is illegal and `continue` jumps straight to the next mask.\n\nIt would have scored `5 + 4 = 9` - the label rule is exactly what kills it.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "array", label: "values", values: [5, 4, 3, 2, 1], states: { 0: "out", 1: "out" } },
            { kind: "hash", label: "counts", entries: [{ key: "label 1", value: "2", state: "found" }] },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "use_limit = 1",
              result: "skip",
              verdict: "too-big",
              verdictText: "two items share label 1",
            },
          ],
        },
        {
          title: "Subset {0, 2, 4}: size 3 is fine",
          body:
            "Another mask picks items 0, 2 and 4. The size test is `3 > num_wanted = 3` → false, so this subset survives - only a subset with **more than** three items is cut here.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [5, 4, 3, 2, 1],
              states: { 0: "active", 2: "active", 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "len(S)", value: "3" },
                { name: "num_wanted", value: "3" },
              ],
            },
            { kind: "calc", left: "3", op: ">", right: "3", result: "False" },
          ],
        },
        {
          title: "Labels 1, 2, 3 - all distinct → 9",
          body:
            "The tally for {0, 2, 4} is label 1 → 1, label 2 → 1, label 3 → 1: every count is ≤ `use_limit = 1`, so the subset is legal.\n\nIts sum is `5 + 3 + 1 = 9`, which beats the previous `best = 0`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "label 1", value: "1" },
                { key: "label 2", value: "1" },
                { key: "label 3", value: "1" },
              ],
            },
            { kind: "calc", left: "5 + 3", op: "+", right: "1", result: "9" },
            { kind: "vars", items: [{ name: "best", value: "9", state: "found" }] },
          ],
        },
        {
          title: "Return best = 9",
          body:
            "No other mask does better: {0, 1, 2} breaks the label limit and {0, 2} only reaches 8. So the brute force returns 9.\n\nIt is correct, but 32 subsets for n = 5 becomes about a billion for n = 30 - the motivation for a smarter order.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "5 + 3 + 1" }],
        },
      ],
    },
    {
      id: "max-heap-greedy",
      name: "Max-heap greedy",
      tagline: "Always pop the largest remaining value; take it only if its label still has room.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "heap = [(-value, label) for each item]",
        "heapify(heap)                  # top = largest value",
        "used = {}                      # label -> times taken",
        "total = 0",
        "while heap and num_wanted > 0:",
        "    val, lab = heappop(heap)",
        "    if used.get(lab, 0) >= use_limit: continue",
        "    total += -val",
        "    used[lab] = used.get(lab, 0) + 1",
        "    num_wanted -= 1",
        "return total",
      ],
      code: `import heapq

def largest_vals_from_labels(values, labels, num_wanted, use_limit):
    heap = [(-v, lab) for v, lab in zip(values, labels)]
    heapq.heapify(heap)
    used = {}
    total = 0
    while heap and num_wanted > 0:
        val, lab = heapq.heappop(heap)
        if used.get(lab, 0) >= use_limit:
            continue
        total += -val
        used[lab] = used.get(lab, 0) + 1
        num_wanted -= 1
    return total`,
      steps: [
        {
          title: "Heap of (−value, label)",
          body:
            "Python's `heapq` is a **min**-heap, so push each value negated: the smallest `-value` is the largest value. After `heapify`, the top entry is `(-5, label 1)`.\n\nThe array shows the conceptual order - the heap always hands back the largest remaining value first.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "heap (conceptual)",
              values: ["(−5, L1)", "(−4, L1)", "(−3, L2)", "(−2, L2)", "(−1, L3)"],
              pointers: [{ name: "top", index: 0 }],
              caption: "smallest −value on top = largest value",
            },
            {
              kind: "vars",
              items: [
                { name: "use_limit", value: "1" },
                { name: "num_wanted", value: "3" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "heappop → (−5, label 1)",
          body:
            "The smallest `-value` is −5, so the value is `-(-5) = 5`, with label 1. Compute the value first - the decision about label 1 comes next.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap (conceptual)",
              values: ["(−5, L1)", "(−4, L1)", "(−3, L2)", "(−2, L2)", "(−1, L3)"],
              states: { 0: "active" },
              pointers: [{ name: "popped", index: 0 }],
            },
            { kind: "calc", label: "value = −val", left: "−1", op: "×", right: "(−5)", result: "5" },
          ],
        },
        {
          title: "Label 1 used 0 times < 1 → take",
          body:
            "How often was label 1 taken so far? `used.get(1, 0) = 0` - the default, since nothing was taken yet. Compare with the limit: `0 < 1`, so this item is allowed.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "used", entries: [], emptyHint: "used[1] = 0 (default)" },
            { kind: "calc", left: "0", op: "<", right: "use_limit = 1", result: "take" },
          ],
        },
        {
          title: "Take 5: total 5, label 1 full",
          body:
            "`total += 5` → 5, `used[1] = 1`, and `num_wanted` drops to 2. Label 1 has reached its limit of 1.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "heap (conceptual)",
              values: ["(−5, L1)", "(−4, L1)", "(−3, L2)", "(−2, L2)", "(−1, L3)"],
              states: { 0: "found" },
            },
            { kind: "hash", label: "used", entries: [{ key: "label 1", value: "1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "5", state: "found" },
                { name: "num_wanted", value: "2" },
              ],
            },
          ],
        },
        {
          title: "4 is next, but label 1 is full",
          body:
            "Pop `(−4, label 1)` → value 4. The lookup gives `used[1] = 1`, and `1 ≥ use_limit = 1` → `continue`: the 4 is thrown away even though it is the largest remaining value.\n\nThat is the whole rule - a value is only usable while its label still has room.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap (conceptual)",
              values: ["(−5, L1)", "(−4, L1)", "(−3, L2)", "(−2, L2)", "(−1, L3)"],
              states: { 0: "found", 1: "out" },
              pointers: [{ name: "popped", index: 1 }],
            },
            { kind: "hash", label: "used", entries: [{ key: "label 1", value: "1", state: "found" }] },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "use_limit = 1",
              result: "skip",
              verdict: "too-big",
              verdictText: "label 1 already used once",
            },
          ],
        },
        {
          title: "Pop 3 (label 2): 0 < 1 → take",
          body:
            "`(−3, label 2)` → value 3. Label 2 was never used, so `0 < 1` and we take it: `total = 5 + 3 = 8`, `used[2] = 1`, `num_wanted = 1`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "heap (conceptual)",
              values: ["(−5, L1)", "(−4, L1)", "(−3, L2)", "(−2, L2)", "(−1, L3)"],
              states: { 0: "found", 1: "out", 2: "found" },
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "label 1", value: "1" },
                { key: "label 2", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "total", left: "5", op: "+", right: "3", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "8", state: "found" },
                { name: "num_wanted", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop 2 (label 2): 1 ≥ 1 → skip",
          body:
            "`(−2, label 2)` → value 2, but label 2 is already used once, and `1 ≥ 1` discards it. Next in the heap is `(−1, label 3)`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap (conceptual)",
              values: ["(−5, L1)", "(−4, L1)", "(−3, L2)", "(−2, L2)", "(−1, L3)"],
              states: { 0: "found", 1: "out", 2: "found", 3: "out" },
              pointers: [{ name: "popped", index: 3 }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "label 1", value: "1" },
                { key: "label 2", value: "1", state: "found" },
              ],
            },
            { kind: "calc", left: "1", op: "≥", right: "use_limit = 1", result: "skip" },
          ],
        },
        {
          title: "Pop 1 (label 3): take the last one",
          body:
            "`(−1, label 3)` → value 1, label 3 is unused → take it: `total = 8 + 1 = 9`, `num_wanted = 0`.\n\nThe `while` condition `num_wanted > 0` now fails, so the loop stops.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "heap (conceptual)",
              values: ["(−5, L1)", "(−4, L1)", "(−3, L2)", "(−2, L2)", "(−1, L3)"],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "found" },
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "label 1", value: "1" },
                { key: "label 2", value: "1" },
                { key: "label 3", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "total", left: "8", op: "+", right: "1", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "9", state: "found" },
                { name: "num_wanted", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return total = 9",
          body:
            "The heap handed back the largest usable value at every turn: 5, then 3, then 1. Return 9.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "sort-greedy",
      name: "Sort + greedy",
      tagline: "Sort items by value once, then sweep: take whenever the label still has room.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}                  # label → times taken",
        "pairs = sorted(zip(values, labels), reverse=True)",
        "total = 0",
        "for val, lab in pairs:",
        "    if counts.get(lab, 0) >= use_limit: continue",
        "    total += val",
        "    counts[lab] = counts.get(lab, 0) + 1",
        "    num_wanted -= 1",
        "    if num_wanted == 0: break",
        "return total",
      ],
      code: `def largest_vals_from_labels(values, labels, num_wanted, use_limit):
    counts = {}
    pairs = sorted(zip(values, labels), reverse=True)
    total = 0
    for val, lab in pairs:
        if counts.get(lab, 0) >= use_limit:
            continue
        total += val
        counts[lab] = counts.get(lab, 0) + 1
        num_wanted -= 1
        if num_wanted == 0:
            break
    return total`,
      steps: [
        {
          title: "Sort the pairs by value",
          body:
            "Zip each value with its label and sort **descending**. The most valuable item now comes first, so one pass can take items greedily.\n\nIn this example the pairs are already descending: (5,1), (4,1), (3,2), (2,2), (1,3).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "sorted values", values: [5, 4, 3, 2, 1] },
            { kind: "array", label: "their labels", values: [1, 1, 2, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "use_limit", value: "1" },
                { name: "num_wanted", value: "3" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First pair 5: counts[1] = 0 < 1",
          body:
            "Take the first pair: value 5 with label 1. The counter map is empty, so `counts.get(1, 0) = 0`.\n\nCompare: `0 < use_limit = 1` → this item is allowed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [5, 4, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "val", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "counts[1] = 0 (default)" },
            { kind: "calc", left: "0", op: "<", right: "use_limit = 1", result: "allowed" },
          ],
        },
        {
          title: "Take 5: label 1 used once",
          body: "Add the value: `total = 0 + 5 = 5`. Then `counts[1] = 1` and `num_wanted` drops to 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "sorted values", values: [5, 4, 3, 2, 1], states: { 0: "found" } },
            { kind: "hash", label: "counts", entries: [{ key: "label 1", value: "1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "5", state: "found" },
                { name: "num_wanted", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Next pair 4: counts[1] = 1 ≥ 1 → skip",
          body:
            "The next value is 4, also labelled 1. The counter says `counts[1] = 1`, and `1 ≥ use_limit = 1` → `continue`.\n\nSorting is what makes skipping safe: label counts never decrease, so once a label is full every later item with it is useless too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [5, 4, 3, 2, 1],
              states: { 0: "found", 1: "out" },
              pointers: [{ name: "val", index: 1 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "label 1", value: "1", state: "found" }] },
            { kind: "calc", left: "1", op: "≥", right: "use_limit = 1", result: "skip" },
          ],
        },
        {
          title: "Pair 3: counts[2] = 0 < 1",
          body:
            "The 4 was discarded and the sweep moves on. Value 3 has label 2, never used: `counts.get(2, 0) = 0`, and `0 < 1` → allowed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [5, 4, 3, 2, 1],
              states: { 0: "found", 1: "out", 2: "active" },
              pointers: [{ name: "val", index: 2 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "label 1", value: "1" }],
            },
            { kind: "calc", left: "0", op: "<", right: "use_limit = 1", result: "allowed" },
          ],
        },
        {
          title: "Take 3: total 8",
          body: "`total = 5 + 3 = 8`, `counts[2] = 1`, `num_wanted = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [5, 4, 3, 2, 1],
              states: { 0: "found", 1: "out", 2: "found" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "label 1", value: "1" },
                { key: "label 2", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "total", left: "5", op: "+", right: "3", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "8", state: "found" },
                { name: "num_wanted", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pair 2: counts[2] = 1 ≥ 1 → skip",
          body: "Value 2 also carries label 2, which is full: `1 ≥ 1` → skip it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [5, 4, 3, 2, 1],
              states: { 0: "found", 1: "out", 2: "found", 3: "out" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "label 1", value: "1" },
                { key: "label 2", value: "1", state: "found" },
              ],
            },
            { kind: "calc", left: "1", op: "≥", right: "use_limit = 1", result: "skip" },
          ],
        },
        {
          title: "Pair 1: counts[3] = 0 < 1 → take",
          body:
            "The last value is 1 with label 3, never used: `0 < 1`. Take it: `total = 8 + 1 = 9` and `num_wanted` becomes 0.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [5, 4, 3, 2, 1],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "found" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "label 1", value: "1" },
                { key: "label 2", value: "1" },
                { key: "label 3", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "total", left: "8", op: "+", right: "1", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "9", state: "found" },
                { name: "num_wanted", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "num_wanted = 0 → break, return 9",
          body:
            "The next check `num_wanted == 0` breaks the loop, and `total = 9` is returned.\n\nEach pair is examined once after an `O(n log n)` sort - this is the expected interview solution.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "final counts",
              entries: [
                { key: "label 1", value: "1" },
                { key: "label 2", value: "1" },
                { key: "label 3", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "9", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
