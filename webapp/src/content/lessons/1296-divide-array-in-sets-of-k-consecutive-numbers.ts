import type { Lesson } from "../../lib/types";

export const divideArrayInSets: Lesson = {
  question: 1296,
  statement:
    "Given an array of integers `nums` and a positive integer `k`, check whether it is possible to divide the array into sets of `k` consecutive numbers. Return `true` if it is possible, otherwise `false`.",
  example: {
    input: "nums = [1, 2, 3, 3, 4, 4, 5, 6], k = 4",
    output: "true",
    explanation: "It splits into [1, 2, 3, 4] and [3, 4, 5, 6].",
  },
  tags: ["Array", "Hash Table", "Greedy", "Sorting"],
  approaches: [
    {
      id: "sort-remove",
      name: "Sort and remove sets",
      tagline: "Repeatedly take the smallest number, then delete its k-1 consecutive partners from the list.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "if len(nums) % k != 0: return False",
        "nums = sorted(nums)",
        "while nums:",
        "    first = nums.pop(0)",
        "    for x in range(first + 1, first + k):",
        "        if x not in nums: return False",
        "        nums.remove(x)",
        "return True",
      ],
      code: `def is_possible_divide(nums, k):
    if len(nums) % k != 0:
        return False
    nums = sorted(nums)
    while nums:
        first = nums.pop(0)
        for x in range(first + 1, first + k):
            if x not in nums:
                return False
            nums.remove(x)
    return True`,
      steps: [
        {
          title: "8 is divisible by 4",
          body:
            "Every set holds exactly `k = 4` numbers, so a division is only possible if the length is a multiple of 4. `8 % 4 = 0`, so we may continue.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 4, 5, 6],
            },
            { kind: "calc", left: "8", op: "%", right: "4", result: "0", verdict: "match", verdictText: "divisible by k" },
            { kind: "vars", items: [{ name: "k", value: "4" }] },
          ],
        },
        {
          title: "Sort, then take the smallest",
          body:
            "Sorting groups equal values together. The while loop always pops the **smallest** remaining number - nothing smaller is left to be its predecessor, so it must be the first element of some set.",
          pseudoLine: 2,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Same idea, other inputs",
            text: "For [3, 2, 1, 2, 3, 4, 3, 4, 5, 9, 10, 11] with k = 3 the sets are [1, 2, 3], [2, 3, 4], [3, 4, 5] and [9, 10, 11] - also True.",
          },
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3, 3, 4, 4, 5, 6],
              caption: "smallest values first",
            },
            { kind: "vars", items: [{ name: "k", value: "4" }] },
          ],
        },
        {
          title: "1 must start a set",
          body:
            "`first = 1` is popped, so the set `[1, 2, 3, 4]` has to exist. We now look for 2, 3 and 4 among the remaining numbers.\n\nRemaining: [2, 3, 3, 4, 4, 5, 6].",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 4, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "first", index: 0 }],
            },
            { kind: "vars", items: [{ name: "first", value: "1" }, { name: "need", value: "2, 3, 4" }] },
          ],
        },
        {
          title: "x = 2 → found, remove",
          body:
            "2 is in the list, so remove it. Remaining becomes [3, 3, 4, 4, 5, 6].\n\nIf a needed value were missing, the function would return False immediately.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [2, 3, 3, 4, 4, 5, 6],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "x", value: "2" }, { name: "set so far", value: "[1, 2]" }] },
          ],
        },
        {
          title: "x = 3 → found, remove",
          body: "3 is present - remove one copy. Remaining: [3, 4, 4, 5, 6].",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [3, 3, 4, 4, 5, 6],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "x", value: "3" }, { name: "set so far", value: "[1, 2, 3]" }] },
          ],
        },
        {
          title: "x = 4 → set complete",
          body:
            "4 is present too, so the first set `[1, 2, 3, 4]` is complete. Remaining: [3, 4, 5, 6].",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [3, 4, 4, 5, 6],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "x", value: "4" }, { name: "set", value: "[1, 2, 3, 4] ✓" }] },
          ],
        },
        {
          title: "Pop 3 - next set starts",
          body:
            "Back to the while loop: the smallest remaining number is 3, so the set `[3, 4, 5, 6]` must exist.\n\nRemaining after the pop: [4, 5, 6].",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [3, 4, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "first", index: 0 }],
            },
            { kind: "vars", items: [{ name: "first", value: "3" }, { name: "need", value: "4, 5, 6" }] },
          ],
        },
        {
          title: "x = 4 → found",
          body: "Remove 4: remaining [5, 6].",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [4, 5, 6],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "x", value: "4" }] },
          ],
        },
        {
          title: "x = 5 → found",
          body: "Remove 5: remaining [6].",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [5, 6],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "x", value: "5" }] },
          ],
        },
        {
          title: "x = 6 → empty → True",
          body:
            "Remove the last 6: the list is empty, the while loop ends, and no set ever failed - return True.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [6],
              states: { 0: "found" },
              caption: "after removing 6 the list is empty",
            },
            { kind: "answer", label: "return", value: "true", sub: "[1, 2, 3, 4] and [3, 4, 5, 6]" },
          ],
        },
      ],
    },
    {
      id: "sorted-counter",
      name: "Counter, consume one at a time",
      tagline: "Count copies of each value, then walk the numbers in order and consume one copy of each needed value.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "if len(nums) % k != 0: return False",
        "count = Counter(nums)",
        "for num in sorted(nums):",
        "    if count[num] == 0: continue",
        "    for x in range(num, num + k):",
        "        if count[x] == 0: return False",
        "        count[x] -= 1",
        "return True",
      ],
      code: `from collections import Counter
def is_possible_divide(nums, k):
    if len(nums) % k != 0:
        return False
    count = Counter(nums)
    for num in sorted(nums):
        if count[num] == 0:
            continue
        for x in range(num, num + k):
            if count[x] == 0:
                return False
            count[x] -= 1
    return True`,
      steps: [
        {
          title: "8 is divisible by 4",
          body: "Length check first: `8 % 4 = 0`, so the array can potentially be split into sets of 4.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 3, 4, 4, 5, 6] },
            { kind: "calc", left: "8", op: "%", right: "4", result: "0", verdict: "match", verdictText: "divisible by k" },
            { kind: "vars", items: [{ name: "k", value: "4" }] },
          ],
        },
        {
          title: "Count every value",
          body:
            "`Counter(nums)` gives a multiset: how many copies of each value exist. The sorted scan visits the numbers from small to large.\n\n{1: 1, 2: 1, 3: 2, 4: 2, 5: 1, 6: 1}",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 3, 4, 4, 5, 6],
            },
          ],
        },
        {
          title: "num = 1 starts a set",
          body:
            "`count[1] = 1` is not 0, so 1 cannot be skipped: it has to begin the set `[1, 2, 3, 4]`.\n\nThe remaining copies of those values are consumed next.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 3, 4, 4, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 1 → 1 - 1 = 0",
          body: "Consume one copy of 1 for this set. The hash row drops to 0.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 3, 4, 4, 5, 6],
              states: { 0: "found" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "found" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 2 → 0",
          body: "One copy of 2 is consumed as well.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 3, 4, 4, 5, 6],
              states: { 0: "visited", 1: "found" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "found" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 3 → 2 - 1 = 1",
          body: "3 had two copies; one is used by this set, one stays for the next.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 3, 4, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "1", state: "found" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 4 → first set done",
          body: "4 is consumed too. `[1, 2, 3, 4]` is complete; 3 and 4 still have one copy each.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 3, 4, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 4: "found" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "1", state: "found" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "num = 3 starts the next set",
          body:
            "The scan reaches 2 - but `count[2] = 0`, so it is skipped. 3 still has one copy, so it has to start `[3, 4, 5, 6]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 3, 4, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "1", state: "active" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 3 → 0",
          body: "Consume the last 3.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 3, 4, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "found" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 4 → 0",
          body: "Consume the last 4.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 3, 4, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 5: "found" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "muted" },
                { key: "4", value: "0", state: "found" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 5 → 0",
          body: "Consume the only 5.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 3, 4, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 5: "visited", 6: "found" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "muted" },
                { key: "4", value: "0", state: "muted" },
                { key: "5", value: "0", state: "found" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 6 → 0 → return True",
          body:
            "The last copy is consumed, so every count is 0. The inner loops end and the function returns True - every value was placed in a set.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "muted" },
                { key: "4", value: "0", state: "muted" },
                { key: "5", value: "0", state: "muted" },
                { key: "6", value: "0", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "all counts are 0" },
          ],
        },
      ],
    },
    {
      id: "batch-greedy",
      name: "Sorted counter greedy",
      tagline: "For each distinct value in order, start all of its sets at once and subtract their whole count in one sweep.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "if len(nums) % k != 0: return False",
        "count = Counter(nums)",
        "for num in sorted(count):",
        "    c = count[num]",
        "    if c == 0: continue",
        "    for x in range(num, num + k):",
        "        if count[x] < c: return False",
        "        count[x] -= c",
        "return True",
      ],
      code: `from collections import Counter
def is_possible_divide(nums, k):
    if len(nums) % k != 0:
        return False
    count = Counter(nums)
    for num in sorted(count):
        c = count[num]
        if c == 0:
            continue
        for x in range(num, num + k):
            if count[x] < c:
                return False
            count[x] -= c
    return True`,
      steps: [
        {
          title: "8 is divisible by 4",
          body: "Length check first: `8 % 4 = 0`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 3, 4, 4, 5, 6] },
            { kind: "calc", left: "8", op: "%", right: "4", result: "0", verdict: "match", verdictText: "divisible by k" },
            { kind: "vars", items: [{ name: "k", value: "4" }] },
          ],
        },
        {
          title: "Count, then sort the keys",
          body:
            "`Counter(nums)` gives the multiset, and `sorted(count)` visits keys from small to large. Note we iterate over the **keys**, not every element.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
            { kind: "array", label: "sorted keys", values: [1, 2, 3, 4, 5, 6] },
          ],
        },
        {
          title: "num = 1 → c = 1",
          body:
            "`c = count[1] = 1`: exactly one set starts at 1, so the values 1, 2, 3, 4 must each have at least one copy left.\n\nIf any of them had fewer than `c`, the split would be impossible.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted keys",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "c", value: "1" }] },
          ],
        },
        {
          title: "x = 1 → 1 - 1 = 0",
          body: "Subtract `c = 1` from every value of the set. `count[1]` becomes 0.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "found" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 2 → 0",
          body: "`count[2]` is exactly 1, so it drops to 0 as well.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "found" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 3 → 2 - 1 = 1",
          body: "3 had two copies; subtracting one leaves one for the next set.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "1", state: "found" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 4 → one set covered",
          body: "`count[4]` goes from 2 to 1. One whole set has been subtracted in a single sweep.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "1", state: "found" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "num = 3 → c = 1",
          body:
            "`num = 2` has `c = 0` and is skipped. At 3, `c = 1` again: one more set starts at 3, covering 3, 4, 5, 6.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted keys",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "1", state: "active" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "c", value: "1" }] },
          ],
        },
        {
          title: "x = 3 → 0",
          body: "The last 3 is subtracted away.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "found" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 4 → 0",
          body: "The last 4 is subtracted away.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "muted" },
                { key: "4", value: "0", state: "found" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 5 → 0",
          body: "`count[5]` drops to 0.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "muted" },
                { key: "4", value: "0", state: "muted" },
                { key: "5", value: "0", state: "found" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 6 → 0 → return True",
          body:
            "The final count reaches 0 too. Every value is used up and no shortage was ever hit, so the function returns True.\n\nThe `count[x] < c` check is what catches an impossible split: it would fire the moment a needed value runs out.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "muted" },
                { key: "4", value: "0", state: "muted" },
                { key: "5", value: "0", state: "muted" },
                { key: "6", value: "0", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
