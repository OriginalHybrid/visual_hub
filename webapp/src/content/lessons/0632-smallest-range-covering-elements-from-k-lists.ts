import type { Lesson } from "../../lib/types";

export const smallestRange: Lesson = {
  question: 632,
  statement:
    "You have `k` lists of sorted integers. Find the smallest range `[a, b]` that includes at least one number from each of the lists. A range `[a, b]` is smaller than `[c, d]` when `b - a < d - c`, or when the widths are equal and `a < c`.",
  example: {
    input: "nums = [[4,10,15,24,26],[0,9,12,20],[5,18,22,30]]",
    output: "[20, 24]",
    explanation:
      "24 is from list 0, 20 from list 1 and 22 from list 2 - a width of 4. No range of width 3 contains a value from all three lists.",
  },
  tags: ["Array", "Greedy", "Sliding Window", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "every-left-end",
      name: "Brute force: every left end",
      tagline: "Sort every value with its list id, then for each left end scan right until all lists appear.",
      time: "O(N²)",
      space: "O(N)",
      pseudocode: [
        "flat = sorted (value, list) pairs",
        "best = None",
        "for left in 0..len(flat)-1:",
        "    counts, have = zeros(k), 0",
        "    for right in left..len(flat)-1:",
        "        add flat[right]; have grows when its list is new",
        "        if have == k:",
        "            width = flat[right] - flat[left]",
        "            if best is None or width < best width: best = [flat[left], flat[right]]",
        "            break",
        "return best",
      ],
      code: `def smallest_range(nums):
    flat = sorted((x, i) for i, row in enumerate(nums) for x in row)
    k, best = len(nums), None
    for left in range(len(flat)):
        counts, have = [0] * k, 0
        for right in range(left, len(flat)):
            i = flat[right][1]
            if counts[i] == 0:
                have += 1
            counts[i] += 1
            if have == k:
                lo, hi = flat[left][0], flat[right][0]
                if best is None or hi - lo < best[1] - best[0]:
                    best = [lo, hi]
                break
    return best`,
      steps: [
        {
          title: "Flatten every list into one sorted array",
          body:
            "Pair each value with the list it came from, then sort everything. The small label under each cell is that list id.\n\nThis sorted array is the only structure all three approaches need: a range `[a, b]` covers all lists exactly when some window of this array contains every list id.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "flat (sorted)",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              caption: "value · small label = the list it came from",
            },
            { kind: "vars", items: [{ name: "k", value: "3" }, { name: "best", value: "None" }] },
          ],
        },
        {
          title: "left = 0: grow right until all lists appear",
          body:
            "`right` walks forward, counting how many distinct lists the window `[left..right]` has seen. At `right = 2` the window is `[0, 4, 5]` - lists {1, 0, 2} - so all three are present.\n\nBefore deciding anything, compute the width of this candidate: `5 − 0 = 5`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "lists in window",
              entries: [
                { key: "list 0", value: "4", state: "found" },
                { key: "list 1", value: "0", state: "found" },
                { key: "list 2", value: "5", state: "found" },
              ],
            },
            { kind: "calc", label: "width", left: "5", op: "−", right: "0", result: "5" },
          ],
        },
        {
          title: "No best yet → best = [0, 5]",
          body:
            "`best` is `None`, so the first complete window is simply taken: `best = [0, 5]`.\n\nFrom now on a new window must be **strictly narrower** to replace it. On a tie the smaller left value wins, and `left` only ever grows - so a tie is always kept.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "best", value: "[0, 5]", state: "found" }] },
          ],
        },
        {
          title: "left = 1: [4, 9] → width 5 again",
          body:
            "Start again one cell later. From index 1 the window needs `[4, 5, 9]` to see all lists, closing at `right = 3`.\n\n`9 − 4 = 5`, which is not smaller than the current best width 5 - keep `[0, 5]`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", label: "width", left: "9", op: "−", right: "4", result: "5", verdictText: "5 = 5 → keep [0, 5]" },
          ],
        },
        {
          title: "left = 2: [5, 10] → width 5 again",
          body:
            "From index 2 the first complete window is `[5, 9, 10]`, ending at `right = 4`.\n\n`10 − 5 = 5` - another tie, so `best` stays `[0, 5]`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 4 },
            },
            { kind: "calc", label: "width", left: "10", op: "−", right: "5", result: "5", verdictText: "5 = 5 → keep" },
          ],
        },
        {
          title: "left = 6: [15, 20] → width 5 again",
          body:
            "The starts at 9, 10 and 12 close at 18 with widths 9, 8 and 6 - none beat 5.\n\nAt `left = 6` the window `[15, 18, 20]` covers all lists at `right = 8`. Compute `20 − 15 = 5`: still a tie, `best` is unchanged.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "visited", 7: "visited", 8: "active" },
              pointers: [
                { name: "left", index: 6 },
                { name: "right", index: 8, tone: "mint" },
              ],
              window: { from: 6, to: 8 },
            },
            { kind: "calc", label: "width", left: "20", op: "−", right: "15", result: "5", verdictText: "5 = 5 → keep" },
          ],
        },
        {
          title: "left = 8: [20, 24] → width 4 wins",
          body:
            "At `left = 8` (value 20) the window first covers all lists at `right = 10` (value 24): 20 from list 1, 22 from list 2, 24 from list 0.\n\n`24 − 20 = 4`, which is smaller than 5 - this is the first real improvement, so `best = [20, 24]`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "visited", 9: "visited", 10: "active" },
              pointers: [
                { name: "left", index: 8 },
                { name: "right", index: 10, tone: "mint" },
              ],
              window: { from: 8, to: 10 },
            },
            { kind: "calc", label: "width", left: "24", op: "−", right: "20", result: "4", verdict: "match", verdictText: "4 < 5 → best = [20, 24]" },
          ],
        },
        {
          title: "After 20 no window can cover list 1",
          body:
            "List 1's largest value is 20, at index 8. For every `left` from 9 on, the scan can never see list 1 again, so no window closes - the outer loop just runs out.\n\nReturn the best range recorded: `[20, 24]`.",
          pseudoLine: 11,
          codeLine: 16,
          note: {
            kind: "warn",
            title: "The cost",
            text: "For each of the N left ends the inner scan may walk to the end: O(N²) work. The next approaches reuse that scan instead of restarting it.",
          },
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "found", 9: "found", 10: "found", 11: "out", 12: "out" },
              window: { from: 8, to: 10 },
            },
            { kind: "answer", label: "return", value: "[20, 24]", sub: "width 4" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "Keep one window with per-list counts: grow right until all lists are in, shrink left while they still are.",
      time: "O(N log N)",
      space: "O(N)",
      pseudocode: [
        "flat = sorted (value, list) pairs",
        "counts = zeros(k); have = 0",
        "left, best = 0, None",
        "for right, (x, list) in flat:",
        "    add x; have grows when its list was absent",
        "    while have == k:",
        "        width = x - flat[left].value",
        "        if best is None or width < best width: best = [flat[left].value, x]",
        "        remove flat[left] from counts",
        "        if its list is now empty: have -= 1",
        "        left += 1",
        "return best",
      ],
      code: `def smallest_range(nums):
    flat = sorted((x, i) for i, row in enumerate(nums) for x in row)
    k = len(nums)
    counts, have, left, best = [0] * k, 0, 0, None
    for right, (x, i) in enumerate(flat):
        if counts[i] == 0:
            have += 1
        counts[i] += 1
        while have == k:
            if best is None or x - flat[left][0] < best[1] - best[0]:
                best = [flat[left][0], x]
            j = flat[left][1]
            counts[j] -= 1
            if counts[j] == 0:
                have -= 1
            left += 1
    return best`,
      steps: [
        {
          title: "One window, counts per list",
          body:
            "The brute force restarted its scan for every left end. Instead keep **one** window `[left..right]` and a count of how many window values belong to each list.\n\n`have` is the number of lists with a non-zero count. `right` only moves forward; `left` only moves forward.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "list 0", value: "0" },
                { key: "list 1", value: "0" },
                { key: "list 2", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "have", value: "0 / 3" }, { name: "best", value: "None" }] },
          ],
        },
        {
          title: "right = 2: first window covering all lists",
          body:
            "Adding 0, 4 and 5 brings lists 1, 0 and 2 into the window, so `have` reaches 3 at `right = 2`.\n\nCompute the width of the full window: `5 − 0 = 5`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "list 0", value: "1", state: "found" },
                { key: "list 1", value: "1", state: "found" },
                { key: "list 2", value: "1", state: "found" },
              ],
            },
            { kind: "calc", label: "width", left: "5", op: "−", right: "0", result: "5" },
          ],
        },
        {
          title: "Record [0, 5], then shrink left",
          body:
            "No best exists yet, so `[0, 5]` becomes it. Now the `while` tries to tighten: removing 0 drops list 1's count to 0, so `have` falls to 2 and `left` moves to 1.\n\nWe stop shrinking the moment coverage is lost - a shorter window that misses a list is worthless.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              states: { 0: "out", 1: "visited", 2: "visited" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "list 0", value: "1" },
                { key: "list 1", value: "0", state: "muted" },
                { key: "list 2", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "have", value: "2 / 3", state: "active" }, { name: "best", value: "[0, 5]", state: "found" }] },
          ],
        },
        {
          title: "right = 7: shrink chain 9 → 8 → 6",
          body:
            "After expanding to 18 the window `[3..7]` covers again. Shrinking gives three candidates: `18 − 9 = 9`, `18 − 10 = 8`, `18 − 12 = 6`.\n\nThe last one is shown: `18 − 12 = 6`, still worse than 5, so `best` stays `[0, 5]` and `left` ends at 6.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "visited", 6: "visited", 7: "active" },
              pointers: [
                { name: "left", index: 5 },
                { name: "right", index: 7, tone: "mint" },
              ],
              window: { from: 5, to: 7 },
            },
            { kind: "calc", label: "width", left: "18", op: "−", right: "12", result: "6", verdict: "too-big", verdictText: "6 > 5 → keep [0, 5]" },
          ],
        },
        {
          title: "right = 8: [15, 20] → width 5",
          body:
            "Adding 20 covers all lists again with window `[6..8]`. Compute `20 − 15 = 5`: equal to the best width, so nothing is replaced.\n\nRemoving 15 empties list 0, so `have` drops back to 2 and `left` becomes 7.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "visited", 7: "visited", 8: "active" },
              pointers: [
                { name: "left", index: 6 },
                { name: "right", index: 8, tone: "mint" },
              ],
              window: { from: 6, to: 8 },
            },
            { kind: "calc", label: "width", left: "20", op: "−", right: "15", result: "5", verdictText: "5 = 5 → keep [0, 5]" },
          ],
        },
        {
          title: "right = 10: [20, 24] → width 4 wins",
          body:
            "Adding 24 covers again. The first shrink gives `24 − 18 = 6` - worse. Remove 18 and try again: `24 − 20 = 4`.\n\nThat beats 5, so `best = [20, 24]`. Removing 20 then empties list 1 and the `while` stops.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "visited", 9: "visited", 10: "active" },
              pointers: [
                { name: "left", index: 8 },
                { name: "right", index: 10, tone: "mint" },
              ],
              window: { from: 8, to: 10 },
            },
            { kind: "calc", label: "width", left: "24", op: "−", right: "20", result: "4", verdict: "match", verdictText: "4 < 5 → best = [20, 24]" },
          ],
        },
        {
          title: "List 1 is used up → return best",
          body:
            "The last value of list 1 was 20, already removed from the window. The remaining values 26 and 30 cannot bring list 1 back, so `have` never reaches 3 again and the loop ends.\n\nEvery value enters and leaves the window at most once - after the O(N log N) sort the scan itself is linear.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [0, 4, 5, 9, 10, 12, 15, 18, 20, 22, 24, 26, 30],
              indexLabels: [1, 0, 2, 1, 0, 1, 0, 2, 1, 2, 0, 0, 2],
              states: { 0: "muted", 3: "muted", 5: "muted", 8: "found", 9: "found", 10: "found" },
              window: { from: 8, to: 10 },
              caption: "list 1 has no value after 20 - once 20 leaves the window, coverage is impossible",
            },
            { kind: "answer", label: "return", value: "[20, 24]", sub: "O(N log N) time · O(N) space" },
          ],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Min-heap of row fronts",
      tagline: "Keep one pointer per list in a heap: the smallest front is always on top, so each pop closes exactly one candidate range.",
      time: "O(N log k)",
      space: "O(k)",
      pseudocode: [
        "heap = (first value, row, 0) for every row",
        "hi = max of the k front values",
        "best = None",
        "while heap not empty:",
        "    lo, i, j = pop the smallest front",
        "    width = hi - lo",
        "    if best is None or width < best width:",
        "        best = [lo, hi]",
        "    if row i has no next element: break",
        "    hi = max(hi, next value of row i)",
        "    push (next value, i, j + 1)",
        "return best",
      ],
      code: `import heapq

def smallest_range(nums):
    heap = [(row[0], i, 0) for i, row in enumerate(nums)]
    heapq.heapify(heap)
    hi = max(row[0] for row in nums)
    best = None
    while heap:
        lo, i, j = heapq.heappop(heap)
        width = hi - lo
        if best is None or width < best[1] - best[0]:
            best = [lo, hi]
        if j + 1 == len(nums[i]):
            break
        nxt = nums[i][j + 1]
        hi = max(hi, nxt)
        heapq.heappush(heap, (nxt, i, j + 1))
    return best`,
      steps: [
        {
          title: "Seed the heap with every row's front",
          body:
            "Every list contributes one entry `(value, row, index)` to a min-heap. At any moment the heap holds the smallest not-yet-consumed value of each list.\n\nHere the fronts are 4 (list 0), 0 (list 1) and 5 (list 2). The heap keeps them ordered - 0 is on top.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [4, 10, 15, 24, 26],
                [0, 9, 12, 20, ""],
                [5, 18, 22, 30, ""],
              ],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "compare", "1,4": "muted", "2,4": "muted" },
              caption: "the highlighted cells are the current fronts",
            },
            {
              kind: "hash",
              label: "heap (min on top)",
              entries: [
                { key: "0", value: "list 1 · index 0", state: "active" },
                { key: "4", value: "list 0 · index 0" },
                { key: "5", value: "list 2 · index 0" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "3" }, { name: "best", value: "None" }] },
          ],
        },
        {
          title: "hi = the largest front = 5",
          body:
            "The smallest front is the heap top; the largest front needs one comparison across the k fronts: `max(4, 0, 5) = 5`.\n\nSo every front lies inside `[0, 5]` - the first range that covers all lists. `best` is still empty, so it will be recorded at the first pop.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [4, 10, 15, 24, 26],
                [0, 9, 12, 20, ""],
                [5, 18, 22, 30, ""],
              ],
              states: { "1,0": "active", "2,0": "compare", "1,4": "muted", "2,4": "muted" },
            },
            { kind: "vars", items: [{ name: "hi", value: "5", state: "active" }, { name: "best", value: "None" }] },
          ],
        },
        {
          title: "Range [0, 5]: width 5",
          body:
            "Pop the smallest front, 0. The range that starts at 0 ends at the current largest front 5, so compute `5 − 0 = 5` before deciding.\n\nThere is no best yet - take it. Then 0 is consumed: push list 1's next value 9 and update `hi = max(5, 9) = 9`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [4, 10, 15, 24, 26],
                [0, 9, 12, 20, ""],
                [5, 18, 22, 30, ""],
              ],
              states: { "1,0": "active", "2,0": "compare", "1,4": "muted", "2,4": "muted" },
            },
            { kind: "calc", label: "width", left: "5", op: "−", right: "0", result: "5", verdict: "match", verdictText: "first range → best = [0, 5]" },
            { kind: "vars", items: [{ name: "best", value: "[0, 5]", state: "found" }, { name: "hi", value: "9" }] },
          ],
        },
        {
          title: "Range [4, 9]: width 5 again",
          body:
            "Pop 4 - list 0's front. The range `[4, 9]` has width `9 − 4 = 5`.\n\nIt ties the best, so keep `[0, 5]` (the smaller start). Push list 0's next value 10; `hi` becomes 10.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [4, 10, 15, 24, 26],
                [0, 9, 12, 20, ""],
                [5, 18, 22, 30, ""],
              ],
              states: { "1,0": "out", "0,0": "active", "1,1": "compare", "1,4": "muted", "2,4": "muted" },
            },
            { kind: "calc", label: "width", left: "9", op: "−", right: "4", result: "5", verdictText: "5 = 5 → keep [0, 5]" },
          ],
        },
        {
          title: "Range [5, 10]: still 5",
          body:
            "Pop 5 - list 2's front. Now `10 − 5 = 5`.\n\nAnother tie, so `best` does not change. Push 18 from list 2; it becomes the new maximum, `hi = 18`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [4, 10, 15, 24, 26],
                [0, 9, 12, 20, ""],
                [5, 18, 22, 30, ""],
              ],
              states: { "1,0": "out", "0,0": "out", "2,0": "active", "0,1": "compare", "1,4": "muted", "2,4": "muted" },
            },
            { kind: "calc", label: "width", left: "10", op: "−", right: "5", result: "5", verdictText: "5 = 5 → keep" },
            { kind: "vars", items: [{ name: "hi", value: "18" }] },
          ],
        },
        {
          title: "Range [12, 18]: width 6",
          body:
            "In between, 9 and 10 were popped too: their ranges `[9, 18]` and `[10, 18]` had widths 9 and 8 - both worse.\n\nNow pop 12: `18 − 12 = 6`, still worse than 5. Push 20 from list 1 and `hi` becomes 20.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [4, 10, 15, 24, 26],
                [0, 9, 12, 20, ""],
                [5, 18, 22, 30, ""],
              ],
              states: { "1,0": "out", "0,0": "out", "2,0": "out", "1,1": "out", "0,1": "out", "1,2": "active", "2,1": "compare", "1,4": "muted", "2,4": "muted" },
            },
            { kind: "calc", label: "width", left: "18", op: "−", right: "12", result: "6", verdict: "too-big", verdictText: "6 > 5 → keep [0, 5]" },
          ],
        },
        {
          title: "Range [15, 20]: tie again",
          body:
            "Pop 15 - list 0's front. The largest front is now 20, so `20 − 15 = 5`.\n\nTied again: keep `[0, 5]`. Push 24 and `hi` rises to 24.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [4, 10, 15, 24, 26],
                [0, 9, 12, 20, ""],
                [5, 18, 22, 30, ""],
              ],
              states: { "1,0": "out", "0,0": "out", "2,0": "out", "1,1": "out", "0,1": "out", "1,2": "out", "0,2": "active", "1,3": "compare", "1,4": "muted", "2,4": "muted" },
            },
            { kind: "calc", label: "width", left: "20", op: "−", right: "15", result: "5", verdictText: "5 = 5 → keep" },
          ],
        },
        {
          title: "Range [20, 24]: width 4 → new best",
          body:
            "18 was popped in between: `24 − 18 = 6`, no improvement. Then 20 comes out of the heap.\n\n`24 − 20 = 4` beats 5, so `best = [20, 24]`. But list 1 has no element after 20 - the loop must stop, because no future range can include list 1.",
          pseudoLine: 8,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why the heap is enough",
            text: "Every range that covers all lists has a left end at or before the smallest front. Popping the smallest front and measuring to the largest is therefore the best range that starts there - no other range starting at that value can be narrower.",
          },
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [4, 10, 15, 24, 26],
                [0, 9, 12, 20, ""],
                [5, 18, 22, 30, ""],
              ],
              states: { "1,0": "out", "0,0": "out", "2,0": "out", "1,1": "out", "0,1": "out", "1,2": "out", "0,2": "out", "2,1": "out", "1,3": "active", "0,3": "compare", "1,4": "muted", "2,4": "muted" },
            },
            { kind: "calc", label: "width", left: "24", op: "−", right: "20", result: "4", verdict: "match", verdictText: "4 < 5 → best = [20, 24]" },
            { kind: "vars", items: [{ name: "best", value: "[20, 24]", state: "found" }, { name: "row 1 next", value: "none → break", state: "muted" }] },
          ],
        },
        {
          title: "Return [20, 24]",
          body:
            "The break exits the loop and `best` is returned: `[20, 24]`.\n\nEach of the N values is pushed and popped once, and every heap operation costs O(log k) - much cheaper than sorting everything when k is small.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                [4, 10, 15, 24, 26],
                [0, 9, 12, 20, ""],
                [5, 18, 22, 30, ""],
              ],
              states: { "1,0": "out", "0,0": "out", "2,0": "out", "1,1": "out", "0,1": "out", "1,2": "out", "0,2": "out", "2,1": "out", "1,3": "found", "0,3": "found", "2,2": "found", "1,4": "muted", "2,4": "muted" },
              caption: "24 (list 0), 20 (list 1) and 22 (list 2) fit in [20, 24]",
            },
            { kind: "answer", label: "return", value: "[20, 24]", sub: "O(N log k) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
