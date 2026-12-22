import type { Lesson } from "../../lib/types";

export const numberOfSubArraysWithOddSum: Lesson = {
  question: 1524,
  statement:
    "Given an array of integers `arr`, return the number of sub-arrays with an odd sum. Since the answer can be large, return it modulo `10⁹ + 7`. A sub-array is a contiguous non-empty segment of the array.",
  example: {
    input: "arr = [1, 3, 5]",
    output: "4",
    explanation: "The odd-sum sub-arrays are [1], [3], [5] and [1, 3, 5].",
  },
  tags: ["Array", "Math", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Fix a start, extend the end, and test the parity of every running sum.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "ans = 0",
        "for i in range(n):",
        "    total = 0",
        "    for j in range(i, n):",
        "        total += arr[j]",
        "        if total is odd: ans += 1",
        "return ans % (10**9 + 7)",
      ],
      code: `def num_of_subarrays(arr):
    ans = 0
    for i in range(len(arr)):
        total = 0
        for j in range(i, len(arr)):
            total += arr[j]
            if total % 2 == 1:
                ans += 1
    return ans % (10**9 + 7)`,
      steps: [
        {
          title: "Pin the start i = 0",
          body:
            "Every sub-array is a pair `(i, j)` with `i <= j`. The outer loop picks the start `i` and resets `total` to 0; the inner loop then extends the end `j` one cell at a time.\n\nWe begin at `i = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "total", value: "0" },
                { name: "ans", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: 0 + 1 = 1",
          body:
            "The first sub-array is just `[1]`. Extend the running sum by the cell under `j`: `total = 0 + 1 = 1`.\n\nThe parity of that sum decides what happens next.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "compare" },
              pointers: [{ name: "i, j", index: 0 }],
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "1 is odd → count it",
          body:
            "`1 % 2 == 1`, so `[1]` has an odd sum and `ans` grows: `ans = 0 + 1 = 1`.\n\nThe cell turns green - it belongs to every sub-array that starts at 0.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "found" },
              pointers: [{ name: "i, j", index: 0 }],
            },
            { kind: "calc", label: "ans", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1" },
                { name: "ans", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 1: 1 + 3 = 4",
          body:
            "Extend to `[1, 3]`: `total = 1 + 3 = 4`. The sum is even, so this sub-array is skipped and `ans` stays 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 + 3", tone: "amber" }],
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "ans", value: "1" }] },
          ],
        },
        {
          title: "j = 2: 4 + 5 = 9",
          body:
            "Extend once more to `[1, 3, 5]`: `total = 4 + 5 = 9`. Odd again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "muted", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "total", left: "4", op: "+", right: "5", result: "9" },
          ],
        },
        {
          title: "Odd again → ans = 2",
          body:
            "`9 % 2 == 1`, so `ans = 1 + 1 = 2`. Start `i = 0` is done: it produced the odd sub-arrays `[1]` and `[1, 3, 5]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "found", 1: "muted", 2: "found" },
            },
            { kind: "calc", label: "ans", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "ans", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1: [3] odd, [3, 5] even",
          body:
            "Move the start to index 1 and rescan. `[3]` gives `0 + 3 = 3` - odd, so `ans = 3`. Then `[3, 5]` gives `3 + 5 = 8` - even, skipped.\n\nThis start contributes exactly one odd sub-array.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "out", 1: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "[3]", left: "0", op: "+", right: "3", result: "3" },
            { kind: "calc", label: "[3, 5]", left: "3", op: "+", right: "5", result: "8" },
            { kind: "vars", items: [{ name: "ans", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 2: [5] is odd → ans = 4",
          body:
            "The last start only has `[5]`: `0 + 5 = 5`, odd, so `ans = 3 + 1 = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "[5]", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "ans", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every sub-array was checked and `4 % (10⁹ + 7) = 4`.\n\nThere are `n(n+1)/2` sub-arrays, so this costs O(n²) additions - fine for small arrays, far too slow for n = 100 000.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "odd sub-arrays: [1], [3], [5], [1, 3, 5]",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-parity-pairs",
      name: "Prefix parities, then pair them",
      tagline: "A sub-array is odd exactly when its two prefix sums have different parity - count evens × odds.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "even, odd = 1, 0    # the empty prefix counts as even",
        "parity = 0",
        "for x in arr:",
        "    parity ^= x & 1",
        "    if parity: odd += 1",
        "    else: even += 1",
        "return even * odd % (10**9 + 7)",
      ],
      code: `def num_of_subarrays(arr):
    even, odd = 1, 0
    parity = 0
    for x in arr:
        parity ^= x & 1
        if parity:
            odd += 1
        else:
            even += 1
    return even * odd % (10**9 + 7)`,
      steps: [
        {
          title: "Odd sums come from mixed parities",
          body:
            "Let `P[k]` be the sum of the first `k` values (`P[0] = 0`). The sub-array `i..j-1` sums to `P[j] - P[i]`.\n\nThat difference is odd exactly when one prefix is odd and the other is even - so we only need to count prefix parities. `even = 1` already accounts for the empty prefix.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [1, 3, 5] },
            {
              kind: "array",
              label: "prefix parities",
              values: [0],
              indexLabels: ["P0"],
              caption: "one parity per prefix - starting with the empty prefix",
            },
            {
              kind: "vars",
              items: [
                { name: "even", value: "1" },
                { name: "odd", value: "0" },
                { name: "parity", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: parity = 0 ^ 1 = 1",
          body:
            "The running prefix parity flips whenever the next value is odd. After 1 the prefix sum is 1 - odd.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", label: "parity ^= x & 1", left: "0", op: "^", right: "1", result: "1" },
          ],
        },
        {
          title: "Odd prefix → odd = 1",
          body:
            "The new prefix has parity 1, so the odd counter grows: `odd = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix parities",
              values: [0, 1],
              indexLabels: ["P0", "P1"],
              caption: "P0 even · P1 odd",
            },
            {
              kind: "hash",
              label: "prefix counts",
              entries: [
                { key: "even (0)", value: "1" },
                { key: "odd (1)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 3: parity = 1 ^ 1 = 0",
          body:
            "3 is odd, so the parity flips back: `1 ^ 1 = 0`. The prefix sum is now 1 + 3 = 4 - even.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "parity ^= x & 1", left: "1", op: "^", right: "1", result: "0" },
          ],
        },
        {
          title: "Even prefix → even = 2",
          body:
            "`even = 1 + 1 = 2`: the empty prefix and `P2 = 4` are both even.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix parities",
              values: [0, 1, 0],
              indexLabels: ["P0", "P1", "P2"],
            },
            {
              kind: "hash",
              label: "prefix counts",
              entries: [
                { key: "even (0)", value: "2", state: "new" },
                { key: "odd (1)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 5: parity = 0 ^ 1 = 1",
          body:
            "One more odd value flips the parity to 1 - the full sum is 9.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "parity ^= x & 1", left: "0", op: "^", right: "1", result: "1" },
          ],
        },
        {
          title: "Odd prefix → odd = 2",
          body:
            "`odd = 1 + 1 = 2`. The tallies are final: 2 even prefixes and 2 odd prefixes.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix parities",
              values: [0, 1, 0, 1],
              indexLabels: ["P0", "P1", "P2", "P3"],
            },
            {
              kind: "hash",
              label: "prefix counts",
              entries: [
                { key: "even (0)", value: "2" },
                { key: "odd (1)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pair one odd with one even",
          body:
            "Any two prefixes of different parity define exactly one sub-array, and its sum is odd. So the answer is just `even × odd = 2 × 2 = 4`.\n\nNo sub-array was ever enumerated.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix parities",
              values: [0, 1, 0, 1],
              indexLabels: ["P0", "P1", "P2", "P3"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "2 evens (P0, P2) × 2 odds (P1, P3)",
            },
            { kind: "calc", label: "even × odd", left: "2", op: "×", right: "2", result: "4" },
            { kind: "answer", label: "return", value: "4", sub: "4 % (10⁹ + 7) = 4" },
          ],
        },
      ],
    },
    {
      id: "one-pass-prefix-counts",
      name: "One-pass prefix counts",
      tagline: "Keep only how many prefixes of each parity have been seen and add the opposite count as you go.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10**9 + 7",
        "count = [1, 0]     # prefixes seen: parity 0, parity 1",
        "parity = ans = 0",
        "for x in arr:",
        "    parity ^= x & 1",
        "    ans += count[parity ^ 1]",
        "    count[parity] += 1",
        "return ans % MOD",
      ],
      code: `def num_of_subarrays(arr):
    MOD = 10**9 + 7
    count = [1, 0]
    parity = 0
    ans = 0
    for x in arr:
        parity ^= x & 1
        ans += count[parity ^ 1]
        count[parity] += 1
    return ans % MOD`,
      steps: [
        {
          title: "Count prefixes by parity",
          body:
            "Sweep once and remember how many prefixes of each parity have been seen. `count = [1, 0]`: the empty prefix is even and nothing odd has appeared.\n\nWhen a new prefix has parity `p`, every earlier prefix of parity `p ^ 1` closes an odd-sum sub-array here.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr", values: [1, 3, 5] },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0 (even)", value: "1" },
                { key: "1 (odd)", value: "0", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "parity", value: "0" },
                { name: "ans", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: parity = 0 ^ 1 = 1",
          body: "`1` is odd, so the running prefix parity flips from 0 to 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", label: "parity ^= x & 1", left: "0", op: "^", right: "1", result: "1" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0 (even)", value: "1" },
                { key: "1 (odd)", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Opposite prefixes: ans = 1",
          body:
            "The new prefix is odd, so the odd-sum sub-arrays ending here are exactly the earlier even prefixes: `ans = 0 + count[0] = 0 + 1 = 1`.\n\nThat one sub-array is `[1]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0 (even)", value: "1", state: "active" },
                { key: "1 (odd)", value: "0", state: "muted" },
              ],
            },
            { kind: "calc", label: "ans += count[parity ^ 1]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "ans", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Record it: count[1] = 1",
          body:
            "This prefix is now available to pair with later ones: `count[1] = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0 (even)", value: "1" },
                { key: "1 (odd)", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "parity", value: "1" }] },
          ],
        },
        {
          title: "x = 3: parity = 1 ^ 1 = 0",
          body: "Another odd value flips the parity back to even.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "parity ^= x & 1", left: "1", op: "^", right: "1", result: "0" },
          ],
        },
        {
          title: "ans += count[1] → 2",
          body:
            "The prefix is even, so it pairs with the one odd prefix seen before: `ans = 1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0 (even)", value: "1" },
                { key: "1 (odd)", value: "1", state: "active" },
              ],
            },
            { kind: "calc", label: "ans += count[parity ^ 1]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "ans", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Record it: count[0] = 2",
          body:
            "`count[0] = 1 + 1 = 2` - the empty prefix and the prefix ending at index 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0 (even)", value: "2", state: "new" },
                { key: "1 (odd)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 5: parity = 0 ^ 1 = 1",
          body: "The last value is odd again, so the final prefix parity is 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "parity ^= x & 1", left: "0", op: "^", right: "1", result: "1" },
          ],
        },
        {
          title: "ans += count[0] → 4",
          body:
            "Odd prefix again, so add both even prefixes: `ans = 2 + 2 = 4`. They correspond to `[5]` and `[1, 3, 5]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0 (even)", value: "2", state: "active" },
                { key: "1 (odd)", value: "1" },
              ],
            },
            { kind: "calc", label: "ans += count[parity ^ 1]", left: "2", op: "+", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "ans", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Record it: count[1] = 2",
          body: "`count[1] = 1 + 1 = 2`. No elements left, so the loop is done.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0 (even)", value: "2" },
                { key: "1 (odd)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "One pass, two counters and a two-slot table: O(n) time and O(1) extra space. This is the reference solution.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
