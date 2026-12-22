import type { Lesson } from "../../lib/types";

export const howManyApplesCanYouPutIntoTheBasket: Lesson = {
  question: 1196,
  statement:
    "You have `n` apples, where `arr[i]` is the weight of the i-th apple in grams, and one basket that can carry at most `5000` grams. Return the maximum number of apples you can put in the basket.",
  example: {
    input: "arr = [100, 200, 150, 1000]",
    output: "4",
    explanation: "All four apples weigh 100 + 200 + 150 + 1000 = 1450 g - under the 5000 g limit, so every apple fits.",
  },
  tags: ["Array", "Greedy", "Sorting"],
  approaches: [
    {
      id: "all-subsets",
      name: "Try every subset",
      tagline: "Enumerate all 2^n choices of apples and keep the largest subset that fits.",
      time: "O(2^n · n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for mask in 0 .. 2^n - 1:",
        "    total, count = 0, 0",
        "    for i in 0 .. n-1:",
        "        if bit i of mask is set:",
        "            total += arr[i]",
        "            count += 1",
        "    if total <= LIMIT:",
        "        best = max(best, count)",
        "return best",
      ],
      code: `def max_apples(arr, limit=5000):
    n, best = len(arr), 0
    for mask in range(1 << n):
        total = count = 0
        for i in range(n):
            if mask >> i & 1:
                total += arr[i]
                count += 1
        if total <= limit:
            best = max(best, count)
    return best`,
      steps: [
        {
          title: "16 subsets, one bitmask each",
          body:
            "Bit `i` of a mask says whether apple `i` is in the subset - mask `0101` takes apples 0 and 2. With `n = 4` there are `2^4 = 16` masks, from `0000` to `1111`, and the outer loop visits every one.\n\nFor each mask, `total` and `count` are rebuilt from scratch.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, 200, 150, 1000],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
              caption: "mask 0000 - no apple selected yet",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "masks", value: "16" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mask 0001 → just apple 0",
          body:
            "Only bit 0 is set, so the subset is `{100}`: `total = 100` and `count = 1`.\n\nThe fit test is `100 <= 5000` - true, so `best = max(0, 1) = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, 200, 150, 1000],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "calc",
              left: "100",
              op: "≤",
              right: "5000",
              result: "True",
              verdict: "match",
              verdictText: "fits · best = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 0111 → 100 + 200 + 150",
          body:
            "Bits 0, 1 and 2 are set. Add them one at a time: `100 + 200 + 150 = 450`, so `count = 3`.\n\n`450 <= 5000` passes and 3 beats 1: `best = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, 200, 150, 1000],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted" },
            },
            { kind: "calc", left: "100", op: "+", right: "200 + 150", result: "450" },
            {
              kind: "calc",
              left: "450",
              op: "≤",
              right: "5000",
              result: "True",
              verdict: "match",
              verdictText: "3 apples fit · best = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 1100 → 150 + 1000",
          body:
            "Bits 2 and 3 only: `150 + 1000 = 1150`, which also fits (`1150 <= 5000`).\n\nBut `count = 2` is not bigger than `best = 3`, so `max(3, 2)` keeps 3. Fitting is not enough - the subset must also be larger.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, 200, 150, 1000],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "150", op: "+", right: "1000", result: "1150" },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "3",
              result: "True",
              verdict: "too-small",
              verdictText: "count is smaller - no update",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "mask 1111 → all four apples",
          body:
            "Every bit set: `450 + 1000 = 1450`, `count = 4`, and `1450 <= 5000`.\n\n`best = max(3, 4) = 4` - the largest possible subset, since there are only four apples.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, 200, 150, 1000],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "450", op: "+", right: "1000", result: "1450" },
            {
              kind: "calc",
              left: "1450",
              op: "≤",
              right: "5000",
              result: "True",
              verdict: "match",
              verdictText: "all 4 fit · best = 4",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "4" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "All 16 masks are done. In this example every subset fits, so the winner is simply all apples: `4`.\n\nOn heavier input some masks would fail the limit - but the real problem is `2^n`: at `n = 30` the loop runs a billion times. The next approaches cut that down.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "16 masks checked" },
          ],
        },
      ],
    },
    {
      id: "sort-greedy",
      name: "Sort + greedy",
      tagline: "Lightest apples first: if the next one does not fit, nothing heavier will either.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "arr.sort()                  # lightest first",
        "total, result = 0, 0",
        "for x in arr:",
        "    if total + x > LIMIT:",
        "        break                # nothing heavier can fit",
        "    total += x",
        "    result += 1",
        "return result",
      ],
      code: `def max_apples(arr, limit=5000):
    arr.sort()
    total = 0
    result = 0
    for x in arr:
        if total + x > limit:
            break
        total += x
        result += 1
    return result`,
      steps: [
        {
          title: "Sort lightest first",
          body:
            "The first example fits entirely (1450 g), so nothing would ever be rejected - let us trace the second LeetCode example: `[900, 950, 800, 1000, 700, 800]`, sorted to `700, 800, 800, 900, 950, 1000`.\n\nOrder matters: once the lightest remaining apple does not fit, no heavier apple can either, so a single failed check can end the whole scan.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [700, 800, 800, 900, 950, 1000],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "result", value: "0" },
                { name: "free", value: "5000" },
              ],
            },
          ],
        },
        {
          title: "700: 0 + 700 = 700 fits",
          body:
            "Before adding, compare against the limit: `0 + 700 = 700 <= 5000`.\n\nSo the apple goes in: `total = 700`, `result = 1`, and `5000 - 700 = 4300` grams stay free.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [700, 800, 800, 900, 950, 1000],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "700",
              result: "700",
              verdict: "match",
              verdictText: "700 ≤ 5000 → keep",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "700", state: "new" },
                { name: "result", value: "1" },
                { name: "free", value: "4300" },
              ],
            },
          ],
        },
        {
          title: "800: 700 + 800 = 1500",
          body:
            "`700 + 800 = 1500 <= 5000` - fits. `total = 1500`, `result = 2`, `3500` grams remain.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [700, 800, 800, 900, 950, 1000],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "calc",
              left: "700",
              op: "+",
              right: "800",
              result: "1500",
              verdict: "match",
              verdictText: "1500 ≤ 5000 → keep",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1500", state: "new" },
                { name: "result", value: "2" },
                { name: "free", value: "3500" },
              ],
            },
          ],
        },
        {
          title: "800 again: 1500 + 800 = 2300",
          body:
            "The second 800: `1500 + 800 = 2300 <= 5000`. `result = 3` and `2700` grams are left.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [700, 800, 800, 900, 950, 1000],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "calc",
              left: "1500",
              op: "+",
              right: "800",
              result: "2300",
              verdict: "match",
              verdictText: "2300 ≤ 5000 → keep",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2300", state: "new" },
                { name: "result", value: "3" },
                { name: "free", value: "2700" },
              ],
            },
          ],
        },
        {
          title: "900: 2300 + 900 = 3200",
          body:
            "`2300 + 900 = 3200 <= 5000`. `result = 4`, and `1800` grams are free.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [700, 800, 800, 900, 950, 1000],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "calc",
              left: "2300",
              op: "+",
              right: "900",
              result: "3200",
              verdict: "match",
              verdictText: "3200 ≤ 5000 → keep",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3200", state: "new" },
                { name: "result", value: "4" },
                { name: "free", value: "1800" },
              ],
            },
          ],
        },
        {
          title: "950: 3200 + 950 = 4150",
          body:
            "`3200 + 950 = 4150 <= 5000`. `result = 5` - and only `850` grams remain.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [700, 800, 800, 900, 950, 1000],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            {
              kind: "calc",
              left: "3200",
              op: "+",
              right: "950",
              result: "4150",
              verdict: "match",
              verdictText: "4150 ≤ 5000 → keep",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4150", state: "new" },
                { name: "result", value: "5" },
                { name: "free", value: "850" },
              ],
            },
          ],
        },
        {
          title: "1000 overflows → break",
          body:
            "Only `850` grams are free, but this apple weighs `1000`: `4150 + 1000 = 5150`, over the limit.\n\nSorted order means every remaining apple weighs at least 1000 g - none fits in 850 g. `break` ends the loop for good.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [700, 800, 800, 900, 950, 1000],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "out" },
              pointers: [{ name: "x", index: 5 }],
            },
            {
              kind: "calc",
              left: "4150",
              op: "+",
              right: "1000",
              result: "5150",
              verdict: "too-big",
              verdictText: "5150 > 5000 · only 850 g free",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4150" },
                { name: "result", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "The loop is over, so return `result = 5`: five apples weighing 4150 g. One sort turned a subset search into a single left-to-right scan.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "5", sub: "4150 g of the 5000 g used" },
          ],
        },
      ],
    },
    {
      id: "counting-greedy",
      name: "Counting sort + greedy",
      tagline: "Weights are at most 1000, so bucket them and take from the lightest bucket - O(n + 1000).",
      time: "O(n + W), W = max weight",
      space: "O(W)",
      pseudocode: [
        "buckets = [0] * (max(arr) + 1)",
        "for weight in arr:",
        "    buckets[weight] += 1",
        "total, result = 0, 0",
        "for weight in 0 .. max(arr):",
        "    repeat buckets[weight] times:",
        "        if total + weight > LIMIT:",
        "            return result",
        "        total += weight",
        "        result += 1",
        "return result",
      ],
      code: `def max_apples(arr, limit=5000):
    buckets = [0] * (max(arr) + 1)
    for weight in arr:
        buckets[weight] += 1
    total = result = 0
    for weight, count in enumerate(buckets):
        for _ in range(count):
            if total + weight > limit:
                return result
            total += weight
            result += 1
    return result`,
      steps: [
        {
          title: "Bucket the weights",
          body:
            "The heaviest apple is 1000, so allocate 1001 buckets and drop each apple into `buckets[weight]`: 700 once, 800 twice, and 900, 950, 1000 once each.\n\nWalking buckets from light to heavy *is* a sort - just without comparing two apples. That makes it `O(n + 1000)` instead of `O(n log n)`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "buckets (non-empty)",
              entries: [
                { key: "700", value: "1" },
                { key: "800", value: "2" },
                { key: "900", value: "1" },
                { key: "950", value: "1" },
                { key: "1000", value: "1" },
              ],
              emptyHint: "no apples",
            },
            {
              kind: "vars",
              items: [
                { name: "max weight", value: "1000" },
                { name: "buckets", value: "1001" },
                { name: "non-empty", value: "5" },
              ],
            },
          ],
        },
        {
          title: "700: 0 + 700 = 700 fits",
          body:
            "Buckets 0 to 699 are empty, so `range(0)` runs zero times and they cost nothing. The first apple is 700: `0 + 700 = 700 <= 5000` → `total = 700`, `result = 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "buckets (non-empty)",
              entries: [
                { key: "700", value: "1", state: "found" },
                { key: "800", value: "2" },
                { key: "900", value: "1" },
                { key: "950", value: "1" },
                { key: "1000", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "700",
              result: "700",
              verdict: "match",
              verdictText: "700 ≤ 5000 → keep",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "700", state: "new" },
                { name: "result", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Two 800s: 1500, then 2300",
          body:
            "`buckets[800] = 2`, so the inner loop runs twice: `700 + 800 = 1500` fits, then `1500 + 800 = 2300` fits too.\n\n`result` climbs from 1 to 3 in one bucket.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "buckets (non-empty)",
              entries: [
                { key: "700", value: "0", state: "muted" },
                { key: "800", value: "2", state: "active" },
                { key: "900", value: "1" },
                { key: "950", value: "1" },
                { key: "1000", value: "1" },
              ],
            },
            { kind: "calc", left: "700", op: "+", right: "800", result: "1500", verdict: "match", verdictText: "fits" },
            { kind: "calc", left: "1500", op: "+", right: "800", result: "2300", verdict: "match", verdictText: "fits" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2300", state: "new" },
                { name: "result", value: "3" },
              ],
            },
          ],
        },
        {
          title: "900: 2300 + 900 = 3200",
          body: "Next non-empty bucket is 900: `2300 + 900 = 3200 <= 5000`. `total = 3200`, `result = 4`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "buckets (non-empty)",
              entries: [
                { key: "700", value: "0", state: "muted" },
                { key: "800", value: "0", state: "muted" },
                { key: "900", value: "1", state: "active" },
                { key: "950", value: "1" },
                { key: "1000", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "2300",
              op: "+",
              right: "900",
              result: "3200",
              verdict: "match",
              verdictText: "3200 ≤ 5000 → keep",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3200", state: "new" },
                { name: "result", value: "4" },
              ],
            },
          ],
        },
        {
          title: "950: 3200 + 950 = 4150",
          body: "`3200 + 950 = 4150 <= 5000`. `result = 5`, and `850` grams are left.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "buckets (non-empty)",
              entries: [
                { key: "700", value: "0", state: "muted" },
                { key: "800", value: "0", state: "muted" },
                { key: "900", value: "0", state: "muted" },
                { key: "950", value: "1", state: "active" },
                { key: "1000", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "3200",
              op: "+",
              right: "950",
              result: "4150",
              verdict: "match",
              verdictText: "4150 ≤ 5000 → keep",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4150", state: "new" },
                { name: "result", value: "5" },
              ],
            },
          ],
        },
        {
          title: "1000: 4150 + 1000 = 5150 → return 5",
          body:
            "`850` grams free, `1000` needed: `4150 + 1000 = 5150 > 5000`.\n\nBuckets only get heavier from here, so there is nothing left to try - return `result = 5` immediately.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "buckets (non-empty)",
              entries: [
                { key: "700", value: "0", state: "muted" },
                { key: "800", value: "0", state: "muted" },
                { key: "900", value: "0", state: "muted" },
                { key: "950", value: "0", state: "muted" },
                { key: "1000", value: "1", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "4150",
              op: "+",
              right: "1000",
              result: "5150",
              verdict: "too-big",
              verdictText: "5150 > 5000 · only 850 g free",
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "Same answer as sorting, but the only pass over the apples was the bucketing. The rest walks 1001 counters - when the weight range is small, that beats `O(n log n)`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "5", sub: "O(n + 1000) time · O(1000) space" },
          ],
        },
      ],
    },
  ],
};
