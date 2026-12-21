import type { Lesson } from "../../lib/types";

export const permutations: Lesson = {
  question: 46,
  statement:
    "Given an array `nums` of distinct integers, return all the possible permutations - every ordering of its elements - in any order.",
  example: {
    input: "nums = [1, 2, 3]",
    output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
    explanation: "3 distinct numbers have 3! = 3 × 2 × 1 = 6 orderings.",
  },
  tags: ["Array", "Backtracking"],
  approaches: [
    {
      id: "insert-every-gap",
      name: "Insert into every gap",
      tagline: "Grow the permutation set one number at a time: splice the new number into every position of every permutation.",
      time: "O(n² · n!)",
      space: "O(n · n!) for the output",
      pseudocode: [
        "result = [[]]",
        "for num in nums:",
        "    next_result = []",
        "    for perm in result:",
        "        for i in range(len(perm) + 1):",
        "            candidate = perm[:i] + [num] + perm[i:]",
        "            next_result.append(candidate)",
        "    result = next_result",
        "return result",
      ],
      code: `def permute(nums):
    result = [[]]
    for num in nums:
        next_result = []
        for perm in result:
            for i in range(len(perm) + 1):
                next_result.append(perm[:i] + [num] + perm[i:])
        result = next_result
    return result`,
      steps: [
        {
          title: "Seed with the empty permutation",
          body:
            "A permutation of zero numbers is the empty list, so `result` starts as `[[]]`.\n\nEach round takes one new number and splices it into every gap of every permutation built so far.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            { kind: "array", label: "result", values: ["[]"], caption: "1 permutation of length 0" },
            { kind: "vars", items: [{ name: "placed", value: "0" }, { name: "perms", value: "1" }] },
          ],
        },
        {
          title: "num = 1 · gaps = 0 + 1",
          body:
            "Take the first number, 1. The only permutation is `[]`, and it has `len([]) + 1 = 1` gap - index 0.\n\nSo there is exactly one place to put 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "active" }, pointers: [{ name: "num", index: 0 }] },
            { kind: "vars", items: [{ name: "perm", value: "[]" }] },
            { kind: "calc", label: "gaps = len(perm) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Append the candidate [1]",
          body:
            "Splicing 1 into gap 0 of `[]` gives `[1]`, and the append line stores it in `next_result`.\n\nAfter one number the count is `1! = 1`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "visited" } },
            { kind: "array", label: "next_result", values: ["[1]"], states: { 0: "found" } },
          ],
        },
        {
          title: "Round done → result = [[1]]",
          body:
            "The inner loops finish and `result` is replaced by `next_result`. The bookkeeping is now `result = [[1]]`.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            { kind: "array", label: "result", values: ["[1]"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "next num", value: "2" }] },
          ],
        },
        {
          title: "num = 2 · gaps = 1 + 1",
          body:
            "Now `perm = [1]` and it has `1 + 1 = 2` gaps: before the 1 and after it.\n\nInserting 2 into both gives the candidates `[2, 1]` and `[1, 2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "visited", 1: "active" }, pointers: [{ name: "num", index: 1 }] },
            { kind: "array", label: "result", values: ["[1]"] },
            { kind: "calc", label: "gaps = len([1]) + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Round done → 2 permutations",
          body:
            "`result` becomes `[[2, 1], [1, 2]]`. The count doubled: `2! = 2`.\n\nAdding the k-th number multiplies the count by k, because a permutation of k-1 elements has k gaps.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            { kind: "array", label: "result", values: ["[2, 1]", "[1, 2]"], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "perms", value: "2" }] },
          ],
        },
        {
          title: "num = 3 · 3 gaps in [2, 1]",
          body:
            "Last number: 3. For `perm = [2, 1]` there are `2 + 1 = 3` gaps, at index 0, 1 and 2.\n\nEach candidate is a copy of `[2, 1]` with 3 spliced in at one of those indexes.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "num", index: 2 }] },
            { kind: "array", label: "perm", values: [2, 1] },
            { kind: "array", label: "candidates", values: ["[3, 2, 1]", "[2, 3, 1]", "[2, 1, 3]"], states: { 0: "active", 1: "active", 2: "active" } },
          ],
        },
        {
          title: "num = 3 · 3 gaps in [1, 2]",
          body:
            "The same for `perm = [1, 2]`: three more candidates. `next_result` now holds all `2 × 3 = 6`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "perm", values: [1, 2] },
            { kind: "array", label: "candidates", values: ["[3, 1, 2]", "[1, 3, 2]", "[1, 2, 3]"], states: { 0: "active", 1: "active", 2: "active" } },
            { kind: "vars", items: [{ name: "next_result", value: "6 permutations" }] },
          ],
        },
        {
          title: "Return all 6 permutations",
          body:
            "The final `result` is returned: `3! = 6` permutations, each a different ordering. Any order is accepted, so the exact sequence does not matter.\n\nA round that starts with k numbers placed generates `(k+1)!` candidates, and each insertion copies a list of length k - hence O(n² · n!) time and O(n · n!) space for the output.",
          pseudoLine: 9,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why n!",
            text: "After k numbers there are k! permutations. The next number has k+1 gaps in each, so the count becomes k! × (k+1) = (k+1)!.",
          },
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[3, 2, 1]", "[2, 3, 1]", "[2, 1, 3]", "[3, 1, 2]", "[1, 3, 2]", "[1, 2, 3]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[3,2,1],[2,3,1],[2,1,3],[3,1,2],[1,3,2],[1,2,3]]",
              sub: "6 = 3! permutations · any order accepted",
            },
          ],
        },
      ],
    },
    {
      id: "used-backtracking",
      name: "Backtracking with used[]",
      tagline: "Build one path, marking each index as taken, and undo the choice when you come back.",
      time: "O(n · n!)",
      space: "O(n) for path, used and the recursion",
      pseudocode: [
        "result = []",
        "used = [False] * len(nums)",
        "def backtrack(path):",
        "    if len(path) == len(nums):",
        "        result.append(path[:])",
        "        return",
        "    for i in range(len(nums)):",
        "        if used[i]: continue",
        "        used[i] = True",
        "        path.append(nums[i])",
        "        backtrack(path)",
        "        path.pop()",
        "        used[i] = False",
        "backtrack([])",
        "return result",
      ],
      code: `def permute(nums):
    result = []
    used = [False] * len(nums)
    def backtrack(path):
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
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
          title: "Start: empty path, nothing used",
          body:
            "Backtracking keeps a single growing `path` instead of many partial lists. At each level we try every index that is not used yet, and undo it afterwards.\n\nInitially: no frame but the root, no numbers used.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            { kind: "hash", label: "used", entries: [{ key: "0", value: "False" }, { key: "1", value: "False" }, { key: "2", value: "False" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([])", args: "path = []", state: "active" }] },
          ],
        },
        {
          title: "i = 0 · used[0] is False",
          body:
            "The loop asks `used` about index 0 before doing anything. It reads `False`, so the value 1 is still available for this path.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "hash", label: "used", entries: [{ key: "0", value: "False", state: "active" }, { key: "1", value: "False", state: "muted" }, { key: "2", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Take 1: mark used, push, recurse",
          body:
            "`used[0] = True`, 1 is appended to `path`, and `backtrack` is called again.\n\nThe new frame starts with `path = [1]` and must fill two more positions.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "visited" } },
            { kind: "hash", label: "used", entries: [{ key: "0", value: "True", state: "found" }, { key: "1", value: "False", state: "muted" }, { key: "2", value: "False", state: "muted" }] },
            { kind: "stack", label: "path", items: [{ value: "1" }], topLabel: "top" },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([1])", args: "path = [1]", state: "active" }, { name: "backtrack([])", args: "path = []", state: "waiting" }] },
          ],
        },
        {
          title: "Next level: i = 0 used, i = 1 free",
          body:
            "Inside `backtrack([1])` the loop restarts at i = 0. `used[0]` is `True`, so it is skipped with `continue`.\n\nAt i = 1, `used[1]` is `False` - 2 is available.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "visited", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "hash", label: "used", entries: [{ key: "0", value: "True", state: "muted" }, { key: "1", value: "False", state: "active" }, { key: "2", value: "False", state: "muted" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([1])", args: "path = [1]", state: "active" }, { name: "backtrack([])", args: "path = []", state: "waiting" }] },
          ],
        },
        {
          title: "Take 2 → path [1, 2]",
          body:
            "`used[1] = True`, 2 is pushed, and we recurse again - three frames deep now.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "visited", 1: "visited" } },
            { kind: "hash", label: "used", entries: [{ key: "0", value: "True", state: "found" }, { key: "1", value: "True", state: "found" }, { key: "2", value: "False", state: "muted" }] },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "2" }], topLabel: "top" },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([1, 2])", args: "path = [1, 2]", state: "active" }, { name: "backtrack([1])", args: "path = [1]", state: "waiting" }, { name: "backtrack([])", args: "path = []", state: "waiting" }] },
          ],
        },
        {
          title: "Last level: only index 2 is free",
          body:
            "Inside `backtrack([1, 2])`: i = 0 and i = 1 are used, so the loop scans past both.\n\nOnly i = 2 remains, and `used[2]` is `False`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "hash", label: "used", entries: [{ key: "0", value: "True", state: "muted" }, { key: "1", value: "True", state: "muted" }, { key: "2", value: "False", state: "active" }] },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "2" }], topLabel: "top" },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([1, 2])", args: "path = [1, 2]", state: "active" }, { name: "backtrack([1])", args: "", state: "waiting" }, { name: "backtrack([])", args: "", state: "waiting" }] },
          ],
        },
        {
          title: "Take 3 → the path is full",
          body:
            "`used[2] = True`, 3 is pushed, and the recursive call runs with `path = [1, 2, 3]`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "used", entries: [{ key: "0", value: "True", state: "found" }, { key: "1", value: "True", state: "found" }, { key: "2", value: "True", state: "found" }] },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "2" }, { value: "3" }], topLabel: "top" },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([1, 2, 3])", args: "path = [1, 2, 3]", state: "active" }, { name: "backtrack([1, 2])", args: "", state: "waiting" }, { name: "backtrack([1])", args: "", state: "waiting" }, { name: "backtrack([])", args: "", state: "waiting" }] },
          ],
        },
        {
          title: "Path full → save [1, 2, 3]",
          body:
            "`len(path) == 3 == len(nums)` triggers the base case: copy the path into `result` and return.\n\nThe first permutation is saved.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", values: ["[1, 2, 3]"], states: { 0: "found" } },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([1, 2, 3])", args: "saved, returning", state: "returning" }, { name: "backtrack([1, 2])", args: "", state: "waiting" }, { name: "backtrack([1])", args: "", state: "waiting" }, { name: "backtrack([])", args: "", state: "waiting" }] },
          ],
        },
        {
          title: "Undo: pop 3, free index 2",
          body:
            "After the call returns, `path.pop()` removes 3 and `used[2] = False`. The frame for `[1, 2]` then ends, and one level up the same undo pops 2 and frees index 1.\n\n`path` is `[1]` again - the undo is what lets the next choice happen.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "used", entries: [{ key: "0", value: "True", state: "found" }, { key: "1", value: "False", state: "new" }, { key: "2", value: "False", state: "new" }] },
            { kind: "stack", label: "path", items: [{ value: "1" }], topLabel: "top" },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([1])", args: "path = [1]", state: "active" }, { name: "backtrack([])", args: "", state: "waiting" }] },
          ],
        },
        {
          title: "Second leaf: [1, 3, 2]",
          body:
            "The loop at level 1 moves to i = 2: 3 is taken, and at the next level 2 is the only free index.\n\n`[1, 3, 2]` is copied into `result` by the same base case.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", values: ["[1, 2, 3]", "[1, 3, 2]"], states: { 0: "found", 1: "found" } },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "3" }, { value: "2" }], topLabel: "top" },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([1, 3, 2])", args: "saved, returning", state: "returning" }, { name: "backtrack([1, 3])", args: "", state: "waiting" }, { name: "backtrack([1])", args: "", state: "waiting" }, { name: "backtrack([])", args: "", state: "waiting" }] },
          ],
        },
        {
          title: "Return all 6 permutations",
          body:
            "Popping back to the root, i = 1 starts the prefix `[2]` and i = 2 the prefix `[3]`. Each prefix of one element produces `2! = 2` leaves, so the total is `3 × 2 = 6`.\n\nEach leaf does O(n) copying and there are n! leaves, with at most n frames alive - O(n · n!) time, O(n) extra space.",
          pseudoLine: 15,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "The used array is the memory",
            text: "used[i] tells the next level which values are still available. Undoing it on the way back keeps every branch independent.",
          },
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[1, 2, 3]", "[1, 3, 2]", "[2, 1, 3]", "[2, 3, 1]", "[3, 1, 2]", "[3, 2, 1]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]", sub: "O(n · n!) time · O(n) extra space" },
          ],
        },
      ],
    },
    {
      id: "swap-in-place",
      name: "Swap in place",
      tagline: "Fix position by position: swap a candidate into the slot, recurse, swap it back. No used array needed.",
      time: "O(n · n!)",
      space: "O(n) for the recursion",
      pseudocode: [
        "result = []",
        "def backtrack(start):",
        "    if start == len(nums):",
        "        result.append(nums[:])",
        "        return",
        "    for i in range(start, len(nums)):",
        "        swap nums[start], nums[i]",
        "        backtrack(start + 1)",
        "        swap back nums[start], nums[i]",
        "backtrack(0)",
        "return result",
      ],
      code: `def permute(nums):
    result = []
    def backtrack(start):
        if start == len(nums):
            result.append(nums[:])
            return
        for i in range(start, len(nums)):
            nums[start], nums[i] = nums[i], nums[start]
            backtrack(start + 1)
            nums[start], nums[i] = nums[i], nums[start]
    backtrack(0)
    return result`,
      steps: [
        {
          title: "Position 0 picks from all 3 indexes",
          body:
            "`backtrack(start)` decides which value goes into position `start`. It tries every index `i` from `start` to `n-1`, swapping that value into the slot.\n\nAt the root: `start = 0`, so 1, 2 or 3 can be the first element.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], pointers: [{ name: "start", index: 0 }, { name: "i", index: 0, tone: "mint" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack(0)", args: "start = 0", state: "active" }] },
          ],
        },
        {
          title: "i = 0 · swap 1 ↔ 1",
          body:
            "First candidate: i = 0. Compute the swap: positions 0 and 0 both hold 1, so the array stays `[1, 2, 3]`.\n\nThen recurse with `start = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "active" }, pointers: [{ name: "start", index: 0 }, { name: "i", index: 0, tone: "mint" }] },
            { kind: "vars", items: [{ name: "swap", value: "nums[0] ↔ nums[0]" }, { name: "after", value: "[1, 2, 3]" }] },
          ],
        },
        {
          title: "Recurse: start = 1",
          body:
            "The next frame decides position 1 from indexes 1 and 2. First i = 1: swap 2 with itself - still `[1, 2, 3]`.\n\nTwo frames alive.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "visited", 1: "active" }, pointers: [{ name: "start", index: 1 }, { name: "i", index: 1, tone: "mint" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack(1)", args: "start = 1", state: "active" }, { name: "backtrack(0)", args: "start = 0", state: "waiting" }] },
          ],
        },
        {
          title: "start = 2 · swap 3 ↔ 3",
          body:
            "One level deeper, `start = 2` and i = 2: swap 3 with itself. The array is untouched again, and the next call gets `start = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "start", index: 2 }, { name: "i", index: 2, tone: "mint" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack(2)", args: "start = 2", state: "active" }, { name: "backtrack(1)", args: "", state: "waiting" }, { name: "backtrack(0)", args: "", state: "waiting" }] },
          ],
        },
        {
          title: "start = 3 → save [1, 2, 3]",
          body:
            "`start == len(nums)`: every position is fixed, so the array itself is a complete permutation - copy it into `result`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "result", values: ["[1, 2, 3]"], states: { 0: "found" } },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack(3)", args: "saved, returning", state: "returning" }, { name: "backtrack(2)", args: "", state: "waiting" }, { name: "backtrack(1)", args: "", state: "waiting" }, { name: "backtrack(0)", args: "", state: "waiting" }] },
          ],
        },
        {
          title: "Undo: swap back",
          body:
            "Returning from the leaf, each frame swaps its last change back. `nums` is `[1, 2, 3]` again and the loop at `start = 1` advances to i = 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "visited", 1: "visited" }, pointers: [{ name: "start", index: 1 }, { name: "i", index: 1, tone: "mint" }] },
            { kind: "vars", items: [{ name: "nums", value: "restored [1, 2, 3]" }] },
          ],
        },
        {
          title: "i = 2 · swap 2 ↔ 3",
          body:
            "At `start = 1` the next candidate is i = 2. Compute: position 1 holds 2, position 2 holds 3 → after the swap `[1, 3, 2]`.\n\nDescending with `start = 2` saves `[1, 3, 2]` as the second permutation.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 2], states: { 0: "visited", 1: "compare", 2: "compare" }, pointers: [{ name: "start", index: 1 }, { name: "i", index: 2, tone: "mint" }], connectors: [{ from: 1, to: 2, label: "2 ↔ 3", tone: "amber" }] },
            { kind: "vars", items: [{ name: "swap", value: "nums[1] ↔ nums[2]" }, { name: "after", value: "[1, 3, 2]" }] },
            { kind: "array", label: "result", values: ["[1, 2, 3]", "[1, 3, 2]"], states: { 1: "found" } },
          ],
        },
        {
          title: "Back at root: i = 1 · swap 1 ↔ 2",
          body:
            "Everything unwinds to `[1, 2, 3]`, then the root loop moves to i = 1: swap positions 0 and 1 → `[2, 1, 3]`.\n\nDescending fixes the last two positions and saves `[2, 1, 3]` and `[2, 3, 1]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [2, 1, 3], states: { 0: "compare", 1: "compare" }, pointers: [{ name: "start", index: 0 }, { name: "i", index: 1, tone: "mint" }], connectors: [{ from: 0, to: 1, label: "1 ↔ 2", tone: "amber" }] },
            { kind: "vars", items: [{ name: "swap", value: "nums[0] ↔ nums[1]" }, { name: "after", value: "[2, 1, 3]" }] },
            { kind: "array", label: "result", values: ["[1, 2, 3]", "[1, 3, 2]", "[2, 1, 3]", "[2, 3, 1]"], states: { 2: "found", 3: "found" } },
          ],
        },
        {
          title: "i = 2 · swap 1 ↔ 3",
          body:
            "Undo once more, then i = 2: swap positions 0 and 2 → `[3, 2, 1]`. The last two leaves are `[3, 2, 1]` and `[3, 1, 2]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [3, 2, 1], states: { 0: "compare", 2: "compare" }, pointers: [{ name: "start", index: 0 }, { name: "i", index: 2, tone: "mint" }], connectors: [{ from: 0, to: 2, label: "1 ↔ 3", tone: "amber" }] },
            { kind: "vars", items: [{ name: "swap", value: "nums[0] ↔ nums[2]" }, { name: "after", value: "[3, 2, 1]" }] },
            { kind: "array", label: "result", values: ["[1, 2, 3]", "[1, 3, 2]", "[2, 1, 3]", "[2, 3, 1]", "[3, 2, 1]", "[3, 1, 2]"], states: { 4: "found", 5: "found" } },
          ],
        },
        {
          title: "Return all 6 permutations",
          body:
            "Every index visited every position exactly once, so the array walk enumerates all `n!` orderings. No auxiliary array is needed - the permutation is built in place.\n\nDepth is n and each leaf copies n values: O(n · n!) time, O(n) extra space.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[1, 2, 3]", "[1, 3, 2]", "[2, 1, 3]", "[2, 3, 1]", "[3, 2, 1]", "[3, 1, 2]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,2,1],[3,1,2]]", sub: "in place · no used array" },
          ],
        },
      ],
    },
  ],
};
