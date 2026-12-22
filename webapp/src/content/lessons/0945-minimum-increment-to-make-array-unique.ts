import type { Lesson } from "../../lib/types";

export const minimumIncrementToMakeArrayUnique: Lesson = {
  question: 945,
  statement:
    "You are given an integer array `nums`. In one move you can pick any index `i` and increment `nums[i]` by 1. Return the minimum number of moves needed to make every value in the array unique.",
  example: {
    input: "nums = [1, 2, 2]",
    output: "1",
    explanation: "Increment the second 2 once to get [1, 2, 3] - every value is unique.",
  },
  tags: ["Array", "Greedy", "Sorting", "Union Find"],
  approaches: [
    {
      id: "simulate-set",
      name: "Simulate with a set",
      tagline: "Remember every used value and bump each collision upward one step at a time.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "used = set()",
        "moves = 0",
        "for x in nums:",
        "    while x in used:",
        "        x += 1",
        "        moves += 1",
        "    used.add(x)",
        "return moves",
      ],
      code: `def min_increment_for_unique(nums):
    used = set()
    moves = 0
    for x in nums:
        while x in used:
            x += 1
            moves += 1
        used.add(x)
    return moves`,
      steps: [
        {
          title: "Track what is already used",
          body:
            "A value is allowed only once. Read `nums` left to right and keep a set of the values already placed; every collision has to be pushed up.\n\n`moves` counts the total increments.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2] },
            { kind: "hash", label: "used", entries: [], emptyHint: "nothing placed yet" },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "x = 1: not used → add",
          body: "The set is empty, so `1 in used` is False: no bump, just `used.add(1)`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "active" }, pointers: [{ name: "x", index: 0 }] },
            { kind: "hash", label: "used", entries: [{ key: "1", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "x = 2: not used → add",
          body: "`2 in used` is False as well - `used` becomes `{1, 2}` and `moves` is still 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "found", 1: "active" }, pointers: [{ name: "x", index: 1 }] },
            { kind: "hash", label: "used", entries: [{ key: "1", value: "✓" }, { key: "2", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "x = 2 again: 2 is taken",
          body:
            "The third element is 2, and `2 in used` is now True. The `while` loop will keep bumping `x` until it lands on a free value.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "found", 1: "found", 2: "active" }, pointers: [{ name: "x", index: 2 }] },
            { kind: "hash", label: "used", entries: [{ key: "1", value: "✓" }, { key: "2", value: "✓", state: "found" }] },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "Bump: 2 + 1 = 3",
          body: "One increment: `x` becomes 3 and `moves` becomes 1. Then the loop checks `3 in used` again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3", state: "active" },
                { name: "moves", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "3 is free",
          body: "`3 in used` is False, so the while loop exits - the bumped value found an empty slot.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "used", entries: [{ key: "1", value: "✓" }, { key: "2", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "3 in used?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "used = {1, 2, 3}",
          body: "Add the bumped value. Every value in the array is now distinct.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "final values", values: [1, 2, 3], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "hash", label: "used", entries: [{ key: "1", value: "✓" }, { key: "2", value: "✓" }, { key: "3", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Return 1",
          body: "The loop is done, so `moves` is returned.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "On [1, 1, 1, 1] the bumps chain: 0 + 1 + 2 + 3 = 6 moves, and with n copies of one value it is O(n²). Sorting or union-find fixes that.",
          },
          visual: [{ kind: "answer", label: "return", value: "1", sub: "one bump: 2 became 3" }],
        },
      ],
    },
    {
      id: "sort-carry",
      name: "Sort + carry",
      tagline: "Sort, then push each value to at least one past its predecessor - counting the whole jump at once.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "moves = 0",
        "for i in range(1, len(nums)):",
        "    if nums[i] <= nums[i-1]:",
        "        gap = nums[i-1] - nums[i] + 1",
        "        moves += gap",
        "        nums[i] = nums[i-1] + 1",
        "return moves",
      ],
      code: `def min_increment_for_unique(nums):
    nums.sort()
    moves = 0
    for i in range(1, len(nums)):
        if nums[i] <= nums[i - 1]:
            moves += nums[i - 1] - nums[i] + 1
            nums[i] = nums[i - 1] + 1
    return moves`,
      steps: [
        {
          title: "Sort first",
          body:
            "After sorting, an element only has to worry about its **left neighbour**: if every value is strictly greater than the one before it, all values are unique.\n\n`[1, 2, 2]` is already sorted.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 2, 2] },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 2 vs 1",
          body:
            "Compare the current value with its predecessor. `2 <= 1` is False, so this pair is already strictly increasing and nothing changes.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "<=", right: "1", result: "False", verdictText: "already bigger → keep" },
          ],
        },
        {
          title: "i = 2: 2 vs 2",
          body: "Now `2 <= 2` is True - the second 2 collides with the first one and must be raised.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2],
              states: { 1: "found", 2: "active" },
              pointers: [
                { name: "i-1", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "<=", right: "2", result: "True", verdictText: "collision → must raise" },
          ],
        },
        {
          title: "Gap: 2 − 2 + 1 = 1",
          body:
            "To clear the predecessor, the value must end up at least `nums[i-1] + 1 = 3`. The jump needed is `nums[i-1] - nums[i] + 1`.\n\nCompute it in two pieces: `2 - 2 = 0`, then `0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "nums[i-1] − nums[i]", left: "2", op: "−", right: "2", result: "0" },
            { kind: "calc", label: "gap", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "moves += 1 → moves = 1",
          body:
            "Add the whole gap at once. Instead of bumping one by one, we know the jump costs exactly `gap` moves - that is the carry trick.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "gap", value: "1" },
                { name: "moves", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "nums[2] = 2 + 1 = 3",
          body: "Raise the cell so it clears its predecessor. The array becomes `[1, 2, 3]`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 2: "active" } },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Return 1",
          body:
            "The loop ends and `moves = 1` is returned, with `[1, 2, 3]` all distinct. Each element is touched once after the sort, so the total is O(n log n).",
          pseudoLine: 8,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why the jump is safe",
            text: "After sorting, nums[i] must exceed nums[i-1]. Raising it to exactly nums[i-1] + 1 is both necessary and sufficient, and any larger value would only cost more moves.",
          },
          visual: [{ kind: "answer", label: "return", value: "1", sub: "nums = [1, 2, 3]" }],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-find next free slot",
      tagline: "Every claimed value points at the next candidate; path compression keeps the search near constant.",
      time: "O(n α(n))",
      space: "O(n)",
      pseudocode: [
        "parent = {}                      # value -> next candidate",
        "find(x) = smallest free value ≥ x  (with path compression)",
        "moves = 0",
        "for x in nums:",
        "    slot = find(x)",
        "    moves += slot - x",
        "    parent[slot] = find(slot + 1)  # slot is now taken",
        "return moves",
      ],
      code: `def min_increment_for_unique(nums):
    parent = {}
    def find(x):
        parent.setdefault(x, x)
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    moves = 0
    for x in nums:
        slot = find(x)
        moves += slot - x
        parent[slot] = find(slot + 1)
    return moves`,
      steps: [
        {
          title: "Every value points at a candidate",
          body:
            "`parent` maps a value to the next candidate slot at or above it. Claiming a slot links it to the next one, and path compression flattens the chain.\n\n`moves` accumulates how far each value had to travel.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "parent", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "x = 1: find(1) → 1",
          body: "No entry for 1 yet, so `find` creates `parent[1] = 1` - a value pointing at itself is free.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "active" }, pointers: [{ name: "x", index: 0 }] },
            { kind: "hash", label: "parent", entries: [{ key: "1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Claim 1 → parent[1] = 2",
          body: "Slot 1 is taken, so link it to `find(2) = 2` (2 is created pointing at itself). `moves += 1 - 1 = 0`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "2", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "x = 2: find(2) → 2",
          body: "2 points at itself, so the second value takes slot 2 for free.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "found", 1: "active" }, pointers: [{ name: "x", index: 1 }] },
            { kind: "hash", label: "parent", entries: [{ key: "1", value: "2" }, { key: "2", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Claim 2 → parent[2] = 3",
          body: "Link slot 2 to the next free candidate, `find(3) = 3`. Still no moves.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "3", state: "active" },
                { key: "3", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "x = 2 again: find chases 2 → 3",
          body:
            "`parent[2] = 3` and `parent[3] = 3`, so `find(2)` follows the chain 2 → 3 and returns 3. Path compression makes every node on the way point at that result - here `parent[2]` is already 3, but with many duplicates the chains grow long and get flattened.\n\nThis is the whole trick: one lookup finds the next free slot.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2], states: { 0: "found", 1: "found", 2: "active" }, pointers: [{ name: "x", index: 2 }] },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "3", state: "active" },
                { key: "3", value: "3" },
              ],
            },
            { kind: "vars", items: [{ name: "find(2)", value: "3", state: "found" }] },
          ],
        },
        {
          title: "moves += 3 − 2 = 1",
          body: "The value 2 had to travel to slot 3, so add the distance `3 - 2 = 1` to `moves`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "moves", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Claim 3 → parent[3] = 4",
          body: "Finally slot 3 is marked taken by linking it to `find(4) = 4`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "3" },
                { key: "3", value: "4", state: "active" },
                { key: "4", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "No sorting, and no dependence on how large the values are - each find is almost O(1) after compression, so the total is O(n α(n)).",
          pseudoLine: 8,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "When this wins",
            text: "The sorted scan is O(n log n); union-find stays near O(n) and never touches a value that is not in the array, so large values cost nothing extra.",
          },
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n α(n)) time · O(n) space" }],
        },
      ],
    },
  ],
};
