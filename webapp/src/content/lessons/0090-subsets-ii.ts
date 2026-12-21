import type { Lesson } from "../../lib/types";

export const subsetsII: Lesson = {
  question: 90,
  statement:
    "Given an integer array `nums` that may contain duplicates, return all possible subsets (the power set). The solution set must not contain duplicate subsets - order inside a subset does not matter, so `[1, 2]` and `[2, 1]` are the same subset. Return the answer in any order.",
  example: {
    input: "nums = [1, 2, 2]",
    output: "[[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]",
    explanation:
      "The repeated 2 lets several candidates build the same subset - dropping repeats leaves exactly 6 unique subsets.",
  },
  tags: ["Array", "Backtracking", "Bit Manipulation"],
  approaches: [
    {
      id: "bitmask-set",
      name: "Bitmask + set",
      tagline: "Enumerate all 2ⁿ masks, build each subset, and let a set throw away the duplicates.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ) stored subsets",
      pseudocode: [
        "result = set()",
        "for mask in range(1 << n):",
        "    subset = []",
        "    for j in range(n):",
        "        if mask & (1 << j):",
        "            subset.append(nums[j])",
        "    result.add(tuple(subset))",
        "return [list(s) for s in result]",
      ],
      code: `def subsets_with_dup(nums):
    result = set()
    for mask in range(1 << len(nums)):
        subset = []
        for j in range(len(nums)):
            if mask & (1 << j):
                subset.append(nums[j])
        result.add(tuple(subset))
    return [list(s) for s in result]`,
      steps: [
        {
          title: "8 masks for 3 elements",
          body:
            "Every subset is a bit pattern: bit `j` answers whether `nums[j]` is in it. With `n = 3` the masks run from `0` to `2³ − 1 = 7`.\n\nBecause `nums` contains a repeated 2, two different masks can build the same subset - the set `result` is what removes those duplicates.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2] },
            {
              kind: "hash",
              label: "bit weights",
              entries: [
                { key: "1 << 0", value: "1" },
                { key: "1 << 1", value: "2" },
                { key: "1 << 2", value: "4" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "masks", value: "0 … 7" },
                { name: "total", value: "2³ = 8" },
              ],
            },
          ],
        },
        {
          title: "mask = 0: every bit 0",
          body:
            "`mask = 0` is `000` in binary. Test the bits one at a time: `0 & 1 = 0`, `0 & 2 = 0`, `0 & 4 = 0`.\n\nNo test is non-zero, so nothing is appended - `subset` stays empty.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "calc", left: "0", op: "&", right: "1", result: "0" },
            { kind: "calc", left: "0", op: "&", right: "2", result: "0" },
            { kind: "calc", left: "0", op: "&", right: "4", result: "0" },
            { kind: "array", label: "subset", values: [] },
          ],
        },
        {
          title: "Store () as the first subset",
          body:
            "`result.add(tuple(subset))` stores a **tuple**: lists are unhashable and cannot be members of a set. `tuple([])` is `()`, so `result = {()}`.\n\nThe empty subset is always part of the power set.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "result (set of tuples)", entries: [{ key: "()", value: "[]", state: "new" }] },
          ],
        },
        {
          title: "mask = 1: only bit 0 set",
          body:
            "`mask = 1` is `001`. The tests are `1 & 1 = 1`, `1 & 2 = 0`, `1 & 4 = 0`.\n\nOnly the first succeeds, so `nums[0] = 1` is appended: `subset = [1]` - a brand-new tuple for the set.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "active", 1: "muted", 2: "muted" }, pointers: [{ name: "j", index: 0 }] },
            { kind: "calc", left: "1", op: "&", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "&", right: "2", result: "0" },
            { kind: "calc", left: "1", op: "&", right: "4", result: "0" },
            { kind: "array", label: "subset", values: [1], states: { 0: "found" } },
            { kind: "hash", label: "result", entries: [{ key: "()", value: "[]" }, { key: "(1)", value: "[1]", state: "new" }] },
          ],
        },
        {
          title: "mask = 2: only bit 1 set",
          body:
            "`mask = 2` is `010`: `2 & 1 = 0`, `2 & 2 = 2`, `2 & 4 = 0`.\n\nThe middle test is non-zero → `subset = [2]`. The tuple `(2,)` is new, so the set grows.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "muted", 1: "active", 2: "muted" }, pointers: [{ name: "j", index: 1 }] },
            { kind: "calc", left: "2", op: "&", right: "1", result: "0" },
            { kind: "calc", left: "2", op: "&", right: "2", result: "2" },
            { kind: "calc", left: "2", op: "&", right: "4", result: "0" },
            { kind: "array", label: "subset", values: [2], states: { 0: "found" } },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "()", value: "[]" },
                { key: "(1)", value: "[1]" },
                { key: "(2)", value: "[2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask = 3: bits 0 and 1",
          body:
            "`mask = 3` is `011`: `3 & 1 = 1` and `3 & 2 = 2` both succeed, while `3 & 4 = 0` fails.\n\nAppends happen in index order, so `subset = [1, 2]` - new again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "active", 1: "active", 2: "muted" } },
            { kind: "calc", left: "3", op: "&", right: "1", result: "1" },
            { kind: "calc", left: "3", op: "&", right: "2", result: "2" },
            { kind: "calc", left: "3", op: "&", right: "4", result: "0" },
            { kind: "array", label: "subset", values: [1, 2], states: { 0: "found", 1: "found" } },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "()", value: "[]" },
                { key: "(1)", value: "[1]" },
                { key: "(2)", value: "[2]" },
                { key: "(1, 2)", value: "[1, 2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask = 4: bit 2 set → [2] again",
          body:
            "`mask = 4` is `100`: `4 & 1 = 0`, `4 & 2 = 0`, `4 & 4 = 4`.\n\nSo `subset = [2]` - the same list that mask 2 built, because the two 2s are indistinguishable.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "muted", 1: "muted", 2: "active" }, pointers: [{ name: "j", index: 2 }] },
            { kind: "calc", left: "4", op: "&", right: "1", result: "0" },
            { kind: "calc", left: "4", op: "&", right: "2", result: "0" },
            { kind: "calc", left: "4", op: "&", right: "4", result: "4" },
            { kind: "array", label: "subset", values: [2], states: { 0: "compare" } },
          ],
        },
        {
          title: "tuple (2) is already there → rejected",
          body:
            "Look `(2,)` up in the set: it exists, stored by mask 2. A set silently refuses a duplicate, so this mask contributes **nothing**.\n\nMask 5 (`101` → `[1, 2]`) is rejected for the same reason.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "()", value: "[]" },
                { key: "(1)", value: "[1]" },
                { key: "(2)", value: "[2]  ← already stored", state: "found" },
                { key: "(1, 2)", value: "[1, 2]" },
              ],
            },
            { kind: "vars", items: [{ name: "add (2,)", value: "duplicate → rejected", state: "muted" }] },
          ],
        },
        {
          title: "mask = 6: both 2s → [2, 2]",
          body:
            "`mask = 6` is `110`: `6 & 1 = 0`, `6 & 2 = 2`, `6 & 4 = 4`.\n\n`subset = [2, 2]` - equal values are fine inside one subset - and this tuple is new.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "muted", 1: "active", 2: "active" } },
            { kind: "calc", left: "6", op: "&", right: "1", result: "0" },
            { kind: "calc", left: "6", op: "&", right: "2", result: "2" },
            { kind: "calc", left: "6", op: "&", right: "4", result: "4" },
            { kind: "array", label: "subset", values: [2, 2], states: { 0: "found", 1: "found" } },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "()", value: "[]" },
                { key: "(1)", value: "[1]" },
                { key: "(2)", value: "[2]" },
                { key: "(1, 2)", value: "[1, 2]" },
                { key: "(2, 2)", value: "[2, 2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask = 7: all bits → [1, 2, 2]",
          body:
            "`7 & 1 = 1`, `7 & 2 = 2`, `7 & 4 = 4` - every test passes, so `subset = [1, 2, 2]`. The last mask stores the last new subset.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "active", 1: "active", 2: "active" } },
            { kind: "calc", left: "7", op: "&", right: "1", result: "1" },
            { kind: "calc", left: "7", op: "&", right: "2", result: "2" },
            { kind: "calc", left: "7", op: "&", right: "4", result: "4" },
            { kind: "array", label: "subset", values: [1, 2, 2], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "()", value: "[]" },
                { key: "(1)", value: "[1]" },
                { key: "(2)", value: "[2]" },
                { key: "(1, 2)", value: "[1, 2]" },
                { key: "(2, 2)", value: "[2, 2]" },
                { key: "(1, 2, 2)", value: "[1, 2, 2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the 6 unique subsets",
          body:
            "8 masks produced 8 candidate lists, but `(2,)` and `(1, 2)` appeared twice, so the set holds `2³ − 2 = 6` subsets.\n\nThe work is O(n · 2ⁿ) - every mask scans n bits - and the tuples are converted back to lists for the answer.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "()", value: "[]", state: "found" },
                { key: "(1)", value: "[1]", state: "found" },
                { key: "(2)", value: "[2]", state: "found" },
                { key: "(1, 2)", value: "[1, 2]", state: "found" },
                { key: "(2, 2)", value: "[2, 2]", state: "found" },
                { key: "(1, 2, 2)", value: "[1, 2, 2]", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[], [1], [2], [1, 2], [2, 2], [1, 2, 2]]",
              sub: "6 unique subsets · any order accepted",
            },
          ],
        },
      ],
    },
    {
      id: "cascading-previous-size",
      name: "Cascading copies with a size gate",
      tagline: "Grow the collection by copying it, but when a value repeats only copy the subsets created in the previous round.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ) for the output",
      pseudocode: [
        "nums.sort()",
        "result = [[]]",
        "previous_size = 0",
        "for i, num in enumerate(nums):",
        "    size = len(result)",
        "    for j in range(size):",
        "        if i == 0 or num != nums[i-1] or j >= previous_size:",
        "            result.append(result[j] + [num])",
        "    previous_size = size",
        "return result",
      ],
      code: `def subsets_with_dup(nums):
    nums.sort()
    result = [[]]
    previous_size = 0
    for i, num in enumerate(nums):
        size = len(result)
        for j in range(size):
            if i == 0 or num != nums[i - 1] or j >= previous_size:
                result.append(result[j] + [num])
        previous_size = size
    return result`,
      steps: [
        {
          title: "Sort so duplicates sit together",
          body:
            "`nums` is sorted first: duplicates can only be recognized when they are **neighbors**.\n\n`[1, 2, 2]` is already sorted here, but the algorithm never assumes that.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 2, 2], states: { 0: "found", 1: "found", 2: "found" }, caption: "equal values are adjacent now" },
          ],
        },
        {
          title: "Seed result with the empty subset",
          body:
            "`result` starts as `[[]]` and will double like the plain Subsets cascade. `previous_size` remembers how many subsets existed **before** the last round - it is the key to skipping duplicates.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "result", values: ["[]"], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "previous_size", value: "0" },
                { name: "size", value: "-" },
              ],
            },
          ],
        },
        {
          title: "num = 1: copy [] → [1]",
          body:
            "First number, `num = 1`. `size = 1`, and with `i == 0` the gate is automatically open, so the only stored subset is copied with 1 appended: `[] + [1] = [1]`.\n\n`result` becomes `[[], [1]]`, then `previous_size = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "active" }, pointers: [{ name: "num", index: 0 }] },
            { kind: "array", label: "result (before)", values: ["[]"] },
            { kind: "vars", items: [{ name: "candidate", value: "[] + [1] = [1]", state: "new" }] },
            { kind: "array", label: "result (after)", values: ["[]", "[1]"], states: { 0: "visited", 1: "found" } },
            { kind: "vars", items: [{ name: "previous_size", value: "1", state: "active" }] },
          ],
        },
        {
          title: "num = 2: copy both → 4 subsets",
          body:
            "`num = 2` differs from the previous 1, so the duplicate gate is fully open - every j is copied. Two candidates are computed: `[] + [2] = [2]` and `[1] + [2] = [1, 2]`.\n\n`result` grows 2 → 4 and `previous_size` becomes 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "visited", 1: "active" }, pointers: [{ name: "num", index: 1 }] },
            { kind: "array", label: "result (before)", values: ["[]", "[1]"] },
            { kind: "vars", items: [{ name: "candidates", value: "[2] · [1, 2]", state: "new" }] },
            {
              kind: "array",
              label: "result (after)",
              values: ["[]", "[1]", "[2]", "[1, 2]"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "previous_size", value: "2", state: "active" }] },
          ],
        },
        {
          title: "num = 2 again: the gate narrows",
          body:
            "`num = 2` again - and the first test `num != nums[i-1]` is `2 != 2` → **false**. So copies are allowed only when `j >= previous_size = 2`: just the subsets created in the previous round.\n\nExtending older subsets would rebuild lists that already exist.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            {
              kind: "vars",
              items: [
                { name: "num", value: "2" },
                { name: "nums[i-1]", value: "2" },
                { name: "num != nums[i-1]", value: "false", state: "muted" },
                { name: "needed", value: "j >= previous_size" },
                { name: "previous_size", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "j = 0: candidate [2], but 0 >= 2 fails",
          body:
            "Try `j = 0`: the candidate is `result[0] + [2] = [] + [2] = [2]`.\n\nNow the gate: `0 >= 2` is false → skip. `[2]` was already added in the i = 1 round, and `j = 1` (`[1, 2]`) is skipped the same way.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "result", values: ["[]", "[1]", "[2]", "[1, 2]"], states: { 0: "compare" } },
            { kind: "vars", items: [{ name: "j", value: "0" }, { name: "candidate", value: "[] + [2] = [2]" }] },
            { kind: "calc", left: "0", op: ">=", right: "2", result: "False", verdictText: "j is before previous_size → skip" },
          ],
        },
        {
          title: "j = 2: [2] + [2] = [2, 2] → keep",
          body:
            "`j = 2`: the candidate is `result[2] + [2] = [2] + [2] = [2, 2]`, and the gate `2 >= 2` is **true**.\n\nAppend it - a genuinely new subset.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "result (before)", values: ["[]", "[1]", "[2]", "[1, 2]"], states: { 2: "active" } },
            { kind: "vars", items: [{ name: "candidate", value: "[2] + [2] = [2, 2]", state: "new" }] },
            { kind: "calc", left: "2", op: ">=", right: "2", result: "True", verdict: "match", verdictText: "new subset → append" },
            { kind: "array", label: "result (after)", values: ["[]", "[1]", "[2]", "[1, 2]", "[2, 2]"], states: { 4: "found" } },
          ],
        },
        {
          title: "j = 3: [1, 2] + [2] = [1, 2, 2]",
          body:
            "`j = 3`: `[1, 2] + [2] = [1, 2, 2]`, and `3 >= 2` is true as well.\n\nAfter this round `result` holds 6 subsets and `previous_size` becomes 4.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result (after)",
              values: ["[]", "[1]", "[2]", "[1, 2]", "[2, 2]", "[1, 2, 2]"],
              states: { 4: "visited", 5: "found" },
            },
            { kind: "vars", items: [{ name: "previous_size", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Return 6 subsets",
          body:
            "Each duplicate round only extends the subsets created by the immediately preceding copy of that value, so no duplicate list is ever built.\n\n`[1, 2, 2]` gives 6 subsets - same answer as the set version, but without generating and discarding the extra candidates.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[]", "[1]", "[2]", "[1, 2]", "[2, 2]", "[1, 2, 2]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[], [1], [2], [1, 2], [2, 2], [1, 2, 2]]",
              sub: "O(n · 2ⁿ) time · output-sized space",
            },
          ],
        },
      ],
    },
    {
      id: "backtracking-skip-duplicates",
      name: "Backtracking (skip duplicates)",
      tagline: "Sort, then DFS over include/exclude choices - at each level skip a value equal to its left neighbor.",
      time: "O(n · 2ⁿ)",
      space: "O(n) extra (path + stack)",
      pseudocode: [
        "nums.sort()",
        "result = []",
        "def dfs(start, path):",
        "    result.append(path[:])",
        "    for i in range(start, len(nums)):",
        "        if i > start and nums[i] == nums[i-1]:",
        "            continue",
        "        path.append(nums[i])",
        "        dfs(i + 1, path)",
        "        path.pop()",
        "dfs(0, [])",
        "return result",
      ],
      code: `def subsets_with_dup(nums):
    nums.sort()
    result = []

    def dfs(start, path):
        result.append(path[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            path.append(nums[i])
            dfs(i + 1, path)
            path.pop()

    dfs(0, [])
    return result`,
      steps: [
        {
          title: "Sort: duplicates become neighbors",
          body:
            "Sorting puts equal values next to each other, which is what makes the skip rule possible: at one level of the tree, equal neighbors lead to interchangeable branches.\n\n`[1, 2, 2]` is already sorted, so the array looks unchanged - but the guarantee is now in place.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], caption: "equal values are adjacent" },
            { kind: "vars", items: [{ name: "sorted", value: "yes" }] },
          ],
        },
        {
          title: "dfs(0): save [] first",
          body:
            "The DFS saves `path` every time it enters a node - not only at leaves - because in the power set every prefix is itself a subset.\n\n`dfs(0, [])` stores `[]` first. The `[:]` copy matters: `path` keeps mutating afterwards.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "path", values: [] },
            { kind: "array", label: "result", values: ["[]"], states: { 0: "found" } },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", args: "path = []", state: "active" }] },
          ],
        },
        {
          title: "i = 0: include 1 → dfs(1, [1])",
          body:
            "The loop at this node starts at `i = 0`: append `nums[0] = 1` to the path and recurse to `dfs(1, [1])`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "path", values: [1], states: { 0: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "path = [1]", state: "active" },
                { name: "dfs(0)", args: "path = [1]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1): save [1]",
          body: "The new call saves `[1]` immediately, then loops over indices `1..2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "path", values: [1] },
            { kind: "array", label: "result", values: ["[]", "[1]"], states: { 0: "visited", 1: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "path = [1]", state: "active" },
                { name: "dfs(0)", args: "path = [1]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 1: include 2 → dfs(2, [1, 2])",
          body: "`i = 1` → append `nums[1] = 2` and recurse: `dfs(2, [1, 2])`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "visited", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "path", values: [1, 2], states: { 1: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "path = [1, 2]", state: "active" },
                { name: "dfs(1)", args: "path = [1, 2]", state: "waiting" },
                { name: "dfs(0)", args: "path = [1]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2): save [1, 2]",
          body: "`[1, 2]` is stored. The loop at this node has a single index left: `i = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "path", values: [1, 2] },
            { kind: "array", label: "result", values: ["[]", "[1]", "[1, 2]"], states: { 0: "visited", 1: "visited", 2: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "path = [1, 2]", state: "active" },
                { name: "dfs(1)", args: "path = [1, 2]", state: "waiting" },
                { name: "dfs(0)", args: "path = [1]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 2 > 2 is false → keep",
          body:
            "Before including the next 2, evaluate the guard: `i > start` is `2 > 2` → false, and `nums[i] == nums[i-1]` is `2 == 2` → true. `false and true` is **false**, so the duplicate is *not* skipped.\n\nAt the same depth duplicate values are allowed - this subset needs a second 2 to reach `[1, 2, 2]`. Append and recurse: `dfs(3, [1, 2, 2])`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 1: "visited", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "start", value: "2" },
                { name: "i > start", value: "false", state: "muted" },
                { name: "nums[i] == nums[i-1]", value: "true" },
                { name: "guard (and)", value: "false → keep", state: "found" },
              ],
            },
            { kind: "array", label: "path", values: [1, 2, 2], states: { 2: "active" } },
          ],
        },
        {
          title: "dfs(3): save [1, 2, 2], then return",
          body:
            "`dfs(3, [1, 2, 2])` stores `[1, 2, 2]`. Its loop `range(3, 3)` is empty, so it returns immediately - and `path.pop()` removes the second 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "path", values: [1, 2, 2] },
            {
              kind: "array",
              label: "result",
              values: ["[]", "[1]", "[1, 2]", "[1, 2, 2]"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "range(3, 3) empty → return", state: "returning" },
                { name: "dfs(2)", args: "path = [1, 2]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Back in dfs(1): i = 2 → skip",
          body:
            "`dfs(2)` returns, then `dfs(1)` moves to `i = 2`. Guard: `i > start` is `2 > 1` → true **and** `nums[2] == nums[1]` is `2 == 2` → true. The AND is true → `continue`.\n\nWithout this skip the tree would grow `[1, 2]` a second time. The first 2 at this level already explored every subset that starts with it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 1: "visited", 2: "compare" }, pointers: [{ name: "i", index: 2 }] },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "start", value: "1" },
                { name: "i > start", value: "true" },
                { name: "nums[i] == nums[i-1]", value: "true" },
                { name: "guard (and)", value: "true → continue", state: "muted" },
              ],
            },
            { kind: "array", label: "path", values: [1], caption: "after pop: both 2s are gone" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "path = [1]", state: "active" },
                { name: "dfs(0)", args: "path = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root i = 1: include 2 → save [2]",
          body:
            "`dfs(1)` returns and the root moves to `i = 1`: append `nums[1] = 2` → `dfs(2, [2])`, which stores `[2]` on entry.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "out", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "path", values: [2], states: { 0: "active" } },
            {
              kind: "array",
              label: "result",
              values: ["[]", "[1]", "[1, 2]", "[1, 2, 2]", "[2]"],
              states: { 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "path = [2]", state: "active" },
                { name: "dfs(0)", args: "path = [2]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2): include the second 2 → [2, 2]",
          body:
            "Inside `dfs(2, [2])`, `i = 2`: the guard `2 > 2 and …` is false again → include. `dfs(3, [2, 2])` stores `[2, 2]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "path", values: [2, 2], states: { 1: "active" } },
            {
              kind: "array",
              label: "result",
              values: ["[]", "[1]", "[1, 2]", "[1, 2, 2]", "[2]", "[2, 2]"],
              states: { 5: "found" },
            },
            { kind: "vars", items: [{ name: "2 > 2 and 2 == 2", value: "false → keep", state: "found" }] },
          ],
        },
        {
          title: "Return the 6 subsets",
          body:
            "Back at the root, `i = 2` is skipped (`2 > 0` and `2 == 2`). The final answer is 6 subsets.\n\nThe guard costs O(1) per node and every node is one unique subset: O(n · 2ⁿ) time, O(n) extra space for the path and the stack.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[]", "[1]", "[1, 2]", "[1, 2, 2]", "[2]", "[2, 2]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]",
              sub: "O(n · 2ⁿ) time · O(n) extra space",
            },
          ],
        },
      ],
    },
  ],
};
