import type { Lesson } from "../../lib/types";

export const numberOfWaysWhereSquareEqualsProduct: Lesson = {
  question: 1577,
  statement:
    "Given two integer arrays `nums1` and `nums2`, count triplets of two types. A type 1 triplet is `(i, j, k)` with `nums1[i]² == nums2[j] * nums2[k]` and `j < k`. A type 2 triplet is `(i, j, k)` with `nums2[i]² == nums1[j] * nums1[k]` and `j < k`. Return the total number of triplets.",
  example: {
    input: "nums1 = [7, 4], nums2 = [5, 2, 8, 9]",
    output: "1",
    explanation:
      "Type 1: 4² = 16 = 2 × 8. Type 2: 7 × 4 = 28, while the squares of nums2 are 25, 4, 64 and 81 - no match.",
  },
  tags: ["Array", "Hash Table", "Math"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every element and every pair, multiply and compare. Both directions, every triplet.",
      time: "O(m·n² + n·m²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in nums1, for each pair j < k in nums2:",
        "    if nums1[i] ** 2 == nums2[j] * nums2[k]:",
        "        total += 1",
        "for i in nums2, for each pair j < k in nums1:",
        "    if nums2[i] ** 2 == nums1[j] * nums1[k]:",
        "        total += 1",
        "return total",
      ],
      code: `def num_triplets(nums1, nums2):
    total = 0
    for i in range(len(nums1)):
        for j in range(len(nums2)):
            for k in range(j + 1, len(nums2)):
                if nums1[i] ** 2 == nums2[j] * nums2[k]:
                    total += 1
    for i in range(len(nums2)):
        for j in range(len(nums1)):
            for k in range(j + 1, len(nums1)):
                if nums2[i] ** 2 == nums1[j] * nums1[k]:
                    total += 1
    return total`,
      steps: [
        {
          title: "Type 1: square 7",
          body:
            "Type 1 pairs a square from `nums1` with a product of two different cells of `nums2`. Start with `i = 0`: `7² = 49`.\n\n`nums2` has 4 elements, so there are 4·3/2 = **6 pairs** to compare against 49. `total` starts at 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [7, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "nums2", values: [5, 2, 8, 9] },
            {
              kind: "vars",
              items: [
                { name: "target", value: "7² = 49" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pair (5, 2): 5 × 2 = 10",
          body:
            "`j = 0`, `k = 1`: multiply the two highlighted cells. `5 × 2 = 10`, which is not 49.\n\nNo counter changes - the `if` fails and the pair loop moves on.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [5, 2, 8, 9],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "j", index: 0 },
                { name: "k", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "5 × 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "×",
              right: "2",
              result: "10",
              verdict: "too-small",
              verdictText: "10 ≠ 49",
            },
          ],
        },
        {
          title: "Pair (5, 8): 40",
          body:
            "`k` advances while `j` stays: `5 × 8 = 40`.\n\nStill not 49, so again nothing is added.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [5, 2, 8, 9],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "j", index: 0 },
                { name: "k", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "5 × 8", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "×",
              right: "8",
              result: "40",
              verdict: "too-small",
              verdictText: "40 ≠ 49",
            },
          ],
        },
        {
          title: "Pair (5, 9): 45",
          body:
            "The last pair with `j = 0`: `5 × 9 = 45`, still not 49.\n\nAfter this, `k` has run out for `j = 0`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [5, 2, 8, 9],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "j", index: 0 },
                { name: "k", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "5 × 9", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "×",
              right: "9",
              result: "45",
              verdict: "too-small",
              verdictText: "45 ≠ 49",
            },
          ],
        },
        {
          title: "Pair (2, 8): 16",
          body:
            "`j` moves to 1 and `k` restarts at 2: `2 × 8 = 16`.\n\nNot 49 either - but remember this pair, it becomes important in a moment.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [5, 2, 8, 9],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "2 × 8", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "8",
              result: "16",
              verdict: "too-small",
              verdictText: "16 ≠ 49",
            },
          ],
        },
        {
          title: "Last pairs: 18, 72",
          body:
            "`(2, 9) = 18` and `(8, 9) = 72` close the pair loop for 49 - neither matches.\n\nSo `i = 0` contributes nothing, and `i` moves to 1, where the target becomes `4² = 16`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [5, 2, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "2 × 9", value: "18" },
                { name: "8 × 9", value: "72" },
                { name: "next target", value: "4² = 16", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 4² = 16",
          body:
            "The second element of `nums1` is 4, so the target becomes 16 and the same six pairs of `nums2` are scanned again.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [7, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "nums2", values: [5, 2, 8, 9] },
            {
              kind: "vars",
              items: [
                { name: "target", value: "16" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pair (2, 8) = 16 → match",
          body:
            "In this second scan the first three pairs - `(5, 2) = 10`, `(5, 8) = 40`, `(5, 9) = 45` - all missed. Now `2 × 8 = 16` equals the target, so `total` becomes 1.\n\nThis is the only type 1 triplet.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [5, 2, 8, 9],
              states: { 0: "visited", 1: "found", 2: "found", 3: "out" },
              pointers: [
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "2 × 8", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "8",
              result: "16",
              verdict: "match",
              verdictText: "16 = 4²",
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Type 2: 7 × 4 = 28 is not a square",
          body:
            "The second loop swaps the roles: each square of `nums2` (25, 4, 64, 81) must equal a product from `nums1`. The only product here is `7 × 4 = 28`.\n\n28 lies between 5² = 25 and 6² = 36, so it is not a perfect square - no type 2 triplet, `total` stays 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [7, 4],
              states: { 0: "compare", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "7 × 4", tone: "amber" }],
            },
            {
              kind: "array",
              label: "squares of nums2",
              values: [25, 4, 64, 81],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
              caption: "none equals 28",
            },
            {
              kind: "vars",
              items: [
                { name: "product", value: "28" },
                { name: "5²", value: "25" },
                { name: "6²", value: "36" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "Both loops are exhausted: one type 1 triplet and zero type 2 triplets, so the function returns 1.\n\nThe triple loop re-multiplied the same pairs once per element - that is what the next approaches fix.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "one type 1 triplet: 4² = 2 × 8" },
          ],
        },
      ],
    },
    {
      id: "pair-products",
      name: "Pair products + Counter",
      tagline: "Multiply every pair once, store the products, then answer each square with one lookup.",
      time: "O(n² + m²)",
      space: "O(n² + m²)",
      pseudocode: [
        "def count_pairs(squares, nums):",
        "    products = Counter()",
        "    for j < k in nums:",
        "        products[nums[j] * nums[k]] += 1",
        "    return sum(products[sq] for sq in squares)",
        "total = count_pairs(squares of nums1, nums2)",
        "total += count_pairs(squares of nums2, nums1)",
        "return total",
      ],
      code: `from collections import Counter

def count_pairs(squares, nums):
    products = Counter()
    for j in range(len(nums)):
        for k in range(j + 1, len(nums)):
            products[nums[j] * nums[k]] += 1
    return sum(products[sq] for sq in squares)

def num_triplets(nums1, nums2):
    return (count_pairs([x * x for x in nums1], nums2) +
            count_pairs([x * x for x in nums2], nums1))`,
      steps: [
        {
          title: "Squares first",
          body:
            "Precompute both square lists: `[49, 16]` from `nums1` and `[25, 4, 64, 81]` from `nums2`.\n\nThe first call `count_pairs(squares1, nums2)` then counts pairs of `nums2` whose product is one of those squares - exactly type 1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums1", values: [7, 4] },
            { kind: "array", label: "nums2", values: [5, 2, 8, 9] },
            {
              kind: "vars",
              items: [
                { name: "squares1", value: "[49, 16]" },
                { name: "squares2", value: "[25, 4, 64, 81]" },
              ],
            },
          ],
        },
        {
          title: "Pair (5, 2) = 10",
          body:
            "Enumerate every unordered pair of `nums2`, exactly as before - but now store each product in a `Counter` instead of comparing it to one target: `products[10] = 1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [5, 2, 8, 9],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "j", index: 0 },
                { name: "k", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "5 × 2", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "×", right: "2", result: "10" },
            { kind: "hash", label: "products", entries: [{ key: "10", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Six pair products",
          body:
            "Continuing gives `(5, 8) = 40`, `(5, 9) = 45`, `(2, 8) = 16`, `(2, 9) = 18` and `(8, 9) = 72`.\n\nEach unordered pair appears exactly once, so the Counter maps every product to the number of pairs that make it.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [5, 2, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "products",
              entries: [
                { key: "10", value: "1" },
                { key: "40", value: "1" },
                { key: "45", value: "1" },
                { key: "16", value: "1" },
                { key: "18", value: "1" },
                { key: "72", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Look up 49 → 0",
          body:
            "`squares1[0] = 49`. The Counter has no key 49, so the answer is 0 - the same result the brute force reached after six multiplications, now in one lookup.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "products",
              entries: [],
              emptyHint: "no pair multiplies to 49",
            },
            {
              kind: "vars",
              items: [
                { name: "sq", value: "49" },
                { name: "hits", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Look up 16 → 1",
          body:
            "`squares1[1] = 16` is a key: exactly one pair multiplies to 16, the pair `(2, 8)`.\n\nSo type 1 contributes `0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "products",
              entries: [
                { key: "10", value: "1", state: "muted" },
                { key: "40", value: "1", state: "muted" },
                { key: "45", value: "1", state: "muted" },
                { key: "16", value: "1", state: "found" },
                { key: "18", value: "1", state: "muted" },
                { key: "72", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Other direction: 7 × 4 = 28",
          body:
            "`count_pairs(squares2, nums1)` does the same for type 2: pairs of `nums1` are counted. There is only one pair, `7 × 4 = 28`, so its Counter is `{28: 1}`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [7, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "j", index: 0 },
                { name: "k", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "7 × 4", tone: "amber" }],
            },
            { kind: "hash", label: "products2", entries: [{ key: "28", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Look up 25, 4, 64, 81 → 0",
          body:
            "None of the four squares of `nums2` is a key of `products2`, so the second sum is 0 and the total stays 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "products2",
              entries: [{ key: "28", value: "1", state: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "25 →", value: "0" },
                { name: "4 →", value: "0" },
                { name: "64 →", value: "0" },
                { name: "81 →", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "`1 + 0 = 1`. Every pair is multiplied once and every square is looked up in O(1): O(n² + m²) time instead of re-checking pairs for each element.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "Counter lookups replace the inner loop" },
          ],
        },
      ],
    },
    {
      id: "divisor-lookup",
      name: "Divisor lookup",
      tagline: "For each number, divide the target and see if the partner was already seen - one pass does it all.",
      time: "O(m·n)",
      space: "O(n + m)",
      pseudocode: [
        "count_pairs(nums, target):",
        "    seen = {}, count = 0",
        "    for num in nums:",
        "        if target % num == 0:",
        "            count += seen[target // num]",
        "        seen[num] += 1",
        "    return count",
        "total = 0",
        "for x in nums1: total += count_pairs(nums2, x*x)",
        "for x in nums2: total += count_pairs(nums1, x*x)",
        "return total",
      ],
      code: `from collections import defaultdict

def num_triplets(nums1, nums2):
    def pairs_with_product(nums, target):
        count = 0
        seen = defaultdict(int)
        for num in nums:
            if target % num == 0:
                count += seen[target // num]
            seen[num] += 1
        return count

    total = 0
    for x in nums1:
        total += pairs_with_product(nums2, x * x)
    for x in nums2:
        total += pairs_with_product(nums1, x * x)
    return total`,
      steps: [
        {
          title: "One pass per target",
          body:
            "For a fixed target `T`, count pairs `(j, k)` with `nums[j] * nums[k] == T` in a single left-to-right pass. When the current number divides `T`, its partner must be `T // num` - and every partner seen **earlier** completes a valid pair.\n\n`seen` counts the numbers already passed. Start with `x = 7` from `nums1`, so `T = 49`; the remainders `49 % 5 = 4`, `49 % 2 = 1`, `49 % 8 = 1`, `49 % 9 = 4` below show that nothing divides it, so this target contributes 0.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums2", values: [5, 2, 8, 9] },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing scanned yet" },
            {
              kind: "vars",
              items: [
                { name: "target", value: "49" },
                { name: "49 % 5", value: "4" },
                { name: "49 % 2", value: "1" },
                { name: "49 % 8", value: "1" },
                { name: "49 % 9", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Target 16: num = 5",
          body:
            "Now `x = 4`, so `T = 4² = 16`, with a fresh `seen`. First number: `16 % 5 = 1`, not 0, so the lookup is skipped - but 5 is still remembered: `seen[5] = 1`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [5, 2, 8, 9],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            {
              kind: "calc",
              left: "16",
              op: "%",
              right: "5",
              result: "1",
              verdictText: "1 ≠ 0 → no lookup",
            },
            { kind: "hash", label: "seen", entries: [{ key: "5", value: "1", state: "new" }] },
          ],
        },
        {
          title: "num = 2 divides 16",
          body:
            "`16 % 2 = 0`, so 2 is a divisor: a partner `16 // 2 = 8` would complete the pair. The lookup happens on the next line.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [5, 2, 8, 9],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            {
              kind: "calc",
              left: "16",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "divides → need a partner",
            },
            { kind: "hash", label: "seen", entries: [{ key: "5", value: "1" }] },
          ],
        },
        {
          title: "need 8 → seen[8] = 0",
          body:
            "The partner is `16 // 2 = 8`. `seen` holds only 5, so `seen[8]` is 0 and no pair is added: `count` stays 0.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "16", op: "÷", right: "2", result: "8" },
            { kind: "hash", label: "seen", entries: [{ key: "5", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "seen[8]", value: "0", state: "muted" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Remember 2",
          body: "After the lookup, 2 itself is stored: `seen[2] = 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "5", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "num = 8 divides 16",
          body:
            "`16 % 8 = 0`, so 8 is a divisor too. Its partner would be `16 // 8 = 2`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [5, 2, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            {
              kind: "calc",
              left: "16",
              op: "%",
              right: "8",
              result: "0",
              verdict: "match",
              verdictText: "divides → need a partner",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "5", value: "1" },
                { key: "2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "need 2 → seen[2] = 1",
          body:
            "`16 // 8 = 2`, and 2 was stored earlier - the pair `(2, 8)` is completed. `count` becomes 1.\n\nThe `j < k` rule is automatic: only numbers seen before the current one are counted.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "16", op: "÷", right: "8", result: "2" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "5", value: "1" },
                { key: "2", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "num = 9: 16 % 9 = 7",
          body:
            "The last number does not divide 16 (remainder 7), so it is only stored. The pass ends with `count = 1` - one pair of `nums2` multiplies to 16.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [5, 2, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
            },
            {
              kind: "calc",
              left: "16",
              op: "%",
              right: "9",
              result: "7",
              verdictText: "7 ≠ 0 → no lookup",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "5", value: "1" },
                { key: "2", value: "1" },
                { key: "8", value: "1" },
                { key: "9", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Reverse direction adds 0",
          body:
            "The second loop repeats this with `nums1 = [7, 4]` and targets 25, 4, 64, 81. Only 4 divides 4 and 64, and their partners (1 and 16) are never in `seen`, so every target counts 0 pairs.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [7, 4],
              states: { 0: "compare", 1: "compare" },
            },
            {
              kind: "hash",
              label: "pairs per target",
              entries: [
                { key: "25", value: "0", state: "muted" },
                { key: "4", value: "0", state: "muted" },
                { key: "64", value: "0", state: "muted" },
                { key: "81", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "`1 + 0 = 1`. Each call scans its array once, so the whole solution is O(m·n) time with O(n + m) space for the two `seen` maps - the expected interview solution.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "one pair of nums2 multiplies to 4²" },
          ],
        },
      ],
    },
  ],
};
