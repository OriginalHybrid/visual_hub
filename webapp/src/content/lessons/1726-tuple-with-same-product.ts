import type { Lesson } from "../../lib/types";

export const tupleWithSameProduct: Lesson = {
  question: 1726,
  statement:
    "Given an array `nums` of distinct positive integers, return the number of tuples `(a, b, c, d)` such that `a * b = c * d`, where `a`, `b`, `c` and `d` are pairwise distinct elements of `nums`.",
  example: {
    input: "nums = [2,3,4,6]",
    output: "8",
    explanation: "2 × 6 = 3 × 4 = 12 - the two equal-product pairs produce 8 ordered tuples.",
  },
  tags: ["Array", "Hash Table", "Counting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Take every four indices, try the three pairings, add 8 on a match.",
      time: "O(n⁴)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "for i < j < k < l:",
        "    a, b, c, d = nums[i], nums[j], nums[k], nums[l]",
        "    if a*b == c*d or a*c == b*d or a*d == b*c:",
        "        result += 8",
        "return result",
      ],
      code: `def tuple_same_product(nums):
    n = len(nums)
    result = 0
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                for l in range(k + 1, n):
                    a, b, c, d = nums[i], nums[j], nums[k], nums[l]
                    if a*b == c*d or a*c == b*d or a*d == b*c:
                        result += 8
    return result`,
      steps: [
        {
          title: "Four distinct indices",
          body:
            "A tuple needs four **different** elements, so fix `i < j < k < l` and read `a, b, c, d` from those indices. Every quadruple is visited once.\n\nWhy add 8 on a match? The two pairs can swap roles (2 ways) and each pair can flip (2 × 2), so one matching pair-of-pairs yields `2 × 2 × 2 = 8` ordered tuples.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 4, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2 },
                { name: "l", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "tuples per match", left: "2 × 2 × 2", op: "=", right: "orderings", result: "8" },
          ],
        },
        {
          title: "Split 1: (a,b) vs (c,d)",
          body:
            "Try the first way to split the four values: `a × b` against `c × d`.\n\n`2 × 3 = 6` while `4 × 6 = 24` - different, so this pairing gives nothing.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 4, 6],
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              connectors: [
                { from: 0, to: 1, label: "a·b", tone: "mint" },
                { from: 2, to: 3, label: "c·d", tone: "amber" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", left: "4", op: "×", right: "6", result: "24" },
            { kind: "vars", items: [{ name: "6 = 24?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Split 2: (a,c) vs (b,d)",
          body:
            "The second split pairs each value with the one two places away: `a × c` against `b × d`.\n\n`2 × 4 = 8` and `3 × 6 = 18` - different again.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 4, 6],
              states: { 0: "active", 1: "compare", 2: "active", 3: "compare" },
              connectors: [
                { from: 0, to: 2, label: "a·c", tone: "mint" },
                { from: 1, to: 3, label: "b·d", tone: "amber" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "4", result: "8" },
            { kind: "calc", left: "3", op: "×", right: "6", result: "18" },
            { kind: "vars", items: [{ name: "8 = 18?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Split 3: (a,d) vs (b,c)",
          body:
            "The last split crosses the ends: `a × d` against `b × c`.\n\n`2 × 6 = 12` and `3 × 4 = 12` - equal! This quadruple contributes 8 tuples.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 4, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 3, label: "a·d", tone: "mint" },
                { from: 1, to: 2, label: "b·c", tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "6", result: "12", verdict: "match", verdictText: "equal to 3 × 4" },
            { kind: "calc", left: "3", op: "×", right: "4", result: "12" },
            { kind: "vars", items: [{ name: "result", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Eight orderings per match",
          body:
            "One matching pair-of-pairs gives 8 tuples: pick which pair goes first (2 ways) and order each pair (2 × 2). Spelled out: `(2,6,3,4), (2,6,4,3), (6,2,3,4), (6,2,4,3), (3,4,2,6), (3,4,6,2), (4,3,2,6), (4,3,6,2)`.\n\nThat is `2 × 2 × 2 = 8`, which is why the loop adds exactly 8.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "tuples from one match", left: "2 × 2 × 2", op: "=", right: "orderings", result: "8" },
            { kind: "vars", items: [{ name: "result", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Only one quadruple → 8",
          body:
            "With `n = 4` there is exactly one quadruple of indices, and it matched once: `result = 8`.\n\nEvery quadruple is checked against 3 pairings, so the loop does O(n⁴) work.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 4, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "12", tone: "mint" }, { from: 1, to: 2, label: "12", tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "8", sub: "brute force · O(n⁴)" },
          ],
        },
      ],
    },
    {
      id: "sort-products",
      name: "Sort the pair products",
      tagline: "List every pair product, sort, and count equal runs - a run of length f gives 8 · f(f−1)/2 tuples.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "products = []",
        "for i < j:",
        "    products.append(nums[i] * nums[j])",
        "products.sort()",
        "result, run = 0, 1",
        "for idx in 1..len(products)-1:",
        "    if products[idx] == products[idx-1]: run += 1",
        "    else: result += 4 * run * (run - 1); run = 1",
        "result += 4 * run * (run - 1)",
        "return result",
      ],
      code: `def tuple_same_product(nums):
    products = []
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            products.append(nums[i] * nums[j])
    products.sort()
    result, run = 0, 1
    for idx in range(1, len(products)):
        if products[idx] == products[idx - 1]:
            run += 1
        else:
            result += 4 * run * (run - 1)
            run = 1
    result += 4 * run * (run - 1)
    return result`,
      steps: [
        {
          title: "One product per pair",
          body:
            "Instead of four indices at a time, combine two indices at a time. With `n = 4` there are `4·3/2 = 6` pairs, each producing one product.\n\nTwo pairs with the **same product** are exactly what forms tuples.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "products",
              values: [6, 8, 12, 12, 18, 24],
              indexLabels: ["2·3", "2·4", "2·6", "3·4", "3·6", "4·6"],
              caption: "one product per pair, in pair order",
            },
            { kind: "vars", items: [{ name: "pairs", value: "6" }] },
          ],
        },
        {
          title: "Sort to group equal products",
          body:
            "Sorting the six products puts equal values next to each other, so equal products become contiguous runs.\n\nHere the pair order already happened to be ascending: `[6, 8, 12, 12, 18, 24]` - but in general the sort is what guarantees the runs.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted products",
              values: [6, 8, 12, 12, 18, 24],
              states: { 2: "compare", 3: "compare" },
              window: { from: 2, to: 3 },
              caption: "the equal 12s are now neighbours",
            },
          ],
        },
        {
          title: "Walk and count runs",
          body:
            "Walk the sorted list keeping `run`, the length of the current equal streak. Each equal neighbour increments it; the first different value flushes the streak and resets `run` to 1.\n\nThe two 12s make `run = 2`; the 18 flushes them: `result += 4 × 2 × 1 = 8`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted products",
              values: [6, 8, 12, 12, 18, 24],
              states: { 2: "found", 3: "found", 4: "active" },
              window: { from: 2, to: 3 },
              pointers: [{ name: "idx", index: 4, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "2", state: "active" },
                { name: "result", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "A run of f hides 8 · f(f−1)/2 tuples",
          body:
            "Why 4? A run of `f` equal products contains `f(f−1)/2` pair-of-pairs, and each yields 8 ordered tuples: `8 × f(f−1)/2 = 4f(f−1)`.\n\nFor `f = 2`: `4 × 2 × 1 = 8` - exactly what the flush added.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted products",
              values: [6, 8, 12, 12, 18, 24],
              states: { 2: "found", 3: "found" },
              window: { from: 2, to: 3 },
              caption: "two pairs in the run → one pair-of-pairs",
            },
            { kind: "calc", label: "tuples from this run", left: "8 × (2 × 1 ÷ 2)", op: "=", right: "4 × 2 × 1", result: "8" },
            { kind: "vars", items: [{ name: "f", value: "2" }, { name: "result", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Flush the final run",
          body:
            "After the loop one streak is still open: `[24]` has length 1 and adds `4 × 1 × 0 = 0`.\n\nTotal: `result = 8`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "sorted products",
              values: [6, 8, 12, 12, 18, 24],
              states: { 2: "found", 3: "found", 5: "active" },
              window: { from: 5, to: 5 },
            },
            { kind: "calc", label: "final run", left: "4 × 1 × 0", op: "=", right: "added", result: "0" },
            { kind: "vars", items: [{ name: "result", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Return 8",
          body:
            "The run count turned two equal products into 8 tuples. Building the list costs O(n²) products and sorting it costs O(n² log n) - better than four nested loops, but the hash map goes one step further.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "array", label: "sorted products", values: [6, 8, 12, 12, 18, 24], states: { 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "8", sub: "sort + runs · O(n² log n)" },
          ],
        },
      ],
    },
    {
      id: "product-count",
      name: "Hash map of products",
      tagline: "Count how many earlier pairs had each product; the current pair turns each one into 8 tuples.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "result = 0",
        "count = {}",
        "for i < j:",
        "    p = nums[i] * nums[j]",
        "    result += count.get(p, 0)",
        "    count[p] = count.get(p, 0) + 1",
        "return 8 * result",
      ],
      code: `def tuple_same_product(nums):
    result = 0
    count = {}
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            p = nums[i] * nums[j]
            result += count.get(p, 0)
            count[p] = count.get(p, 0) + 1
    return 8 * result`,
      steps: [
        {
          title: "i = 0, j = 1 → product 6",
          body:
            "Now count products as we go. For each pair, first compute its product.\n\n`count` is empty, so `count.get(6, 0) = 0` tuples are added - then store `count[6] = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 4, 6],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "product", left: "2", op: "×", right: "3", result: "6" },
            { kind: "hash", label: "count", entries: [{ key: "6", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "Two more new products",
          body:
            "`(2,4)` gives 8 and `(2,6)` gives 12. Neither product was seen before, so `result` stays 0.\n\nThe map is now `{6: 1, 8: 1, 12: 1}`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 4, 6],
              states: { 0: "active", 2: "visited", 3: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "6", value: "1" },
                { key: "8", value: "1" },
                { key: "12", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "3 × 4 = 12 is a repeat",
          body:
            "The pair `(3,4)` also makes 12, and `count[12] = 1` - one earlier pair, `(2,6)`, shares it. Add that 1 to `result`, then bump the count to 2.\n\nEach earlier matching pair is one pair-of-pairs.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 4, 6],
              states: { 0: "muted", 1: "active", 2: "active", 3: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [
                { from: 1, to: 2, label: "3·4", tone: "mint" },
                { from: 0, to: 3, label: "2·6", tone: "muted" },
              ],
            },
            { kind: "calc", label: "product", left: "3", op: "×", right: "4", result: "12", verdict: "match", verdictText: "already seen once" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "6", value: "1", state: "muted" },
                { key: "8", value: "1", state: "muted" },
                { key: "12", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Each match is 8 tuples",
          body:
            "`result` counts pair-of-pairs, not tuples: `(2,6)` with `(3,4)` can be ordered in 8 ways. That is why the answer is `8 × result`.\n\nHere `8 × 1 = 8`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "tuples", left: "8", op: "×", right: "result", result: "8" },
            { kind: "vars", items: [{ name: "result", value: "1" }, { name: "tuples", value: "8", state: "found" }] },
          ],
        },
        {
          title: "The last pairs add nothing",
          body:
            "`(3,6)` gives 18 and `(4,6)` gives 24 - both new products, so `result` stays 1.\n\nAll `n(n−1)/2` pairs were processed exactly once: O(n²) time.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 4, 6],
              states: { 2: "active", 3: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "6", value: "1", state: "muted" },
                { key: "8", value: "1", state: "muted" },
                { key: "12", value: "2", state: "found" },
                { key: "18", value: "1" },
                { key: "24", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "1" }] },
          ],
        },
        {
          title: "Return 8 × 1 = 8",
          body:
            "Every pair updated one dictionary entry in O(1) average time, so the whole scan is O(n²) - the expected interview solution.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "8", sub: "O(n²) time · O(n²) space" }],
        },
      ],
    },
  ],
};
