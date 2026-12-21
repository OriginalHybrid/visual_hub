import type { Lesson } from "../../lib/types";

export const permutationsII: Lesson = {
  question: 47,
  statement:
    "Given a collection of numbers `nums` that may contain duplicates, return all possible unique permutations, in any order.",
  example: {
    input: "nums = [1, 1, 2]",
    output: "[[1,1,2],[1,2,1],[2,1,1]]",
    explanation: "The two 1s are identical, so the 3! = 6 orderings collapse into 3 distinct ones.",
  },
  tags: ["Array", "Backtracking", "Sorting"],
  approaches: [
    {
      id: "insert-and-dedupe",
      name: "Insert and dedupe",
      tagline: "Build permutations by insertion, but never store the same list twice.",
      time: "O(n · (n!)²) worst case",
      space: "O(n · n!) for the output",
      pseudocode: [
        "result = [[]]",
        "for num in nums:",
        "    next_result = []",
        "    for perm in result:",
        "        for i in range(len(perm) + 1):",
        "            candidate = perm[:i] + [num] + perm[i:]",
        "            if candidate not in next_result:",
        "                next_result.append(candidate)",
        "    result = next_result",
        "return result",
      ],
      code: `def permute_unique(nums):
    result = [[]]
    for num in nums:
        next_result = []
        for perm in result:
            for i in range(len(perm) + 1):
                candidate = perm[:i] + [num] + perm[i:]
                if candidate not in next_result:
                    next_result.append(candidate)
        result = next_result
    return result`,
      steps: [
        {
          title: "Same insertion machine as Permutations",
          body:
            "Start with `result = [[]]` and splice each number into every gap of every stored permutation.\n\nThe only new line is the guard: a candidate that already exists in `next_result` is dropped.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 2] },
            { kind: "array", label: "result", values: ["[]"], caption: "1 permutation of length 0" },
          ],
        },
        {
          title: "num = 1 → append [1]",
          body:
            "The empty permutation has one gap, so the candidate is `[1]`. `next_result` is empty, so the guard passes and it is appended.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 2], states: { 0: "active" }, pointers: [{ name: "num", index: 0 }] },
            { kind: "array", label: "next_result", values: ["[1]"], states: { 0: "found" } },
          ],
        },
        {
          title: "Second 1 · two gaps, two candidates",
          body:
            "Now `perm = [1]`, which has `1 + 1 = 2` gaps. Splicing the second 1 at index 0 gives `[1, 1]`; at index 1 it gives `[1, 1]` as well.\n\nThe two candidates are equal because the two 1s are indistinguishable.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 2], states: { 0: "visited", 1: "active" }, pointers: [{ name: "num", index: 1 }] },
            { kind: "array", label: "perm", values: [1] },
            { kind: "calc", label: "gaps = len([1]) + 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "array", label: "candidates", values: ["[1, 1]", "[1, 1]"], states: { 0: "active", 1: "compare" } },
          ],
        },
        {
          title: "Duplicate → skip the second",
          body:
            "First candidate: not in `next_result` → append. Second candidate: `[1, 1]` is already there → the guard rejects it.\n\nWithout this check the same permutation would be stored twice.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "next_result", values: ["[1, 1]"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "candidate", value: "[1, 1]", state: "muted" }, { name: "in next_result?", value: "yes → skip", state: "found" }] },
          ],
        },
        {
          title: "result = [[1, 1]]",
          body:
            "The round ends with a single permutation. Two 1s would suggest `2! = 2` orderings, but they look identical - dedupe keeps only one.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "result", values: ["[1, 1]"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "perms", value: "1" }, { name: "naive count", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "num = 2 · three distinct candidates",
          body:
            "`perm = [1, 1]` has 3 gaps, so 2 can go to the front, the middle or the end: `[2, 1, 1]`, `[1, 2, 1]`, `[1, 1, 2]`.\n\nAll three differ, so all three pass the guard.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 2], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "num", index: 2 }] },
            { kind: "array", label: "perm", values: [1, 1] },
            { kind: "array", label: "candidates", values: ["[2, 1, 1]", "[1, 2, 1]", "[1, 1, 2]"], states: { 0: "active", 1: "active", 2: "active" } },
          ],
        },
        {
          title: "Return 3 unique permutations",
          body:
            "`result` is returned with every distinct ordering exactly once: `3! / 2! = 3`, because the two 1s contribute `2!` indistinguishable swaps.\n\nThe guard scans every list stored so far, so the worst case is O(n · (n!)²) - the next approaches prune duplicates before they are ever generated.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "array", label: "result", values: ["[2, 1, 1]", "[1, 2, 1]", "[1, 1, 2]"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[[2,1,1],[1,2,1],[1,1,2]]", sub: "3! / 2! = 3 unique permutations" },
          ],
        },
      ],
    },
    {
      id: "sort-used-skip",
      name: "Sort + skip used duplicates",
      tagline: "Sort so equal numbers sit together, then only use a duplicate after its twin is already in the path.",
      time: "O(n · n!)",
      space: "O(n) for path, used and the recursion",
      pseudocode: [
        "nums.sort()",
        "result = []",
        "used = [False] * len(nums)",
        "def backtrack(path):",
        "    if len(path) == len(nums):",
        "        result.append(path[:])",
        "        return",
        "    for i in range(len(nums)):",
        "        if used[i]: continue",
        "        if i > 0 and nums[i] == nums[i-1] and not used[i-1]: continue",
        "        used[i] = True",
        "        path.append(nums[i])",
        "        backtrack(path)",
        "        path.pop()",
        "        used[i] = False",
        "backtrack([])",
        "return result",
      ],
      code: `def permute_unique(nums):
    nums.sort()
    result = []
    used = [False] * len(nums)
    def backtrack(path):
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            if i > 0 and nums[i] == nums[i - 1] and not used[i - 1]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack(path)
            path.pop()
            used[i] = False
    backtrack([])
    return result`,
      steps: [
        {
          title: "Sort first: [1, 1, 2]",
          body:
            "The same backtracking as plain Permutations, plus one rule. Sorting puts equal numbers next to each other, which is what makes duplicates detectable by index.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 2], states: { 0: "compare", 1: "compare" }, caption: "equal values are adjacent" },
            { kind: "hash", label: "used", entries: [{ key: "0", value: "False" }, { key: "1", value: "False" }, { key: "2", value: "False" }] },
          ],
        },
        {
          title: "Start: empty path",
          body:
            "Nothing is used yet, so the first level can pick any index. The path will grow one index at a time.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "used", entries: [{ key: "0", value: "False" }, { key: "1", value: "False" }, { key: "2", value: "False" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([])", args: "path = []", state: "active" }] },
          ],
        },
        {
          title: "i = 0 is free → take the first 1",
          body:
            "`used[0]` is `False`, so index 0 is marked and 1 is pushed: `path = [1]`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 2], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "hash", label: "used", entries: [{ key: "0", value: "True", state: "found" }, { key: "1", value: "False", state: "muted" }, { key: "2", value: "False", state: "muted" }] },
            { kind: "stack", label: "path", items: [{ value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 1 · the duplicate test runs",
          body:
            "i = 0 is used → skipped. At i = 1 the test reads `nums[1] == nums[0]` (both 1) and `used[0]` is `True`.\n\nSo `not used[i-1]` is False and the whole skip condition is False: the second 1 is allowed, because its twin is already inside the path.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 2], states: { 0: "visited", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "hash", label: "used", entries: [{ key: "0", value: "True", state: "found" }, { key: "1", value: "False", state: "active" }, { key: "2", value: "False", state: "muted" }] },
            { kind: "vars", items: [{ name: "nums[1] == nums[0]", value: "True" }, { name: "used[0]", value: "True → do not skip", state: "found" }] },
          ],
        },
        {
          title: "Take index 1 → path [1, 1]",
          body:
            "Mark it, push it, recurse. Two identical values are now in the path, and no branch can tell them apart - which is exactly why they must be used in index order.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "used", entries: [{ key: "0", value: "True", state: "found" }, { key: "1", value: "True", state: "found" }, { key: "2", value: "False", state: "muted" }] },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "1" }], topLabel: "top" },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([1, 1])", args: "path = [1, 1]", state: "active" }, { name: "backtrack([1])", args: "", state: "waiting" }, { name: "backtrack([])", args: "", state: "waiting" }] },
          ],
        },
        {
          title: "Only 2 is left → path [1, 1, 2]",
          body:
            "At the last level i = 0 and i = 1 are used, so the loop lands on i = 2 and takes 2.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 2], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "1" }, { value: "2" }], topLabel: "top" },
          ],
        },
        {
          title: "Path full → save [1, 1, 2]",
          body:
            "The base case copies the path into `result`. Then the frames unwind, popping values and freeing their indexes.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "result", values: ["[1, 1, 2]"], states: { 0: "found" } },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([1, 1, 2])", args: "saved, returning", state: "returning" }, { name: "backtrack([1, 1])", args: "", state: "waiting" }, { name: "backtrack([1])", args: "", state: "waiting" }, { name: "backtrack([])", args: "", state: "waiting" }] },
          ],
        },
        {
          title: "Second leaf: [1, 2, 1]",
          body:
            "Back at level 1, the loop moves to i = 2: `path = [1, 2]`; at the last level index 1 is free, giving `[1, 2, 1]`.\n\nBoth permutations starting with 1 are now stored.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "result", values: ["[1, 1, 2]", "[1, 2, 1]"], states: { 0: "found", 1: "found" } },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "2" }, { value: "1" }], topLabel: "top" },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([1, 2, 1])", args: "saved, returning", state: "returning" }, { name: "backtrack([1, 2])", args: "", state: "waiting" }, { name: "backtrack([1])", args: "", state: "waiting" }, { name: "backtrack([])", args: "", state: "waiting" }] },
          ],
        },
        {
          title: "i = 1 at the root → skip",
          body:
            "After everything unwinds, `used` is all `False` again and i = 1 is considered. This time `nums[1] == nums[0]` and `used[0]` is `False`, so the condition fires and the branch is skipped.\n\nStarting a permutation with the second 1 would replay exactly the same set as the first 1 - so we forbid it and force duplicates to be picked left to right.",
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why the rule is safe",
            text: "When a duplicate is available but its twin is unused, the twin will be tried at this position later. Choosing this one now would only duplicate that entire subtree.",
          },
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 2], states: { 0: "muted", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "hash", label: "used", entries: [{ key: "0", value: "False", state: "muted" }, { key: "1", value: "False", state: "active" }, { key: "2", value: "False", state: "muted" }] },
            { kind: "vars", items: [{ name: "nums[1] == nums[0]", value: "True" }, { name: "used[0]", value: "False → skip", state: "muted" }] },
          ],
        },
        {
          title: "i = 2 → [2, 1, 1], return 3",
          body:
            "The last branch takes 2 first, then the two 1s in index order → `[2, 1, 1]`.\n\nEvery duplicate subtree was pruned at its root, so exactly `3! / 2! = 3` permutations are produced - O(n · n!) time, O(n) extra space.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            { kind: "array", label: "result", values: ["[1, 1, 2]", "[1, 2, 1]", "[2, 1, 1]"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[[1,1,2],[1,2,1],[2,1,1]]", sub: "duplicates pruned before recursing" },
          ],
        },
      ],
    },
    {
      id: "value-counts",
      name: "Backtrack on counts",
      tagline: "Store how many of each value remain and loop over distinct values - duplicates cannot even be expressed.",
      time: "O(n · n!)",
      space: "O(n) for counts, path and the recursion",
      pseudocode: [
        "counts = {}",
        "for num in nums:",
        "    counts[num] = counts.get(num, 0) + 1",
        "result = []",
        "def backtrack(path):",
        "    if len(path) == len(nums):",
        "        result.append(path[:])",
        "        return",
        "    for num in counts:",
        "        if counts[num] == 0: continue",
        "        counts[num] -= 1",
        "        path.append(num)",
        "        backtrack(path)",
        "        path.pop()",
        "        counts[num] += 1",
        "backtrack([])",
        "return result",
      ],
      code: `def permute_unique(nums):
    counts = {}
    for num in nums:
        counts[num] = counts.get(num, 0) + 1
    result = []
    def backtrack(path):
        if len(path) == len(nums):
            result.append(path[:])
            return
        for num in counts:
            if counts[num] == 0:
                continue
            counts[num] -= 1
            path.append(num)
            backtrack(path)
            path.pop()
            counts[num] += 1
    backtrack([])
    return result`,
      steps: [
        {
          title: "Count each value: {1: 2, 2: 1}",
          body:
            "Instead of an array with duplicates, keep a dictionary `value → remaining copies`. The two 1s become the single entry `1 → 2`.\n\nThe length of the path is still compared with `len(nums)`, the total number of slots.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 2] },
            { kind: "hash", label: "counts", entries: [{ key: "1", value: "2", state: "new" }, { key: "2", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "slots", value: "3" }] },
          ],
        },
        {
          title: "Start: path empty, all counts full",
          body:
            "At each level the loop visits every distinct value. A value is a candidate only while `counts[num] > 0`.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "1", value: "2" }, { key: "2", value: "1" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([])", args: "path = []", state: "active" }] },
          ],
        },
        {
          title: "num = 1 · count 2 ≠ 0 → take",
          body:
            "Check `counts[1] = 2`: not zero, so 1 can be placed. Decrement it to 1 and push it: `path = [1]`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "1", value: "2 → 1", state: "active" }, { key: "2", value: "1" }] },
            { kind: "stack", label: "path", items: [{ value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "Again: count 1 ≠ 0 → take",
          body:
            "The loop hits the same key 1 again - the dictionary has only two keys. `counts[1] = 1`, so take one more: `counts[1] = 0`, `path = [1, 1]`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "1", value: "1 → 0", state: "active" }, { key: "2", value: "1" }] },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "count 0 → skip 1",
          body:
            "Third level: `counts[1]` is 0, so the `continue` fires and no second copy of 1 can appear. This is the whole duplicate check - no index comparisons needed.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "1", value: "0", state: "muted" }, { key: "2", value: "1", state: "active" }] },
            { kind: "vars", items: [{ name: "num", value: "1" }, { name: "count", value: "0 → continue", state: "muted" }] },
          ],
        },
        {
          title: "num = 2 → path [1, 1, 2]",
          body:
            "The next key has `counts[2] = 1`: take it, `counts[2] = 0`, and the path reaches 3 slots.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "1", value: "0", state: "muted" }, { key: "2", value: "1 → 0", state: "active" }] },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "1" }, { value: "2" }], topLabel: "top" },
          ],
        },
        {
          title: "Full path → save [1, 1, 2], undo",
          body:
            "The base case stores the path. On the way out `counts[2]` and `counts[1]` are incremented again, so the next branch sees the full supply.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "result", values: ["[1, 1, 2]"], states: { 0: "found" } },
            { kind: "hash", label: "counts (after undo)", entries: [{ key: "1", value: "1", state: "new" }, { key: "2", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Next branch: [1, 2, 1]",
          body:
            "With `counts[1]` restored, level 1 moves on to key 2: `path = [1, 2]`, `counts[2] = 0`. The last level takes the remaining 1 → `[1, 2, 1]` is saved.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            { kind: "array", label: "result", values: ["[1, 1, 2]", "[1, 2, 1]"], states: { 0: "found", 1: "found" } },
            { kind: "hash", label: "counts", entries: [{ key: "1", value: "0", state: "muted" }, { key: "2", value: "0", state: "muted" }] },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "2" }, { value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "Last branch: [2, 1, 1]",
          body:
            "Everything unwinds to the root, `counts` is `{1: 2, 2: 1}` again, and the root loop moves to key 2: `[2, ...]` followed by both 1s → `[2, 1, 1]`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "result", values: ["[1, 1, 2]", "[1, 2, 1]", "[2, 1, 1]"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "stack", label: "path", items: [{ value: "2" }, { value: "1" }, { value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "Return 3 unique permutations",
          body:
            "The loop only ever sees distinct values, so no duplicate can be generated - no post-filtering and no skip rules. Each of the `3! / 2! = 3` leaves is produced once.\n\nCost is O(n · n!) time and O(n) extra space, the same bound as the sorted-index version, with a much smaller branching factor when there are many duplicates.",
          pseudoLine: 17,
          codeLine: 19,
          note: {
            kind: "tip",
            title: "Why this scales with duplicates",
            text: "Looping over the counts dictionary tries each distinct value once per level, while the used[] version loops over all n indexes every time.",
          },
          visual: [
            { kind: "hash", label: "counts (final)", entries: [{ key: "1", value: "2" }, { key: "2", value: "1" }] },
            { kind: "answer", label: "return", value: "[[1,1,2],[1,2,1],[2,1,1]]", sub: "O(n · n!) time · O(n) extra space" },
          ],
        },
      ],
    },
  ],
};
