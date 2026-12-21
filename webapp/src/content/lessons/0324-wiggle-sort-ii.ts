import type { Lesson } from "../../lib/types";

export const wiggleSortII: Lesson = {
  question: 324,
  statement:
    "Given an integer array `nums`, reorder it so that `nums[0] < nums[1] > nums[2] < nums[3] > ...`. You may assume the input always has a valid answer, and any valid arrangement is accepted.",
  example: {
    input: "nums = [1, 5, 1, 1, 6, 4]",
    output: "[1, 6, 1, 5, 1, 4]",
    explanation: "1 < 6 > 1 < 5 > 1 < 4. Other arrangements such as [1, 4, 1, 5, 1, 6] are equally valid.",
  },
  tags: ["Array", "Sorting", "Quickselect", "Divide and Conquer"],
  approaches: [
    {
      id: "sort-interleave",
      name: "Sort + interleave halves",
      tagline: "Sort, split at the median, then weave the two halves together - biggest of each half first.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "nums.sort()                      # ascending order",
        "mid = (n - 1) // 2                # last index of the lower half",
        "small = nums[:mid+1] reversed     # lower half, biggest first",
        "large = nums[mid+1:] reversed     # upper half, biggest first",
        "nums[::2]  = small               # even slots ← small",
        "nums[1::2] = large               # odd slots ← large",
        "return nums",
      ],
      code: `def wiggle_sort(nums):
    nums.sort()
    mid = (len(nums) - 1) // 2
    small = nums[:mid + 1][::-1]
    large = nums[mid + 1:][::-1]
    nums[::2] = small
    nums[1::2] = large
    return nums`,
      steps: [
        {
          title: "Sort ascending",
          body:
            "A wiggle needs small values in the valleys (even indices) and big values in the peaks (odd indices). Sorting lines every value up from smallest to largest, which makes that split trivial.\n\nInput [1, 5, 1, 1, 6, 4] becomes [1, 1, 1, 4, 5, 6].",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums (input)", values: [1, 5, 1, 1, 6, 4] },
            { kind: "array", label: "nums after sort()", values: [1, 1, 1, 4, 5, 6], states: { 0: "muted", 1: "muted", 2: "muted", 3: "active", 4: "active", 5: "active" } },
            { kind: "vars", items: [{ name: "n", value: "6" }, { name: "pattern", value: "< > < > <" }] },
          ],
        },
        {
          title: "mid = (6 − 1) // 2 = 2",
          body:
            "The split point is `mid = (n - 1) // 2 = 2`. Everything up to `mid` is the **lower half** (3 values), everything after is the **upper half** (3 values).\n\nFor even `n` the lower half is the bigger one - it holds the median itself, which is exactly the value that must not end up next to its twin.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 1, 4, 5, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "mid", index: 2 }],
            },
            { kind: "calc", left: "(6 − 1)", op: "//", right: "2", result: "2", verdictText: "floor division" },
            { kind: "vars", items: [{ name: "lower half", value: "3 values" }, { name: "upper half", value: "3 values" }] },
          ],
        },
        {
          title: "Lower half, biggest first: [1, 1, 1]",
          body:
            "`nums[:mid+1]` is `[1, 1, 1]`; reversing gives `[1, 1, 1]` - the biggest of the lower half comes first. This slice will land on the even (valley) slots.\n\nWhy reverse? Because the values closest to the median are the dangerous ones: they must sit as far apart as possible.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 1, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "vars", items: [{ name: "small", value: "[1, 1, 1]", state: "new" }] },
          ],
        },
        {
          title: "Upper half, biggest first: [6, 5, 4]",
          body:
            "`nums[mid+1:]` is `[4, 5, 6]`; reversed it is `[6, 5, 4]`. This slice lands on the odd (peak) slots.\n\nNow picture the forward order instead: weaving [1, 1, 1] with [4, 5, 6] gives [1, 4, 1, 5, 1, 6] - fine here. But on [4, 5, 5, 6] forward weaving gives [4, 5, 5, 6], where 5 is not strictly greater than 5. Reversing keeps the two 5s apart.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Duplicates live near the median",
            text: "The only values that can collide are the ones equal to the median. Reversing pushes them to opposite ends of the weave.",
          },
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 1, 4, 5, 6],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "small", value: "[1, 1, 1]" }, { name: "large", value: "[6, 5, 4]", state: "new" }] },
          ],
        },
        {
          title: "Fill the valleys (even slots)",
          body:
            "Slice assignment `nums[::2] = small` writes the lower half into indices 0, 2, 4. Valleys only ever need to be small - their neighbours are both from the upper half.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, "·", 1, "·", 1, "·"],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted", 4: "found", 5: "muted" },
              caption: "· = not written yet",
            },
            { kind: "vars", items: [{ name: "nums[::2]", value: "[1, 1, 1]" }] },
          ],
        },
        {
          title: "Fill the peaks (odd slots)",
          body:
            "`nums[1::2] = large` writes [6, 5, 4] into indices 1, 3, 5. Every peak now holds a value from the upper half, and every valley a value from the lower half.\n\nEvery upper-half value is at least every lower-half value, and because both halves were reversed, equal values end up far apart - so each peak is strictly greater than both of its neighbours.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 6, 1, 5, 1, 4],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "found", 4: "muted", 5: "found" },
            },
            { kind: "vars", items: [{ name: "nums[1::2]", value: "[6, 5, 4]" }] },
          ],
        },
        {
          title: "Check every adjacent pair",
          body:
            "`1 < 6`, `6 > 1`, `1 < 5`, `5 > 1`, `1 < 4` - the pattern holds everywhere.\n\nSorting dominates: O(n log n) time, plus an O(n) copy for the two slices.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 6, 1, 5, 1, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              connectors: [
                { from: 0, to: 1, label: "1<6", tone: "mint" },
                { from: 1, to: 2, label: "6>1", tone: "accent" },
                { from: 2, to: 3, label: "1<5", tone: "mint" },
                { from: 3, to: 4, label: "5>1", tone: "accent" },
                { from: 4, to: 5, label: "1<4", tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "[1, 6, 1, 5, 1, 4]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "median-virtual-index",
      name: "Median + virtual index",
      tagline: "Find the median, then weave in place: the virtual index order visits peaks first.",
      time: "O(n) on average",
      space: "O(1)",
      pseudocode: [
        "median = quickselect(nums, (n-1)//2)   # 3-way partition",
        "N = n if n is odd else n + 1           # virtual length must be odd",
        "idx(i) = (1 + 2*i) % N                 # virtual → real index",
        "i = j = 0;  m = n - 1",
        "while j <= m:",
        "    v = nums[idx(j)]",
        "    if v > median:",
        "        swap idx(i), idx(j);  i += 1;  j += 1",
        "    elif v < median:",
        "        swap idx(j), idx(m);  m -= 1",
        "    else:",
        "        j += 1",
        "return nums",
      ],
      code: `import random

def median_of(nums):
    k, lo, hi = (len(nums) - 1) // 2, 0, len(nums) - 1
    while lo < hi:
        p = nums[random.randint(lo, hi)]
        lt, i, gt = lo, lo, hi
        while i <= gt:
            if nums[i] < p:
                nums[lt], nums[i] = nums[i], nums[lt]
                lt, i = lt + 1, i + 1
            elif nums[i] > p:
                nums[i], nums[gt] = nums[gt], nums[i]
                gt -= 1
            else:
                i += 1
        if lt <= k <= gt:
            return p
        if k < lt:
            hi = lt - 1
        else:
            lo = gt + 1
    return nums[k]

def wiggle_sort(nums):
    n = len(nums)
    median = median_of(nums)
    N = n if n % 2 else n + 1
    idx = lambda i: (1 + 2 * i) % N

    i = j = 0
    m = n - 1
    while j <= m:
        v = nums[idx(j)]
        if v > median:
            nums[idx(i)], nums[idx(j)] = nums[idx(j)], nums[idx(i)]
            i += 1
            j += 1
        elif v < median:
            nums[idx(j)], nums[idx(m)] = nums[idx(m)], nums[idx(j)]
            m -= 1
        else:
            j += 1
    return nums`,
      steps: [
        {
          title: "Find the median: k = (6 − 1) // 2 = 2",
          body:
            "The split point from the previous approach is the **median** - the value at sorted index 2. Sorting would find it, but quickselect does the same job in O(n) on average: pick a pivot and 3-way partition into smaller | equal | larger.\n\nWith pivot 1 the three 1s land in the middle region [0..2]. Since k = 2 lies inside it, the median is 1. The partition reshuffled the rest to [1, 1, 1, 6, 4, 5] - the weave does not care about the order of the non-medians.",
          pseudoLine: 1,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "nums after partition (pivot 1)",
              values: [1, 1, 1, 6, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "k", index: 2 }],
            },
            { kind: "vars", items: [{ name: "median", value: "1", state: "found" }, { name: "equal region", value: "[0..2]" }, { name: "k = 2 inside?", value: "yes" }] },
          ],
        },
        {
          title: "N = 7 because n = 6 is even",
          body:
            "The virtual mapping uses a modulus `N`: the smallest odd number `>= n`. For odd `n` it is just `n`; for even `n` it is `n + 1`.\n\nHere `6` is even, so `N = 6 + 1 = 7`.",
          pseudoLine: 2,
          codeLine: 28,
          visual: [
            { kind: "calc", label: "N", left: "6", op: "+", right: "1", result: "7", verdictText: "n is even → N = n + 1" },
            { kind: "vars", items: [{ name: "n", value: "6" }, { name: "N", value: "7" }, { name: "N % 2", value: "1" }] },
          ],
        },
        {
          title: "idx(i) = (1 + 2·i) % 7",
          body:
            "The virtual index walks the array in **steps of 2**, wrapping around: real indices 1, 3, 5, 0, 2, 4 for i = 0, 1, 2, 3, 4, 5.\n\nLook at the order: every odd (peak) slot comes first, then every even (valley) slot. Filling the virtual order from the front therefore fills peaks before valleys - which is exactly what lets the median values spread out.",
          pseudoLine: 3,
          codeLine: 29,
          visual: [
            {
              kind: "matrix",
              label: "virtual → real",
              rows: [
                ["i", 0, 1, 2, 3, 4, 5],
                ["idx(i)", 1, 3, 5, 0, 2, 4],
                ["slot", "peak", "peak", "peak", "valley", "valley", "valley"],
              ],
              states: { "2,1": "active", "2,2": "active", "2,3": "active", "2,4": "muted", "2,5": "muted", "2,6": "muted" },
            },
            { kind: "calc", left: "(1 + 2·1)", op: "%", right: "7", result: "3" },
          ],
        },
        {
          title: "j = 0: v = nums[idx(0)] = nums[1] = 1",
          body:
            "Read the value at the current virtual position: `idx(0) = 1`, and `nums[1] = 1`.\n\nCompare with the median: `1 == 1`. Values equal to the median stay where they are - moving them could put two equal values side by side - so the only action is `j += 1`.",
          pseudoLine: 12,
          codeLine: 43,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 6, 4, 5],
              states: { 1: "active" },
              pointers: [{ name: "idx(j)", index: 1 }],
            },
            { kind: "calc", label: "idx(0)", left: "(1 + 2·0)", op: "%", right: "7", result: "1" },
            { kind: "vars", items: [{ name: "v", value: "1" }, { name: "v vs median", value: "1 = 1 → equal", state: "muted" }, { name: "j", value: "0 → 1" }] },
          ],
        },
        {
          title: "j = 1: v = nums[3] = 6 > 1 → swap to the first peak",
          body:
            "`idx(1) = 3`, `nums[3] = 6`, and `6 > 1`. Big values belong at the **front** of the virtual order, where the write pointer `i` is.\n\nSwap `nums[idx(0)] = nums[1]` with `nums[idx(1)] = nums[3]`, then advance both: `i = 1`, `j = 2`.",
          pseudoLine: 8,
          codeLine: 36,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 6, 1, 1, 4, 5],
              states: { 1: "found", 3: "active" },
              connectors: [{ from: 1, to: 3, label: "6 ↔ 1", tone: "amber" }],
            },
            { kind: "calc", label: "idx(1)", left: "(1 + 2·1)", op: "%", right: "7", result: "3" },
            { kind: "vars", items: [{ name: "v", value: "6" }, { name: "6 > 1", value: "True", state: "found" }, { name: "i, j", value: "1, 2" }] },
          ],
        },
        {
          title: "j = 2: v = nums[5] = 5 > 1 → swap to the second peak",
          body:
            "`idx(2) = 5`, `nums[5] = 5 > 1`. The next big value goes to virtual position 2, whose real index is `idx(1) = 3`.\n\nSwap indices 5 and 3: the array becomes [1, 6, 1, 5, 4, 1], with `i = 2`, `j = 3`.",
          pseudoLine: 8,
          codeLine: 36,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 6, 1, 5, 4, 1],
              states: { 3: "found", 5: "active" },
              connectors: [{ from: 3, to: 5, label: "5 ↔ 1", tone: "amber" }],
            },
            { kind: "calc", label: "idx(2)", left: "(1 + 2·2)", op: "%", right: "7", result: "5" },
            { kind: "vars", items: [{ name: "v", value: "5" }, { name: "5 > 1", value: "True", state: "found" }, { name: "i, j", value: "2, 3" }] },
          ],
        },
        {
          title: "j = 3, 4: both medians → skip",
          body:
            "`idx(3) = 0` and `nums[0] = 1`; `idx(4) = 2` and `nums[2] = 1`. Both equal the median, so nothing moves and `j` runs to 5.\n\nTwo peak slots already hold 6 and 5; the third still holds a median and will be fixed at `j = 5`.",
          pseudoLine: 12,
          codeLine: 43,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 6, 1, 5, 4, 1],
              states: { 0: "active", 2: "active" },
              pointers: [{ name: "idx(j)", index: 2 }],
            },
            { kind: "vars", items: [{ name: "v at j=3", value: "nums[0] = 1" }, { name: "v at j=4", value: "nums[2] = 1" }, { name: "j", value: "3 → 5" }] },
          ],
        },
        {
          title: "j = 5: v = nums[4] = 4 > 1 → last swap",
          body:
            "`idx(5) = 4`, `nums[4] = 4 > 1`. The last big value goes to virtual position `i = 2`, real index `idx(2) = 5`.\n\nSwap indices 4 and 5: [1, 6, 1, 5, 1, 4]. Now `i = 3`, `j = 6`, and `j > m = 5`, so the loop stops. In this example the median was the minimum, so the `v < median` branch never fired - on other inputs it parks small values at the **back** of the virtual order, which maps to the remaining valley slots.",
          pseudoLine: 8,
          codeLine: 36,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 6, 1, 5, 1, 4],
              states: { 4: "active", 5: "found" },
              connectors: [{ from: 4, to: 5, label: "4 ↔ 1", tone: "amber" }],
            },
            { kind: "calc", label: "idx(5)", left: "(1 + 2·5)", op: "%", right: "7", result: "4" },
            { kind: "vars", items: [{ name: "m", value: "5" }, { name: "j", value: "6 → stop" }] },
          ],
        },
        {
          title: "Verify the wiggle",
          body:
            "`1 < 6 > 1 < 5 > 1 < 4` - valid. Peaks (odd slots) received the upper half, valleys (even slots) the lower half, and equal medians were kept apart by the virtual order.\n\nQuickselect is O(n) on average and the weave touches each cell once, so the whole thing is O(n) average time with O(1) extra space.",
          pseudoLine: 13,
          codeLine: 44,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 6, 1, 5, 1, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              connectors: [
                { from: 0, to: 1, label: "1<6", tone: "mint" },
                { from: 1, to: 2, label: "6>1", tone: "accent" },
                { from: 2, to: 3, label: "1<5", tone: "mint" },
                { from: 3, to: 4, label: "5>1", tone: "accent" },
                { from: 4, to: 5, label: "1<4", tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "[1, 6, 1, 5, 1, 4]", sub: "O(n) average time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
