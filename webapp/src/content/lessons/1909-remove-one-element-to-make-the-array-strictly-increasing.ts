import type { Lesson } from "../../lib/types";

export const removeOneElementToMakeArrayStrictlyIncreasing: Lesson = {
  question: 1909,
  statement:
    "Given a 0-indexed integer array `nums`, return `true` if `nums` can be made strictly increasing by removing exactly one element, and `false` otherwise. An array is strictly increasing when every element is strictly greater than the one before it.",
  example: {
    input: "nums = [1,2,10,5,7]",
    output: "true",
    explanation: "Remove 10 at index 2 and [1,2,5,7] is strictly increasing.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "try-every-removal",
      name: "Try every removal",
      tagline: "Remove each index in turn and check what is left. Slow, but impossible to get wrong.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "for skip in range(n):",
        "    rest = nums without nums[skip]",
        "    ok = True",
        "    for j in range(1, len(rest)):",
        "        if rest[j] <= rest[j-1]:",
        "            ok = False",
        "            break",
        "    if ok:",
        "        return True",
        "return False",
      ],
      code: `def can_be_increasing(nums):
    n = len(nums)
    for skip in range(n):
        rest = nums[:skip] + nums[skip + 1:]
        ok = True
        for j in range(1, len(rest)):
            if rest[j] <= rest[j - 1]:
                ok = False
                break
        if ok:
            return True
    return False`,
      steps: [
        {
          title: "skip = 0 · drop 1",
          body:
            "The most literal idea: remove each element in turn and check whether the rest is strictly increasing.\n\nFirst candidate: remove `nums[0]`, leaving `rest = [2, 10, 5, 7]`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 0: "out" },
              caption: "index 0 removed",
            },
            { kind: "array", label: "rest", values: [2, 10, 5, 7] },
            { kind: "vars", items: [{ name: "skip", value: "0" }] },
          ],
        },
        {
          title: "2 < 10 → keep scanning",
          body:
            "Check neighbours in `rest`: `2 < 10` passes, so `j` advances.\n\nOnly a failing pair can reject the candidate.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rest",
              values: [2, 10, 5, 7],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "2", op: "<", right: "10", result: "True" },
          ],
        },
        {
          title: "10 < 5? No → break",
          body:
            "The next pair drops: `10 < 5` is false. `ok` becomes `False` and the inner loop breaks.\n\nRemoving index 0 is rejected.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rest",
              values: [2, 10, 5, 7],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "10", op: "<", right: "5", result: "False" },
          ],
        },
        {
          title: "skip = 1 · drop 2",
          body:
            "Next candidate: remove index 1, so `rest = [1, 10, 5, 7]`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 1: "out" },
              caption: "index 1 removed",
            },
            { kind: "array", label: "rest", values: [1, 10, 5, 7] },
            { kind: "vars", items: [{ name: "skip", value: "1" }] },
          ],
        },
        {
          title: "10 < 5 fails again",
          body:
            "`1 < 10` passes, but the pair `10` / `5` is still a drop: `10 < 5` is false.\n\nThis candidate is rejected too.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rest",
              values: [1, 10, 5, 7],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "10", op: "<", right: "5", result: "False" },
          ],
        },
        {
          title: "skip = 2 · drop 10",
          body:
            "Third candidate: remove index 2, the troublesome `10`. Now `rest = [1, 2, 5, 7]` - it already looks sorted.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 2: "out" },
              caption: "index 2 removed",
            },
            { kind: "array", label: "rest", values: [1, 2, 5, 7] },
            { kind: "vars", items: [{ name: "skip", value: "2" }] },
          ],
        },
        {
          title: "2 < 5 → still fine",
          body:
            "Scan the pairs: `1 < 2` passed, and now `2 < 5` passes as well.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rest",
              values: [1, 2, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True" },
          ],
        },
        {
          title: "5 < 7 → all pairs pass",
          body:
            "The final pair `5 < 7` also holds, so `ok` is still `True` when the inner loop ends.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rest",
              values: [1, 2, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", left: "5", op: "<", right: "7", result: "True" },
          ],
        },
        {
          title: "ok → return True",
          body:
            "One removal (index 2) produced a strictly increasing array, so the answer is `true`.\n\nThe brute force may try every index, which is why it costs O(n²) in the worst case.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 2: "out", 0: "found", 1: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "True",
              sub: "skip = 2 → [1, 2, 5, 7]",
            },
          ],
        },
      ],
    },
    {
      id: "one-pass-deleted-flag",
      name: "One pass with a deleted flag",
      tagline: "Walk once, remember whether the single deletion is already spent, and repair the first descent.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "deleted = False",
        "for i in range(1, n):",
        "    if nums[i] > nums[i-1]:",
        "        continue",
        "    if deleted:",
        "        return False",
        "    deleted = True",
        "    if i >= 2 and nums[i-2] > nums[i]:",
        "        nums[i] = nums[i-1]",
        "return True",
      ],
      code: `def can_be_increasing(nums):
    deleted = False
    for i in range(1, len(nums)):
        if nums[i] > nums[i - 1]:
            continue
        if deleted:
            return False
        deleted = True
        if i >= 2 and nums[i - 2] > nums[i]:
            nums[i] = nums[i - 1]
    return True`,
      steps: [
        {
          title: "No deletion used yet",
          body:
            "`deleted` remembers whether we have already ignored one bad element. It starts `False`.\n\nThen we walk `i` from 1 upward, always comparing with the left neighbour.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "deleted", value: "False" }] },
          ],
        },
        {
          title: "i = 1 · 2 > 1 → continue",
          body:
            "The pair `nums[0] = 1`, `nums[1] = 2` is increasing, so nothing needs deleting and `i` moves on.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True" },
          ],
        },
        {
          title: "i = 2 · 10 > 2 → continue",
          body:
            "Same story: `10 > 2`, the prefix stays sorted.\n\n`deleted` is still `False`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "10", op: ">", right: "2", result: "True" },
          ],
        },
        {
          title: "i = 3 · 5 > 10? No",
          body:
            "Now the left neighbour is bigger: `5 > 10` is false. This is a descent - the first break in the array.\n\nThe `if` does **not** fire, so we fall through to the deletion logic.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "5", op: ">", right: "10", result: "False" },
          ],
        },
        {
          title: "First break → deleted = True",
          body:
            "`deleted` was `False`, so this is the one element we may drop: set it to `True` and keep going.\n\nIf a second descent ever appears while `deleted` is `True`, we return `False` immediately.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "deleted", value: "True", state: "active" }] },
          ],
        },
        {
          title: "Delete 10 or 5? Check 2 > 5",
          body:
            "One of the two descent neighbours must go. Compare the element *before* the pair with the right side: `nums[i-2] = 2` versus `nums[i] = 5`.\n\n`2 > 5` is false, so removing `10` (the left neighbour) leaves a valid order - we keep `5` and move on.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 1: "compare", 2: "active", 3: "compare" },
              pointers: [{ name: "i-2", index: 1 }, { name: "i", index: 3 }],
              connectors: [{ from: 1, to: 3, label: "2 vs 5", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: ">", right: "5", result: "False" },
          ],
        },
        {
          title: "i = 4 · 7 > 5 → continue",
          body:
            "The last pair is increasing again, so the loop finishes.\n\nOnly one descent was ever seen, and it was repaired.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 2: "out", 3: "visited", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "7", op: ">", right: "5", result: "True" },
          ],
        },
        {
          title: "Return True",
          body:
            "Every adjacent pair ended up increasing after at most one deletion, so the answer is `true`.\n\nFor contrast, `[2,3,1,2]` hits a descent at `i = 2` (`1 < 3`). Copying gives `[2,3,3,2]`, and at `i = 3` we see `2 < 3` with `deleted` already used → `False`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 2: "out", 0: "found", 1: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "True",
              sub: "one descent, one deletion",
            },
          ],
        },
      ],
    },
    {
      id: "drop-one-check",
      name: "Drop-one check",
      tagline: "Find the first descent once, then test only the two elements that could possibly fix it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i = 0",
        "while i+1 < n and nums[i] < nums[i+1]:",
        "    i += 1",
        "if i+1 == n:",
        "    return True",
        "# one removal must fix the break at i / i+1",
        "for skip in (i, i+1):",
        "    prev, good = None, True",
        "    for j in range(n):",
        "        if j == skip: continue",
        "        if prev is not None and nums[j] <= prev:",
        "            good = False",
        "            break",
        "        prev = nums[j]",
        "    if good:",
        "        return True",
        "return False",
      ],
      code: `def can_be_increasing(nums):
    n = len(nums)
    i = 0
    while i + 1 < n and nums[i] < nums[i + 1]:
        i += 1
    if i + 1 == n:
        return True
    for skip in (i, i + 1):
        prev, good = None, True
        for j in range(n):
            if j == skip:
                continue
            if prev is not None and nums[j] <= prev:
                good = False
                break
            prev = nums[j]
        if good:
            return True
    return False`,
      steps: [
        {
          title: "i starts at 0",
          body:
            "First find where the array stops increasing. `i` will be the last index of the still-increasing prefix.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "1 < 2 → advance i",
          body:
            "`nums[0] < nums[1]` holds, so the prefix is fine up to index 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "2 < 10 → advance i",
          body:
            "The next pair also increases, so `i` moves to 2.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "<", right: "10", result: "True" },
          ],
        },
        {
          title: "10 < 5? No → stop",
          body:
            "The while condition fails here, so `i = 2` marks the first descent: `nums[2] = 10` is followed by `5`.\n\nEverything before index 2 is already strictly increasing.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "10", op: "<", right: "5", result: "False" },
          ],
        },
        {
          title: "Only two removals can help",
          body:
            "Because the prefix is sorted, a single removal must fix this exact break - so it has to be `10` (index 2) or `5` (index 3). Any other removal leaves the break in place.\n\nWe test the two candidates with the same scanning helper.",
          pseudoLine: 8,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why only two candidates",
            text: "For [2,3,1,2] the descent is at i = 1: dropping 3 gives [2,1,2] (fails), dropping 1 gives [2,3,2] (fails) → false.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active", 4: "muted" },
              pointers: [
                { name: "drop 10?", index: 2 },
                { name: "drop 5?", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "skip = 2 · check 2 < 5",
          body:
            "Ignore index 2 (crossed out). Scan the rest with `prev`: first `1`, then `2`. Now the current value is `5` and `2 < 5` holds.\n\nSo far the sequence without 10 is `1, 2, 5` - increasing.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "compare" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True" },
          ],
        },
        {
          title: "5 < 7 → candidate works",
          body:
            "Last pair: `5 < 7`. No violation was found while skipping index 2, so `good` stayed `True`.\n\nThe helper returns `True` and `or` short-circuits: we never even test removing 5.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "visited", 4: "compare" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "calc", left: "5", op: "<", right: "7", result: "True" },
          ],
        },
        {
          title: "Return True",
          body:
            "The check `ok_without(nums, 2)` succeeded, so the array can be fixed by removing exactly one element.\n\nContrast `[2,3,1,2]`: descent at `i = 1`; dropping 3 gives `[2,1,2]` (fails) and dropping 1 gives `[2,3,2]` (fails) → `false`.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 10, 5, 7],
              states: { 2: "out", 0: "found", 1: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "True",
              sub: "remove 10 → [1, 2, 5, 7]",
            },
          ],
        },
      ],
    },
  ],
};
