import type { Lesson } from "../../lib/types";

export const subsets: Lesson = {
  question: 78,
  statement:
    "Given an integer array `nums` of unique elements, return all possible subsets (the power set) in any order. Each element is either inside a subset or not, so there are exactly 2ⁿ subsets.",
  example: {
    input: "nums = [1, 2, 3]",
    output: "[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]",
    explanation: "3 elements → 2³ = 8 subsets, each element in or out.",
  },
  tags: ["Array", "Backtracking", "Bit Manipulation"],
  approaches: [
    {
      id: "cascading",
      name: "Cascading copies",
      tagline: "Start with [[]] and double the collection for every number: append it to a copy of each stored subset.",
      time: "O(n · 2ⁿ)",
      space: "O(n · 2ⁿ) for the output",
      pseudocode: [
        "result = [[]]",
        "for num in nums:",
        "    new_subsets = []",
        "    for subset in result:",
        "        new_subsets.append(subset + [num])",
        "    result += new_subsets",
        "return result",
      ],
      code: `def subsets(nums):
    result = [[]]
    for num in nums:
        new_subsets = []
        for subset in result:
            new_subsets.append(subset + [num])
        result += new_subsets
    return result`,
      steps: [
        {
          title: "Start with the empty subset",
          body:
            "The power set always contains `[]`, so seed `result` with it.\n\nInvariant: after processing `k` numbers, `result` holds all 2ᵏ subsets of the first `k` elements.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            { kind: "array", label: "result", values: ["[]"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "subsets", value: "1" }, { name: "formula", value: "2⁰" }] },
          ],
        },
        {
          title: "num = 1: compute [] + [1]",
          body:
            "Take the only stored subset and append the current number: `[] + [1] = [1]`. The candidate is computed first - nothing is added to `result` yet.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "active" }, pointers: [{ name: "num", index: 0 }] },
            { kind: "array", label: "subset", values: [], caption: "the only stored subset" },
            { kind: "vars", items: [{ name: "subset + [num]", value: "[] + [1] = [1]", state: "new" }] },
            { kind: "array", label: "new_subsets", values: ["[1]"], states: { 0: "found" } },
          ],
        },
        {
          title: "result doubles: 1 → 2",
          body:
            "`result += new_subsets` keeps the old subsets and appends the new copies after them. One number in, twice as many subsets out.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "result", values: ["[]", "[1]"], states: { 0: "visited", 1: "found" }, caption: "old subset kept · new copy appended" },
            { kind: "vars", items: [{ name: "subsets", value: "2" }, { name: "formula", value: "2¹" }] },
          ],
        },
        {
          title: "num = 2: copy both subsets",
          body:
            "Two subsets are stored, so two candidates are computed: `[] + [2] = [2]` and `[1] + [2] = [1, 2]`.\n\nEach copy sits right after its source, so the order stays stable.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "visited", 1: "active" }, pointers: [{ name: "num", index: 1 }] },
            { kind: "array", label: "result (before)", values: ["[]", "[1]"] },
            { kind: "array", label: "new_subsets", values: ["[2]", "[1, 2]"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "result: 2 → 4",
          body: "Now `result = [[], [1], [2], [1, 2]]` - every subset of `{1, 2}` exactly once.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "result", values: ["[]", "[1]", "[2]", "[1, 2]"], states: { 0: "visited", 1: "visited", 2: "found", 3: "found" } },
            { kind: "vars", items: [{ name: "subsets", value: "4" }, { name: "formula", value: "2²" }] },
          ],
        },
        {
          title: "num = 3: four copies",
          body:
            "The last number is appended to all four stored subsets: `[] → [3]`, `[1] → [1, 3]`, `[2] → [2, 3]`, `[1, 2] → [1, 2, 3]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "num", index: 2 }] },
            { kind: "array", label: "result (before)", values: ["[]", "[1]", "[2]", "[1, 2]"] },
            { kind: "array", label: "new_subsets", values: ["[3]", "[1, 3]", "[2, 3]", "[1, 2, 3]"], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "result: 4 → 8",
          body: "Final collection: all 8 subsets, old ones first, each new copy right after its source.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[]", "[1]", "[2]", "[1, 2]", "[3]", "[1, 3]", "[2, 3]", "[1, 2, 3]"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "vars", items: [{ name: "subsets", value: "8" }, { name: "formula", value: "2³" }] },
          ],
        },
        {
          title: "Return the power set",
          body:
            "`2³ = 8` subsets are returned. Every number doubled the collection once, so the total is exactly 2ⁿ lists - and copying a list costs O(n), giving O(n · 2ⁿ).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[]", "[1]", "[2]", "[1, 2]", "[3]", "[1, 3]", "[2, 3]", "[1, 2, 3]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]", sub: "2³ subsets · every element in or out" },
          ],
        },
      ],
    },
    {
      id: "bitmask",
      name: "Bitmask counter",
      tagline: "Count from 0 to 2ⁿ − 1; bit j of the counter says whether nums[j] belongs to the subset.",
      time: "O(n · 2ⁿ)",
      space: "O(n · 2ⁿ) for the output",
      pseudocode: [
        "n = len(nums)",
        "result = []",
        "for mask in range(1 << n):",
        "    subset = []",
        "    for j in range(n):",
        "        if mask & (1 << j):",
        "            subset.append(nums[j])",
        "    result.append(subset)",
        "return result",
      ],
      code: `def subsets(nums):
    n = len(nums)
    result = []
    for mask in range(1 << n):
        subset = []
        for j in range(n):
            if mask & (1 << j):
                subset.append(nums[j])
        result.append(subset)
    return result`,
      steps: [
        {
          title: "Every subset is a bit pattern",
          body:
            "There are 2ⁿ subsets, which is exactly how many n-bit numbers exist. Bit `j` answers one yes/no question: is `nums[j]` in this subset?\n\nThe bit weights are `1 << j`: 1, 2, 4 for n = 3.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            {
              kind: "hash",
              label: "bit weights",
              entries: [
                { key: "1 << 0", value: "1" },
                { key: "1 << 1", value: "2" },
                { key: "1 << 2", value: "4" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "masks", value: "0 … 7" }, { name: "count", value: "8" }] },
          ],
        },
        {
          title: "mask = 0: test bit 0",
          body:
            "`mask = 0` is `000` in binary. Test the lowest bit first: `0 & 1 = 0`.\n\nZero means the bit is off, so `nums[0]` is not included.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "muted" }, pointers: [{ name: "j", index: 0 }] },
            { kind: "calc", label: "mask & (1 << j)", left: "0", op: "&", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "mask", value: "000" }, { name: "bit 0", value: "0 → skip" }] },
          ],
        },
        {
          title: "mask = 0: bits 1 and 2 also 0",
          body: "The other two tests are `0 & 2 = 0` and `0 & 4 = 0`. No bit is set, so `subset` stays empty.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0", op: "&", right: "2", result: "0" },
            { kind: "calc", left: "0", op: "&", right: "4", result: "0" },
            { kind: "array", label: "subset", values: [] },
          ],
        },
        {
          title: "Append [] to result",
          body: "The first subset - the empty one - is stored. This is mask 0 done.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "result", values: ["[]"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "mask", value: "000" }, { name: "subset", value: "[]" }] },
          ],
        },
        {
          title: "mask = 1: bit 0 is set",
          body:
            "`mask = 1` is `001`. The test `1 & 1 = 1` is non-zero, so `nums[0] = 1` is appended to `subset`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "active" }, pointers: [{ name: "j", index: 0 }] },
            { kind: "calc", label: "mask & (1 << j)", left: "1", op: "&", right: "1", result: "1" },
            { kind: "array", label: "subset", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "mask = 1: append [1]",
          body:
            "The remaining tests are `1 & 2 = 0` and `1 & 4 = 0`, so the subset is exactly `[1]`. It is appended to `result`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "&", right: "2", result: "0" },
            { kind: "calc", left: "1", op: "&", right: "4", result: "0" },
            { kind: "array", label: "result", values: ["[]", "[1]"], states: { 0: "visited", 1: "found" } },
          ],
        },
        {
          title: "mask = 2: only the middle bit",
          body:
            "`mask = 2` is `010`. Only `2 & 2 = 2` is non-zero - the tests against 1 and 4 give 0 - so `subset = [2]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "muted", 1: "active", 2: "muted" }, pointers: [{ name: "j", index: 1 }] },
            { kind: "calc", left: "2", op: "&", right: "1", result: "0" },
            { kind: "calc", left: "2", op: "&", right: "2", result: "2" },
            { kind: "calc", left: "2", op: "&", right: "4", result: "0" },
            { kind: "array", label: "subset", values: [2], states: { 0: "found" } },
          ],
        },
        {
          title: "mask = 3: two bits set",
          body:
            "`mask = 3` is `011`. Both `3 & 1 = 1` and `3 & 2 = 2` succeed, while `3 & 4 = 0` fails.\n\nThe appends happen in index order, so `subset` is `[1, 2]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "active", 1: "active", 2: "muted" } },
            { kind: "calc", left: "3", op: "&", right: "1", result: "1" },
            { kind: "calc", left: "3", op: "&", right: "2", result: "2" },
            { kind: "calc", left: "3", op: "&", right: "4", result: "0" },
            { kind: "array", label: "subset", values: [1, 2], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "mask = 7: all three bits",
          body:
            "Skipping ahead to `mask = 7` (`111`): `7 & 1 = 1`, `7 & 2 = 2`, `7 & 4 = 4` - every test succeeds, so `subset = [1, 2, 3]`.\n\nEvery mask 0…7 has now produced exactly one subset.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "7", op: "&", right: "4", result: "4" },
            {
              kind: "array",
              label: "result",
              values: ["[]", "[1]", "[2]", "[1, 2]", "[3]", "[1, 3]", "[2, 3]", "[1, 2, 3]"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "found" },
            },
          ],
        },
        {
          title: "Return all 8 subsets",
          body:
            "The counter visited every bit pattern once, so no subset is missing and none is repeated.\n\nEach mask costs O(n) bit tests: O(n · 2ⁿ) time in total.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]", sub: "one subset per mask · 0 … 2ⁿ−1" },
          ],
        },
      ],
    },
    {
      id: "backtracking",
      name: "Backtracking DFS",
      tagline: "Walk the include/exclude decision tree: one path that grows and shrinks, saving a copy at every leaf.",
      time: "O(n · 2ⁿ)",
      space: "O(n) extra (recursion + path)",
      pseudocode: [
        "result = []",
        "def dfs(i, path):",
        "    if i == len(nums):",
        "        result.append(path[:])",
        "        return",
        "    dfs(i + 1, path)          # exclude nums[i]",
        "    path.append(nums[i])",
        "    dfs(i + 1, path)          # include nums[i]",
        "    path.pop()",
        "dfs(0, [])",
        "return result",
      ],
      code: `def subsets(nums):
    result = []

    def dfs(i, path):
        if i == len(nums):
            result.append(path[:])
            return
        dfs(i + 1, path)
        path.append(nums[i])
        dfs(i + 1, path)
        path.pop()

    dfs(0, [])
    return result`,
      steps: [
        {
          title: "Start dfs(0, path = [])",
          body:
            "Every index gets two branches: leave `nums[i]` out (first), then put it in. The leaves of that tree are exactly the 2ⁿ subsets.\n\nOne frame is active; `path` is empty.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            { kind: "array", label: "path", values: [] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", args: "path = []", state: "active" }] },
          ],
        },
        {
          title: "i = 0: exclude branch first",
          body:
            "Check the base case: `i == len(nums)` is `0 == 3` → false, so we recurse. The exclude call passes the same path: `dfs(1, [])`.\n\nThe parent frame now waits for it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "len(nums)", value: "3" }, { name: "i == 3", value: "false", state: "muted" }] },
            { kind: "array", label: "path", values: [] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "path = []", state: "active" },
                { name: "dfs(0)", args: "path = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Keep excluding down to i = 3",
          body:
            "`dfs(1)` and `dfs(2)` both take the exclude branch too, so the leftmost chain reaches `dfs(3, [])` without ever touching `path`.\n\nFour frames deep - the path is still empty, so every subset is still possible.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "path", values: [] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "path = []", state: "active" },
                { name: "dfs(2)", args: "path = []", state: "waiting" },
                { name: "dfs(1)", args: "path = []", state: "waiting" },
                { name: "dfs(0)", args: "path = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 3 = len(nums) → base case",
          body:
            "Now the comparison is `3 == 3` → true. There is no index 3, so no more branches - this call is a leaf.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "i", value: "3" }, { name: "len(nums)", value: "3" }, { name: "i == 3", value: "true", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "path = []", state: "active" },
                { name: "dfs(2)", args: "path = []", state: "waiting" },
                { name: "dfs(1)", args: "path = []", state: "waiting" },
                { name: "dfs(0)", args: "path = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Save [] as a subset",
          body:
            "`result.append(path[:])` copies the path - the slice `[:]` matters, because `path` will keep mutating. The first subset is stored.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "path", values: [] },
            { kind: "array", label: "result", values: ["[]"], states: { 0: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "saved [], returning", state: "returning" },
                { name: "dfs(2)", args: "path = []", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Back at i = 2: include 3",
          body:
            "After the exclude call returns, `dfs(2)` appends `nums[2] = 3` to the path and recurses: `dfs(3, [3])`.\n\nThe path is shared by every frame - appending here is visible everywhere.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "array", label: "path", values: [3], states: { 0: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "path = [3]", state: "active" },
                { name: "dfs(2)", args: "path = [3]", state: "waiting" },
                { name: "dfs(1)", args: "path = []", state: "waiting" },
                { name: "dfs(0)", args: "path = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Save [3]",
          body: "The new call hits the base case again and copies `[3]` into `result`. Now `result = [[], [3]]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "path", values: [3] },
            { kind: "array", label: "result", values: ["[]", "[3]"], states: { 0: "visited", 1: "found" } },
          ],
        },
        {
          title: "Pop 3 → path is [] again",
          body:
            "`path.pop()` undoes the include. `dfs(2)` is finished, so control returns to `dfs(1)`, which now takes its own include branch with a clean path.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "path", values: [] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "path = []", state: "active" },
                { name: "dfs(0)", args: "path = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Include 2 → dfs(2, [2])",
          body: "`path.append(2)` then recurse. From here the same two branches are explored: exclude 3 saves `[2]`, include 3 saves `[2, 3]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "path", values: [2], states: { 0: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "path = [2]", state: "active" },
                { name: "dfs(1)", args: "path = [2]", state: "waiting" },
                { name: "dfs(0)", args: "path = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The [2] subtree saves [2]",
          body:
            "Excluding 3 reaches a leaf and saves `[2]`. This is the same base-case line as before, just in a different frame.\n\n`result = [[], [3], [2]]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", values: ["[]", "[3]", "[2]"], states: { 0: "visited", 1: "visited", 2: "found" } },
            { kind: "array", label: "path", values: [2] },
          ],
        },
        {
          title: "Then include 3 → [2, 3]",
          body: "`path.append(3)` and one more leaf saves `[2, 3]`. The exclude-1 subtree is complete: `[[], [3], [2], [2, 3]]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "path", values: [2, 3], states: { 1: "found" } },
            { kind: "array", label: "result", values: ["[]", "[3]", "[2]", "[2, 3]"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" } },
          ],
        },
        {
          title: "Return all 8 subsets",
          body:
            "The root's include branch repeats the whole tree with 1 in the path, adding `[1]`, `[1, 3]`, `[1, 2]`, `[1, 2, 3]`.\n\nBoth branches are done, so `return result` hands back all 2³ = 8 subsets - with only one path list alive at a time.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[]", "[3]", "[2]", "[2, 3]", "[1]", "[1, 3]", "[1, 2]", "[1, 2, 3]"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "[[], [3], [2], [2, 3], [1], [1, 3], [1, 2], [1, 2, 3]]", sub: "same 8 subsets · any order is accepted" },
          ],
        },
      ],
    },
  ],
};
