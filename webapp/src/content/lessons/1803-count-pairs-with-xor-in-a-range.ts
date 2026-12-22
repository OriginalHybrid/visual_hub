import type { Lesson } from "../../lib/types";

export const countPairsWithXORInARange: Lesson = {
  question: 1803,
  statement:
    "Given a 0-indexed integer array `nums` and two integers `low` and `high`, return the number of nice pairs: pairs `(i, j)` with `i < j` and `low <= nums[i] XOR nums[j] <= high`.",
  example: {
    input: "nums = [1, 4, 2, 7], low = 2, high = 6",
    output: "6",
    explanation:
      "The six pairs XOR to 5, 3, 6, 6, 3, 5 - every one lies inside [2, 6].",
  },
  tags: ["Array", "Bit Manipulation", "Trie"],
  approaches: [
    {
      id: "brute-pairs",
      name: "Brute force pairs",
      tagline: "Enumerate every pair, XOR it, and test the range. Six pairs for four numbers.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "def count_pairs(nums, low, high):",
        "    count = 0",
        "    for i in range(len(nums)):",
        "        for j in range(i + 1, len(nums)):",
        "            value = nums[i] ^ nums[j]",
        "            if low <= value <= high:",
        "                count += 1",
        "    return count",
      ],
      code: `def count_pairs(nums, low, high):
    count = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            value = nums[i] ^ nums[j]
            if low <= value <= high:
                count += 1
    return count`,
      steps: [
        {
          title: "Six pairs to check",
          body:
            "A pair only counts when `i < j`, so with `n = 4` there are `4·3/2 = 6` pairs to visit. Enumerate them with two nested loops.\n\nStart with `i = 0`, `j = 1`, `count = 0`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pairs", value: "6" },
                { name: "count", value: "0" },
                { name: "low", value: "2" },
                { name: "high", value: "6" },
              ],
            },
          ],
        },
        {
          title: "First pair: 1 ^ 4",
          body:
            "`i = 0`, `j = 1`, so the pair is `(1, 4)`. XOR works bit by bit: `1 = 001`, `4 = 100`, so `1 ^ 4 = 101 = 5`.\n\nThe arc connects the two cells being combined.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 ^ 4", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "^", right: "4", result: "5" },
          ],
        },
        {
          title: "5 is inside [2, 6]",
          body:
            "Compare the result with the window: `2 ≤ 5 ≤ 6` → yes. So `count` becomes 1 and the pair is recorded in the table.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              states: { 0: "found", 1: "found" },
            },
            { kind: "hash", label: "pairs seen", entries: [{ key: "1 ^ 4", value: "5", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "value", value: "5" },
                { name: "in [2, 6]", value: "yes" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pair (1, 2): 1 ^ 2 = 3",
          body:
            "Advance `j`: the next pair is `(1, 2)`. `001 ^ 010 = 011 = 3`, which is inside `[2, 6]` as well → `count = 2`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              states: { 0: "compare", 2: "compare", 1: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "1 ^ 2", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "^", right: "2", result: "3" },
            {
              kind: "hash",
              label: "pairs seen",
              entries: [
                { key: "1 ^ 4", value: "5", state: "found" },
                { key: "1 ^ 2", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Pair (1, 7): 1 ^ 7 = 6",
          body:
            "`001 ^ 111 = 110 = 6`. The upper bound is inclusive - `6 ≤ 6` - so this pair counts too → `count = 3`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              states: { 0: "compare", 3: "compare", 1: "muted", 2: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "1 ^ 7", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "^", right: "7", result: "6" },
            {
              kind: "hash",
              label: "pairs seen",
              entries: [
                { key: "1 ^ 4", value: "5", state: "found" },
                { key: "1 ^ 2", value: "3", state: "found" },
                { key: "1 ^ 7", value: "6", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Pair (4, 2): 4 ^ 2 = 6",
          body:
            "`i` moves to 1: `100 ^ 010 = 110 = 6` → inside → `count = 4`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              states: { 1: "compare", 2: "compare", 0: "muted", 3: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "4 ^ 2", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "^", right: "2", result: "6" },
            {
              kind: "hash",
              label: "pairs seen",
              entries: [
                { key: "1 ^ 4", value: "5", state: "found" },
                { key: "1 ^ 2", value: "3", state: "found" },
                { key: "1 ^ 7", value: "6", state: "found" },
                { key: "4 ^ 2", value: "6", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Pair (4, 7): 4 ^ 7 = 3",
          body: "`100 ^ 111 = 011 = 3` → inside → `count = 5`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              states: { 1: "compare", 3: "compare", 0: "muted", 2: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "4 ^ 7", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "^", right: "7", result: "3" },
            {
              kind: "hash",
              label: "pairs seen",
              entries: [
                { key: "1 ^ 4", value: "5", state: "found" },
                { key: "1 ^ 2", value: "3", state: "found" },
                { key: "1 ^ 7", value: "6", state: "found" },
                { key: "4 ^ 2", value: "6", state: "found" },
                { key: "4 ^ 7", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Pair (2, 7): 2 ^ 7 = 5",
          body:
            "The last pair is `(2, 7)`: `010 ^ 111 = 101 = 5` → inside → `count = 6`.\n\nEvery pair happened to fall in `[2, 6]` for this input.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              states: { 2: "compare", 3: "compare", 0: "muted", 1: "muted" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "2 ^ 7", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "^", right: "7", result: "5" },
            {
              kind: "hash",
              label: "pairs seen",
              entries: [
                { key: "1 ^ 4", value: "5", state: "found" },
                { key: "1 ^ 2", value: "3", state: "found" },
                { key: "1 ^ 7", value: "6", state: "found" },
                { key: "4 ^ 2", value: "6", state: "found" },
                { key: "4 ^ 7", value: "3", state: "found" },
                { key: "2 ^ 7", value: "5", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return count = 6",
          body:
            "Both loops are exhausted, so return `count = 6`.\n\nThis checks all `n(n−1)/2` pairs - correct, but with `n = 2·10^4` that is about 200 million XORs, too slow for the judge.",
          pseudoLine: 8,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "The pair count grows quadratically. The trie approach gets the same answer in O(n · B) by never looking at individual pairs.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "all six pairs are inside [2, 6]" },
          ],
        },
      ],
    },
    {
      id: "binary-trie",
      name: "Binary trie",
      tagline: "Count xors below a limit while walking bits: each stored prefix knows how many numbers pass through it.",
      time: "O(n · B)",
      space: "O(n · B)",
      pseudocode: [
        "def count_pairs(nums, low, high):",
        "    B = enough bits for max(nums) and high + 1",
        "    trie = {}                # prefix -> subtree, each node keeps a count",
        "    def count_lt(x, limit):  # inserted y with x ^ y < limit",
        "        node, total = trie, 0",
        "        for bit from B-1 down to 0:",
        "            b, k = bit of x, bit of limit",
        "            if k == 1:",
        "                total += count of node.child[b]",
        "            node = node.child[b ^ k]",
        "        return total",
        "    ans = 0",
        "    for x in nums:",
        "        ans += count_lt(x, high + 1) - count_lt(x, low)",
        "        insert x into trie",
        "    return ans",
      ],
      code: `def count_pairs(nums, low, high):
    B = max(max(nums), high + 1).bit_length()
    trie = {}

    def count_lt(x, limit):      # inserted y with x ^ y < limit
        node, total = trie, 0
        for bit in range(B - 1, -1, -1):
            b, k = (x >> bit) & 1, (limit >> bit) & 1
            if k:
                total += node.get(b, {}).get("n", 0)
            node = node.get(b ^ k, {})
        return total

    ans = 0
    for x in nums:
        ans += count_lt(x, high + 1) - count_lt(x, low)
        node = trie
        for bit in range(B - 1, -1, -1):
            node = node.setdefault((x >> bit) & 1, {})
            node["n"] = node.get("n", 0) + 1
    return ans`,
      steps: [
        {
          title: "Turn the range into two limits",
          body:
            "`low ≤ x ^ y ≤ high` is awkward to count directly. Instead count `x ^ y < limit` and subtract: the answer is `count_lt(high + 1) - count_lt(low)`.\n\n`count_lt` walks the bits of `x` and `limit` from the highest down through a binary trie of the numbers already seen. `B` must cover both the numbers and the largest limit - here everything is at most 7, so `B = 3` bits.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
            },
            {
              kind: "vars",
              items: [
                { name: "B", value: "3 bits" },
                { name: "low", value: "2" },
                { name: "high + 1", value: "7" },
                { name: "ans", value: "0" },
              ],
            },
            { kind: "hash", label: "trie (prefix → count)", entries: [], emptyHint: "the trie is empty" },
          ],
        },
        {
          title: "Store 1 = 001",
          body:
            "The first number has nothing to pair with: both queries see an empty trie and return 0.\n\nInsert it along its bits `0 → 0 → 1`. Every node on the path keeps a count of how many numbers pass through it.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              states: { 0: "visited" },
            },
            {
              kind: "hash",
              label: "trie (prefix → count)",
              entries: [
                { key: "0", value: "1", state: "new" },
                { key: "00", value: "1", state: "new" },
                { key: "001", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "ans", value: "0" }] },
          ],
        },
        {
          title: "x = 4 vs limit 7",
          body:
            "`4 = 100`, `7 = 111`, trie holds `{1}`.\n\nbit 2: limit 1, x 1 → sibling prefix `1` is empty; descend to `0`.\nbit 1: limit 1, x 0 → sibling `00` holds 1 → total 1; descend to `01`.\nbit 0: limit 1, x 0 → sibling `010` is empty.\n\nSo `count_lt(4, 7) = 1`, from the pair `4 ^ 1 = 5 < 7`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              states: { 1: "active" },
            },
            {
              kind: "hash",
              label: "trie (prefix → count)",
              entries: [
                { key: "0", value: "1" },
                { key: "00", value: "1", state: "found" },
                { key: "001", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "limit", value: "7" },
                { name: "total", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 4 vs limit 2 → 0",
          body:
            "`limit = 010` has a 0 at bit 2, so we may only follow the branch where the xor bit is 0 - `y` must match `x`'s bit. The path `1 → 10 → 100` is empty, so `count_lt(4, 2) = 0`.\n\n`ans += 1 - 0 = 1`. Then insert `4 = 100`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "trie (prefix → count)",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1" },
                { key: "00", value: "1" },
                { key: "10", value: "1" },
                { key: "001", value: "1" },
                { key: "100", value: "1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count_lt(4, 7)", value: "1" },
                { name: "count_lt(4, 2)", value: "0" },
                { name: "ans", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 2 vs limit 7 → 2",
          body:
            "`2 = 010`, trie `{1, 4}`.\n\nbit 2: limit 1, x 0 → sibling `0` holds 1 (`2 ^ 1 = 3 < 7`); descend to `1`.\nbit 1: limit 1, x 1 → sibling `11` is empty; descend to `10`.\nbit 0: limit 1, x 0 → sibling `100` holds 1 (`2 ^ 4 = 6 < 7`); total 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            {
              kind: "hash",
              label: "trie (prefix → count)",
              entries: [
                { key: "0", value: "1", state: "found" },
                { key: "1", value: "1" },
                { key: "00", value: "1" },
                { key: "10", value: "1" },
                { key: "001", value: "1" },
                { key: "100", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "limit", value: "7" },
                { name: "total", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 2 vs limit 2 → 0",
          body:
            "`limit = 010` again forces the xor-bit-0 path `0 → 00 → 000`, which holds no inserted number. `count_lt(2, 2) = 0`.\n\n`ans = 1 + 2 = 3`. Insert `2 = 010`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "trie (prefix → count)",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1" },
                { key: "00", value: "1" },
                { key: "01", value: "1" },
                { key: "10", value: "1" },
                { key: "001", value: "1" },
                { key: "010", value: "1", state: "new" },
                { key: "100", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count_lt(2, 7)", value: "2" },
                { name: "count_lt(2, 2)", value: "0" },
                { name: "ans", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 7 vs limit 7 · bit 2",
          body:
            "`7 = 111`, `7 = 111`, trie `{1, 4, 2}`.\n\nbit 2: x bit 1, limit bit 1. Every stored `y` with bit 2 = 1 gives xor bit 0, which is below the limit - prefix `1` holds 1 number (`y = 4`). Then descend along the xor-bit-1 branch to `0`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
            {
              kind: "hash",
              label: "trie (prefix → count)",
              entries: [
                { key: "0", value: "2", state: "active" },
                { key: "1", value: "1", state: "found" },
                { key: "00", value: "1" },
                { key: "01", value: "1" },
                { key: "10", value: "1" },
                { key: "001", value: "1" },
                { key: "010", value: "1" },
                { key: "100", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bit", value: "2" },
                { name: "x bit", value: "1" },
                { name: "limit bit", value: "1" },
                { name: "total", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 7 vs limit 7 · bit 1",
          body:
            "bit 1: x bit 1, limit bit 1 again. Prefix `01` holds 1 number (`y = 2`, and `7 ^ 2 = 5 < 7`), so the total grows to 2. Descend along the xor-bit-1 branch to `00`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "trie (prefix → count)",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "1" },
                { key: "00", value: "1", state: "active" },
                { key: "01", value: "1", state: "found" },
                { key: "10", value: "1" },
                { key: "001", value: "1" },
                { key: "010", value: "1" },
                { key: "100", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bit", value: "1" },
                { name: "x bit", value: "1" },
                { name: "limit bit", value: "1" },
                { name: "total", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 7 vs limit 7 · bit 0",
          body:
            "bit 0: x bit 1, limit bit 1. Prefix `001` holds 1 number (`y = 1`, and `7 ^ 1 = 6 < 7`) → total 3. `count_lt(7, 7) = 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "trie (prefix → count)",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "1" },
                { key: "00", value: "1" },
                { key: "01", value: "1" },
                { key: "10", value: "1" },
                { key: "001", value: "1", state: "found" },
                { key: "010", value: "1" },
                { key: "100", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bit", value: "0" },
                { name: "x bit", value: "1" },
                { name: "limit bit", value: "1" },
                { name: "total", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 7 vs limit 2 → 0",
          body:
            "`limit = 010`: bit 2 is 0, so `y` must match `x`'s bit 2 → `1`. bit 1: limit 1, x 1 → sibling `11` is empty; descend to `10`. bit 0: limit 0 → `y` bit must equal 1 → `101`, empty. So `count_lt(7, 2) = 0`.\n\n`ans = 3 + 3 − 0 = 6`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "count_lt(7, 7)", value: "3" },
                { name: "count_lt(7, 2)", value: "0" },
                { name: "ans", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "Every number was queried against the trie built from its predecessors, so each nice pair was counted exactly once: `6`.\n\nEach query costs `B` bit steps, and `B ≤ 15` for the given constraints - far better than 200 million pair checks.",
          pseudoLine: 16,
          codeLine: 21,
          note: {
            kind: "tip",
            title: "Why the limit split works",
            text: "Counting xor < limit + 1 minus xor < low is exactly low ≤ xor ≤ high. The trie answers each 'how many xors below limit' question bit by bit, in O(B).",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 2, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "count_lt(7) − count_lt(2), summed over each x" },
          ],
        },
      ],
    },
  ],
};
