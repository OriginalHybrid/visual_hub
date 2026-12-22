import type { Lesson } from "../../lib/types";

export const nonDecreasingSubsequences: Lesson = {
  question: 491,
  statement:
    "Given an integer array `nums`, return all the different possible non-decreasing subsequences of `nums` with at least two elements. A subsequence keeps the original order but may skip elements, and two subsequences are the same when their values are equal element by element. Return the answer in any order.",
  example: {
    input: "nums = [4, 6, 7, 7]",
    output: "[[4,6],[4,6,7],[4,6,7,7],[4,7],[4,7,7],[6,7],[6,7,7],[7,7]]",
    explanation:
      "The two 7s sit at different indexes, but a subsequence is identified by its values - so [4, 7] appears only once.",
  },
  tags: ["Array", "Hash Table", "Backtracking", "Bit Manipulation"],
  approaches: [
    {
      id: "bitmask-set",
      name: "Bitmask + set",
      tagline: "Enumerate all 2ⁿ index subsets, filter by length and order, and let a set remove duplicates.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ · n) for the output",
      pseudocode: [
        "result = set()",
        "for mask in range(1, 1 << n):",
        "    sub = [nums[j] for j in range(n) if mask & (1 << j)]",
        "    if len(sub) >= 2 and sub is non-decreasing:",
        "        result.add(tuple(sub))",
        "return [list(s) for s in result]",
      ],
      code: `def find_subsequences(nums):
    result = set()
    n = len(nums)
    for mask in range(1, 1 << n):
        sub = [nums[j] for j in range(n) if mask & (1 << j)]
        if len(sub) >= 2 and all(sub[k] <= sub[k + 1] for k in range(len(sub) - 1)):
            result.add(tuple(sub))
    return [list(s) for s in result]`,
      steps: [
        {
          title: "15 masks for 4 numbers",
          body:
            "Keeping a subset of indexes is a bitmask: bit `j` decides whether `nums[j]` is kept. With `n = 4` the masks run from `1` to `2⁴ − 1 = 15`, so every possible subsequence is covered.\n\nA mask survives only if it picks at least two elements and the picked values never decrease. The set `result` collects the survivors - equal candidates collapse into one tuple.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [4, 6, 7, 7] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "masks", value: "1 … 15" },
                { name: "min length", value: "2" },
              ],
            },
          ],
        },
        {
          title: "mask = 3 (0011) → [4, 6]",
          body:
            "Bits 0 and 1 are set, so indexes 0 and 1 are kept: `sub = [4, 6]`.\n\nThis step is pure selection - nothing has been judged yet.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 6, 7, 7],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted" },
            },
            { kind: "array", label: "sub", values: [4, 6], states: { 0: "active", 1: "active" } },
            { kind: "vars", items: [{ name: "mask", value: "3 = 0011" }] },
          ],
        },
        {
          title: "Check length, then 4 ≤ 6",
          body:
            "Two computations come before any decision. First `len(sub) = 2`, and `2 >= 2` is true. Then the neighbouring pair: `4 <= 6` is true.\n\nBoth conditions hold, so this candidate is a keeper.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "sub", values: [4, 6], states: { 0: "compare", 1: "compare" } },
            { kind: "calc", left: "4", op: "≤", right: "6", result: "True", verdict: "match", verdictText: "non-decreasing" },
            { kind: "vars", items: [{ name: "len(sub) >= 2", value: "2 >= 2 → True" }] },
          ],
        },
        {
          title: "Store the tuple (4, 6)",
          body:
            "`result.add(tuple(sub))` converts the list to a tuple first - lists are unhashable and cannot be set members.\n\nThe set now holds its first subsequence.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "hash", label: "result", entries: [{ key: "(4, 6)", value: "[4, 6]", state: "new" }] }],
        },
        {
          title: "mask = 7 → add (4, 6, 7)",
          body:
            "Mask 7 (`0111`) keeps `[4, 6, 7]`. The checks `3 >= 2` and `4 <= 6 <= 7` both pass, so the tuple joins the set.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 6, 7, 7],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted" },
            },
            { kind: "calc", left: "6", op: "≤", right: "7", result: "True", verdict: "match", verdictText: "still non-decreasing" },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "(4, 6)", value: "[4, 6]" },
                { key: "(4, 6, 7)", value: "[4, 6, 7]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask = 11 (1011) → [4, 6, 7] again",
          body:
            "Bits 0, 1 and 3 are set - the second 7 instead of the first - so `sub` is `[4, 6, 7]`.\n\nThe values are identical to mask 7 even though the chosen indexes differ.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 6, 7, 7],
              states: { 0: "active", 1: "active", 2: "muted", 3: "active" },
            },
            { kind: "array", label: "sub", values: [4, 6, 7], states: { 0: "active", 1: "active", 2: "active" } },
            {
              kind: "hash",
              label: "result so far",
              entries: [
                { key: "(4, 6)", value: "[4, 6]" },
                { key: "(4, 6, 7)", value: "[4, 6, 7]" },
              ],
            },
          ],
        },
        {
          title: "Set lookup: already there → ignored",
          body:
            "The checks pass again, but `tuple(sub)` is already in `result`. A set silently refuses duplicates, so nothing changes.\n\nThis is the price of the brute force: the same subsequence is rebuilt and thrown away.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "(4, 6)", value: "[4, 6]" },
                { key: "(4, 6, 7)", value: "[4, 6, 7]  ← already stored", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "add (4, 6, 7)", value: "duplicate → rejected", state: "muted" }] },
          ],
        },
        {
          title: "mask = 15 → add (4, 6, 7, 7)",
          body:
            "All four bits: `[4, 6, 7, 7]`. Length 4 and `7 <= 7` pass, and this tuple is new.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 6, 7, 7],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "7", op: "≤", right: "7", result: "True", verdict: "match", verdictText: "equal values are allowed" },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "(4, 6)", value: "[4, 6]" },
                { key: "(4, 6, 7)", value: "[4, 6, 7]" },
                { key: "(4, 6, 7, 7)", value: "[4, 6, 7, 7]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "8 distinct subsequences",
          body:
            "15 masks produced 11 candidates of length ≥ 2 (all of them non-decreasing, because `nums` is sorted), and the set keeps 8 unique tuples.\n\nThe dedupe is correct but late: duplicates were fully built before being discarded.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "result (final)",
              entries: [
                { key: "(4, 6)", value: "[4, 6]", state: "found" },
                { key: "(4, 7)", value: "[4, 7]", state: "found" },
                { key: "(4, 6, 7)", value: "[4, 6, 7]", state: "found" },
                { key: "(4, 7, 7)", value: "[4, 7, 7]", state: "found" },
                { key: "(4, 6, 7, 7)", value: "[4, 6, 7, 7]", state: "found" },
                { key: "(6, 7)", value: "[6, 7]", state: "found" },
                { key: "(6, 7, 7)", value: "[6, 7, 7]", state: "found" },
                { key: "(7, 7)", value: "[7, 7]", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[4, 6], [4, 6, 7], [4, 6, 7, 7], [4, 7], [4, 7, 7], [6, 7], [6, 7, 7], [7, 7]]",
              sub: "8 unique · set order may differ",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-result-set",
      name: "Backtracking + result set",
      tagline: "DFS over start indexes builds every subsequence once per index choice, then a set removes the repeats.",
      time: "O(n · 2ⁿ)",
      space: "O(n) path + O(2ⁿ · n) stored tuples",
      pseudocode: [
        "result = set()",
        "def dfs(start, path):",
        "    for i in range(start, n):",
        "        if path and nums[i] < path[-1]: continue",
        "        path.append(nums[i])",
        "        if len(path) >= 2:",
        "            result.add(tuple(path))",
        "        dfs(i + 1, path)",
        "        path.pop()",
        "dfs(0, [])",
        "return [list(s) for s in result]",
      ],
      code: `def find_subsequences(nums):
    result = set()

    def dfs(start, path):
        for i in range(start, len(nums)):
            if path and nums[i] < path[-1]:
                continue
            path.append(nums[i])
            if len(path) >= 2:
                result.add(tuple(path))
            dfs(i + 1, path)
            path.pop()

    dfs(0, [])
    return [list(s) for s in result]`,
      steps: [
        {
          title: "Grow one path at a time",
          body:
            "Instead of all masks at once, DFS builds subsequences incrementally: at each level try every index from `start` on, append it, recurse, then pop.\n\n`start` only moves right, so indexes are never reused and every path is a real subsequence.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [4, 6, 7, 7] },
            { kind: "array", label: "path", values: [] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", args: "start = 0, path = []", state: "active" }] },
            { kind: "vars", items: [{ name: "stored", value: "0" }] },
          ],
        },
        {
          title: "dfs(0): empty path → no order check",
          body:
            "The guard is `if path and nums[i] < path[-1]`. Python evaluates `path` first: `[]` is falsy, so the comparison is short-circuited - there is nothing to decrease from.\n\nIndex 0 is therefore allowed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "path", values: [] },
            {
              kind: "vars",
              items: [
                { name: "path", value: "[] → falsy" },
                { name: "nums[0] < path[-1]", value: "not evaluated", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Append 4 → dfs(1, [4])",
          body:
            "`path.append(4)` and recurse. Length is 1, so the `if len(path) >= 2` store is skipped.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [4, 6, 7, 7], states: { 0: "active" } },
            { kind: "array", label: "path", values: [4], states: { 0: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "start = 1, path = [4]", state: "active" },
                { name: "dfs(0)", args: "path = [4]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 1: is 6 < 4?",
          body:
            "Now `path` is non-empty, so the comparison really runs: `nums[1] = 6` against `path[-1] = 4` → `6 < 4` is false. The guard does not fire.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [4, 6, 7, 7], states: { 0: "visited", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "path", values: [4] },
            { kind: "calc", left: "6", op: "<", right: "4", result: "False", verdictText: "false → keep 6" },
          ],
        },
        {
          title: "Append 6 and store [4, 6]",
          body:
            "6 joins the path - length 2 now - so `result.add((4, 6))` runs. Then the recursion continues from index 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "path", values: [4, 6], states: { 1: "active" } },
            { kind: "hash", label: "result", entries: [{ key: "(4, 6)", value: "[4, 6]", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "start = 2, path = [4, 6]", state: "active" },
                { name: "dfs(1)", args: "path = [4, 6]", state: "waiting" },
                { name: "dfs(0)", args: "path = [4]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Deeper: [4, 6, 7] then [4, 6, 7, 7]",
          body:
            "The same lines repeat: index 2 appends 7 → `[4, 6, 7]` is stored; index 3 appends the other 7 → `[4, 6, 7, 7]` is stored. `dfs(4)` has no indexes left and returns.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "path", values: [4, 6, 7, 7], states: { 3: "active" } },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "(4, 6)", value: "[4, 6]" },
                { key: "(4, 6, 7)", value: "[4, 6, 7]" },
                { key: "(4, 6, 7, 7)", value: "[4, 6, 7, 7]", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "range(4, 4) empty → return", state: "returning" },
                { name: "dfs(3)", args: "path = [4, 6, 7, 7]", state: "active" },
                { name: "dfs(2)", args: "path = [4, 6, 7]", state: "waiting" },
                { name: "dfs(1)", args: "path = [4, 6]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Second 7 rebuilds [4, 6, 7] → duplicate",
          body:
            "After popping back to `[4, 6]`, the loop reaches index 3 - the second 7. It is appended and stored again, but `(4, 6, 7)` already exists, so the set drops it.\n\nThe tree did the same work twice.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Wasted branches",
            text: "Two equal values at the same depth produce identical subtrees. The next approach removes them before they grow.",
          },
          visual: [
            { kind: "array", label: "nums", values: [4, 6, 7, 7], states: { 0: "visited", 1: "visited", 2: "out", 3: "active" }, pointers: [{ name: "i", index: 3 }] },
            { kind: "array", label: "path", values: [4, 6, 7], states: { 2: "compare" } },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "(4, 6)", value: "[4, 6]" },
                { key: "(4, 6, 7)", value: "[4, 6, 7]  ← already present", state: "found" },
                { key: "(4, 6, 7, 7)", value: "[4, 6, 7, 7]" },
              ],
            },
          ],
        },
        {
          title: "8 unique out of 11 stored",
          body:
            "Counting every store: 6 pairs + 4 triples + 1 quadruple = 11 additions, but only 8 tuples are distinct. The final set is correct - it just paid for the duplicates.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "result (final)",
              entries: [
                { key: "(4, 6)", value: "[4, 6]", state: "found" },
                { key: "(4, 7)", value: "[4, 7]", state: "found" },
                { key: "(4, 6, 7)", value: "[4, 6, 7]", state: "found" },
                { key: "(4, 7, 7)", value: "[4, 7, 7]", state: "found" },
                { key: "(4, 6, 7, 7)", value: "[4, 6, 7, 7]", state: "found" },
                { key: "(6, 7)", value: "[6, 7]", state: "found" },
                { key: "(6, 7, 7)", value: "[6, 7, 7]", state: "found" },
                { key: "(7, 7)", value: "[7, 7]", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[4, 6], [4, 6, 7], [4, 6, 7, 7], [4, 7], [4, 7, 7], [6, 7], [6, 7, 7], [7, 7]]",
              sub: "11 stores → 8 unique tuples",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-used-set",
      name: "Backtracking + per-level used set",
      tagline: "At each level remember which values were already tried, so equal siblings are pruned before they recurse.",
      time: "O(n · 2ⁿ) worst case",
      space: "O(n) extra (path + stack)",
      pseudocode: [
        "result = []",
        "def dfs(start, path):",
        "    used = set()",
        "    for i in range(start, n):",
        "        if nums[i] in used: continue",
        "        if path and nums[i] < path[-1]: continue",
        "        used.add(nums[i])",
        "        path.append(nums[i])",
        "        if len(path) >= 2:",
        "            result.append(path[:])",
        "        dfs(i + 1, path)",
        "        path.pop()",
        "dfs(0, [])",
        "return result",
      ],
      code: `def find_subsequences(nums):
    result = []

    def dfs(start, path):
        used = set()
        for i in range(start, len(nums)):
            if nums[i] in used:
                continue
            if path and nums[i] < path[-1]:
                continue
            used.add(nums[i])
            path.append(nums[i])
            if len(path) >= 2:
                result.append(path[:])
            dfs(i + 1, path)
            path.pop()

    dfs(0, [])
    return result`,
      steps: [
        {
          title: "A fresh used set per level",
          body:
            "The duplicates come from equal values tried at the same depth: from `[4, 6]`, taking the first 7 or the second 7 builds the same `[4, 6, 7]`.\n\nThe fix: at every call create `used = set()` and skip a value already tried **at this level**. Deeper levels get their own empty set, so equal values can still stack.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [4, 6, 7, 7] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", args: "start = 0, path = []", state: "active" }] },
            { kind: "hash", label: "used", entries: [], emptyHint: "new, empty set at each level" },
          ],
        },
        {
          title: "i = 0: is 4 in used?",
          body:
            "Compute the membership before acting: `4 in used` → false, the set is empty.\n\nSo the `continue` is not taken and 4 is a candidate.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [4, 6, 7, 7], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "hash", label: "used", entries: [], emptyHint: "4 not found" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "nums[i]", value: "4" },
                { name: "4 in used", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Take 4 → recurse dfs(1)",
          body:
            "`used.add(4)`, `path.append(4)`, then `dfs(1, [4])`. Length 1 stores nothing, and the new frame starts with an empty `used` again.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "nums", values: [4, 6, 7, 7], states: { 0: "visited" } },
            { kind: "hash", label: "used (level 0)", entries: [{ key: "4", value: "taken", state: "new" }] },
            { kind: "array", label: "path", values: [4], states: { 0: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "start = 1, path = [4]", state: "active" },
                { name: "dfs(0)", args: "path = [4]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1): 6 ≥ 4 → order check passes",
          body:
            "At the new level `used` is empty, so 6 is new. Then the order guard compares `nums[1] = 6` with `path[-1] = 4`: `6 < 4` is false.\n\nBoth guards let 6 through.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [4, 6, 7, 7], states: { 0: "visited", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "hash", label: "used (level 1)", entries: [], emptyHint: "6 not tried yet" },
            { kind: "calc", left: "6", op: "<", right: "4", result: "False", verdictText: "false → keep 6" },
          ],
        },
        {
          title: "Save [4, 6]",
          body:
            "Append 6 - length 2 - so `result.append(path[:])` stores `[4, 6]`. The slice copy matters: `path` keeps mutating afterwards.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "path", values: [4, 6], states: { 1: "active" } },
            { kind: "array", label: "result", values: ["[4, 6]"], states: { 0: "found" } },
          ],
        },
        {
          title: "Deeper: [4, 6, 7] and [4, 6, 7, 7]",
          body:
            "Same pattern twice more: index 2 (7 ≥ 6) stores `[4, 6, 7]`, then index 3 (7 ≥ 7) stores `[4, 6, 7, 7]`.\n\nNothing has been skipped yet - duplicates only appear when a loop returns to a level it already explored.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "path", values: [4, 6, 7, 7], states: { 3: "active" } },
            {
              kind: "array",
              label: "result",
              values: ["[4, 6]", "[4, 6, 7]", "[4, 6, 7, 7]"],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "path = [4, 6, 7, 7]", state: "active" },
                { name: "dfs(2)", args: "path = [4, 6, 7]", state: "waiting" },
                { name: "dfs(1)", args: "path = [4, 6]", state: "waiting" },
                { name: "dfs(0)", args: "path = [4]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 3 at this level: 7 already used → skip",
          body:
            "Back in the loop with path `[4, 6]`, index 3 is the second 7. Compute first: `7 in used` → true, because index 2 already put 7 into this level's set.\n\n`continue` - no append, no recursion. The duplicate `[4, 6, 7]` is never built.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Per-level, not global",
            text: "A global set would also forbid [7, 7]. Because each call gets a fresh set, 7 may appear once at every depth.",
          },
          visual: [
            { kind: "array", label: "nums", values: [4, 6, 7, 7], states: { 2: "out", 3: "compare" }, pointers: [{ name: "i", index: 3 }] },
            { kind: "hash", label: "used (level 2)", entries: [{ key: "7", value: "tried at this level", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "7 in used", value: "True" },
                { name: "action", value: "continue", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "dfs(1): i = 2: 7 ≥ 4 → [4, 7] and [4, 7, 7]",
          body:
            "Popping back to `[4]`, the loop reaches index 2. `used` here is `{6}`, so 7 is new; the order check computes `7 < 4` → false. Append and store `[4, 7]`, then the deeper call stores `[4, 7, 7]` (7 ≥ 7).",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "nums", values: [4, 6, 7, 7], states: { 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "calc", left: "7", op: "<", right: "4", result: "False", verdictText: "false → keep 7" },
            {
              kind: "array",
              label: "result",
              values: ["[4, 6]", "[4, 6, 7]", "[4, 6, 7, 7]", "[4, 7]", "[4, 7, 7]"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found" },
            },
            { kind: "hash", label: "used (level 1)", entries: [{ key: "6", value: "tried" }, { key: "7", value: "tried", state: "new" }] },
          ],
        },
        {
          title: "i = 3 at dfs(1): 7 used again → skip",
          body:
            "The last index is the other 7. `used` at this level is now `{6, 7}` → `7 in used` is true → skip. Without the per-level set, `[4, 7]` and `[4, 7, 7]` would each be rebuilt here.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [4, 6, 7, 7], states: { 3: "compare" }, pointers: [{ name: "i", index: 3 }] },
            { kind: "hash", label: "used (level 1)", entries: [{ key: "6", value: "tried" }, { key: "7", value: "already tried", state: "found" }] },
            { kind: "vars", items: [{ name: "7 in used", value: "True → continue", state: "muted" }] },
          ],
        },
        {
          title: "The root's remaining branches",
          body:
            "Back at the top: index 1 takes 6 → stores `[6, 7]` and `[6, 7, 7]`; index 2 takes 7 → the deeper level stores `[7, 7]`; index 3 is the second 7, skipped by the root's `used = {4, 6, 7}`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[4, 6]", "[4, 6, 7]", "[4, 6, 7, 7]", "[4, 7]", "[4, 7, 7]", "[6, 7]", "[6, 7, 7]", "[7, 7]"],
              states: { 5: "found", 6: "found", 7: "found" },
            },
            { kind: "hash", label: "used (root)", entries: [{ key: "4", value: "tried" }, { key: "6", value: "tried" }, { key: "7", value: "tried", state: "found" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", args: "loop finished", state: "returning" }] },
          ],
        },
        {
          title: "Return the 8 distinct subsequences",
          body:
            "No final set of tuples is needed - duplicates were pruned at the source, so `result` already matches the expected list, in LeetCode's order.\n\nWorst case the tree has O(2ⁿ) nodes and each level costs O(n) checks → O(n · 2ⁿ) time, O(n) space beyond the output.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[4, 6]", "[4, 6, 7]", "[4, 6, 7, 7]", "[4, 7]", "[4, 7, 7]", "[6, 7]", "[6, 7, 7]", "[7, 7]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[4, 6], [4, 6, 7], [4, 6, 7, 7], [4, 7], [4, 7, 7], [6, 7], [6, 7, 7], [7, 7]]",
              sub: "O(n · 2ⁿ) time · O(n) extra space",
            },
          ],
        },
      ],
    },
  ],
};
