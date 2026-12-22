import type { Lesson } from "../../lib/types";

export const circularPermutationInBinaryRepresentation: Lesson = {
  question: 1238,
  statement:
    "Given two integers `n` and `start`, return any permutation of `0, 1, 2, ..., 2^n - 1` such that `p[0] = start`, every adjacent pair `p[i]` and `p[i+1]` differs in exactly one bit, and `p[0]` and `p[2^n - 1]` differ in exactly one bit as well.",
  example: {
    input: "n = 2, start = 3",
    output: "[3, 2, 0, 1]",
    explanation: "In binary: 11 → 10 → 00 → 01. Each step flips exactly one bit, including the wrap from 01 back to 11.",
  },
  tags: ["Math", "Backtracking", "Bit Manipulation"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Grow the permutation one number at a time, stepping only to one-bit neighbours, and undo when stuck.",
      time: "O((2^n)!)",
      space: "O(2^n)",
      pseudocode: [
        "used = {start}, path = [start]",
        "dfs(cur):",
        "    if len(path) == 2^n:",
        "        return one_bit(path[-1], path[0])",
        "    for nxt from 2^n-1 down to 0:",
        "        if nxt unused and one_bit(cur, nxt):",
        "            path.append(nxt); used.add(nxt)",
        "            if dfs(nxt): return True",
        "            path.pop(); used.remove(nxt)",
        "    return False",
        "dfs(start); return path",
      ],
      code: `def circular_permutation(n, start):
    used = {start}
    path = [start]
    def one_bit(a, b):
        return bin(a ^ b).count("1") == 1
    def dfs(cur):
        if len(path) == 1 << n:
            return one_bit(path[-1], path[0])
        for nxt in reversed(range(1 << n)):
            if nxt not in used and one_bit(cur, nxt):
                used.add(nxt)
                path.append(nxt)
                if dfs(nxt):
                    return True
                path.pop()
                used.remove(nxt)
        return False
    dfs(start)
    return path`,
      steps: [
        {
          title: "Start at 3, path = [3]",
          body:
            "The brute-force idea: build the permutation one number at a time. The next number must be unused and differ from the current one in exactly one bit.\n\nFor `n = 2` there are 2² = 4 numbers - 0, 1, 2, 3 - and the permutation must begin with `start = 3`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "numbers 0..3",
              values: [0, 1, 2, 3],
              states: { 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "array",
              label: "path",
              values: [3],
              states: { 0: "active" },
              caption: "the permutation being built, in order",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "2^n", value: "4" },
                { name: "len(path)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Next candidate 2: compute 3 ^ 2",
          body:
            "Candidates are tried from largest to smallest, so 2 comes first. To test one, XOR it with the current value: the XOR has exactly one 1-bit when the two numbers differ in exactly one position.\n\nCompute `3 ^ 2` before deciding anything.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers 0..3",
              values: [0, 1, 2, 3],
              states: { 3: "active", 2: "compare" },
              pointers: [
                { name: "cur", index: 3 },
                { name: "nxt", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "cur ^ nxt", left: "3", op: "^", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "3 in binary", value: "11" },
                { name: "2 in binary", value: "10" },
                { name: "1 in binary", value: "01" },
              ],
            },
          ],
        },
        {
          title: "0b01 has one bit → accept 2",
          body:
            "`3 ^ 2 = 1 = 0b01` has a single 1-bit, so 3 and 2 differ in exactly one bit. Append 2 to the path and recurse from 2 - the `if` succeeds, so no undo happens.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "numbers 0..3",
              values: [0, 1, 2, 3],
              states: { 3: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "array",
              label: "path",
              values: [3, 2],
              states: { 0: "visited", 1: "active" },
              caption: "3 → 2: only bit 0 flipped",
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "3", value: "in path" },
                { key: "2", value: "in path", state: "new" },
              ],
            },
          ],
        },
        {
          title: "From 2, try 1: compute 2 ^ 1",
          body:
            "The new frame starts at 2. The largest unused candidate is 1 (3 is already in the path). Again compute the XOR first.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers 0..3",
              values: [0, 1, 2, 3],
              states: { 3: "visited", 2: "active", 1: "compare" },
              pointers: [
                { name: "cur", index: 2 },
                { name: "nxt", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "^", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "2 in binary", value: "10" },
                { name: "1 in binary", value: "01" },
              ],
            },
          ],
        },
        {
          title: "0b11 has two bits → skip 1",
          body:
            "`2 ^ 1 = 3 = 0b11`: two 1-bits, because 10 and 01 differ in both positions. 1 can never sit next to 2, so the `if` fails, nothing is appended, and the loop tries the next candidate.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers 0..3",
              values: [0, 1, 2, 3],
              states: { 3: "visited", 2: "active", 1: "out" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "2 ^ 1", value: "3 = 0b11" },
                { name: "bits set", value: "2" },
                { name: "allowed", value: "exactly 1" },
                { name: "verdict", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Try 0: compute 2 ^ 0",
          body: "The next candidate is 0. Compute `2 ^ 0`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers 0..3",
              values: [0, 1, 2, 3],
              states: { 3: "visited", 2: "active", 1: "out", 0: "compare" },
              pointers: [
                { name: "cur", index: 2 },
                { name: "nxt", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "^", right: "0", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "2 in binary", value: "10" },
                { name: "0 in binary", value: "00" },
              ],
            },
          ],
        },
        {
          title: "0b10 has one bit → accept 0",
          body:
            "`2 ^ 0 = 2 = 0b10` - exactly one 1-bit, so 0 is a valid neighbour. Append it: the path becomes [3, 2, 0] and the search continues from 0.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "numbers 0..3",
              values: [0, 1, 2, 3],
              states: { 3: "visited", 2: "visited", 1: "out", 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "array",
              label: "path",
              values: [3, 2, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
          ],
        },
        {
          title: "Try 1: compute 0 ^ 1",
          body:
            "From 0, candidates 3 and 2 are already used, so the first free one is 1. Compute `0 ^ 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers 0..3",
              values: [0, 1, 2, 3],
              states: { 3: "visited", 2: "visited", 0: "active", 1: "compare" },
              pointers: [
                { name: "cur", index: 0 },
                { name: "nxt", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
          ],
        },
        {
          title: "One bit → append 1, path full",
          body:
            "`0 ^ 1 = 1` has one bit, so append 1. Now `len(path) = 4 = 2^n`: the permutation is complete and the base case takes over.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "path",
              values: [3, 2, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "vars",
              items: [
                { name: "len(path)", value: "4" },
                { name: "2^n", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Close the circle: 1 ^ 3 = 2",
          body:
            "A full path is only valid if the last value is also a one-bit neighbour of the first. Compute `1 ^ 3 = 2 = 0b10` - one bit - so the circle closes and `dfs` returns True.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path",
              values: [3, 2, 0, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [{ from: 3, to: 0, label: "wrap", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "^",
              right: "3",
              result: "2",
              verdict: "match",
              verdictText: "one bit → valid circle",
            },
          ],
        },
        {
          title: "Return the path",
          body:
            "`dfs(start)` returned True, so the recursion unwinds without undoing anything and `path` is returned.\n\nBacktracking is correct but explores blindly - the next two approaches exploit the structure of the answer instead.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "[3, 2, 0, 1]", sub: "one valid circular permutation" },
          ],
        },
      ],
    },
    {
      id: "gray-rotate",
      name: "Gray code + rotate",
      tagline: "The reflected Gray code already flips one bit per step - cut it at start and wrap the tail around.",
      time: "O(2^n)",
      space: "O(2^n)",
      pseudocode: [
        "gray = [i ^ (i >> 1) for i in 0..2^n-1]",
        "k = index of start in gray",
        "return gray[k:] + gray[:k]",
      ],
      code: `def circular_permutation(n, start):
    gray = [i ^ (i >> 1) for i in range(1 << n)]
    k = gray.index(start)
    return gray[k:] + gray[:k]`,
      steps: [
        {
          title: "Shift each i right by one bit",
          body:
            "The Gray code of i is `i ^ (i >> 1)`: XOR a number with itself shifted one bit right. Shifting lines each bit up next to its neighbour, so the XOR flips a bit exactly where the binary digits change.\n\nCompute the shifts for i = 0..3 first.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "i and i >> 1",
              rows: [
                [0, 0],
                [1, 0],
                [2, 1],
                [3, 1],
              ],
              caption: "row i = [i, i >> 1]",
            },
          ],
        },
        {
          title: "XOR the pairs → [0, 1, 3, 2]",
          body:
            "Now XOR each row. For i = 2: `2 ^ 1 = 3`; for i = 3: `3 ^ 1 = 2`. The full sequence is the classic Gray code.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "gray",
              values: [0, 1, 3, 2],
              indexLabels: [0, 1, 2, 3],
              caption: "gray[i] = i ^ (i >> 1)",
            },
            { kind: "calc", label: "i = 2", left: "2", op: "^", right: "1", result: "3" },
            { kind: "calc", label: "i = 3", left: "3", op: "^", right: "1", result: "2" },
          ],
        },
        {
          title: "Every step flips one bit",
          body:
            "Check each adjacent XOR, including the wrap from the last value back to the first: `0^1 = 1`, `1^3 = 2`, `3^2 = 1`, `2^0 = 2`. Every result has a single 1-bit.\n\nThe Gray code is already a valid circle - it just starts at 0 instead of at `start`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "gray",
              values: [0, 1, 3, 2],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
              connectors: [
                { from: 0, to: 1, label: "1" },
                { from: 1, to: 2, label: "2" },
                { from: 2, to: 3, label: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "0 ^ 1", value: "1 · one bit" },
                { name: "1 ^ 3", value: "2 · one bit" },
                { name: "3 ^ 2", value: "1 · one bit" },
                { name: "2 ^ 0 (wrap)", value: "2 · one bit" },
              ],
            },
          ],
        },
        {
          title: "Find start = 3 → index 2",
          body:
            "A circle has no beginning, so any value can be first. Look up where 3 sits in [0, 1, 3, 2]: at index 2.\n\n`k = gray.index(start) = 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "gray",
              values: [0, 1, 3, 2],
              states: { 2: "found" },
              indexLabels: [0, 1, 2, 3],
              caption: "start = 3 is found at index 2",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "3" },
                { name: "k", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Rotate: [3, 2] + [0, 1]",
          body:
            "Cut at k and swap the halves: `gray[2:] = [3, 2]` goes first, `gray[:2] = [0, 1]` wraps behind it.\n\nThe join is safe because the cut edge (2 → 0) was already a one-bit step - it just becomes the new wrap edge (1 → 3), which is one bit too.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "gray[2:]", value: "[3, 2]" },
                { name: "gray[:2]", value: "[0, 1]" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: [3, 2, 0, 1],
              states: { 0: "found", 1: "found", 2: "visited", 3: "visited" },
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "answer", label: "return", value: "[3, 2, 0, 1]", sub: "O(2^n) time · O(2^n) space" },
          ],
        },
      ],
    },
    {
      id: "gray-xor-start",
      name: "Gray code XOR start",
      tagline: "XOR every Gray value with start: neighbours stay one bit apart and start moves to the front - no rotation needed.",
      time: "O(2^n)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "for i in 0..2^n-1:",
        "    gray = i ^ (i >> 1)",
        "    result.append(start ^ gray)",
        "return result",
      ],
      code: `def circular_permutation(n, start):
    result = []
    for i in range(1 << n):
        gray = i ^ (i >> 1)
        result.append(start ^ gray)
    return result`,
      steps: [
        {
          title: "Same Gray code, shifted by start",
          body:
            "The Gray cycle from 0 is [0, 1, 3, 2]. XORing every value with a constant is a bijection, and for neighbours a and b the XOR `a ^ b` is unchanged - so one-bit steps stay one-bit steps. It also maps 0 to `start` itself.\n\nSo `p[i] = start ^ (i ^ (i >> 1))` starts at start with no rotation. Loop over the 2^n = 4 values of i.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "start", value: "3" },
                { name: "1 << n", value: "4" },
              ],
            },
            {
              kind: "array",
              label: "gray cycle",
              values: [0, 1, 3, 2],
              indexLabels: [0, 1, 2, 3],
              caption: "i ^ (i >> 1) for i = 0..3",
            },
          ],
        },
        {
          title: "i = 0: gray = 0 ^ 0",
          body:
            "For i = 0 the shift is `0 >> 1 = 0`, so `gray = 0 ^ 0 = 0`. Compute both pieces before touching the result.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "i",
              values: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "i >> 1", left: "0", op: ">>", right: "1", result: "0" },
            { kind: "calc", label: "gray", left: "0", op: "^", right: "0", result: "0" },
          ],
        },
        {
          title: "Append 3 ^ 0 = 3",
          body:
            "XOR the Gray value with start: `3 ^ 0 = 3`. The first element must be start, and it is - 0 is the identity for XOR.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "start ^ gray", left: "3", op: "^", right: "0", result: "3" },
            {
              kind: "array",
              label: "result",
              values: [3],
              states: { 0: "active" },
              indexLabels: [0],
            },
          ],
        },
        {
          title: "i = 1: gray = 1 ^ 0",
          body: "`1 >> 1 = 0`, so `gray = 1 ^ 0 = 1` - the Gray code flipped one bit from the previous value 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "i",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "i >> 1", left: "1", op: ">>", right: "1", result: "0" },
            { kind: "calc", label: "gray", left: "1", op: "^", right: "0", result: "1" },
          ],
        },
        {
          title: "Append 3 ^ 1 = 2",
          body:
            "`start ^ gray = 3 ^ 1 = 2`. In binary `11 ^ 01 = 10`: the same one-bit flip that took Gray 0 → 1 now happens between 3 and 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "start ^ gray", left: "3", op: "^", right: "1", result: "2" },
            {
              kind: "array",
              label: "result",
              values: [3, 2],
              states: { 0: "visited", 1: "active" },
              indexLabels: [0, 1],
            },
          ],
        },
        {
          title: "i = 2: gray = 2 ^ 1",
          body: "`2 >> 1 = 1`, so `gray = 2 ^ 1 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "i",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "i >> 1", left: "2", op: ">>", right: "1", result: "1" },
            { kind: "calc", label: "gray", left: "2", op: "^", right: "1", result: "3" },
          ],
        },
        {
          title: "Append 3 ^ 3 = 0",
          body: "`3 ^ 3 = 0` - XORing equal values cancels every bit. The third element is 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "start ^ gray", left: "3", op: "^", right: "3", result: "0" },
            {
              kind: "array",
              label: "result",
              values: [3, 2, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "i = 3: gray = 3 ^ 1",
          body: "`3 >> 1 = 1`, so `gray = 3 ^ 1 = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "i",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "i >> 1", left: "3", op: ">>", right: "1", result: "1" },
            { kind: "calc", label: "gray", left: "3", op: "^", right: "1", result: "2" },
          ],
        },
        {
          title: "Append 3 ^ 2 = 1",
          body: "`3 ^ 2 = 1`. The result is complete: [3, 2, 0, 1].",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "start ^ gray", left: "3", op: "^", right: "2", result: "1" },
            {
              kind: "array",
              label: "result",
              values: [3, 2, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              indexLabels: [0, 1, 2, 3],
            },
          ],
        },
        {
          title: "Return [3, 2, 0, 1]",
          body:
            "The loop ends after i = 3. Every adjacent pair - and the wrap - is one bit apart, because the Gray code is and XOR with start preserves that.\n\nOne pass, and nothing stored beyond the output: O(2^n) time, O(1) extra space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 2, 0, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              indexLabels: [0, 1, 2, 3],
              connectors: [
                { from: 0, to: 1, label: "1" },
                { from: 1, to: 2, label: "2" },
                { from: 2, to: 3, label: "1" },
              ],
              caption: "the wrap 1 → 3 is 2, also one bit",
            },
            { kind: "answer", label: "return", value: "[3, 2, 0, 1]", sub: "O(2^n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
