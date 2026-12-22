import type { Lesson } from "../../lib/types";

export const maximizeTheBeautyOfTheGarden: Lesson = {
  question: 1788,
  statement:
    "There is a garden of `n` flowers, each with an integer beauty value, arranged in a line. A garden is **valid** if it has at least two flowers and its first and last flower have the same beauty value. You may remove any flowers; the beauty of a garden is the sum of the remaining flowers. Return the maximum possible beauty of a valid garden.",
  example: {
    input: "flowers = [1,2,3,1,2]",
    output: "8",
    explanation: "Keep the garden [2,3,1,2]: the first and last flowers are both 2, and 2 + 3 + 1 + 2 = 8.",
  },
  tags: ["Array", "Hash Table", "Prefix Sum", "Greedy"],
  approaches: [
    {
      id: "brute",
      name: "Brute force pairs",
      tagline: "Try every pair of equal flowers as the two ends, then sum the best interior.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "best = -inf",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        if flowers[i] != flowers[j]: continue",
        "        total = 2 * flowers[i]",
        "        for t in range(i + 1, j):",
        "            total += max(flowers[t], 0)",
        "        best = max(best, total)",
        "return best",
      ],
      code: `def maximum_beauty(flowers):
    best = float("-inf")
    for i in range(len(flowers)):
        for j in range(i + 1, len(flowers)):
            if flowers[i] != flowers[j]:
                continue
            total = 2 * flowers[i]
            for t in range(i + 1, j):
                total += max(flowers[t], 0)
            best = max(best, total)
    return best`,
      steps: [
        {
          title: "Pin the left endpoint",
          body:
            "After removals the garden is a subsequence, so it is fully described by two indices `i < j` with `flowers[i] == flowers[j]`.\n\nPin `i = 0` (value 1) and scan every `j` to the right. Between the ends we keep every positive flower and drop the rest, because removal is free.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "flowers",
              values: [1, 2, 3, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "−inf" },
                { name: "interior rule", value: "keep positives" },
              ],
            },
          ],
        },
        {
          title: "j = 3 matches: 1 == 1",
          body:
            "Sliding `j` right: 2 and 3 differ from 1, so they cannot close the garden. At `j = 3` we meet another 1 - a valid pair.\n\nBoth ends are fixed; the cells between them are the interior candidates.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "flowers",
              values: [1, 2, 3, 1, 2],
              states: { 0: "found", 1: "out", 2: "out", 3: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
              caption: "j = 1 (2) and j = 2 (3) did not match 1",
            },
          ],
        },
        {
          title: "Sum the interior: 2 + 3",
          body:
            "Walk the cells strictly between the endpoints. Both are positive, so both stay: `2 + 3 = 5`.\n\nThe two endpoint 1s are counted separately - they are always kept.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "flowers",
              values: [1, 2, 3, 1, 2],
              states: { 0: "found", 1: "active", 2: "active", 3: "found" },
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "interior", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "Garden (0, 3) scores 7",
          body:
            "The endpoints contribute `2 × 1 = 2` and the interior adds 5, so this garden is worth `2 + 5 = 7`. Record `best = 7` and keep scanning.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "flowers",
              values: [1, 2, 3, 1, 2],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "5", result: "7" },
            { kind: "vars", items: [{ name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Next pair: i = 1, j = 4",
          body:
            "Advance `i` to 1 (value 2). Its matching partner is at `j = 4`.\n\nNotice the 1 at index 3 is skipped over: interior flowers do not need to match anything.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "flowers",
              values: [1, 2, 3, 1, 2],
              states: { 0: "out", 1: "found", 2: "active", 3: "active", 4: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
          ],
        },
        {
          title: "Garden (1, 4) scores 8",
          body:
            "Interior is 3 and 1: `3 + 1 = 4`. Endpoints add `2 × 2 = 4`, so the total is `4 + 4 = 8` - a new best.\n\nValue 3 appears only once, so no other pair exists.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "interior", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "calc",
              label: "total",
              left: "4",
              op: "+",
              right: "4",
              result: "8",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Answer: 8",
          body:
            "Every equal pair was tried; the best garden is [2,3,1,2] with beauty 8.\n\nThe triple loop is the weakness - the interior sum can be made O(1), which is what the next approach does.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "8", sub: "garden [2,3,1,2]" }],
        },
      ],
    },
    {
      id: "first-last-prefix",
      name: "Widest span + prefix sums",
      tagline: "For each value only the first and last occurrence can win - then interiors are one subtraction.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "first, last = {}, {}",
        "for i, v in enumerate(flowers):",
        "    first.setdefault(v, i)",
        "    last[v] = i",
        "pos = [0]",
        "for v in flowers:",
        "    pos.append(pos[-1] + max(v, 0))",
        "best = -inf",
        "for v in first:",
        "    if first[v] == last[v]: continue",
        "    best = max(best, 2 * v + pos[last[v]] - pos[first[v] + 1])",
        "return best",
      ],
      code: `def maximum_beauty(flowers):
    first, last = {}, {}
    for i, v in enumerate(flowers):
        first.setdefault(v, i)
        last[v] = i
    pos = [0]
    for v in flowers:
        pos.append(pos[-1] + max(v, 0))
    best = float("-inf")
    for v in first:
        if first[v] == last[v]:
            continue
        best = max(best, 2 * v + pos[last[v]] - pos[first[v] + 1])
    return best`,
      steps: [
        {
          title: "First and last index per value",
          body:
            "For a fixed endpoint value `v`, the widest span is always best: the interior positive sum can only grow when the span grows. So one pass records the first and the last index of every value.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "first / last",
              entries: [
                { key: "1", value: "0 → 3", state: "active" },
                { key: "2", value: "1 → 4" },
                { key: "3", value: "2 → 2", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "flowers",
              values: [1, 2, 3, 1, 2],
              states: { 0: "active", 1: "active", 2: "visited", 3: "active", 4: "active" },
            },
          ],
        },
        {
          title: "Positive prefix sums",
          body:
            "`pos[i]` is the sum of the positive flowers before index `i` - negatives add 0 because we would remove them anyway.\n\nFor [1,2,3,1,2] that is `pos = [0, 1, 3, 6, 7, 7]`, so any interior sum is one subtraction away.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "flowers",
              values: [1, 2, 3, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "every value here is positive",
            },
            {
              kind: "vars",
              label: "pos",
              items: [
                { name: "pos[0]", value: "0" },
                { name: "pos[1]", value: "1" },
                { name: "pos[2]", value: "3" },
                { name: "pos[3]", value: "6" },
                { name: "pos[4]", value: "7" },
                { name: "pos[5]", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Value 1: interior = 6 − 1",
          body:
            "The 1s sit at 0 and 3, so the interior is indices 1..2. Its positive sum is `pos[3] − pos[1] = 6 − 1 = 5`.\n\nAdd the two endpoints: `2 × 1 + 5 = 7`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "interior", left: "6", op: "−", right: "1", result: "5" },
            { kind: "calc", label: "total", left: "2", op: "+", right: "5", result: "7" },
          ],
        },
        {
          title: "Value 2: 7 − 3 + 4 = 8",
          body:
            "The 2s sit at 1 and 4: `pos[4] − pos[2] = 7 − 3 = 4` (the 3 and the 1). The endpoints add `2 × 2 = 4`, total 8 - better than 7.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "interior", left: "7", op: "−", right: "3", result: "4" },
            {
              kind: "calc",
              label: "total",
              left: "4",
              op: "+",
              right: "4",
              result: "8",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Value 3 appears once - skip",
          body:
            "A valid garden needs at least two flowers, so a value with a single occurrence cannot be an endpoint pair. The guard `first[v] == last[v]` skips it.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "first / last", entries: [{ key: "3", value: "2 → 2", state: "muted" }] },
            { kind: "vars", items: [{ name: "action", value: "continue" }] },
          ],
        },
        {
          title: "Answer: 8",
          body:
            "Every value was processed in O(1) after the prefix sums were built, so the whole scan is O(n).",
          pseudoLine: 12,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "8", sub: "O(n) with prefix sums" }],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass: running prefix + first occurrence",
      tagline: "No second array needed - keep the positive prefix while you scan and close gardens on the fly.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0]",
        "first = {}",
        "best = -inf",
        "for i, v in enumerate(flowers):",
        "    if v in first:",
        "        j = first[v]",
        "        best = max(best, prefix[i] - prefix[j + 1] + 2 * v)",
        "    else:",
        "        first[v] = i",
        "    prefix.append(prefix[-1] + max(v, 0))",
        "return best",
      ],
      code: `def maximum_beauty(flowers):
    prefix = [0]
    first = {}
    best = float("-inf")
    for i, v in enumerate(flowers):
        if v in first:
            j = first[v]
            best = max(best, prefix[i] - prefix[j + 1] + 2 * v)
        else:
            first[v] = i
        prefix.append(prefix[-1] + max(v, 0))
    return best`,
      steps: [
        {
          title: "Start empty",
          body:
            "One left-to-right pass can do it: keep `prefix` (positive sums), `first` (first index of each value) and `best`.\n\nWhen we reach index `i`, `prefix[i]` already holds the positive sum of everything before `i`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "first", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "prefix", value: "[0]" }, { name: "best", value: "−inf" }] },
          ],
        },
        {
          title: "i = 0, 1, 2: seed the map",
          body:
            "Each new value is stored once: `first[1] = 0`, `first[2] = 1`, `first[3] = 2`, and each positive flower extends the prefix.\n\nAfter three steps `prefix = [0, 1, 3, 6]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "flowers",
              values: [1, 2, 3, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "prefix", value: "[0, 1, 3, 6]" }] },
          ],
        },
        {
          title: "i = 3: 1 is back",
          body:
            "`v = 1` was seen at `j = 0`, so a garden can close here. Interior positives: `prefix[3] − prefix[1] = 6 − 1 = 5`; endpoints add `2 × 1`.\n\nTotal `5 + 2 = 7`, so `best = 7`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "flowers",
              values: [1, 2, 3, 1, 2],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "found" },
              pointers: [
                { name: "j", index: 0, tone: "mint" },
                { name: "i", index: 3 },
              ],
              connectors: [{ from: 0, to: 3, label: "interior 5", tone: "amber" }],
            },
            { kind: "calc", label: "interior", left: "6", op: "−", right: "1", result: "5" },
            { kind: "calc", left: "5", op: "+", right: "2", result: "7" },
          ],
        },
        {
          title: "Then extend the prefix",
          body:
            "After the lookup the current flower joins the prefix - only when positive: `prefix.append(prefix[-1] + max(1, 0))`.\n\nThis is what makes `prefix[i]` at the next index include everything before it.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "flowers",
              values: [1, 2, 3, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "muted" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "prefix", value: "[0, 1, 3, 6, 7]" }] },
          ],
        },
        {
          title: "i = 4: 2 is back",
          body:
            "`v = 2` was first seen at `j = 1`. Interior positives: `prefix[4] − prefix[2] = 7 − 3 = 4`; endpoints add `2 × 2 = 4`.\n\nTotal 8, so `best = 8`. Note `max(v, 0)` skips negatives: a negative flower adds nothing to the prefix, and it is dropped from the interior.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "flowers",
              values: [1, 2, 3, 1, 2],
              states: { 0: "visited", 1: "found", 2: "visited", 3: "visited", 4: "found" },
              pointers: [
                { name: "j", index: 1, tone: "mint" },
                { name: "i", index: 4 },
              ],
              connectors: [{ from: 1, to: 4, label: "interior 4", tone: "amber" }],
            },
            { kind: "calc", label: "interior", left: "7", op: "−", right: "3", result: "4" },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "4",
              result: "8",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Answer: 8",
          body:
            "The loop ends, so return `best = 8`. Each flower is pushed into `prefix` once and each value is looked up once - O(n) time, O(n) space.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "8", sub: "one pass · O(n)" }],
        },
      ],
    },
  ],
};
