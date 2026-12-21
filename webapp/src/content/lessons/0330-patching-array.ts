import type { Lesson } from "../../lib/types";

export const patchingArray: Lesson = {
  question: 330,
  statement:
    "Given a sorted integer array `nums` and an integer `n`, add the minimum number of elements to the array so that every number in `[1, n]` can be formed as the sum of some elements of the array. Each element may be used at most once. Return the minimum number of patches.",
  example: {
    input: "nums = [1,3], n = 6",
    output: "1",
    explanation: "Patch in 2: [1,2,3] can build every value 1..6 (1, 2, 3, 1+3=4, 2+3=5, 1+2+3=6).",
  },
  tags: ["Array", "Greedy", "Sorting"],
  approaches: [
    {
      id: "reachable-sums",
      name: "Reachable sums",
      tagline: "Keep every buildable sum in a set, and patch the smallest value that is missing.",
      time: "O((s + log n) · n)",
      space: "O(n)",
      pseudocode: [
        "covered = {0}                # every sum we can build",
        "for x in nums:",
        "    covered = covered | {c + x for c in covered}",
        "patches = 0",
        "while some value in 1..n is missing:",
        "    missing = smallest missing value",
        "    covered = covered | {c + missing for c in covered}",
        "    patches += 1",
        "return patches",
      ],
      code: `def min_patches(nums, n):
    covered = {0}
    for x in nums:
        covered = covered | {c + x for c in covered}
    patches = 0
    while not all(v in covered for v in range(1, n + 1)):
        missing = next(v for v in range(1, n + 1) if v not in covered)
        covered = covered | {c + missing for c in covered}
        patches += 1
    return patches`,
      steps: [
        {
          title: "Start with the empty sum",
          body:
            "With no elements we can only build the sum 0, so `covered = {0}`. The goal is for every value 1..6 to end up in this set.\n\nUsing a number and patching a number do the same thing: add it to every sum already in the set.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "warn",
            title: "Only for small n",
            text: "The set can hold up to n + 1 sums, so this literal simulation is fine for teaching but hopeless for n = 2^31 - 1. The greedy approaches after this fix that.",
          },
          visual: [
            { kind: "array", label: "nums", values: [1, 3] },
            { kind: "hash", label: "covered sums", entries: [{ key: "0", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "patches", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Use 1: 0 + 1 = 1",
          body:
            "For each sum `c` in `covered` we can now also build `c + 1`. The set was `{0}`, so it gains exactly `{1}`: `covered = {0, 1}`.\n\nEvery value up to 1 is buildable - the contiguous run is [1..1].",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "x", index: 0 }], states: { 0: "active" } },
            {
              kind: "hash",
              label: "covered sums",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Use 3: new sums 3 and 4",
          body:
            "Add 3 to each sum: `0 + 3 = 3` and `1 + 3 = 4`, so `covered = {0, 1, 3, 4}`.\n\nLook at the run from 1: 1 is there, but 2 is not - and no combination of 1 and 3 can ever make 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "x", index: 1 }], states: { 0: "visited", 1: "active" } },
            {
              kind: "hash",
              label: "covered sums",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "3", value: "✓", state: "new" },
                { key: "4", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "Scan 1..6 for the first hole",
          body:
            "Walk the target range in order: 1 is covered, 2 is missing - so `missing = 2`. Patching anything bigger would still leave 2 unbuildable, so 2 is the only useful patch.\n\nWe compute the hole first; the patch happens next.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "targets",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["", "", "", "", "", ""],
              states: { 0: "found", 1: "compare", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              caption: "1 is covered · 2 is the first hole",
            },
            { kind: "vars", items: [{ name: "missing", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Patch 2: shift every sum by 2",
          body:
            "A patched 2 can be added to every sum we already had: `{0,1,3,4} + 2 = {2,3,5,6}`. Union with the old set gives `{0,1,2,3,4,5,6}`.\n\n`patches` becomes 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "covered sums",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓" },
                { key: "5", value: "✓", state: "new" },
                { key: "6", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "patches", value: "1", state: "found" }] },
          ],
        },
        {
          title: "1..6 all covered → return 1",
          body:
            "The while condition finds no missing value, so the loop ends and we return `patches = 1`.\n\nOne patch (the value 2) was enough.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "targets",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["", "", "", "", "", ""],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "patch 2 → [1,2,3]" },
          ],
        },
      ],
    },
    {
      id: "covered-prefix",
      name: "Grow the covered prefix",
      tagline: "Keep reach = the largest r with 1..r all buildable, and patch reach + 1 whenever the next number is too big.",
      time: "O(s + log n)",
      space: "O(1)",
      pseudocode: [
        "reach, patches = 0, 0        # [1..reach] all buildable",
        "for x in nums:",
        "    if x > n: break         # can never help",
        "    while x > reach + 1:     # hole at reach + 1",
        "        reach += reach + 1  # patch reach + 1",
        "        patches += 1",
        "    reach += x",
        "while reach < n:",
        "    reach += reach + 1",
        "    patches += 1",
        "return patches",
      ],
      code: `def min_patches(nums, n):
    reach = patches = 0
    for x in nums:
        if x > n:
            break
        while x > reach + 1:
            reach += reach + 1
            patches += 1
        reach += x
    while reach < n:
        reach += reach + 1
        patches += 1
    return patches`,
      steps: [
        {
          title: "reach = 0: nothing covered",
          body:
            "`reach` is a promise: every value in [1..reach] is buildable. Initially `reach = 0`, so the promise is empty.\n\nFor each number we ask one question: does it start at or before `reach + 1`? A number bigger than `n` can never help, so the loop breaks on it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 3] },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "0" },
                { name: "patches", value: "0" },
                { name: "n", value: "6" },
              ],
            },
          ],
        },
        {
          title: "x = 1: reach + 1 = 1 → usable",
          body:
            "Compute the first value we cannot build yet: `reach + 1 = 0 + 1 = 1`. The next number is `x = 1`, and `1 ≤ 1`, so there is no hole - 1 slots right in.\n\nIf `x` were larger than 1, the value 1 would be a hole and we would have to patch it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "x", index: 0 }], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "0" },
                { name: "x", value: "1" },
                { name: "patches", value: "0" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "x = 1 ≤ 1 → no hole" },
          ],
        },
        {
          title: "Use 1: reach 0 → 1",
          body:
            "Using `x` extends the promise: [1..0] together with 1 covers [1..1], so `reach = 0 + 1 = 1`.\n\nEach usable number is folded in exactly once.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "x", index: 0 }], states: { 0: "visited" } },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "1", state: "found" },
                { name: "patches", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 3: reach + 1 = 2 → hole",
          body:
            "Now `reach + 1 = 1 + 1 = 2`, but `x = 3 > 2`. Nothing in the array can build 2, so before touching 3 we must patch 2 in.\n\nPatching 2 is also optimal: it covers [1..1] + 2 = [1..3].",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "x", index: 1 }], states: { 0: "visited", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "1" },
                { name: "x", value: "3" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "too-small", verdictText: "3 > 2 → 2 is missing" },
          ],
        },
        {
          title: "Patch 2: reach 1 → 3",
          body:
            "Adding `reach + 1 = 2` extends the promise to `reach + (reach + 1) = 1 + 2 = 3`. `patches` becomes 1.\n\nNow the number 3 is immediately usable.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "x", index: 1 }], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "patched 2 → covers 1..3" },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "3", state: "found" },
                { name: "patches", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 3: reach + 1 = 4 → no hole",
          body:
            "After the patch, `reach = 3`, so `reach + 1 = 3 + 1 = 4`. The next number is `x = 3`, and `3 ≤ 4` - the while loop does not fire and 3 can extend the range.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "x", index: 1 }], states: { 0: "visited", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "3" },
                { name: "x", value: "3" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "x = 3 ≤ 4 → usable" },
          ],
        },
        {
          title: "Use 3: reach 3 → 6",
          body:
            "Using 3 gives `reach = 3 + 3 = 6` - the whole target range [1..6] is covered.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "x", index: 1 }], states: { 0: "visited", 1: "visited" } },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "reach + x = 6 ≥ n" },
            { kind: "vars", items: [{ name: "reach", value: "6", state: "found" }] },
          ],
        },
        {
          title: "reach = 6 ≥ n = 6 → return 1",
          body:
            "The second while sees `reach = 6`, already ≥ `n = 6`, so it never runs. Return `patches = 1`.\n\nThe greedy only ever patched the first hole - and one patch was enough.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(s + log n) time · O(1) space" }],
        },
      ],
    },
    {
      id: "miss-early-exit",
      name: "Miss with early exit",
      tagline: "Track miss = the smallest unbuildable value, patch it only when the next number cannot help, and stop once miss passes n.",
      time: "O(s + log n)",
      space: "O(1)",
      pseudocode: [
        "miss, patches, i = 1, 0, 0    # miss = smallest uncovered",
        "while miss <= n:",
        "    if i < len(nums) and nums[i] <= miss:",
        "        miss += nums[i]",
        "        i += 1",
        "    else:",
        "        miss += miss           # patch miss itself",
        "        patches += 1",
        "return patches",
      ],
      code: `def min_patches(nums, n):
    miss = 1
    patches = 0
    i = 0
    while miss <= n:
        if i < len(nums) and nums[i] <= miss:
            miss += nums[i]
            i += 1
        else:
            miss += miss
            patches += 1
    return patches`,
      steps: [
        {
          title: "miss = 1: the first gap",
          body:
            "`miss` is the smallest value we cannot build yet - everything in [1..miss-1] is already covered. Initially that interval is empty, so `miss = 1`.\n\nThe loop only runs while `miss ≤ n`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 3] },
            {
              kind: "vars",
              items: [
                { name: "miss", value: "1" },
                { name: "i", value: "0" },
                { name: "patches", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare nums[0] = 1 with miss = 1",
          body:
            "The `if` asks two things: is there a number left, and is it ≤ `miss`? Here `nums[0] = 1` and `miss = 1`.\n\nSince 1 ≤ 1, this number can be used.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "i", index: 0 }], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "1" },
                { name: "miss", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Use it: miss = 1 + 1 = 2",
          body:
            "Adding 1 to the covered prefix [1..0] covers [1..1], so the next gap is `miss = 2`.\n\n`i` advances to the next number.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "i", index: 1 }], states: { 0: "visited" } },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "miss", value: "2", state: "found" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compare nums[1] = 3 with miss = 2",
          body:
            "Now `3 > 2`. The value 2 cannot be built at all, so 3 - and anything larger - cannot help yet. The hole at 2 has to be filled first.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "i", index: 1 }], states: { 0: "visited", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "3" },
                { name: "miss", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Patch miss: 2 + 2 = 4, patches = 1",
          body:
            "This is the `else` branch: no number is usable, so patch in exactly `miss`. The prefix [1..1] plus 2 covers [1..3], and `miss` becomes 4.\n\n`patches` becomes 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "i", index: 1 }], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "2 was missing → patch it" },
            {
              kind: "vars",
              items: [
                { name: "miss", value: "4", state: "found" },
                { name: "patches", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Compare nums[1] = 3 with miss = 4",
          body:
            "3 ≤ 4 now: the value 3 already lies inside the covered range [1..3], so using it can extend the range further.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "i", index: 1 }], states: { 0: "visited", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "3" },
                { name: "miss", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Use it: miss = 4 + 3 = 7",
          body:
            "Covered [1..3] plus 3 covers [1..6], so `miss` jumps to 7. `i` becomes 2 - the array is exhausted.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 3], pointers: [{ name: "i", index: 1 }], states: { 0: "visited", 1: "visited" } },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "miss", value: "7", state: "found" },
                { name: "i", value: "2" },
              ],
            },
          ],
        },
        {
          title: "miss = 7 > n = 6 → return 1",
          body:
            "The while condition fails: `miss = 7` is past `n = 6`, so every value 1..6 is buildable. Return `patches = 1`.\n\nOnly the value that was actually needed got patched, and the loop stopped the moment the target range was covered.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(s + log n) time · O(1) space" }],
        },
      ],
    },
  ],
};
