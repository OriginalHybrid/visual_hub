import type { Lesson } from "../../lib/types";

export const numberOfGoodPairs: Lesson = {
  question: 1512,
  statement:
    "Given an array of integers `nums`, return the number of good pairs: index pairs `(i, j)` with `i < j` and `nums[i] == nums[j]`.",
  example: {
    input: "nums = [1,2,3,1,1,3]",
    output: "4",
    explanation:
      "The three 1s at indices 0, 3, 4 form 3 pairs; the two 3s at indices 2 and 5 form 1 - 4 in total.",
  },
  tags: ["Array", "Hash Table", "Math"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Compare every pair once and count the equal ones.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        if nums[i] == nums[j]:",
        "            count += 1",
        "return count",
      ],
      code: `def num_identical_pairs(nums):
    count = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                count += 1
    return count`,
      steps: [
        {
          title: "Pin i = 0, scan every j after it",
          body:
            "A good pair needs two **different** indexes `i < j` with equal values, so the literal plan is: fix `i`, try every `j` to its right, compare.\n\n`i = 0` is pinned now; `j` will walk from 1 to 5, which is 5 comparisons for this `i`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "comparisons", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare 1 and 2 → not equal",
          body:
            "First pair: `nums[0] = 1` and `nums[1] = 2`. The two values differ, so the `if` fails and `count` stays 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 vs 2", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "1" },
                { name: "nums[j]", value: "2" },
                { name: "equal?", value: "no", state: "muted" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 3 → 1 == 1, count = 1",
          body:
            "`j` jumps ahead to index 3, where the value is again 1. Equal values mean `(0, 3)` is a good pair, so `count` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "1 == 1", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "equal?", value: "yes", state: "found" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 4 → another 1, count = 2",
          body:
            "The next cell is also a 1, so `(0, 4)` is the second pair and `count` becomes 2.\n\nThen `j = 5` holds 3 - no match - and the inner loop ends.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "active", 3: "visited", 4: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 4, label: "1 == 1", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 2 pairs with the 3 at index 5",
          body:
            "`i = 1` holds a single 2, so it matched nothing. At `i = 2`, `j` scans forward until index 5, where `nums[2] = nums[5] = 3` → `count` becomes 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "muted", 4: "muted", 5: "found" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 5, label: "3 == 3", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 3 pairs with index 4: count = 4",
          body:
            "The 1 at index 3 finds the 1 at index 4 → the fourth pair. The remaining comparisons (1 vs 3) all fail, so no start can add anything else.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active", 4: "found", 5: "muted" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 4, label: "1 == 1", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "All 15 pairs checked → return 4",
          body:
            "Every unordered pair was compared exactly once and 4 of them were equal. The loops finish and the function returns `count = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why this is slow",
            text:
              "For n values there are n·(n-1)/2 pairs. n = 100,000 already means about 5 billion comparisons - the next approaches avoid that.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "found", 1: "muted", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "3 pairs of 1s + 1 pair of 3s",
            },
          ],
        },
      ],
    },
    {
      id: "frequency-formula",
      name: "Frequency + combinations",
      tagline: "Count each value, then turn every count c into c·(c-1)/2 pairs.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "freq = {}",
        "for x in nums:",
        "    freq[x] = freq.get(x, 0) + 1",
        "total = 0",
        "for c in freq.values():",
        "    total += c * (c - 1) // 2",
        "return total",
      ],
      code: `def num_identical_pairs(nums):
    freq = {}
    for x in nums:
        freq[x] = freq.get(x, 0) + 1
    total = 0
    for c in freq.values():
        total += c * (c - 1) // 2
    return total`,
      steps: [
        {
          title: "Count each value first",
          body:
            "Every good pair shares a value, so instead of comparing pairs, count how many copies of each value exist. `freq` is that table - empty for now.\n\nThe second loop will turn each count into a number of pairs.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "freq", entries: [], emptyHint: "no counts yet" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "First 1 → freq[1] = 1",
          body:
            "The first element is a 1 and the table has no entry for it yet, so `freq.get(1, 0) + 1 = 1` is stored under key 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "After the scan: 1→3, 2→1, 3→2",
          body:
            "The same increment repeats for the whole array. Six elements, three distinct values: the 1 appears at indices 0, 3, 4; the 3 at 2 and 5; the 2 once.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
              },
            },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "1", value: "3", state: "found" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "3" }] },
          ],
        },
        {
          title: "c = 3 copies of 1 → 3 pairs",
          body:
            "From `c` equal items you can pick `c·(c-1)/2` unordered pairs. For the three 1s: `3 · 2 / 2 = 3` - exactly (0,3), (0,4) and (3,4).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "1", value: "3", state: "found" },
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "2", state: "muted" },
              ],
            },
            { kind: "calc", label: "pairs from c", left: "3 * 2", op: "//", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "c = 1 copy of 2 → 0 pairs",
          body:
            "A single item has no partner: `1 · 0 / 2 = 0`. The total is unchanged at 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "1", value: "3", state: "muted" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "2", state: "muted" },
              ],
            },
            { kind: "calc", label: "pairs from c", left: "1 * 0", op: "//", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "c = 2 copies of 3 → 1 pair",
          body:
            "The two 3s contribute `2 · 1 / 2 = 1` pair - `(2, 5)`. Total: `3 + 0 + 1 = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "1", value: "3", state: "muted" },
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "2", state: "found" },
              ],
            },
            { kind: "calc", label: "pairs from c", left: "2 * 1", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return total = 4",
          body:
            "Summing the per-value pair counts gives the answer: 4. Counting is O(n) and the combinatorics afterwards touches only the distinct values.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "3 + 0 + 1" }],
        },
      ],
    },
    {
      id: "one-pass-count",
      name: "One-pass running count",
      tagline: "When x arrives, every earlier x completes a pair - add the count you have so far.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "seen = {}",
        "pairs = 0",
        "for x in nums:",
        "    pairs += seen.get(x, 0)",
        "    seen[x] = seen.get(x, 0) + 1",
        "return pairs",
      ],
      code: `def num_identical_pairs(nums):
    seen = {}
    pairs = 0
    for x in nums:
        pairs += seen.get(x, 0)
        seen[x] = seen.get(x, 0) + 1
    return pairs`,
      steps: [
        {
          title: "One pass, counting as we go",
          body:
            "Keep `seen`: how many times each value appeared *before* the current index. When we meet `x`, every earlier `x` completes a good pair - so add `seen[x]` to `pairs`, then record this one.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing seen yet" },
            { kind: "vars", items: [{ name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "x = 1 is new → pairs += 0",
          body:
            "`seen.get(1, 0)` returns 0 because no 1 came before. So `pairs = 0 + 0 = 0`, and the next line stores `seen[1] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "1", state: "new" }] },
            { kind: "calc", label: "pairs", left: "0", op: "+", right: "0", result: "0" },
          ],
        },
        {
          title: "2 and 3 are new too → still 0",
          body:
            "Indices 1 and 2 hold first occurrences as well: each lookup returns 0, so `pairs` stays 0 while `seen` grows to three keys.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "x = 1 again: pairs = 0 + 1 = 1",
          body:
            "The 1 at index 3 looks up `seen[1] = 1`: one earlier 1, at index 0 - that is one new pair. `pairs` becomes 1.\n\nThen the count of 1s is bumped to 2 for the next occurrence.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "active" },
              pointers: [
                { name: "earlier", index: 0, tone: "mint" },
                { name: "i", index: 3 },
              ],
              connectors: [{ from: 0, to: 3, label: "1 == 1", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "1", state: "muted" },
              ],
            },
            { kind: "calc", label: "pairs", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Record it: seen[1] = 2",
          body:
            "The store line updates the table: key 1 goes from 1 to 2. Now two 1s are behind us.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "2", state: "new" },
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "1" }] },
          ],
        },
        {
          title: "Third 1: pairs = 1 + 2 = 3",
          body:
            "Index 4 is another 1 and `seen[1]` is now 2, so it pairs with both earlier 1s at once: `pairs = 1 + 2 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 0: "found", 3: "found", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [
                { from: 0, to: 4, tone: "mint" },
                { from: 3, to: 4, tone: "mint" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "2", state: "found" }] },
            { kind: "calc", label: "pairs", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "x = 3: pairs = 3 + 1 = 4",
          body:
            "The last element is a 3 and `seen[3] = 1` (the 3 at index 2), so one more pair is added: `pairs = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 1, 3],
              states: { 2: "found", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              connectors: [{ from: 2, to: 5, label: "3 == 3", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "3", state: "muted" },
                { key: "3", value: "1", state: "found" },
              ],
            },
            { kind: "calc", label: "pairs", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Return pairs = 4",
          body:
            "One pass, one dictionary - every element did a single lookup and a single increment. The answer is 4.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Same count, no inner loop",
            text:
              "Adding the number of earlier equal values is the combination formula in disguise: a value seen c times contributes 1 + 2 + ... + (c-1) = c(c-1)/2.",
          },
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
