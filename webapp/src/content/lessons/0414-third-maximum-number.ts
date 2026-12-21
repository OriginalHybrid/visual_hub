import type { Lesson } from "../../lib/types";

export const thirdMaximumNumber: Lesson = {
  question: 414,
  statement:
    "Given an integer array `nums`, return the third **distinct** maximum number in it. If there are fewer than three distinct numbers, return the maximum number instead.",
  example: {
    input: "nums = [3, 2, 1]",
    output: "1",
    explanation: "The distinct values are 3, 2 and 1 - the third largest is 1. For [1, 2] the answer would be 2.",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "sort-and-dedupe",
      name: "Sort + dedupe",
      tagline: "Remove duplicates, sort big to small, then pick index 2 - or index 0 when it does not exist.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "distinct = sorted(set(nums), reverse=True)",
        "if len(distinct) >= 3:",
        "    return distinct[2]",
        "return distinct[0]",
      ],
      code: `def third_max(nums):
    distinct = sorted(set(nums), reverse=True)
    if len(distinct) >= 3:
        return distinct[2]
    return distinct[0]`,
      steps: [
        {
          title: "Remove duplicates with a set",
          body:
            "The word **distinct** is the whole problem: `[2, 2, 3]` has only two distinct values, and the third maximum must not be a repeated `2`.\n\n`set(nums)` keeps each value once - `[3, 2, 1]` stays `{3, 2, 1}` and `[2, 2, 3, 1]` becomes `{1, 2, 3}`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "set(nums)",
              entries: [
                { key: "3", value: "kept once" },
                { key: "2", value: "kept once" },
                { key: "1", value: "kept once" },
              ],
            },
          ],
        },
        {
          title: "Sort descending",
          body:
            "`sorted(..., reverse=True)` turns the set into a list from largest to smallest: `[3, 2, 1]`.\n\nNow the ranking is readable straight off the indexes - index 0 is the largest, index 1 the second, index 2 the third.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "distinct",
              values: [3, 2, 1],
              states: { 0: "found", 1: "active", 2: "compare" },
              pointers: [
                { name: "1st", index: 0 },
                { name: "2nd", index: 1 },
                { name: "3rd", index: 2, tone: "mint" },
              ],
              caption: "descending order - the third largest sits at index 2",
            },
          ],
        },
        {
          title: "Count them: len = 3",
          body:
            "Before touching index 2, check that it exists: `len(distinct)` counts the three values, so `len(distinct) = 3`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "distinct",
              values: [3, 2, 1],
            },
            { kind: "vars", label: "count", items: [{ name: "len(distinct)", value: "3" }] },
          ],
        },
        {
          title: "3 ≥ 3 → index 2 exists",
          body:
            "The guard `len(distinct) >= 3` is True, so returning `distinct[2]` is safe - there really is a third distinct value.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "3", op: "≥", right: "3", result: "True", verdict: "match", verdictText: "index 2 is safe to read" },
            { kind: "vars", items: [{ name: "branch", value: "return distinct[2]" }] },
          ],
        },
        {
          title: "The other branch: [1, 2]",
          body:
            "If `nums` were `[1, 2]`, the sorted distinct list would be `[2, 1]`. Now `2 >= 3` is False, and the guard sends us to the fallback `return distinct[0]` - the maximum, because no third value exists.\n\nThis is exactly the second LeetCode example, where the answer is 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "distinct for [1, 2]",
              values: [2, 1],
              states: { 0: "found", 1: "muted" },
            },
            { kind: "calc", left: "2", op: "≥", right: "3", result: "False", verdictText: "no third value" },
            { kind: "vars", items: [{ name: "fallback", value: "distinct[0] = 2" }] },
          ],
        },
        {
          title: "Return distinct[2] = 1",
          body:
            "Back to `[3, 2, 1]`: the guard was True, so the fallback is skipped and we return `distinct[2] = 1`.\n\nSorting costs O(n log n). The next approach keeps only three values while scanning, so it runs in O(n).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "distinct",
              values: [3, 2, 1],
              states: { 0: "muted", 1: "muted", 2: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "third distinct maximum · O(n log n) time" },
          ],
        },
      ],
    },
    {
      id: "top-three-set",
      name: "Set of the top three",
      tagline: "Keep a set of at most three values: insert every number, evict the smallest when a fourth arrives.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "top = set()",
        "for num in nums:",
        "    top.add(num)",
        "    if len(top) > 3:",
        "        top.remove(min(top))",
        "if len(top) < 3:",
        "    return max(top)",
        "return min(top)",
      ],
      code: `def third_max(nums):
    top = set()
    for num in nums:
        top.add(num)
        if len(top) > 3:
            top.remove(min(top))
    if len(top) < 3:
        return max(top)
    return min(top)`,
      steps: [
        {
          title: "A set capped at three",
          body:
            "Scan `nums` once and keep a set `top`. After every insert, if the set holds more than three values, evict the smallest - so `top` always contains the three largest distinct values seen so far.\n\nWe trace `[2, 2, 3, 1]` (LeetCode's third example) because it contains a duplicate.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 1],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "top", entries: [], emptyHint: "empty set" },
          ],
        },
        {
          title: "Add 2 → {2}",
          body:
            "`top.add(2)` inserts the first value. `len(top) = 1` is not greater than 3, so nothing is evicted.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "top", entries: [{ key: "2", value: "kept", state: "new" }] },
            { kind: "vars", items: [{ name: "len(top)", value: "1" }] },
          ],
        },
        {
          title: "Add 2 again → still {2}",
          body:
            "A set stores each value once: adding `2` again changes nothing and `len(top)` stays 1.\n\nDuplicates are exactly what makes the third maximum tricky - they must never fill a slot.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 1],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "top", entries: [{ key: "2", value: "already there", state: "muted" }] },
            { kind: "vars", items: [{ name: "len(top)", value: "1 (unchanged)" }] },
          ],
        },
        {
          title: "Add 3 → {2, 3}",
          body:
            "`top.add(3)` - now two distinct values, still under the cap of three.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "top",
              entries: [
                { key: "2", value: "kept" },
                { key: "3", value: "kept", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "len(top)", value: "2" }] },
          ],
        },
        {
          title: "Add 1 → {1, 2, 3}, len = 3",
          body:
            "After adding `1` the set holds three values. The cap check is `len(top) > 3`, and `3 > 3` is False - no eviction.\n\nIf a 4th distinct value arrived, the set would hold four and `remove(min(top))` would drop the smallest. That is the invariant: the set only ever keeps the three largest.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why the cap works",
            text: "Adding a 4th value makes len(top) = 4 > 3, so min(top) - the smallest of the four - is removed. What remains is always the top three.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "top",
              entries: [
                { key: "1", value: "kept", state: "new" },
                { key: "2", value: "kept" },
                { key: "3", value: "kept" },
              ],
            },
            { kind: "calc", left: "3", op: ">", right: "3", result: "False", verdictText: "no eviction needed" },
          ],
        },
        {
          title: "Fewer than three? [1, 2] → 2",
          body:
            "If `nums` were `[1, 2]`, `top` would be `{1, 2}`. Then `len(top) < 3` is True and we return `max(top) = 2` - the plain maximum, since no third maximum exists.\n\nThis matches the statement's fallback rule.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "top for [1, 2]",
              entries: [
                { key: "1", value: "kept" },
                { key: "2", value: "kept" },
              ],
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdictText: "fall back to max" },
            { kind: "vars", items: [{ name: "return", value: "max(top) = 2" }] },
          ],
        },
        {
          title: "Three present → return min = 1",
          body:
            "Here `len(top) = 3`, so the guard is False and we reach `return min(top)`. The smallest of the three largest values is exactly the third maximum: `1`.\n\nEach element is inserted once into a set of at most four values: O(n) time, O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "top (final)",
              entries: [
                { key: "1", value: "3rd", state: "found" },
                { key: "2", value: "2nd" },
                { key: "3", value: "1st" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "min of the top three · O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "three-trackers",
      name: "Three trackers",
      tagline: "Three variables hold the 1st, 2nd and 3rd largest - each number shifts them like a tiny sorted list.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "top = [-inf, -inf, -inf]       # 1st, 2nd, 3rd largest",
        "for num in nums:",
        "    if num in top: continue   # duplicates do not count",
        "    if num > top[0]:",
        "        top = [num, top[0], top[1]]",
        "    elif num > top[1]:",
        "        top = [top[0], num, top[1]]",
        "    elif num > top[2]:",
        "        top[2] = num",
        "if top[2] == -inf:",
        "    return top[0]",
        "return top[2]",
      ],
      code: `def third_max(nums):
    top = [float('-inf')] * 3
    for num in nums:
        if num in top:
            continue
        if num > top[0]:
            top[0], top[1], top[2] = num, top[0], top[1]
        elif num > top[1]:
            top[1], top[2] = num, top[1]
        elif num > top[2]:
            top[2] = num
    if top[2] == float('-inf'):
        return top[0]
    return top[2]`,
      steps: [
        {
          title: "Three slots, all empty",
          body:
            "`top` is a list of three slots ordered 1st, 2nd, 3rd. All start at `-inf`, which behaves like an empty slot: any real number is larger.\n\nWe trace `[3, 2, 1]` - the canonical example.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "top",
              items: [
                { name: "top[0] (1st)", value: "-inf" },
                { name: "top[1] (2nd)", value: "-inf" },
                { name: "top[2] (3rd)", value: "-inf" },
              ],
            },
          ],
        },
        {
          title: "3 > top[0] = -inf",
          body:
            "First number: `num = 3`. It is not in `top`, so no skip. Compare it with the largest slot: `3 > -inf` is True - the new value beats the current 1st.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "3", op: ">", right: "-inf", result: "True", verdictText: "new 1st largest" },
          ],
        },
        {
          title: "Shift right: top = [3, -inf, -inf]",
          body:
            "The tuple assignment `top[0], top[1], top[2] = num, top[0], top[1]` evaluates the right side first: `(3, -inf, -inf)`. Then the old 1st slides into the 2nd slot and the old 2nd into the 3rd.\n\nNothing is lost - the 3 is now first and the empty slots follow it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "top",
              items: [
                { name: "top[0] (1st)", value: "3", state: "new" },
                { name: "top[1] (2nd)", value: "-inf" },
                { name: "top[2] (3rd)", value: "-inf" },
              ],
            },
          ],
        },
        {
          title: "2 > top[0] = 3?",
          body:
            "Next `num = 2`. Compare with the 1st slot: `2 > 3` is False, so the first branch is skipped and the `elif` is checked next.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: ">", right: "3", result: "False" },
            { kind: "vars", items: [{ name: "top[0]", value: "3" }] },
          ],
        },
        {
          title: "2 > top[1] = -inf",
          body:
            "The `elif` compares with the 2nd slot: `2 > -inf` is True - 2 belongs between 3 and the empty slot.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: ">", right: "-inf", result: "True", verdictText: "new 2nd largest" },
          ],
        },
        {
          title: "Shift: top = [3, 2, -inf]",
          body:
            "`top[1], top[2] = num, top[1]` puts 2 in the middle and pushes the old 2nd (-inf) down to the 3rd slot. The 1st slot is untouched.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              label: "top",
              items: [
                { name: "top[0] (1st)", value: "3" },
                { name: "top[1] (2nd)", value: "2", state: "new" },
                { name: "top[2] (3rd)", value: "-inf" },
              ],
            },
          ],
        },
        {
          title: "1 > top[0] = 3?",
          body:
            "Last number `num = 1`. `1 > 3` is False - it cannot be the largest.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "1", op: ">", right: "3", result: "False" },
          ],
        },
        {
          title: "1 > top[1] = 2?",
          body:
            "`1 > 2` is False as well, so the second branch is skipped too. Only the last `elif` remains.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "1 > top[2] = -inf",
          body:
            "`1 > -inf` is True, so the 3rd slot is finally filled. This branch is only reached when the value is smaller than the 2nd slot, so it can never disturb the first two.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "1", op: ">", right: "-inf", result: "True", verdictText: "new 3rd largest" },
          ],
        },
        {
          title: "Fill the third slot: top[2] = 1",
          body:
            "`top[2] = 1` completes the list `[3, 2, 1]`. The `if num in top` check at the top of the loop would have skipped a repeated value - try `[3, 3, 2, 1]`: the second 3 is already in `top` and is ignored.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "vars",
              label: "top",
              items: [
                { name: "top[0] (1st)", value: "3" },
                { name: "top[1] (2nd)", value: "2" },
                { name: "top[2] (3rd)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "top[2] ≠ -inf → return 1",
          body:
            "The final guard checks whether a 3rd value ever appeared: `top[2]` is 1, not `-inf`, so return `top[2] = 1`.\n\nFor `[1, 2]` the trackers end as `[2, 1, -inf]`; the guard is True and the answer becomes `top[0] = 2` - the maximum. One pass, three variables: O(n) time, O(1) space.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "top as a ranked list",
              values: [3, 2, 1],
              states: { 0: "muted", 1: "muted", 2: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "third distinct maximum · O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
