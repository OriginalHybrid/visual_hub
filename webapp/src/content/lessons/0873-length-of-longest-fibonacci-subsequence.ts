import type { Lesson } from "../../lib/types";

export const longestFibonacciSubsequence: Lesson = {
  question: 873,
  statement:
    "Given a strictly increasing array `arr` of positive integers, return the length of the longest Fibonacci-like subsequence: a subsequence `a, b, a + b, a + 2b, ...` with at least three elements. If no such subsequence exists, return 0.",
  example: {
    input: "arr = [1,2,3,4,5,6,7,8]",
    output: "5",
    explanation:
      "1, 2, 3, 5, 8 is Fibonacci-like (1+2=3, 2+3=5, 3+5=8) and has 5 elements - no longer one exists.",
  },
  tags: ["Array", "Dynamic Programming", "Hash Table"],
  approaches: [
    {
      id: "extend-every-pair",
      name: "Extend every pair",
      tagline: "Every pair starts a run; while the next Fibonacci value exists in the array, keep extending.",
      time: "O(n² · L)",
      space: "O(n)",
      pseudocode: [
        "values = set(arr)",
        "best = 2",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        x, y, length = arr[i], arr[j], 2",
        "        while x + y in values:",
        "            x, y, length = y, x + y, length + 1",
        "        best = max(best, length)",
        "return best if best > 2 else 0",
      ],
      code: `def len_longest_fib_subseq(arr):
    values = set(arr)
    best = 2
    for i in range(len(arr)):
        for j in range(i + 1, len(arr)):
            x, y, length = arr[i], arr[j], 2
            while x + y in values:
                x, y, length = y, x + y, length + 1
            best = max(best, length)
    return best if best > 2 else 0`,
      steps: [
        {
          title: "Every pair seeds a run",
          body:
            "A Fibonacci-like run is fixed by its first two values: `x, y, x+y, x+2y, ...`. So try every pair `(arr[i], arr[j])` as the seed and extend it while the next value exists.\n\n`values` turns that existence test into an O(1) set lookup.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4, 5, 6, 7, 8] },
            {
              kind: "hash",
              label: "values (set)",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓" },
                { key: "5", value: "✓" },
                { key: "6", value: "✓" },
                { key: "7", value: "✓" },
                { key: "8", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Seed with x = 1, y = 2",
          body:
            "Start at `i = 0, j = 1`: `x = 1`, `y = 2`, and the run already holds `length = 2` - the two seed values count.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "y", value: "2" },
                { name: "length", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Compute 1 + 2 = 3, then look it up",
          body:
            "The next value of the run is always `x + y`. Compute it first: `1 + 2 = 3`.\n\nThen ask the set: is 3 in the array? Yes - so the run can grow.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 + 2", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdictText: "3 is in the array → extend" },
            {
              kind: "hash",
              label: "values (set)",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓", state: "found" },
                { key: "4", value: "✓" },
                { key: "5", value: "✓" },
                { key: "6", value: "✓" },
                { key: "7", value: "✓" },
                { key: "8", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Extend to x = 2, y = 3 · length 3",
          body:
            "Since 3 exists, shift the window: `x, y = y, x + y` becomes `(2, 3)` and `length` becomes 3. `best` follows to 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "x", index: 1 },
                { name: "y", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2", state: "active" },
                { name: "y", value: "3", state: "active" },
                { name: "length", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compute 2 + 3 = 5 → found",
          body: "Next: `2 + 3 = 5`. The set contains 5, so extend again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "x", index: 1 },
                { name: "y", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "2 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdictText: "5 is in the array → extend" },
            {
              kind: "hash",
              label: "values (set)",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓" },
                { key: "5", value: "✓", state: "found" },
                { key: "6", value: "✓" },
                { key: "7", value: "✓" },
                { key: "8", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Extend to x = 3, y = 5 · length 4",
          body: "Shift again: `(3, 5)`, length 4, best 4.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "visited", 2: "active", 4: "compare" },
              pointers: [
                { name: "x", index: 2 },
                { name: "y", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3", state: "active" },
                { name: "y", value: "5", state: "active" },
                { name: "length", value: "4" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compute 3 + 5 = 8 → found",
          body: "`3 + 5 = 8` - present, so one more extension is possible.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 2: "active", 4: "compare" },
              pointers: [
                { name: "x", index: 2 },
                { name: "y", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 4, label: "3 + 5", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "+", right: "5", result: "8", verdictText: "8 is in the array → extend" },
            {
              kind: "hash",
              label: "values (set)",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓" },
                { key: "5", value: "✓" },
                { key: "6", value: "✓" },
                { key: "7", value: "✓" },
                { key: "8", value: "✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Extend to x = 5, y = 8 · length 5",
          body: "`(5, 8)`, length 5, best 5. This is the run `1, 2, 3, 5, 8`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 4: "active", 7: "compare" },
              pointers: [
                { name: "x", index: 4 },
                { name: "y", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "5", state: "active" },
                { name: "y", value: "8", state: "active" },
                { name: "length", value: "5" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compute 5 + 8 = 13 → miss, stop",
          body:
            "`5 + 8 = 13` is not in the array, so the while loop ends. This seed is finished with length 5.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "How long can a run get?",
            text: "Each extension grows the pair at least Fibonacci-fast, so for values ≤ 10⁹ a run has at most about 44 elements. The pair loop is the O(n²) part; L is effectively a small constant.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 4: "active", 7: "compare" },
              pointers: [
                { name: "x", index: 4 },
                { name: "y", index: 7, tone: "mint" },
              ],
              connectors: [{ from: 4, to: 7, label: "5 + 8", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "+", right: "8", result: "13", verdictText: "13 is not in the array → stop" },
            {
              kind: "hash",
              label: "values (set)",
              entries: [
                { key: "1", value: "✓", state: "muted" },
                { key: "2", value: "✓", state: "muted" },
                { key: "3", value: "✓", state: "muted" },
                { key: "4", value: "✓", state: "muted" },
                { key: "5", value: "✓", state: "muted" },
                { key: "6", value: "✓", state: "muted" },
                { key: "7", value: "✓", state: "muted" },
                { key: "8", value: "✓", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup 13", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "Another seed: x = 4, y = 6",
          body:
            "Most seeds die fast. `i = 3, j = 5` gives `4 + 6 = 10` - not in the array, so that run stays at length 2 and `best` does not change.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 3: "active", 5: "compare" },
              pointers: [
                { name: "x", index: 3 },
                { name: "y", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 5, label: "4 + 6", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "+", right: "6", result: "10", verdictText: "10 is not in the array" },
            {
              kind: "vars",
              items: [
                { name: "length", value: "2", state: "muted" },
                { name: "best", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "Every seed was tried; the longest run was `1, 2, 3, 5, 8` with 5 values. Since `best > 2`, return 5.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "winning run",
              values: [1, 2, 3, 5, 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "1, 2, 3, 5, 8" },
          ],
        },
      ],
    },
    {
      id: "dp-value-pairs",
      name: "DP on value pairs",
      tagline: "Store the best run ending with each pair (a, b); its predecessor pair is exactly (b − a, a).",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "dp = {}                    # (a, b) -> best length ending with a, b",
        "best = 0",
        "for j, b in enumerate(arr):",
        "    for i in range(j):",
        "        a = arr[i]",
        "        dp[(a, b)] = dp.get((b - a, a), 1) + 1",
        "        best = max(best, dp[(a, b)])",
        "return best if best >= 3 else 0",
      ],
      code: `def len_longest_fib_subseq(arr):
    dp = {}
    best = 0
    for j, b in enumerate(arr):
        for i in range(j):
            a = arr[i]
            dp[(a, b)] = dp.get((b - a, a), 1) + 1
            best = max(best, dp[(a, b)])
    return best if best >= 3 else 0`,
      steps: [
        {
          title: "A pair is a state",
          body:
            "Let `dp[(a, b)]` be the longest Fibonacci-like run ending with the consecutive values `a, b`. If the run is `..., z, a, b`, then `z = b - a` - so the predecessor state is exactly `(b - a, a)`.\n\nPairs are processed in array order, so every predecessor is already computed when it is needed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4, 5, 6, 7, 8] },
            { kind: "hash", label: "dp", entries: [], emptyHint: "no states yet" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "(1, 2): 2 − 1 = 1, no pair (1, 1)",
          body:
            "First pair: `a = 1, b = 2`. Compute `b - a = 1`, then look up `(1, 1)` in `dp` - missing, so `get` returns the default 1: `dp[(1, 2)] = 1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "b − a", left: "2", op: "−", right: "1", result: "1" },
            { kind: "hash", label: "dp", entries: [], emptyHint: "no key (1, 1) → default 1" },
            {
              kind: "vars",
              items: [
                { name: "dp[(1, 2)]", value: "1 + 1 = 2", state: "new" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "(2, 3): lookup (1, 2) = 2 → 3",
          body:
            "`a = 2, b = 3`: `b - a = 1`, and `dp[(1, 2)] = 2` now exists. So `dp[(2, 3)] = 2 + 1 = 3` - the run `1, 2, 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "b − a", left: "3", op: "−", right: "2", result: "1" },
            { kind: "hash", label: "dp", entries: [{ key: "(1, 2)", value: "2", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "dp[(2, 3)]", value: "2 + 1 = 3", state: "new" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(1, 3): lookup (2, 1) misses → 2",
          body:
            "Pairs do not always chain. For `a = 1, b = 3`: `b - a = 2`, but `(2, 1)` was never a state - 2 never came before 1. The default 1 gives length 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "b − a", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "(1, 2)", value: "2" },
                { key: "(2, 3)", value: "3" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lookup (2, 1)", value: "missing", state: "muted" },
                { name: "dp[(1, 3)]", value: "1 + 1 = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(3, 5): lookup (2, 3) = 3 → 4",
          body:
            "`a = 3, b = 5`: `b - a = 2`, and `dp[(2, 3)] = 3`. So `dp[(3, 5)] = 3 + 1 = 4` - the run `1, 2, 3, 5`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 2: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "b − a", left: "5", op: "−", right: "3", result: "2" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "(1, 2)", value: "2" },
                { key: "(2, 3)", value: "3", state: "found" },
                { key: "(1, 3)", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "dp[(3, 5)]", value: "3 + 1 = 4", state: "new" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(5, 8): lookup (3, 5) = 4 → 5",
          body:
            "`a = 5, b = 8`: `b - a = 3`, and `dp[(3, 5)] = 4`. So `dp[(5, 8)] = 4 + 1 = 5` - the full run `1, 2, 3, 5, 8`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 4: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", label: "b − a", left: "8", op: "−", right: "5", result: "3" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "(1, 2)", value: "2" },
                { key: "(2, 3)", value: "3" },
                { key: "(1, 3)", value: "2" },
                { key: "(3, 5)", value: "4", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "dp[(5, 8)]", value: "4 + 1 = 5", state: "new" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "After every pair is processed, `best = 5` and it is at least 3, so return 5. Each pair is filled once - O(n²) states and O(n²) memory.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "dp (winning chain)",
              entries: [
                { key: "(1, 2)", value: "2" },
                { key: "(2, 3)", value: "3" },
                { key: "(3, 5)", value: "4" },
                { key: "(5, 8)", value: "5", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "1, 2, 3, 5, 8" },
          ],
        },
      ],
    },
    {
      id: "index-map-dp",
      name: "Index map + pair DP",
      tagline: "Keep value → index, then extend dp[(i, j)] only from a predecessor that sits before i.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "index = {value: position for each value}",
        "dp = {}                    # (i, j) -> length ending arr[i], arr[j]",
        "best = 0",
        "for j in range(n):",
        "    for i in range(j):",
        "        k = index.get(arr[j] - arr[i])",
        "        if k is not None and k < i:",
        "            dp[(i, j)] = dp.get((k, i), 2) + 1",
        "        else:",
        "            dp[(i, j)] = 2",
        "        best = max(best, dp[(i, j)])",
        "return best if best >= 3 else 0",
      ],
      code: `def len_longest_fib_subseq(arr):
    index = {v: i for i, v in enumerate(arr)}
    dp = {}
    best = 0
    for j in range(len(arr)):
        for i in range(j):
            k = index.get(arr[j] - arr[i])
            if k is not None and k < i:
                dp[(i, j)] = dp.get((k, i), 2) + 1
            else:
                dp[(i, j)] = 2
            best = max(best, dp[(i, j)])
    return best if best >= 3 else 0`,
      steps: [
        {
          title: "Map each value to its index",
          body:
            "For the pair `(i, j)` the missing predecessor value is `arr[j] - arr[i]`. A dictionary `index` answers where-is-it in O(1).\n\n`dp[(i, j)]` stores the longest run ending at indices `i` and `j`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4, 5, 6, 7, 8] },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "3" },
                { key: "5", value: "4" },
                { key: "6", value: "5" },
                { key: "7", value: "6" },
                { key: "8", value: "7" },
              ],
            },
            { kind: "hash", label: "dp", entries: [], emptyHint: "no pairs yet" },
          ],
        },
        {
          title: "(1, 2): k = 0, but k < 0 fails → 2",
          body:
            "`i = 0, j = 1`: compute `arr[j] - arr[i] = 2 - 1 = 1`, then look it up: `index[1] = 0`.\n\nThe guard compares positions: `k < i` is `0 < 0` → False. No predecessor, so `dp[(0, 1)] = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "arr[j] − arr[i]", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "0", state: "found" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "3" },
                { key: "5", value: "4" },
                { key: "6", value: "5" },
                { key: "7", value: "6" },
                { key: "8", value: "7" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "k < i", value: "0 < 0 = False", state: "muted" },
                { name: "dp[(0, 1)]", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(2, 3): k = 0 < 1 → dp[(0, 1)] + 1 = 3",
          body:
            "`i = 1, j = 2`: `3 - 2 = 1`, and `index[1] = 0`. The guard `0 < 1` is True, so the run extends the one ending at `(0, 1)`: `dp[(1, 2)] = 2 + 1 = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "arr[j] − arr[i]", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "0", state: "found" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "3" },
                { key: "5", value: "4" },
                { key: "6", value: "5" },
                { key: "7", value: "6" },
                { key: "8", value: "7" },
              ],
            },
            { kind: "hash", label: "dp", entries: [{ key: "(0, 1)", value: "2", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "k < i", value: "0 < 1 = True", state: "found" },
                { name: "dp[(1, 2)]", value: "2 + 1 = 3", state: "new" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "(1, 3): k = 1, but 1 < 0 fails → 2",
          body:
            "`i = 0, j = 2`: `3 - 1 = 2`, so `k = index[2] = 1`.\n\nBut `k < i` is `1 < 0` → False: value 2 sits *after* 1, so it cannot precede it in a subsequence. `dp[(0, 2)] = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "arr[j] − arr[i]", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "2" },
                { key: "4", value: "3" },
                { key: "5", value: "4" },
                { key: "6", value: "5" },
                { key: "7", value: "6" },
                { key: "8", value: "7" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "k < i", value: "1 < 0 = False", state: "muted" },
                { name: "dp[(0, 2)]", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(3, 5): k = 1 < 2 → dp[(1, 2)] + 1 = 4",
          body:
            "`i = 2, j = 4`: `5 - 3 = 2`, `index[2] = 1`, and `1 < 2` passes. The predecessor pair is `(1, 2)` with `dp = 3`, so `dp[(2, 4)] = 3 + 1 = 4` - the run `1, 2, 3, 5`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 2: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "arr[j] − arr[i]", left: "5", op: "−", right: "3", result: "2" },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "2" },
                { key: "4", value: "3" },
                { key: "5", value: "4" },
                { key: "6", value: "5" },
                { key: "7", value: "6" },
                { key: "8", value: "7" },
              ],
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "(0, 1)", value: "2" },
                { key: "(1, 2)", value: "3", state: "found" },
                { key: "(0, 2)", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k < i", value: "1 < 2 = True", state: "found" },
                { name: "dp[(2, 4)]", value: "3 + 1 = 4", state: "new" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "(5, 8): k = 2 < 4 → dp[(2, 4)] + 1 = 5",
          body:
            "`i = 4, j = 7`: `8 - 5 = 3`, `index[3] = 2`, and `2 < 4` passes. `dp[(2, 4)] = 4`, so `dp[(4, 7)] = 4 + 1 = 5` - the full run `1, 2, 3, 5, 8`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 4: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", label: "arr[j] − arr[i]", left: "8", op: "−", right: "5", result: "3" },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "3" },
                { key: "5", value: "4" },
                { key: "6", value: "5" },
                { key: "7", value: "6" },
                { key: "8", value: "7" },
              ],
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "(1, 2)", value: "3" },
                { key: "(0, 2)", value: "2" },
                { key: "(2, 4)", value: "4", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k < i", value: "2 < 4 = True", state: "found" },
                { name: "dp[(4, 7)]", value: "4 + 1 = 5", state: "new" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "All pairs processed, `best = 5` ≥ 3 → return 5. The index map makes the predecessor lookup O(1), so the whole DP is O(n²) time and O(n²) space.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "1, 2, 3, 5, 8" }],
        },
      ],
    },
  ],
};
