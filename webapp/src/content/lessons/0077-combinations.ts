import type { Lesson } from "../../lib/types";

export const combinations: Lesson = {
  question: 77,
  statement:
    "Given two integers `n` and `k`, return all possible combinations of `k` numbers chosen from the range `[1, n]`. Each combination is a subset - order inside it does not matter and no number repeats.",
  example: {
    input: "n = 4, k = 2",
    output: "[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]",
    explanation: "C(4, 2) = 6 subsets of size 2 from {1, 2, 3, 4}.",
  },
  tags: ["Backtracking", "Recursion"],
  approaches: [
    {
      id: "all-subsets",
      name: "All subsets, then filter",
      tagline: "Enumerate every one of the 2ⁿ subsets and keep the ones with exactly k elements.",
      time: "O(2ⁿ · n)",
      space: "O(k) per subset + output",
      pseudocode: [
        "result = []",
        "for mask in range(2 ** n):",
        "    subset = [i + 1 for i in 0..n-1 if mask has bit i]",
        "    if len(subset) == k:",
        "        result.append(subset)",
        "result.sort()",
        "return result",
      ],
      code: `def combine(n, k):
    result = []
    for mask in range(1 << n):
        subset = [i + 1 for i in range(n) if mask & (1 << i)]
        if len(subset) == k:
            result.append(subset)
    result.sort()
    return result`,
      steps: [
        {
          title: "16 bitmasks for n = 4",
          body:
            "Every subset of `{1..4}` is encoded by a 4-bit mask: bit i set means number i+1 is chosen. There are 2⁴ = 16 masks, and they cover every subset exactly once.\n\nAll we have to do is keep the masks with exactly `k = 2` bits.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "masks", left: "2", op: "^", right: "4", result: "16" },
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4],
              caption: "bit i of the mask decides whether number i+1 is in the subset",
            },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "k", value: "2" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "mask 0000 → subset [] → reject",
          body:
            "No bits set, so the subset is empty. Its length is 0, not 2, so nothing is appended.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "mask", value: "0000" }, { name: "subset", value: "[]" }] },
            { kind: "calc", label: "len check", left: "0", op: "<", right: "2", result: "True", verdict: "too-small", verdictText: "too few → reject" },
          ],
        },
        {
          title: "mask 0011 → [1, 2] kept",
          body:
            "Bits 0 and 1 are set, so the subset is `[1, 2]`. Length 2 equals `k` - append it to `result`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "mask", value: "0011" }, { name: "subset", value: "[1, 2]", state: "found" }, { name: "result", value: "[[1, 2]]" }] },
            { kind: "calc", label: "len check", left: "2", op: "=", right: "2", result: "True", verdict: "match", verdictText: "keep" },
          ],
        },
        {
          title: "mask 0101 → [1, 3] kept",
          body: "Bits 0 and 2: `[1, 3]`. Length 2 again, so it is kept.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "mask", value: "0101" }, { name: "subset", value: "[1, 3]", state: "found" }, { name: "result", value: "[[1, 2], [1, 3]]" }] },
          ],
        },
        {
          title: "mask 0110 → [2, 3] kept",
          body: "Bits 1 and 2: `[2, 3]`. Three combinations found so far.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "mask", value: "0110" }, { name: "subset", value: "[2, 3]", state: "found" }, { name: "result size", value: "3" }] },
          ],
        },
        {
          title: "mask 0111 → [1, 2, 3] rejected",
          body:
            "Three bits set - the subset is too long. `len(subset) == k` is False (3 ≠ 2), so it is thrown away.\n\nThis is the waste: all 16 masks are fully built, but only 6 have exactly two bits.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "mask", value: "0111" }, { name: "subset", value: "[1, 2, 3]" }] },
            { kind: "calc", label: "len check", left: "3", op: ">", right: "2", result: "True", verdict: "too-big", verdictText: "too many → reject" },
          ],
        },
        {
          title: "6 of 16 survive, sorted",
          body:
            "The masks with exactly two bits are 0011, 0101, 0110, 1001, 1010, 1100 - six subsets. `result.sort()` restores the canonical order.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "masks", value: "16" }, { name: "kept", value: "6", state: "found" }] },
            {
              kind: "answer",
              label: "return",
              value: "6 combinations",
              sub: "[[1,2], [1,3], [1,4], [2,3], [2,4], [3,4]]",
            },
          ],
        },
      ],
    },
    {
      id: "backtracking",
      name: "Backtracking (DFS)",
      tagline: "Build one combination at a time, only ever picking larger numbers, and pop when a branch is done.",
      time: "O(k · C(n, k))",
      space: "O(k) recursion",
      pseudocode: [
        "result = []",
        "def dfs(start, path):",
        "    if len(path) == k:",
        "        result.append(path[:])",
        "        return",
        "    for i in range(start, n + 1):",
        "        path.append(i)",
        "        dfs(i + 1, path)",
        "        path.pop()",
        "dfs(1, [])",
        "return result",
      ],
      code: `def combine(n, k):
    result = []

    def dfs(start, path):
        if len(path) == k:
            result.append(path[:])
            return
        for i in range(start, n + 1):
            path.append(i)
            dfs(i + 1, path)
            path.pop()

    dfs(1, [])
    return result`,
      steps: [
        {
          title: "Start: dfs(1, [])",
          body:
            "Instead of enumerating all 16 subsets and discarding most, build only valid combinations: at each call pick the next number from `start` onward, push it, recurse, then pop.\n\nBecause the next pick is always larger, `[2, 1]` can never be produced - no duplicates to clean up.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "start=1 · path=[]", state: "active" }] },
            { kind: "stack", label: "path", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Pick 1 → dfs(2, [1])",
          body:
            "The loop tries `i = 1`: append it to `path` and recurse with `start = 2`, so every later pick must be larger than 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=2 · path=[1]", state: "active" },
                { name: "dfs", args: "start=1 · path=[]", state: "waiting" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "1" }], topLabel: "top" },
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4],
              states: { 0: "visited" },
            },
          ],
        },
        {
          title: "Pick 2 → path is full",
          body:
            "Inside `dfs(2, [1])` the loop tries 2: `path` becomes `[1, 2]`, and the child call `dfs(3, [1, 2])` immediately checks `len(path) == k`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=3 · path=[1, 2]", state: "active" },
                { name: "dfs", args: "start=2 · path=[1]", state: "waiting" },
                { name: "dfs", args: "start=1 · path=[]", state: "waiting" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "calc", label: "len check", left: "2", op: "=", right: "2", result: "True", verdict: "match", verdictText: "len(path) = k → record" },
          ],
        },
        {
          title: "Record [1, 2] and return",
          body:
            "`result.append(path[:])` stores a **copy** - `[1, 2]`. Then `return` unwinds one frame; the parent's `path.pop()` removes the 2 so the loop can try its next sibling.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=3 · path=[1, 2]", state: "returning" },
                { name: "dfs", args: "start=2 · path=[1]", state: "active" },
                { name: "dfs", args: "start=1 · path=[]", state: "waiting" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "2" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "result", value: "[[1, 2]]", state: "found" }] },
          ],
        },
        {
          title: "Backtrack, try 3 → [1, 3]",
          body:
            "After the child returns, `path.pop()` removes 2 → `[1]`, and the loop continues with `i = 3`: append 3 and call `dfs(4, [1, 3])`, which records `[1, 3]` the same way.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=4 · path=[1, 3]", state: "active" },
                { name: "dfs", args: "start=2 · path=[1]", state: "waiting" },
                { name: "dfs", args: "start=1 · path=[]", state: "waiting" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "3", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "result", value: "[[1, 2], [1, 3]]", state: "found" }] },
          ],
        },
        {
          title: "1-branch done → root picks 2",
          body:
            "The last sibling 4 gives `[1, 4]`. After that `dfs(2)`'s loop is exhausted: it returns, and the root's `path.pop()` removes 1 → `path = []` before the root tries `i = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=3 · path=[2]", state: "active" },
                { name: "dfs", args: "start=1 · path=[]", state: "waiting" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "2", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "result", value: "[[1, 2], [1, 3], [1, 4]]", state: "found" }, { name: "result size", value: "3" }] },
          ],
        },
        {
          title: "[2, 3] and [2, 4]",
          body:
            "From `dfs(3, [2])`: pick 3 → `[2, 3]` recorded, pop, then pick 4 → `[2, 4]` recorded. Five combinations done.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=5 · path=[2, 4]", state: "active" },
                { name: "dfs", args: "start=3 · path=[2]", state: "waiting" },
                { name: "dfs", args: "start=1 · path=[]", state: "waiting" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "2" }, { value: "4", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "result", value: "[[1, 2], [1, 3], [1, 4], [2, 3], [2, 4]]", state: "found" }] },
          ],
        },
        {
          title: "[3, 4], then a dead end",
          body:
            "From `dfs(4, [3])`: pick 4 → `[3, 4]` recorded - the sixth and last. Then the root tries 4: `dfs(5, [4])` has an empty loop because `start = 5 > n`, so it returns immediately.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=5 · path=[4]", state: "returning" },
                { name: "dfs", args: "start=1 · path=[]", state: "waiting" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "4", state: "muted" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "result size", value: "6", state: "found" }] },
          ],
        },
        {
          title: "All branches done",
          body:
            "Every frame returns and `result` holds exactly the C(4, 2) = 6 combinations. Each combination was built once, k appends deep - no mask was ever built just to be thrown away.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "6 combinations",
              sub: "[[1,2], [1,3], [1,4], [2,3], [2,4], [3,4]]",
            },
          ],
        },
      ],
    },
    {
      id: "next-combination",
      name: "Iterative next-combination",
      tagline: "Keep one index vector and roll it forward like an odometer - no recursion at all.",
      time: "O(k · C(n, k))",
      space: "O(k)",
      pseudocode: [
        "result = []",
        "combo = [1, 2, ..., k]",
        "while True:",
        "    result.append(combo)",
        "    i = k - 1",
        "    while i >= 0 and combo[i] == n - k + i + 1:",
        "        i -= 1",
        "    if i < 0: break",
        "    combo[i] += 1",
        "    for j in i+1 .. k-1:",
        "        combo[j] = combo[j - 1] + 1",
        "return result",
      ],
      code: `def combine(n, k):
    result = []
    combo = list(range(1, k + 1))
    while True:
        result.append(combo[:])
        i = k - 1
        while i >= 0 and combo[i] == n - k + i + 1:
            i -= 1
        if i < 0:
            break
        combo[i] += 1
        for j in range(i + 1, k):
            combo[j] = combo[j - 1] + 1
    return result`,
      steps: [
        {
          title: "Start with [1, 2] and the maxima",
          body:
            "The first combination is always `[1, 2, ..., k]`. Position `i` can hold at most `n - k + i + 1`: for n=4, k=2 that is 3 at position 0 and 4 at position 1.\n\nWhy? Position `i` must leave room for the k−i−1 bigger numbers after it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "combo",
              values: [1, 2],
              indexLabels: ["i = 0", "i = 1"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "vars", items: [{ name: "max at 0", value: "4 − 2 + 0 + 1 = 3" }, { name: "max at 1", value: "4 − 2 + 1 + 1 = 4" }, { name: "result", value: "[[1, 2]]" }] },
          ],
        },
        {
          title: "Position 1: 2 < 4 → bump to 3",
          body:
            "Look at the rightmost position, `i = 1`: `combo[1] = 2` is not yet at its maximum 4, so it can grow. Increment it and record `[1, 3]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "combo",
              values: [1, 3],
              indexLabels: ["i = 0", "i = 1"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "combo[1]", value: "2" }, { name: "max", value: "4" }, { name: "2 == 4?", value: "no → grow", state: "found" }, { name: "result size", value: "2" }] },
          ],
        },
        {
          title: "Position 1: 3 < 4 → bump to 4",
          body: "Same check, same move: 3 ≠ 4, so `combo[1]` becomes 4 and `[1, 4]` is recorded.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "combo",
              values: [1, 4],
              indexLabels: ["i = 0", "i = 1"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "combo[1]", value: "3" }, { name: "max", value: "4" }, { name: "3 == 4?", value: "no → grow", state: "found" }, { name: "result size", value: "3" }] },
          ],
        },
        {
          title: "Position 1 maxed → carry to position 0",
          body:
            "Now `combo[1] = 4` equals its max, so `i` steps left to 0. There `combo[0] = 1` ≠ 3, so it increments to 2 and the reset loop refills position 1 with `combo[0] + 1 = 3`.\n\nThat is the odometer carry: `[1, 4]` → `[2, 3]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "combo",
              values: [2, 3],
              indexLabels: ["i = 0", "i = 1"],
              states: { 0: "active", 1: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "position 0 max",
              left: "n − k + i + 1",
              op: "=",
              right: "4 − 2 + 0 + 1",
              result: "3",
            },
            { kind: "vars", items: [{ name: "result size", value: "4" }] },
          ],
        },
        {
          title: "Position 1 grows → [2, 4]",
          body: "Position 1 grows 3 → 4, recording [2, 4]. That is five combinations.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "combo",
              values: [2, 4],
              indexLabels: ["i = 0", "i = 1"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "result size", value: "5" }] },
          ],
        },
        {
          title: "Carry to [3, 4], then all maxed",
          body:
            "Position 1 is maxed, so the carry reaches position 0: 2 ≠ 3 → increment to 3 and reset position 1 to `3 + 1 = 4`, giving `[3, 4]`.\n\nNext round: 4 is maxed (i → 0) and 3 is maxed too (i → -1) → `break`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "combo",
              values: [3, 4],
              indexLabels: ["i = 0", "i = 1"],
              states: { 0: "out", 1: "out" },
              caption: "3 == 3 and 4 == 4 → i = −1",
            },
            { kind: "vars", items: [{ name: "i", value: "−1", state: "active" }] },
          ],
        },
        {
          title: "Return the 6 combinations",
          body:
            "Every combination was produced exactly once in lexicographic order, using only k integers of state.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "6 combinations",
              sub: "[[1,2], [1,3], [1,4], [2,3], [2,4], [3,4]]",
            },
          ],
        },
      ],
    },
  ],
};
