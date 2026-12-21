import type { Lesson } from "../../lib/types";

export const nextPermutation: Lesson = {
  question: 31,
  statement:
    "Given an array `nums`, rearrange it into the next permutation in lexicographic order. If no greater permutation exists, rearrange it into the lowest possible order (ascending). The change must be in-place with O(1) extra memory.",
  example: {
    input: "nums = [1,2,3]",
    output: "[1,3,2]",
    explanation: "The permutations in order are [1,2,3], [1,3,2], [2,1,3], ... - the one after [1,2,3] is [1,3,2].",
  },
  tags: ["Array", "Two Pointers"],
  approaches: [
    {
      id: "all-permutations",
      name: "All permutations, sorted",
      tagline: "Generate every arrangement, sort them, and take the row after the current one.",
      time: "O(n! · n log n)",
      space: "O(n! · n)",
      pseudocode: [
        "perms = sorted(set(permutations(nums)))",
        "for i, perm in enumerate(perms):",
        "    if list(perm) == nums:",
        "        if i + 1 < len(perms):",
        "            nums[:] = perms[i + 1]",
        "        else:",
        "            nums[:] = perms[0]     # wrap to the smallest",
        "        return",
      ],
      code: `from itertools import permutations

def next_permutation(nums):
    perms = sorted(set(permutations(nums)))
    for i, perm in enumerate(perms):
        if list(perm) == nums:
            if i + 1 < len(perms):
                nums[:] = perms[i + 1]
            else:
                nums[:] = perms[0]
            return`,
      steps: [
        {
          title: "Generate all permutations",
          body:
            "The most literal reading of the problem: list every arrangement of `nums`, sort them lexicographically, and take the one right after the current array.\n\nFor `n = 3` that is `3! = 6` rows. The matrix below is the sorted list - the row index is the permutation's rank.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "sorted permutations",
              rows: [
                [1, 2, 3],
                [1, 3, 2],
                [2, 1, 3],
                [2, 3, 1],
                [3, 1, 2],
                [3, 2, 1],
              ],
              caption: "row r = the r-th smallest permutation",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "permutations", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Locate [1, 2, 3]",
          body:
            "Walk the sorted list until a row equals `nums`. `[1, 2, 3]` is row 0 - the very first permutation.\n\nThe loop compares each tuple, converted to a list, against `nums`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "sorted permutations",
              rows: [
                [1, 2, 3],
                [1, 3, 2],
                [2, 1, 3],
                [2, 3, 1],
                [3, 1, 2],
                [3, 2, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row 0 == nums",
            },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: "The next row is the answer",
          body:
            "`i + 1 = 1 < 6`, so the next permutation is row 1: `[1, 3, 2]`.\n\nThat is exactly the definition - the smallest permutation that is lexicographically greater than the current one.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "sorted permutations",
              rows: [
                [1, 2, 3],
                [1, 3, 2],
                [2, 1, 3],
                [2, 3, 1],
                [3, 1, 2],
                [3, 2, 1],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            { kind: "vars", items: [{ name: "next", value: "[1, 3, 2]" }] },
          ],
        },
        {
          title: "Copy it back into nums",
          body:
            "The function edits `nums` in place: `nums[:] = perms[1]` makes it `[1, 3, 2]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "after nums[:] = perms[1]",
            },
            { kind: "vars", items: [{ name: "nums", value: "[1, 3, 2]" }] },
          ],
        },
        {
          title: "Last permutation wraps around",
          body:
            "If `nums = [3, 2, 1]` it is the final row (index 5). There is no greater permutation, so the problem says to return the smallest: row 0, `[1, 2, 3]`.\n\nThat is the `else` branch: `nums[:] = perms[0]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "sorted permutations",
              rows: [
                [1, 2, 3],
                [1, 3, 2],
                [2, 1, 3],
                [2, 3, 1],
                [3, 1, 2],
                [3, 2, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "5,0": "active", "5,1": "active", "5,2": "active" },
              caption: "[3, 2, 1] is last → wrap to row 0",
            },
            {
              kind: "vars",
              items: [
                { name: "nums", value: "[3, 2, 1]" },
                { name: "next", value: "[1, 2, 3]" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 3, 2]",
          body:
            "Correct - but generating and sorting `n!` permutations is hopeless past `n ≈ 10` (10! is 3.6 million). The next approaches find the next permutation directly, in O(n).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [{ kind: "answer", label: "nums after the call", value: "[1, 3, 2]", sub: "brute force the whole permutation list" }],
        },
      ],
    },
    {
      id: "pivot-sort",
      name: "Pivot + sort suffix",
      tagline: "Find the rightmost ascent, swap in the next larger value, then sort the tail ascending.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "i = len(nums) - 2",
        "while i >= 0 and nums[i] >= nums[i+1]:",
        "    i -= 1",
        "if i == -1:",
        "    nums.sort()          # no greater permutation: smallest order",
        "    return",
        "j = len(nums) - 1",
        "while nums[j] <= nums[i]:",
        "    j -= 1",
        "swap nums[i], nums[j]",
        "sort nums[i+1:]",
      ],
      code: `def next_permutation(nums):
    i = len(nums) - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    if i == -1:
        nums.sort()
        return
    j = len(nums) - 1
    while nums[j] <= nums[i]:
        j -= 1
    nums[i], nums[j] = nums[j], nums[i]
    nums[i + 1:] = sorted(nums[i + 1:])`,
      steps: [
        {
          title: "Start i at n − 2",
          body:
            "Instead of listing permutations, find the **rightmost** place where the array still increases: if `nums[i] < nums[i+1]`, putting something larger at position `i` gives a bigger permutation. Start with `i = n - 2 = 1`.\n\nEverything right of `i` is then a non-increasing suffix - the largest arrangement of those values - and that is what makes the next permutation findable.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "2 < 3 → pivot at 1",
          body:
            "Compare the neighbours: `nums[1] = 2 < nums[2] = 3`. The while condition `nums[i] >= nums[i+1]` is false, so the loop stops and `i = 1` is the pivot.\n\nThe suffix `[3]` is already descending - the largest way to arrange it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "nums[i] < nums[i+1]", left: "2", op: "<", right: "3", result: "True" },
            { kind: "vars", items: [{ name: "pivot", value: "1" }] },
          ],
        },
        {
          title: "Successor: smallest value > 2",
          body:
            "The pivot must be replaced by the smallest suffix value that is **greater** than it. Because the suffix is descending, scanning from the right stops at the first such value: `nums[2] = 3`.\n\nCheck `3 <= 2`? No - so `j = 2` stays.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "nums[j] <= nums[i]", left: "3", op: "<=", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "j", value: "2" }] },
          ],
        },
        {
          title: "Swap 2 and 3",
          body:
            "`nums[1], nums[2] = 3, 2` → `[1, 3, 2]`. The prefix `[1, 3]` is now strictly greater than before, and the suffix holds the leftovers.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2],
              states: { 1: "found", 2: "found" },
              caption: "2 ↔ 3",
            },
            { kind: "vars", items: [{ name: "swapped", value: "2 ↔ 3" }] },
          ],
        },
        {
          title: "Sort the suffix → smallest tail",
          body:
            "To get the *smallest* permutation with the new prefix, arrange the suffix ascending. `sorted([2])` is `[2]`, so the final array is `[1, 3, 2]`.\n\nSorting costs O(n log n) - the next approach replaces it with a single reverse.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2],
              states: { 2: "active" },
              pointers: [{ name: "suffix", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "suffix", value: "[2] → [2]" },
                { name: "result", value: "[1, 3, 2]" },
              ],
            },
          ],
        },
        {
          title: "[3, 2, 1]: no pivot",
          body:
            "For a fully descending array the pivot walk runs past index 0, so `i = -1`: no greater permutation exists. The problem then asks for the smallest order - `nums.sort()` turns `[3, 2, 1]` into `[1, 2, 3]`.\n\nEvery comparison `nums[i] >= nums[i+1]` was true, which is exactly why no pivot was found.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [3, 2, 1],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "after nums.sort()",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "i", value: "-1" }] },
          ],
        },
        {
          title: "Return [1, 3, 2]",
          body:
            "The array is modified in place - nothing is returned. For the canonical input it now reads `[1, 3, 2]`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "nums after the call", value: "[1, 3, 2]", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "pivot-reverse",
      name: "Pivot + reverse suffix",
      tagline: "After the swap the suffix is still descending - reversing it in place is all that is left.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i = n - 2",
        "while i >= 0 and nums[i] >= nums[i+1]: i -= 1",
        "if i >= 0:",
        "    j = n - 1",
        "    while nums[j] <= nums[i]: j -= 1",
        "    swap nums[i], nums[j]",
        "left, right = i + 1, n - 1",
        "while left < right:",
        "    swap nums[left], nums[right]; left += 1; right -= 1",
      ],
      code: `def next_permutation(nums):
    i = len(nums) - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    if i >= 0:
        j = len(nums) - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]
    left, right = i + 1, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1`,
      steps: [
        {
          title: "Pivot: compare 2 and 3",
          body:
            "Same pivot hunt as before, but now everything is in place. `i` starts at 1 and walks left while the suffix is non-increasing: here `2 < 3` stops it immediately.\n\nThe key fact: `nums[i+1:]` is non-increasing.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "nums[i] < nums[i+1]", left: "2", op: "<", right: "3", result: "True" },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "Successor: 3 <= 2? No → j = 2",
          body:
            "Scan from the right for the first value greater than the pivot. Because the suffix is descending, that first hit is also the smallest value that beats `nums[i]`. `nums[2] = 3` passes, so `j = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "nums[j] <= nums[i]", left: "3", op: "<=", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "j", value: "2" }] },
          ],
        },
        {
          title: "Swap → [1, 3, 2]",
          body:
            "Exchange pivot and successor. The prefix `[1, 3]` is now the next larger prefix, so the array is already greater than before.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2],
              states: { 1: "found", 2: "found" },
              caption: "2 ↔ 3",
            },
            { kind: "vars", items: [{ name: "swapped", value: "2 ↔ 3" }] },
          ],
        },
        {
          title: "Reverse the suffix instead of sorting",
          body:
            "After the swap the suffix is **still non-increasing** - the pivot received the smallest larger value, and the rest of the descending suffix stays descending. So the smallest arrangement of the suffix is just its reverse - and reversing is a two-pointer swap loop: O(n) time, O(1) space, no sorting.\n\nFor `[1, 3, 2]`: `left = 2`, `right = 2`, so the loop does nothing.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2],
              states: { 2: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "[3, 2, 1]: i = −1 → reverse all",
          body:
            "No pivot means the whole array is descending. The `if i >= 0` block is skipped, `left = 0`, `right = 2`, and the reverse loop runs over the entire array.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "-1" },
                { name: "left", value: "0" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Swap the ends → [1, 2, 3]",
          body:
            "Swap `nums[0]` and `nums[2]`: `[1, 2, 3]`. Then `left = 1`, `right = 1` and the loop stops.\n\nA longer suffix would keep swapping inward until the pointers meet - each element moves at most once.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "found", 2: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "swapped", value: "3 ↔ 1" }] },
          ],
        },
        {
          title: "Return [1, 3, 2]",
          body:
            "In place, O(n) time, O(1) extra space - the optimal solution. The canonical input ends as `[1, 3, 2]`; `[3, 2, 1]` wraps to `[1, 2, 3]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [{ kind: "answer", label: "nums after the call", value: "[1, 3, 2]", sub: "O(n) time · O(1) space · [3, 2, 1] wraps to [1, 2, 3]" }],
        },
      ],
    },
  ],
};
