import type { Lesson } from "../../lib/types";

export const countTripletsThatCanFormTwoArraysOfEqualXor: Lesson = {
  question: 1442,
  statement:
    "Given an integer array `arr`, count the triplets `(i, j, k)` with `i < j <= k` such that the XOR of `arr[i..j-1]` equals the XOR of `arr[j..k]`.",
  example: {
    input: "arr = [2, 3, 1, 6, 7]",
    output: "4",
    explanation:
      "The valid triplets are (0,1,2), (0,2,2), (2,3,4) and (2,4,4) - each splits a block whose total XOR is 0 into two equal halves.",
  },
  tags: ["Array", "Bit Manipulation", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every split (i, j) and every right end k, comparing the two XORs directly.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        a = XOR of arr[i:j]",
        "        b = 0",
        "        for k in j..n-1:",
        "            b ^= arr[k]",
        "            if a == b: count += 1",
        "return count",
      ],
      code: `def count_triplets(arr):
    n = len(arr)
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            a = 0
            for p in range(i, j):
                a ^= arr[p]
            b = 0
            for k in range(j, n):
                b ^= arr[k]
                if a == b:
                    count += 1
    return count`,
      steps: [
        {
          title: "What a triplet is",
          body:
            "The triplet cuts one contiguous block `arr[i..k]` into two pieces at `j`: `a = arr[i..j-1]` (left) and `b = arr[j..k]` (right). We count a triplet whenever `a == b`.\n\nThis approach literally tries every `i`, every `j` and every `k` - nothing is skipped.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr", values: [2, 3, 1, 6, 7] },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "n", value: "5" }] },
          ],
        },
        {
          title: "i = 0, j = 1: compute a",
          body:
            "`a` is the XOR of the left piece `arr[0..0]`, just the single value 2.\n\nXOR starts from 0 (the identity), so `a = 0 ^ 2 = 2`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              window: { from: 0, to: 0 },
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
              ],
              caption: "window = a = arr[i..j-1]",
            },
            { kind: "calc", label: "a", left: "0", op: "^", right: "2", result: "2" },
          ],
        },
        {
          title: "k = 1: b = 3, not equal",
          body:
            "`b` starts at 0 and XORs in `arr[k]` as `k` grows: `b = 0 ^ 3 = 3`.\n\nCompare with `a = 2`: different, so no triplet yet.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              window: { from: 1, to: 1 },
              states: { 0: "active" },
              pointers: [{ name: "k", index: 1 }],
              caption: "window = b = arr[j..k]",
            },
            { kind: "calc", label: "b", left: "0", op: "^", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "3" },
                { name: "equal", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "k = 2: b = 3 ^ 1 = 2 → count 1",
          body:
            "Extend `b` with `arr[2] = 1`: `b = 3 ^ 1 = 2`. Now `b == a == 2`, so the triplet `(0, 1, 2)` counts: `arr[0] = 2` versus `arr[1] ^ arr[2] = 3 ^ 1 = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              window: { from: 1, to: 2 },
              states: { 0: "active" },
              pointers: [{ name: "k", index: 2 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "^",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "equals a = 2",
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "2" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 2: a = 2 ^ 3 = 1",
          body:
            "Move `j` right: the left piece grows to `arr[0..1]` and `a = 2 ^ 3 = 1`.\n\nThen the `k` scan restarts: `b` begins at `arr[2] = 1` - an immediate match, so `count` becomes 2.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              window: { from: 0, to: 1 },
              states: { 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", label: "a", left: "2", op: "^", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "k = 2: b = 0 ^ 1 = 1 → count 2",
          body:
            "The fresh `b` for `k = 2` is `0 ^ 1 = 1`, equal to `a`, so `(0, 2, 2)` counts too.\n\nAfter that, `j = 3` and `j = 4` at `i = 0`, then all of `i = 1`, find nothing more.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              window: { from: 2, to: 2 },
              pointers: [{ name: "k", index: 2 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "^",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "equals a = 1",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Fast-forward to i = 2, j = 3",
          body:
            "Many iterations later: `i = 2` and `j = 3`, so `a = arr[2..2] = 1`.\n\nNothing between matched - the count is still 2.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              window: { from: 2, to: 2 },
              states: { 0: "muted", 1: "muted" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3 },
              ],
            },
            { kind: "calc", label: "a", left: "0", op: "^", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "k = 4: b = 6 ^ 7 = 1 → count 3",
          body:
            "At `k = 3`, `b` was `6`. XOR in `arr[4] = 7`: `b = 6 ^ 7 = 1`, equal to `a`, so `(2, 3, 4)` counts.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              window: { from: 3, to: 4 },
              pointers: [{ name: "k", index: 4 }],
            },
            {
              kind: "calc",
              left: "6",
              op: "^",
              right: "7",
              result: "1",
              verdict: "match",
              verdictText: "equals a = 1",
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "j = 4: a = 1 ^ 6 = 7",
          body:
            "Next pair: `i = 2, j = 4`, so the left piece is `arr[2..3]` and `a = 1 ^ 6 = 7`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              window: { from: 2, to: 3 },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "calc", label: "a", left: "1", op: "^", right: "6", result: "7" },
          ],
        },
        {
          title: "k = 4: b = 7 → count 4",
          body:
            "The right piece is only `arr[4] = 7`, equal to `a`, so `(2, 4, 4)` is the last triplet: `count = 4`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              window: { from: 4, to: 4 },
              pointers: [{ name: "k", index: 4 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "^",
              right: "7",
              result: "7",
              verdict: "match",
              verdictText: "equals a = 7",
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return count",
          body:
            "All `(i, j, k)` combinations are exhausted, so `count = 4` is returned.\n\nThe cost is the problem: about `n³/6` XOR operations. The next approaches shrink that.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n³) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "prefix-pairs",
      name: "Prefix XOR pairs",
      tagline: "Equal halves mean the whole block XORs to 0 - so just count pairs of equal prefix values.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0]",
        "for x in arr: prefix.append(prefix[-1] ^ x)",
        "count = 0",
        "for i in 0..n-1:",
        "    for m in i+1..n:",
        "        if prefix[i] == prefix[m]:",
        "            count += m - i - 1",
        "return count",
      ],
      code: `def count_triplets(arr):
    prefix = [0]
    for x in arr:
        prefix.append(prefix[-1] ^ x)
    count = 0
    for i in range(len(prefix)):
        for m in range(i + 1, len(prefix)):
            if prefix[i] == prefix[m]:
                count += m - i - 1
    return count`,
      steps: [
        {
          title: "Key insight: equal halves cancel",
          body:
            "`a ^ b == 0` exactly when `a == b`, and `a ^ b` is simply the XOR of the whole block `arr[i..k]`. So a triplet is valid iff `XOR(i..k) = 0`.\n\nDefine `prefix[m] = arr[0] ^ ... ^ arr[m-1]` (with `prefix[0] = 0`). Then `XOR(i..k) = prefix[i] ^ prefix[k+1]` - and that is 0 exactly when the two prefix values are equal.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [2, 3, 1, 6, 7] },
            {
              kind: "calc",
              label: "XOR(0..2) = 2 ^ 3 ^ 1",
              left: "2 ^ 3",
              op: "^",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "split at j gives a = b",
            },
          ],
        },
        {
          title: "Build the prefix array",
          body:
            "Fold the array left to right, XORing each value into a running total: `0, 0^2=2, 2^3=1, 1^1=0, 0^6=6, 6^7=1`.\n\n`prefix` has `n + 1 = 6` entries; `prefix[m]` covers the first `m` elements.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 0, 6, 1],
              states: { 0: "active", 3: "compare", 2: "compare", 5: "compare" },
              caption: "prefix[m] = arr[0] ^ ... ^ arr[m-1]  ·  equal values are highlighted",
            },
          ],
        },
        {
          title: "Pair i = 0, m = 3: both 0",
          body:
            "The pair `prefix[0] = 0` and `prefix[3] = 0` is equal, so `XOR(0..2) = 0 ^ 0 = 0`: the block `arr[0..2]` splits into equal halves.\n\nHere `k = m - 1 = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 0, 6, 1],
              states: { 0: "active", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "0 = 0", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "0",
              op: "^",
              right: "0",
              result: "0",
              verdict: "match",
              verdictText: "XOR(0..2) = 0",
            },
          ],
        },
        {
          title: "Count the splits: 3 − 0 − 1 = 2",
          body:
            "Any `j` with `i < j <= k` works, i.e. `j` in `1..2` - that is `m - i - 1 = 2` triplets: `(0,1,2)` and `(0,2,2)`.\n\n`count` becomes 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 0, 6, 1],
              states: { 0: "found", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "j = 1 or 2", tone: "mint" }],
            },
            { kind: "calc", label: "m − i − 1", left: "3 − 0", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Pair i = 2, m = 5: both 1",
          body:
            "`prefix[2] = 1` and `prefix[5] = 1` are equal too, so `XOR(2..4) = 1 ^ 1 = 0`: the block `arr[2..4] = [1, 6, 7]` also splits into equal halves.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 0, 6, 1],
              states: { 0: "muted", 3: "muted", 2: "active", 5: "found" },
              connectors: [{ from: 2, to: 5, label: "1 = 1", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "^",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "XOR(2..4) = 0",
            },
          ],
        },
        {
          title: "Add 5 − 2 − 1 = 2 more",
          body:
            "`j` can be 3 or 4, adding 2 triplets: `(2,3,4)` and `(2,4,4)`. `count` becomes 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 0, 6, 1],
              states: { 2: "found", 5: "found" },
              connectors: [{ from: 2, to: 5, label: "j = 3 or 4", tone: "mint" }],
            },
            { kind: "calc", label: "m − i − 1", left: "5 − 2", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Unique values add nothing → 4",
          body:
            "`prefix[1] = 2` and `prefix[4] = 6` appear only once, so no more pairs exist. Total: `2 + 2 = 4`.\n\nThe pair scan is `O(n²)` - the next approach turns it into a single pass.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 1, 0, 6, 1],
              states: { 0: "found", 1: "muted", 2: "found", 3: "found", 4: "muted", 5: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "hash-index-sums",
      name: "Hash map of counts and index sums",
      tagline: "One pass: for each repeated prefix, add its occurrences' contribution c·i − t in O(1).",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = {0: [1, 0]}   # prefix -> [count, sum of index + 1]",
        "count, prefix = 0, 0",
        "for i, x in enumerate(arr):",
        "    prefix ^= x",
        "    c, t = seen.get(prefix, [0, 0])",
        "    count += c * i - t",
        "    seen[prefix] = [c + 1, t + i + 1]",
        "return count",
      ],
      code: `def count_triplets(arr):
    seen = {0: [1, 0]}   # prefix -> [count, sum of index + 1]
    count, prefix = 0, 0
    for i, x in enumerate(arr):
        prefix ^= x
        c, t = seen.get(prefix, [0, 0])
        count += c * i - t
        seen[prefix] = [c + 1, t + i + 1]
    return count`,
      steps: [
        {
          title: "What each hash row stores",
          body:
            "When the current prefix repeats at position `m = i + 1`, every earlier occurrence `m'` contributes `m - m' - 1` triplets. Summing over `c` occurrences: `c·m - Σm' - c = c·i - t`, where `t = Σ(m')` is stored as `index + 1`.\n\n`seen` starts with the empty prefix: `0` seen once, index sum `0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "[count 1, sum 0]", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "prefix", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: prefix = 0 ^ 2 = 2",
          body:
            "XOR in `arr[0] = 2`: the running prefix becomes 2.\n\n`2` is not in `seen` yet, so `c = 0, t = 0` and `count` gains nothing. Then store it: `seen[2] = [1, 0 + 0 + 1] = [1, 1]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "[1, 0]" },
                { key: "2", value: "[1, 1]", state: "new" },
              ],
            },
            { kind: "calc", label: "prefix", left: "0", op: "^", right: "2", result: "2" },
          ],
        },
        {
          title: "i = 1: prefix = 2 ^ 3 = 1",
          body:
            "`prefix = 1`, also new. `count` stays 0 and `seen[1]` becomes `[1, 2]` - one occurrence, at position `m = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "[1, 0]" },
                { key: "2", value: "[1, 1]" },
                { key: "1", value: "[1, 2]", state: "new" },
              ],
            },
            { kind: "calc", label: "prefix", left: "2", op: "^", right: "3", result: "1" },
          ],
        },
        {
          title: "i = 2: prefix = 1 ^ 1 = 0 → seen!",
          body:
            "`prefix` returns to 0, which was stored at the start: `c = 1, t = 0`.\n\nThis repeat is exactly the pair `(i, m) = (0, 3)` from the previous approach.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "[1, 0]", state: "found" },
                { key: "2", value: "[1, 1]" },
                { key: "1", value: "[1, 2]" },
              ],
            },
            { kind: "calc", label: "prefix", left: "1", op: "^", right: "1", result: "0" },
          ],
        },
        {
          title: "Add c·i − t = 1·2 − 0 = 2",
          body:
            "One earlier occurrence at `m' = 0`, current `m = 3`: it contributes `3 - 0 - 1 = 2` triplets. The formula gives the same: `1·2 - 0 = 2`.\n\nThen update the row: `seen[0] = [2, 3]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "c·i − t", left: "1 × 2", op: "−", right: "0", result: "2" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "[2, 3]", state: "active" },
                { key: "2", value: "[1, 1]" },
                { key: "1", value: "[1, 2]" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 3: prefix = 0 ^ 6 = 6",
          body:
            "A new prefix again: `c = 0, t = 0`, so nothing is added, and `seen[6] = [1, 4]` is stored.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "[2, 3]" },
                { key: "2", value: "[1, 1]" },
                { key: "1", value: "[1, 2]" },
                { key: "6", value: "[1, 4]", state: "new" },
              ],
            },
            { kind: "calc", label: "prefix", left: "0", op: "^", right: "6", result: "6" },
          ],
        },
        {
          title: "i = 4: prefix = 6 ^ 7 = 1 → seen!",
          body:
            "`prefix = 1` was stored at `i = 1` with `[c, t] = [1, 2]`.\n\nThis is the pair `(i, m) = (2, 5)` from before.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 1, 6, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "[2, 3]" },
                { key: "2", value: "[1, 1]" },
                { key: "1", value: "[1, 2]", state: "found" },
                { key: "6", value: "[1, 4]" },
              ],
            },
            { kind: "calc", label: "prefix", left: "6", op: "^", right: "7", result: "1" },
          ],
        },
        {
          title: "Add 1·4 − 2 = 2 → count 4",
          body:
            "`c·i - t = 1·4 - 2 = 2`, matching `5 - 2 - 1 = 2` triplets for `j = 3, 4`. `count` becomes 4 and the row updates to `[2, 6]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "c·i − t", left: "1 × 4", op: "−", right: "2", result: "2" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "[2, 3]" },
                { key: "2", value: "[1, 1]" },
                { key: "1", value: "[2, 6]", state: "active" },
                { key: "6", value: "[1, 4]" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return count",
          body:
            "The array is finished and `count = 4` is returned. Each element does one XOR, one lookup and one update - `O(n)` time, `O(n)` space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "[2, 3]", state: "muted" },
                { key: "2", value: "[1, 1]", state: "muted" },
                { key: "1", value: "[2, 6]", state: "muted" },
                { key: "6", value: "[1, 4]", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
