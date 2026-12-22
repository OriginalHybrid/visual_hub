import type { Lesson } from "../../lib/types";

export const countGoodMeals: Lesson = {
  question: 1711,
  statement:
    "A good meal contains exactly two different food items whose deliciousness values add up to a power of two. Given the array `deliciousness`, return the number of different good meals you can make, modulo `10^9 + 7`. Two items are different when their indices differ, even if their values are equal.",
  example: {
    input: "deliciousness = [1,3,5,7,9]",
    output: "4",
    explanation:
      "The good meals are (1,3), (1,7), (3,5) and (7,9) with sums 4, 8, 8 and 16 - all powers of two.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Add every pair and keep the sums that are a power of two.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        s = deliciousness[i] + deliciousness[j]",
        "        if s > 0 and s & (s - 1) == 0:   # power of two?",
        "            total += 1",
        "return total % MOD",
      ],
      code: `def count_pairs(deliciousness):
    MOD = 10**9 + 7
    total = 0
    for i in range(len(deliciousness)):
        for j in range(i + 1, len(deliciousness)):
            s = deliciousness[i] + deliciousness[j]
            if s > 0 and s & (s - 1) == 0:
                total += 1
    return total % MOD`,
      steps: [
        {
          title: "Ten pairs to test",
          body:
            "A good meal is just a pair of indices `i < j` whose values sum to a power of two. With n = 5 there are 5·4/2 = 10 pairs, so try them all.\n\nThe power-of-two test is a bit trick: a power of two has exactly one 1-bit, so `s & (s - 1)` clears that bit and the result is 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "pairs", value: "10" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First pair: 1 + 3",
          body:
            "Pin `i = 0` and start `j` at 1. Add exactly the two highlighted cells: `1 + 3 = 4`.\n\nNothing is decided yet - first we have the sum.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "4 is a power of two → total = 1",
          body:
            "Now test the sum: `4 & 3 = 0`, so 4 has a single bit and is a power of two (`2²`). This pair is a good meal, so `total` becomes 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "found", 1: "found" },
              connectors: [{ from: 0, to: 1, label: "1 + 3", tone: "mint" }],
            },
            { kind: "calc", label: "s & (s − 1)", left: "4", op: "&", right: "3", result: "0", verdict: "match", verdictText: "one bit → power of two" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "1 + 5 = 6 → not a power",
          body:
            "Next j: `1 + 5 = 6`. The bit test gives `6 & 5 = 4`, which is not 0 - 6 is not a power of two, so nothing is counted.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "active", 1: "muted", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "1 + 5", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "5", result: "6" },
            { kind: "calc", label: "s & (s − 1)", left: "6", op: "&", right: "5", result: "4", verdict: "too-big", verdictText: "4 ≠ 0 → not a power" },
          ],
        },
        {
          title: "1 + 7 = 8 → total = 2",
          body:
            "`1 + 7 = 8 = 2³`, and `8 & 7 = 0`, so this pair counts: total becomes 2.\n\n1 + 9 = 10 fails, which finishes i = 0 with 2 good meals.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "found", 3: "found", 4: "out" },
              connectors: [{ from: 0, to: 3, label: "1 + 7", tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "+", right: "7", result: "8", verdict: "match", verdictText: "8 = 2³" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1: 3 + 5 = 8 → total = 3",
          body:
            "Move `i` to 1. The first new pair is `3 + 5 = 8`: a power of two, so total becomes 3.\n\n3 + 7 = 10 and 3 + 9 = 12 are not powers, so i = 1 adds only one.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "out", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "3 + 5", tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "+", right: "5", result: "8", verdict: "match", verdictText: "8 = 2³" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 2: nothing new",
          body:
            "`5 + 7 = 12` and `5 + 9 = 14` - neither is a power of two. total stays 3.\n\nSums only grow as we move right, but they can still land between powers, so each one has to be tested.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "out", 1: "out", 2: "active", 3: "compare", 4: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "5", op: "+", right: "7", result: "12" },
            { kind: "calc", left: "5", op: "+", right: "9", result: "14" },
          ],
        },
        {
          title: "Last pair: 7 + 9 = 16 → total = 4",
          body:
            "The final pair is `7 + 9 = 16 = 2⁴`: a power of two, so total becomes 4.\n\nThe double loop is finished - 4 good meals out of 10 pairs.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found" },
              connectors: [{ from: 3, to: 4, label: "7 + 9", tone: "mint" }],
            },
            { kind: "calc", left: "7", op: "+", right: "9", result: "16", verdict: "match", verdictText: "16 = 2⁴" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body: "Return `total % MOD = 4`. Correct, but it touched every pair - O(n²).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(1) space" }],
        },
      ],
    },
    {
      id: "sort-binary-search",
      name: "Sort + binary search",
      tagline: "Sort the values, then for each power of two binary search the partner on its left.",
      time: "O(n log n · log MAX)",
      space: "O(n)",
      pseudocode: [
        "a = sorted(deliciousness)",
        "total = 0",
        "p = 1",
        "while p <= 2 * a[-1]:",
        "    for j, x in enumerate(a):",
        "        need = p - x",
        "        total += count of need in a[0:j]",
        "    p *= 2",
        "return total % MOD",
      ],
      code: `from bisect import bisect_left, bisect_right

def count_pairs(deliciousness):
    MOD = 10**9 + 7
    a = sorted(deliciousness)
    limit = 2 * a[-1]
    total = 0
    p = 1
    while p <= limit:
        for j, x in enumerate(a):
            need = p - x
            total += bisect_right(a, need, 0, j) - bisect_left(a, need, 0, j)
        p <<= 1
    return total % MOD`,
      steps: [
        {
          title: "Sort, then list the powers",
          body:
            "Sorting lets a partner search become a binary search over a contiguous range. The largest possible sum is `2 · a[-1] = 18`, so only powers 1, 2, 4, 8, 16 matter.\n\nFor each power `p` and each value `x`, the partner needed is `need = p − x`, and it must sit to the **left** of `j` to avoid counting a pair twice.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "a (sorted)",
              values: [1, 3, 5, 7, 9],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "limit", value: "18" },
                { name: "powers", value: "1, 2, 4, 8, 16" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "p = 1 and p = 2: no partners",
          body:
            "For p = 1 the needed value is at most 0 - nothing in the array is that small. For p = 2, x = 1 needs another 1, but the window `a[0:0]` left of j = 0 is empty.\n\nBoth powers contribute zero without any real search.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "a (sorted)",
              values: [1, 3, 5, 7, 9],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
              caption: "a[0:0] is the search window",
            },
            { kind: "calc", label: "need at p = 2", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "window a[0:0]", value: "[]" }, { name: "hits", value: "0" }] },
          ],
        },
        {
          title: "p = 4, x = 3: need 1 → hit",
          body:
            "At j = 1 the value is 3, so `need = 4 − 3 = 1`. The window is `a[0:1] = [1]`: both `bisect_left` and `bisect_right` land around that single 1, giving 1 − 0 = 1 hit.\n\ntotal becomes 1.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "a (sorted)",
              values: [1, 3, 5, 7, 9],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
              window: { from: 0, to: 0 },
              connectors: [{ from: 0, to: 1, label: "1 + 3", tone: "mint" }],
            },
            { kind: "calc", label: "need", left: "4", op: "−", right: "3", result: "1", verdict: "match", verdictText: "1 is in a[0:1]" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "p = 8, x = 5: need 3 → total = 2",
          body:
            "j = 2, x = 5, `need = 8 − 5 = 3`. The window `a[0:2] = [1, 3]` contains exactly one 3, so add 1: total = 2.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "a (sorted)",
              values: [1, 3, 5, 7, 9],
              states: { 0: "muted", 1: "found", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
              window: { from: 0, to: 1 },
              connectors: [{ from: 1, to: 2, label: "3 + 5", tone: "mint" }],
            },
            { kind: "calc", label: "need", left: "8", op: "−", right: "5", result: "3", verdict: "match", verdictText: "3 is in a[0:2]" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "p = 8, x = 7: need 1 → total = 3",
          body:
            "Still p = 8, now j = 3: `need = 8 − 7 = 1`, and `a[0:3] = [1, 3, 5]` contains one 1. total = 3.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "a (sorted)",
              values: [1, 3, 5, 7, 9],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
              window: { from: 0, to: 2 },
              connectors: [{ from: 0, to: 3, label: "1 + 7", tone: "mint" }],
            },
            { kind: "calc", label: "need", left: "8", op: "−", right: "7", result: "1", verdict: "match", verdictText: "1 is in a[0:3]" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "p = 16, x = 9: need 7 → total = 4",
          body:
            "j = 4, x = 9, `need = 16 − 9 = 7`. The window `a[0:4] = [1, 3, 5, 7]` contains one 7 - the last good meal.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "a (sorted)",
              values: [1, 3, 5, 7, 9],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "active" },
              pointers: [{ name: "j", index: 4 }],
              window: { from: 0, to: 3 },
              connectors: [{ from: 3, to: 4, label: "7 + 9", tone: "mint" }],
            },
            { kind: "calc", label: "need", left: "16", op: "−", right: "9", result: "7", verdict: "match", verdictText: "7 is in a[0:4]" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "p = 32 > 18 → stop",
          body:
            "The next power 32 is larger than the biggest possible sum 18, so the while loop ends and we return 4.\n\nEach of the ~21 powers scans n values with two binary searches - better than n², but the searches are still logarithmic.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "32", op: ">", right: "18", result: "True", verdict: "too-big", verdictText: "stop the while loop" },
            { kind: "answer", label: "return", value: "4", sub: "O(n log n · log MAX) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "hash-counts",
      name: "Hash map of counts",
      tagline: "Walk once, and for every power of two look up its partner in a counter.",
      time: "O(n · log MAX)",
      space: "O(n)",
      pseudocode: [
        "cnt = {}",
        "total = 0",
        "limit = 2 * max(deliciousness)",
        "for d in deliciousness:",
        "    p = 1",
        "    while p <= limit:",
        "        total += cnt.get(p - d, 0)",
        "        p *= 2",
        "    cnt[d] = cnt.get(d, 0) + 1",
        "return total % MOD",
      ],
      code: `def count_pairs(deliciousness):
    MOD = 10**9 + 7
    cnt = {}
    total = 0
    limit = 2 * max(deliciousness)
    for d in deliciousness:
        p = 1
        while p <= limit:
            total += cnt.get(p - d, 0)
            p <<= 1
        cnt[d] = cnt.get(d, 0) + 1
    return total % MOD`,
      steps: [
        {
          title: "Powers to try, counter empty",
          body:
            "Keep a dictionary `cnt` of values seen so far. For the current value `d`, every power `p` gives a potential partner `p − d` - a single lookup instead of a scan.\n\nmax = 9 → limit = 18, so p runs over 1, 2, 4, 8, 16.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "active" },
              pointers: [{ name: "d", index: 0 }],
            },
            { kind: "hash", label: "cnt", entries: [], emptyHint: "no values seen yet" },
            { kind: "vars", items: [{ name: "limit", value: "18" }, { name: "p", value: "1, 2, 4, 8, 16" }] },
          ],
        },
        {
          title: "d = 1: every lookup misses",
          body:
            "For d = 1 the partners are 0, 1, 3, 7, 15. The counter is empty, so each lookup returns 0 and total stays 0.\n\nAfterwards store the value: `cnt[1] = 1`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "visited" },
              pointers: [{ name: "d", index: 0 }],
            },
            { kind: "hash", label: "cnt", entries: [{ key: "1", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "d = 3: 4 − 3 = 1 → total = 1",
          body:
            "Powers 1 and 2 need negative partners, so the first useful one is p = 4: `need = 4 − 3 = 1`. `cnt[1]` is 1, so add 1.\n\np = 8 needs 5 and p = 16 needs 13 - both missing. Store `cnt[3] = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "d", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "1 + 3", tone: "mint" }],
            },
            { kind: "hash", label: "cnt", entries: [{ key: "1", value: "1", state: "found" }, { key: "3", value: "1", state: "new" }] },
            { kind: "calc", label: "need", left: "4", op: "−", right: "3", result: "1", verdict: "match", verdictText: "cnt[1] = 1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "d = 5: 8 − 5 = 3 → total = 2",
          body:
            "`need = 8 − 5 = 3` and `cnt[3] = 1` - the 3 stored one step ago. Add 1: total = 2.\n\nThen `cnt[5] = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "muted", 1: "found", 2: "active" },
              pointers: [{ name: "d", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "3 + 5", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "1", value: "1" },
                { key: "3", value: "1", state: "found" },
                { key: "5", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "need", left: "8", op: "−", right: "5", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "d = 7: 8 − 7 = 1 → total = 3",
          body:
            "`need = 8 − 7 = 1` and `cnt[1] = 1`. Also p = 16 needs 9, which is not stored yet, so exactly 1 is added.\n\nStore `cnt[7] = 1`: total = 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "d", index: 3 }],
              connectors: [{ from: 0, to: 3, label: "1 + 7", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "3", value: "1" },
                { key: "5", value: "1" },
                { key: "7", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "d = 9: 16 − 9 = 7 → total = 4",
          body:
            "`need = 16 − 9 = 7` and `cnt[7] = 1` from the previous step. total = 4, and `cnt[9] = 1` closes the scan.\n\nEach value is looked up against ~21 powers and inserted once - O(n · log MAX) with O(n) memory.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "deliciousness",
              values: [1, 3, 5, 7, 9],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "active" },
              pointers: [{ name: "d", index: 4 }],
              connectors: [{ from: 3, to: 4, label: "7 + 9", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "1", value: "1" },
                { key: "3", value: "1" },
                { key: "5", value: "1" },
                { key: "7", value: "1", state: "found" },
                { key: "9", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "need", left: "16", op: "−", right: "9", result: "7", verdict: "match", verdictText: "cnt[7] = 1" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Return 4. On the second official example `[1,1,1,3,3,3,7]` the same loop counts 15 - duplicates work because `cnt` stores multiplicities.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n · log MAX) time · O(n) space" }],
        },
      ],
    },
  ],
};
