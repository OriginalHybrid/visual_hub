import type { Lesson } from "../../lib/types";

export const nonDecreasingArray: Lesson = {
  question: 665,
  statement:
    "Given an array `nums` of `n` integers, return `true` if it can become **non-decreasing** by modifying at most one element. Non-decreasing means every element is ≤ the next one.",
  example: {
    input: "nums = [4,2,3]",
    output: "true",
    explanation: "Change the 4 to 2 → [2,2,3], which is non-decreasing. [4,2,1] would be false: no single change repairs it.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "drop-each-index",
      name: "Drop each index",
      tagline: "Changing one element is the same as removing it - the rest must already be sorted.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i in range(n):",
        "    rest = nums without index i",
        "    if rest is non-decreasing:",
        "        return True",
        "return False",
      ],
      code: `def check(nums):
    n = len(nums)
    for i in range(n):
        rest = nums[:i] + nums[i + 1:]
        if all(rest[j] <= rest[j + 1] for j in range(len(rest) - 1)):
            return True
    return False`,
      steps: [
        {
          title: "Remove 4 and look at the rest",
          body:
            "If at most one element may change, then deleting that element must leave a sorted array - and the reverse holds too: whenever `nums` without index `i` is non-decreasing we can slot a fitting value back in at `i`.\n\nSo the literal algorithm tries every index. Start with `i = 0`: `rest = [2, 3]`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 3],
              states: { 0: "out", 1: "visited", 2: "visited" },
              caption: "rest = nums without index 0 → [2, 3]",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "rest", value: "[2, 3]" },
              ],
            },
          ],
        },
        {
          title: "Check 2 ≤ 3",
          body:
            "The leftover is non-decreasing if every adjacent pair is. Here there is exactly one pair: `2 <= 3` - true.\n\nNo other pair to check, so `rest` is sorted.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "rest",
              values: [2, 3],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "2 ≤ 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "every pair is in order",
            },
          ],
        },
        {
          title: "A working index is enough → true",
          body:
            "Index 0 already works, so return `True` immediately - the other indexes do not need to be tested.\n\nPutting it back together: replacing 4 with 2 gives `[2,2,3]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "4 was the one element to change",
            },
            { kind: "answer", label: "return", value: "true", sub: "[4,2,3] → [2,2,3]" },
          ],
        },
        {
          title: "Failure case [4,2,1]: i = 0",
          body:
            "Now `nums = [4, 2, 1]`. Drop 4: `rest = [2, 1]`. Compare the only pair: `2 <= 1` is **false** - this index cannot be the one we change.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 1],
              states: { 0: "out", 1: "visited", 2: "visited" },
              caption: "rest = [2, 1]",
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "2 > 1 · not sorted",
            },
          ],
        },
        {
          title: "i = 1: drop 2 → rest [4, 1]",
          body:
            "Remove the middle element instead: `rest = [4, 1]`. The pair `4 <= 1` fails as well.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 1],
              states: { 0: "visited", 1: "out", 2: "visited" },
              caption: "rest = [4, 1]",
            },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "4 > 1 · not sorted",
            },
          ],
        },
        {
          title: "i = 2: drop 1 → rest [4, 2]",
          body:
            "Last chance: `rest = [4, 2]`. Compute `4 <= 2` - false again.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "out" },
              caption: "rest = [4, 2]",
            },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "4 > 2 · not sorted",
            },
          ],
        },
        {
          title: "No index works → false",
          body:
            "All three holes were tried and every leftover array still had a descent. No single element can be changed to fix `[4,2,1]`, so return `False`.\n\nNotice the waste: each index rescans almost the whole array → O(n²).",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "n indexes × up to n comparisons each. The next approach reuses a single scan.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 1],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              caption: "every index tried, every rest unsorted",
            },
            { kind: "answer", label: "return", value: "false" },
          ],
        },
      ],
    },
    {
      id: "one-descent-two-repairs",
      name: "One descent, two repairs",
      tagline: "Find where the order breaks, then test the only two possible repairs.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "drop = -1                    # index of the first descent",
        "for i in range(1, n):",
        "    if nums[i-1] > nums[i]:",
        "        if drop != -1: return False",
        "        drop = i",
        "if drop == -1: return True",
        "i = drop                     # one descent: try both repairs",
        "can_lower = i < 2 or nums[i-2] <= nums[i]",
        "can_raise = i+1 == n or nums[i-1] <= nums[i+1]",
        "return can_lower or can_raise",
      ],
      code: `def check(nums):
    drop = -1
    for i in range(1, len(nums)):
        if nums[i - 1] > nums[i]:
            if drop != -1:
                return False
            drop = i
    if drop == -1:
        return True
    i = drop
    can_lower = i < 2 or nums[i - 2] <= nums[i]
    can_raise = i + 1 == len(nums) or nums[i - 1] <= nums[i + 1]
    return can_lower or can_raise`,
      steps: [
        {
          title: "Scan [4,2,3] for descents",
          body:
            "A non-decreasing array has `nums[i-1] <= nums[i]` everywhere. A place where that fails is a **descent**, and one change can repair at most one of them.\n\nStart at `i = 1` with `drop = -1` (no descent seen yet).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "drop", value: "-1" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compare 4 and 2",
          body:
            "Compute the pair first: `4 > 2` is true - the order breaks between index 0 and index 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 3],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "4 > 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "descent found",
            },
          ],
        },
        {
          title: "First descent → record drop = 1",
          body:
            "`drop` is still -1, so this is the first violation: remember `drop = 1` and keep scanning. A second descent would return false on the spot.\n\nThe next pair `2 <= 3` is in order, so the scan ends with exactly one descent.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 3],
              states: { 0: "visited", 1: "active", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
              caption: "next pair 2 ≤ 3 is in order - scan ends",
            },
            {
              kind: "vars",
              items: [
                { name: "drop", value: "1", state: "active" },
                { name: "descents", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Repair A: lower 4 to 2?",
          body:
            "One descent at `i = 1` leaves two candidate repairs: lower the left value (4 → 2, giving `[2,2,3]`) or raise the right value (2 → 4, giving `[4,4,3]`).\n\nLowering only needs `nums[i-2] <= nums[i]`. But `i-2 = -1` is out of range - nothing sits left of the change - so the check `i < 2` is already true.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 3],
              states: { 0: "compare", 1: "compare" },
              caption: "lower nums[0] from 4 to 2",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "i < 2", value: "True", state: "found" },
                { name: "can_lower", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Repair B: raise 2 to 4?",
          body:
            "Raising needs `nums[i-1] <= nums[i+1]`: compute `4 <= 3` - false. The element after the change could not tolerate a 4 in front of it.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 3],
              states: { 1: "compare", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "4 ≤ 3?", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "raising 2 to 4 would break 4 ≤ 3",
            },
          ],
        },
        {
          title: "One repair works → true",
          body:
            "`can_lower or can_raise` = `True or False` = `True`. Return `True` - lowering 4 to 2 gives `[2,2,3]`.\n\nBoth repairs were computed before deciding; the answer is just the final `or`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "can_lower", value: "True", state: "found" },
                { name: "can_raise", value: "False", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "lower 4 to 2 → [2,2,3]" },
          ],
        },
        {
          title: "Second case: [3,4,2,3]",
          body:
            "Scan the harder array: `3 <= 4` is fine, then `4 > 2` - one descent at `i = 2`. This time both neighbours exist, so both repairs must be checked for real.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 2, 3],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "4 > 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "descent at i = 2",
            },
          ],
        },
        {
          title: "Repair A: 3 ≤ 2? No",
          body:
            "Lowering 4 to 2 would leave `[3, 2, ...]`. Compute `nums[i-2] <= nums[i]` = `3 <= 2` - false, so this repair is impossible.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 2, 3],
              states: { 0: "compare", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "3 ≤ 2?", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "cannot lower 4 to 2",
            },
            { kind: "vars", items: [{ name: "can_lower", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Repair B: 4 ≤ 3? No",
          body:
            "Raising 2 to 4 would leave `[..., 4, 3]`. Compute `nums[i-1] <= nums[i+1]` = `4 <= 3` - false again.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 2, 3],
              states: { 1: "compare", 3: "active" },
              connectors: [{ from: 1, to: 3, label: "4 ≤ 3?", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "cannot raise 2 to 4",
            },
            { kind: "vars", items: [{ name: "can_raise", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Both repairs fail → false",
          body:
            "`False or False` is `False`. No single change repairs `[3,4,2,3]`, so return `False`.\n\nOne linear scan found the descent and two comparisons decided the repair - O(n) overall.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 2, 3],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
            { kind: "answer", label: "return", value: "false" },
          ],
        },
      ],
    },
    {
      id: "single-pass-greedy",
      name: "Single-pass greedy",
      tagline: "Keep the last accepted value; on a violation decide once whether to lower it or raise the current one.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "modified, prev = False, nums[0]",
        "for i in range(1, n):",
        "    if prev > nums[i]:",
        "        if modified: return False",
        "        if i < 2 or nums[i-2] <= nums[i]:",
        "            prev = nums[i]      # lower nums[i-1] to nums[i]",
        "        modified = True",
        "    else:",
        "        prev = nums[i]",
        "return True",
      ],
      code: `def check(nums):
    modified = False
    prev = nums[0]
    for i in range(1, len(nums)):
        if prev > nums[i]:
            if modified:
                return False
            if i < 2 or nums[i - 2] <= nums[i]:
                prev = nums[i]
            modified = True
        else:
            prev = nums[i]
    return True`,
      steps: [
        {
          title: "Initialize prev = 3",
          body:
            "`prev` is the last value accepted as ordered so far - it stands in for `nums[i-1]` after any repair. `modified` remembers whether the one allowed change is already spent.\n\nOn `[3,4,2,3]`: `prev = 3`, `modified = False`, `i = 1`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 2, 3],
              states: { 0: "active" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "3" },
                { name: "modified", value: "False" },
              ],
            },
          ],
        },
        {
          title: "3 ≤ 4 → accept 4",
          body:
            "Compute `prev > nums[i]`: `3 > 4` is false, so the order holds. The else branch sets `prev = nums[i] = 4` and the loop moves on.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "3", op: ">", right: "4", result: "False" },
            { kind: "vars", items: [{ name: "prev", value: "4", state: "new" }] },
          ],
        },
        {
          title: "i = 2: compare 4 and 2",
          body:
            "`prev = 4` now faces `nums[2] = 2`. Compute `4 > 2` - true, a descent.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 2, 3],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "4 > 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "order broken",
            },
          ],
        },
        {
          title: "modified is False - check 3 ≤ 2",
          body:
            "The first check inside the violation is `modified`: it is false, so we may still fix this. Which element to change? Look two steps left: `nums[i-2] = 3`.\n\nCompute `3 <= 2`: if true we could lower 4 to 2. It is false - lowering would leave `[3, 2, ...]` broken.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 2, 3],
              states: { 0: "compare", 1: "compare", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "3 ≤ 2?", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "cannot lower 4 to 2",
            },
          ],
        },
        {
          title: "Then raise 2 to 4 - prev stays 4",
          body:
            "The only option left is raising `nums[i]` to `prev` (2 → 4). Afterwards `prev` still stands for the value left of the next element, so it stays 4. Mark `modified = True`.\n\nLine 9 (`prev = nums[i]`) is skipped - that line only runs when lowering is allowed.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 2, 3],
              states: { 1: "found", 2: "found" },
              caption: "in the repaired array nums[2] becomes 4",
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "4" },
                { name: "modified", value: "True", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 3: compare 4 and 3",
          body:
            "Next pair: `prev = 4` (the raised value) against `nums[3] = 3`. Compute `4 > 3` - true, another descent.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 2, 3],
              states: { 2: "compare", 3: "active" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "i", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "4 > 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "3",
              result: "True",
              verdict: "too-big",
              verdictText: "second descent",
            },
          ],
        },
        {
          title: "Second descent with modified = True → false",
          body:
            "The check `modified` is now true - the one change is already spent. Return `False` without touching the array again.\n\nSame verdict for `[4,2,1]`: after lowering 4 to 2 at `i = 1`, the pair `2 > 1` is a second violation.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 2, 3],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "modified", value: "True", state: "muted" },
                { name: "i", value: "3" },
              ],
            },
            { kind: "answer", label: "return", value: "false" },
          ],
        },
      ],
    },
  ],
};
