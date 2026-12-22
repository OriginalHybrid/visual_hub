import type { Lesson } from "../../lib/types";

export const triplesWithBitwiseANDEqualToZero: Lesson = {
  question: 982,
  statement:
    "Given an integer array `nums`, return the number of AND triples: index triples `(i, j, k)` with `0 <= i, j, k < nums.length` such that `nums[i] & nums[j] & nums[k] == 0`. Indices may repeat, so one element can be used several times.",
  example: {
    input: "nums = [2, 1, 3]",
    output: "12",
    explanation: "There are 3³ = 27 ordered index triples; exactly 12 of them AND together to 0.",
  },
  tags: ["Array", "Bit Manipulation", "Hash Table", "Counting"],
  approaches: [
    {
      id: "triple-loop",
      name: "Triple loop",
      tagline: "The literal reading: try every ordered index triple and count the ones that AND to zero.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in 0..n-1:",
        "    for j in 0..n-1:",
        "        for k in 0..n-1:",
        "            pair = nums[i] & nums[j]",
        "            triple = pair & nums[k]",
        "            if triple == 0:",
        "                total += 1",
        "return total",
      ],
      code: `def count_triplets(nums):
    total = 0
    for i in range(len(nums)):
        for j in range(len(nums)):
            for k in range(len(nums)):
                pair = nums[i] & nums[j]
                triple = pair & nums[k]
                if triple == 0:
                    total += 1
    return total`,
      steps: [
        {
          title: "27 triples to check",
          body:
            "Indices may repeat, so for `nums = [2, 1, 3]` there are `n × n × n = 3³ = 27` ordered triples `(i, j, k)`. `total` counts how many of them AND to zero.\n\nWe start at `(0, 0, 0)` - one pointer per position.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
                { name: "k", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "triples", value: "3³ = 27" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First pair: 2 & 2",
          body:
            "Before touching the third value, AND the first two: `10 & 10` keeps only the bits set in both numbers, which is `10` = 2.\n\nThis pair value is the input to the next AND - nothing has been counted yet.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "pair = nums[i] & nums[j]",
              left: "2 (10)",
              op: "&",
              right: "2 (10)",
              result: "2 (10)",
            },
          ],
        },
        {
          title: "Third value: 2 & 2",
          body:
            "Now `pair & nums[k]` with `k = 0`: `10 & 10 = 10`, so the full triple is 2.\n\nWe have the triple value - the next step compares it with 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            {
              kind: "calc",
              label: "triple = pair & nums[k]",
              left: "2 (10)",
              op: "&",
              right: "2 (10)",
              result: "2 (10)",
            },
          ],
        },
        {
          title: "2 ≠ 0 → skip, k moves on",
          body:
            "The comparison `triple == 0` fails, so `total` stays 0 and `k` advances to 1.\n\nOnly a triple that ANDs to exactly 0 is counted.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "compare" },
              pointers: [{ name: "k", index: 1 }],
            },
            {
              kind: "calc",
              left: "2 (10)",
              op: "&",
              right: "2 (10)",
              result: "2 (10)",
              verdictText: "2 ≠ 0 → no count",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "k = 1: 2 & 1 = 0",
          body:
            "Keep `i = j = 0` and move `k` to 1: `10 & 01 = 00` - 2 and 1 share no set bit.\n\nThe triple is 0, the first one that qualifies.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "k", index: 1 }],
            },
            { kind: "calc", left: "2 (10)", op: "&", right: "1 (01)", result: "0 (00)" },
          ],
        },
        {
          title: "0 == 0 → total becomes 1",
          body:
            "The `if` succeeds: `total += 1`, so 0 → 1. Then `k = 2` gives `2 & 3 = 2`, which is skipped, and the inner loop ends with exactly one count.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "found", 1: "found", 2: "out" },
              pointers: [{ name: "k", index: 2 }],
            },
            {
              kind: "calc",
              left: "2 (10)",
              op: "&",
              right: "3 (11)",
              result: "2 (10)",
              verdictText: "k = 2 → skip",
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "j = 1: pair = 2 & 1 = 0",
          body:
            "Move `j` to 1. The pair AND is `10 & 01 = 00` = 0.\n\nA zero pair is special: whatever the third value is, `0 & x` stays 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "pair = nums[i] & nums[j]",
              left: "2 (10)",
              op: "&",
              right: "1 (01)",
              result: "0 (00)",
            },
          ],
        },
        {
          title: "Zero pair → three more counts",
          body:
            "For `k = 0, 1, 2` the triple is `0 & 2`, `0 & 1`, `0 & 3` - all zero.\n\nThree more counts: `total` goes 1 → 4.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "0 (00)",
              op: "&",
              right: "2 (10)",
              result: "0 (00)",
              verdict: "match",
              verdictText: "k = 0 counts",
            },
            {
              kind: "calc",
              left: "0 (00)",
              op: "&",
              right: "1 (01)",
              result: "0 (00)",
              verdict: "match",
              verdictText: "k = 1 counts",
            },
            {
              kind: "calc",
              left: "0 (00)",
              op: "&",
              right: "3 (11)",
              result: "0 (00)",
              verdict: "match",
              verdictText: "k = 2 counts",
            },
            { kind: "vars", items: [{ name: "total", value: "1 + 3 = 4", state: "found" }] },
          ],
        },
        {
          title: "All 27 triples → total = 12",
          body:
            "The remaining pairs finish the same way: `(0, 2)` adds 1, the three pairs starting at 1 add 5, and the three starting at 2 add 2. That is `4 + 8 = 12`.\n\nEvery triple was checked exactly once - correct, but 27 checks for only 3 numbers.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "calc",
              label: "counts from the remaining pairs",
              left: "4",
              op: "+",
              right: "8",
              result: "12",
            },
            { kind: "answer", label: "return", value: "12", sub: "27 triples checked" },
          ],
        },
      ],
    },
    {
      id: "pair-counts",
      name: "Pair counts + triples",
      tagline: "AND every pair once, tally the results, then match each third value against the tally.",
      time: "O(n² + n·D)",
      space: "O(D)",
      pseudocode: [
        "pairs = {}                       # pair AND -> number of pairs",
        "for a in nums:",
        "    for b in nums:",
        "        v = a & b",
        "        pairs[v] = pairs.get(v, 0) + 1",
        "total = 0",
        "for c in nums:",
        "    for v, cnt in pairs.items():",
        "        if c & v == 0:",
        "            total += cnt",
        "return total",
      ],
      code: `def count_triplets(nums):
    pairs = {}
    for a in nums:
        for b in nums:
            v = a & b
            pairs[v] = pairs.get(v, 0) + 1
    total = 0
    for c in nums:
        for v, cnt in pairs.items():
            if c & v == 0:
                total += cnt
    return total`,
      steps: [
        {
          title: "Count each pair AND once",
          body:
            "The triple loop recomputes `nums[i] & nums[j]` for every `k`. Instead, build a dictionary once: AND all 9 pairs and count how often each result appears.\n\nThen each third value `c` only needs one lookup per distinct pair value - `D` values instead of `n²` pairs.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 0, tone: "mint" },
              ],
            },
            { kind: "hash", label: "pairs", entries: [], emptyHint: "no pairs counted yet" },
            { kind: "vars", items: [{ name: "pairs to process", value: "3 × 3 = 9" }] },
          ],
        },
        {
          title: "First pair: 2 & 2",
          body: "Start with `a = b = 0`: `10 & 10 = 10` = 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2 (10)", op: "&", right: "2 (10)", result: "2 (10)" },
          ],
        },
        {
          title: "Store pairs[2] = 1",
          body:
            "The value 2 has been produced once, so `pairs[2] = 0 + 1 = 1`.\n\nAnother pair that ANDs to 2 will bump this counter instead of adding a new key.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "visited" },
            },
            { kind: "hash", label: "pairs", entries: [{ key: "2", value: "1", state: "new" }] },
          ],
        },
        {
          title: "All nine pairs counted",
          body:
            "Every row of the AND table is one `a`, every column one `b`: `[2, 0, 2]`, `[0, 1, 1]`, `[2, 1, 3]`.\n\nTallying them gives 0 → 2, 1 → 3, 2 → 3, 3 → 1: nine pairs in total.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "a & b",
              rows: [
                [2, 0, 2],
                [0, 1, 1],
                [2, 1, 3],
              ],
              caption: "rows a = 2, 1, 3 · columns b = 2, 1, 3",
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "3" },
                { key: "2", value: "3" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "c = 2 vs pair value 2",
          body:
            "Second phase: for `c = nums[0] = 2`, walk the pair values. First `v = 2`: `10 & 10 = 10` = 2, not zero - this row adds nothing.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "3" },
                { key: "2", value: "3", state: "active" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "calc", left: "2 (10)", op: "&", right: "2 (10)", result: "2 (10)", verdictText: "2 ≠ 0 → skip" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "2 & 0 = 0 → add 2",
          body:
            "Next `v = 0`: `10 & 00 = 00`. Zero means every pair that produced 0 is a valid first half: `total += 2` → 2.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "0", value: "2", state: "found" },
                { key: "1", value: "3" },
                { key: "2", value: "3", state: "muted" },
                { key: "3", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "2 (10)",
              op: "&",
              right: "0 (00)",
              result: "0 (00)",
              verdict: "match",
              verdictText: "zero → add count 2",
            },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "2 & 1 = 0 → add 3",
          body:
            "`v = 1`: `10 & 01 = 00` → `total += 3` → 5. Then `v = 3`: `10 & 11 = 10` ≠ 0, so that row contributes nothing.\n\nFor `c = 2` the pairs added `2 + 3 = 5`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "3", state: "found" },
                { key: "2", value: "3" },
                { key: "3", value: "1", state: "muted" },
              ],
            },
            { kind: "calc", left: "2 (10)", op: "&", right: "1 (01)", result: "0 (00)", verdict: "match", verdictText: "zero → add 3" },
            { kind: "calc", left: "2 (10)", op: "&", right: "3 (11)", result: "2 (10)", verdictText: "2 ≠ 0 → skip" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "found" }] },
          ],
        },
        {
          title: "The other two c values",
          body:
            "One row per `c`, one column per pair value `v = 2, 0, 1, 3`. For `c = 1` the zeros sit under 2 and 0 → add 3 + 2 → total 10. For `c = 3` only column 0 is zero → add 2 → total 12.\n\nEach zero cell contributes the whole pair count of its column.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "c & v",
              rows: [
                [2, 0, 0, 2],
                [0, 0, 1, 1],
                [2, 0, 1, 3],
              ],
              states: { "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "2,1": "found" },
              caption: "rows c = 2, 1, 3 · columns v = 2, 0, 1, 3 · highlighted cells are 0",
            },
            { kind: "calc", label: "c = 1", left: "5", op: "+", right: "5", result: "10" },
            { kind: "calc", label: "c = 3", left: "10", op: "+", right: "2", result: "12" },
            { kind: "vars", items: [{ name: "total", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Return 12",
          body:
            "`return total` gives 12. Counting pairs is O(n²), and the second phase is O(n · D) with D distinct pair values - here only 4 values instead of 27 triple checks.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "pairs (final)",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "3" },
                { key: "2", value: "3" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "12", sub: "O(n² + n·D) time · O(D) space" },
          ],
        },
      ],
    },
    {
      id: "subset-transform",
      name: "Subset transform (FWT)",
      tagline: "Turn counts of values into counts of supersets, cube them, and invert - one slot per possible AND.",
      time: "O(M log M)",
      space: "O(M)",
      pseudocode: [
        "size = smallest power of two above max(nums)",
        "freq = [0] * size",
        "for x in nums: freq[x] += 1",
        "step = 1",
        "while step < size:",
        "    for each block of 2*step:",
        "        freq[i] += freq[i + step]",
        "    step *= 2",
        "freq = [x ** 3 for x in freq]",
        "repeat the loops with -=        # inverse transform",
        "return freq[0]",
      ],
      code: `def count_triplets(nums):
    size = 1
    while size <= max(nums):
        size *= 2
    freq = [0] * size
    for x in nums:
        freq[x] += 1
    def transform(sign):
        step = 1
        while step < size:
            for start in range(0, size, step * 2):
                for i in range(start, start + step):
                    freq[i] += freq[i + step] * sign
            step *= 2
    transform(1)
    freq = [x ** 3 for x in freq]
    transform(-1)
    return freq[0]`,
      steps: [
        {
          title: "Size 4 and a frequency table",
          body:
            "`max(nums) = 3`, so the smallest power of two that holds indices 0..3 is 4. `freq` counts how often each value appears: 1, 2 and 3 each once, 0 never.\n\nThe transform below works on this power-of-two table.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [0, 1, 1, 1],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "visited", 2: "visited", 3: "visited" },
              caption: "freq[v] = how many times value v appears",
            },
            {
              kind: "vars",
              items: [
                { name: "max(nums)", value: "3" },
                { name: "size", value: "4" },
              ],
            },
          ],
        },
        {
          title: "d = 1: add each neighbour",
          body:
            "The forward transform pairs slots distance 1 apart and replaces the left one with `left + right`: `0 + 1 = 1` and `1 + 1 = 2`.\n\nAfter this stage `freq = [1, 1, 2, 1]`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [1, 1, 2, 1],
              indexLabels: [0, 1, 2, 3],
              caption: "after step = 1",
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "d = 2: add across halves",
          body:
            "Now pair slots distance 2 apart: `1 + 2 = 3` and `1 + 1 = 2` → `freq = [3, 2, 2, 1]`.\n\nMeaning: `freq[v]` is now the number of values `x` with `x & v == v` (x contains every bit of v). Check: `freq[0] = 3` (everything), `freq[1] = 2` (the odd values 1 and 3), `freq[3] = 1` (only 3).",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [3, 2, 2, 1],
              indexLabels: [0, 1, 2, 3],
              caption: "after step = 2",
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Cube every slot",
          body:
            "A slot holding `c` supersets stands for `c³` ordered triples that are all supersets of `v`. Cubing: `3³ = 27`, `2³ = 8`, `2³ = 8`, `1³ = 1`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [27, 8, 8, 1],
              indexLabels: [0, 1, 2, 3],
              caption: "freq[v]³ = triples whose elements are all supersets of v",
            },
            { kind: "calc", label: "slot 0", left: "3 × 3", op: "×", right: "3", result: "27" },
          ],
        },
        {
          title: "Inverse d = 1: subtract neighbours",
          body:
            "The inverse repeats the same pairing with subtraction: `27 - 8 = 19` and `8 - 1 = 7` → `[19, 8, 7, 1]`.\n\nEach inverse stage removes the triples whose AND has extra bits.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [19, 8, 7, 1],
              indexLabels: [0, 1, 2, 3],
              caption: "after inverse step = 1",
            },
            { kind: "calc", left: "27", op: "−", right: "8", result: "19" },
            { kind: "calc", left: "8", op: "−", right: "1", result: "7" },
          ],
        },
        {
          title: "Inverse d = 2: subtract across halves",
          body:
            "`19 - 7 = 12` and `8 - 1 = 7` → `[12, 7, 7, 1]`.\n\nThe slots now count triples by their exact AND value, and 12 + 7 + 7 + 1 = 27 matches all triples.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [12, 7, 7, 1],
              indexLabels: [0, 1, 2, 3],
              caption: "after inverse step = 2 · exact AND counts",
            },
            { kind: "calc", left: "19", op: "−", right: "7", result: "12" },
            { kind: "calc", left: "8", op: "−", right: "1", result: "7" },
          ],
        },
        {
          title: "Return freq[0] = 12",
          body:
            "Slot 0 counts the triples whose AND is exactly 0 - the answer. The work is O(M log M) with M = 4 here, instead of 27 triple checks or 9 pair tallies.\n\nFor values below 2¹⁶, M ≤ 65536 and the transform stays fast.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [12, 7, 7, 1],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "12", sub: "O(M log M) time · O(M) space" },
          ],
        },
      ],
    },
  ],
};
