import type { Lesson } from "../../lib/types";

export const findTwoNonOverlappingSubArrays: Lesson = {
  question: 1477,
  statement:
    "Given an array of integers `arr` and an integer `target`, find two **non-overlapping** sub-arrays of `arr` that each sum to `target`. Return the minimum possible total length of the two sub-arrays, or `-1` if no such pair exists.",
  example: {
    input: "arr = [3, 2, 2, 4, 3], target = 3",
    output: "2",
    explanation:
      "The sub-arrays [3] at index 0 and [3] at index 4 each sum to 3 and do not overlap, for a total length of 1 + 1 = 2.",
  },
  tags: ["Array", "Hash Table", "Sliding Window", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "List every target window, then try every pair of them.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "for i in range(n):",
        "    total = 0",
        "    for j in range(i, n):",
        "        total += arr[j]",
        "        if total == target: windows.append((i, j))",
        "best = ∞",
        "for every pair (a, b) of windows:",
        "    if a and b do not overlap:",
        "        best = min(best, len(a) + len(b))",
        "return best if best < ∞ else -1",
      ],
      code: `def min_sum_of_lengths(arr, target):
    n = len(arr)
    windows = []
    for i in range(n):
        total = 0
        for j in range(i, n):
            total += arr[j]
            if total == target:
                windows.append((i, j))
    best = float("inf")
    for a in range(len(windows)):
        for b in range(a + 1, len(windows)):
            s1, e1 = windows[a]
            s2, e2 = windows[b]
            if e1 < s2 or e2 < s1:
                best = min(best, e1 - s1 + 1 + e2 - s2 + 1)
    return best if best != float("inf") else -1`,
      steps: [
        {
          title: "Every sub-array is a candidate",
          body:
            "A sub-array is a contiguous slice `arr[i..j]`. The brute force first collects **every** slice whose sum is exactly `target`, then tries all pairs of them.\n\nWith 5 elements there are 5·6/2 = 15 slices to measure - short enough to try them all.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              caption: "15 possible contiguous slices",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "3" },
                { name: "windows", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: 0 + 3",
          body:
            "Fix the start `i = 0` and let `j` walk right, adding each cell to a running `total`.\n\nFirst addition: `total = 0 + 3 = 3`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "total = total + arr[j]", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "3 equals target → record [0..0]",
          body:
            "The running sum matches `target = 3`, so this slice is stored: `windows = [(0, 0)]`.\n\nNothing else is decided yet - `j` keeps extending to see whether a longer slice also sums to 3.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "record (0, 0)",
            },
            { kind: "hash", label: "windows", entries: [{ key: "[0..0]", value: "len 1", state: "new" }] },
          ],
        },
        {
          title: "i = 0 keeps extending: 5, 7, 11, 14",
          body:
            "`j` moves to 1, 2, 3, 4: the sum grows to 5, 7, 11 and 14. Every value is larger than 3, so none is recorded.\n\nOnly exact equality counts - overshooting does not help.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "14" },
                { name: "windows", value: "[(0, 0)]" },
              ],
            },
          ],
        },
        {
          title: "i = 1, 2, 3: no exact hit",
          body:
            "Starting at 1 the sums run 2, 4, 8, 11; starting at 2: 2, 6, 9; starting at 3: 4, 7. None equals 3.\n\nSo far only the very first slice matched.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "i = 1", value: "2, 4, 8, 11" },
                { name: "i = 2", value: "2, 6, 9" },
                { name: "i = 3", value: "4, 7" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 0 + 3",
          body:
            "The last start is the single cell at index 4. Extend `j = 4`: `total = 0 + 3 = 3`.\n\nOne more exact hit.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 4: "active" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 4, to: 4 },
            },
            { kind: "calc", label: "total = total + arr[j]", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "Record the second window [4..4]",
          body:
            "`3` equals `target` again, so `windows = [(0, 0), (4, 4)]`. The enumeration is done - only pair checking remains.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "windows",
              entries: [
                { key: "[0..0]", value: "len 1" },
                { key: "[4..4]", value: "len 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Do they overlap? 0 < 4",
          body:
            "For each pair, check the overlap condition first: `e1 < s2 or e2 < s1`.\n\n`0 < 4` is true, so `[0..0]` ends before `[4..4]` begins - they are disjoint and their lengths may be added.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "found", 4: "found" },
              connectors: [{ from: 0, to: 4, label: "[0..0] then [4..4]", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "disjoint → lengths can add",
            },
          ],
        },
        {
          title: "best = min(∞, 1 + 1) = 2",
          body:
            "The pair's total length is `1 + 1 = 2`, so `best` drops from ∞ to 2.\n\nNo other pair exists, so this is final.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "`best` is finite, so return it: 2. Correct - but listing windows and pairing them costs O(n²) in the worst case, which is too slow for n = 10⁵.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "the two [3] slices at indices 0 and 4",
            },
          ],
        },
      ],
    },
    {
      id: "sliding-window-prefix-windows",
      name: "Sliding window + prefix windows",
      tagline: "Positive values let one window find every target slice; a running prefix minimum pairs them.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "windows = []                # every [left..right] with sum == target",
        "left = total = 0",
        "for right in range(n):",
        "    total += arr[right]",
        "    while total > target:        # values are positive",
        "        total -= arr[left]; left += 1",
        "    if total == target:",
        "        windows.append((left, right))",
        "        total -= arr[left]; left += 1",
        "best = shortest = ∞; p = 0",
        "for start, end in windows:       # windows are in order",
        "    while windows[p] ends before start:",
        "        shortest = min(shortest, len(windows[p])); p += 1",
        "    best = min(best, shortest + end - start + 1)",
        "return best if best < ∞ else -1",
      ],
      code: `def min_sum_of_lengths(arr, target):
    windows = []
    left = total = 0
    for right in range(len(arr)):
        total += arr[right]
        while total > target:
            total -= arr[left]
            left += 1
        if total == target:
            windows.append((left, right))
            total -= arr[left]
            left += 1
    best = float("inf")
    p, shortest = 0, float("inf")
    for start, end in windows:
        while p < len(windows) and windows[p][1] < start:
            shortest = min(shortest, windows[p][1] - windows[p][0] + 1)
            p += 1
        best = min(best, shortest + end - start + 1)
    return best if best != float("inf") else -1`,
      steps: [
        {
          title: "Positive values → slide a window",
          body:
            "Instead of restarting at every index, keep one window `[left..right]` with a running `total`.\n\nBecause every value is positive, adding cells only grows the sum and dropping the leftmost cell only shrinks it - the window never needs to move backwards.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "3" },
                { name: "total", value: "0" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 0: total = 0 + 3 = 3",
          body: "Absorb the first cell: `total = 0 + 3 = 3`. Now the window sum can be compared with the target.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "3 equals target → record [0..0]",
          body:
            "No shrinking is needed (`3` is not greater than `target`), and the sum is exactly right, so the window `[0..0]` is saved with length 1.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "windows", entries: [{ key: "[0..0]", value: "len 1", state: "new" }] },
          ],
        },
        {
          title: "Shrink once: total = 0, left = 1",
          body:
            "After recording, drop `arr[0]` and move `left` past it: `total = 3 - 3 = 0`.\n\nOtherwise the next window would still start at 0 and nothing new could ever be found.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "out" },
              pointers: [{ name: "left", index: 1 }],
            },
            { kind: "calc", left: "3", op: "−", right: "3", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "left", value: "1" },
              ],
            },
          ],
        },
        {
          title: "right = 1: total = 0 + 2 = 2",
          body: "Absorb the next cell: `total = 0 + 2 = 2`, below the target. Nothing to record, nothing to shrink.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "out", 1: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "right = 2: 2 + 2 = 4 → drop arr[1]",
          body:
            "The sum overshoots: `2 + 2 = 4 > 3`. The while loop removes the leftmost cell until the sum fits again: `4 - 2 = 2`, `left = 2`.\n\nNow the window is just `[2..2]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 2, to: 2 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > target → shrink",
            },
            { kind: "vars", items: [{ name: "total after shrink", value: "2" }] },
          ],
        },
        {
          title: "right = 3: 2 + 4 = 6 → drop 2 and 4",
          body:
            "`total = 2 + 4 = 6`, still too big. Remove `arr[2] = 2` → 4, still too big, remove `arr[3] = 4` → 0 with `left = 4`.\n\nThe window is empty, but that is fine - the next cell will refill it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              pointers: [{ name: "left", index: 4 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "4",
              result: "6",
              verdict: "too-big",
              verdictText: "6 > target → shrink twice",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }, { name: "left", value: "4" }] },
          ],
        },
        {
          title: "right = 4: 0 + 3 = 3 → record [4..4]",
          body:
            "Absorbing the last cell gives exactly 3 again, so `windows = [(0, 0), (4, 4)]`.\n\nEvery window with sum 3 has now been found in a single pass.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "found", 4: "found" },
              pointers: [{ name: "right", index: 4, tone: "mint" }],
              window: { from: 4, to: 4 },
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3", verdict: "match", verdictText: "sum = target" },
            {
              kind: "hash",
              label: "windows",
              entries: [
                { key: "[0..0]", value: "len 1" },
                { key: "[4..4]", value: "len 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The shortest window before [4..4]",
          body:
            "Now pair the windows. They are in order, so a pointer `p` sweeps from the front: while a window ends **before** the current start, it is a valid first half - remember the shortest such length.\n\n`[0..0]` ends at 0 < 4 → `shortest = 1`, `p` moves on.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "found", 4: "active" },
              connectors: [{ from: 0, to: 4, label: "first half · second half", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "shortest", value: "1" },
                { name: "p", value: "1" },
              ],
            },
          ],
        },
        {
          title: "best = 1 + 1 = 2",
          body:
            "For the current window: `shortest + length = 1 + (4 - 4 + 1) = 2`.\n\nThat is the minimum over all splits, so `best = 2`.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "Each window is created once and consumed once, so the whole algorithm is O(n) time and O(n) space - the best possible, since the array must be read.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · sliding window + prefix minimum" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums-running-best",
      name: "Prefix sums + running best",
      tagline: "Map each running sum to its latest index; when accu − target was seen, a window ends here.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "prefix = {0: -1}          # running sum → latest index",
        "best_before[i] = shortest target window ending at or before i",
        "result = shortest = ∞",
        "accu = 0",
        "for right in range(n):",
        "    accu += arr[right]",
        "    prefix[accu] = right",
        "    if accu - target in prefix:",
        "        left = prefix[accu - target]     # window [left+1..right]",
        "        shortest = min(shortest, right - left)",
        "        if left != -1:",
        "            result = min(result, best_before[left] + right - left)",
        "    best_before[right] = shortest",
        "return result if result < ∞ else -1",
      ],
      code: `def min_sum_of_lengths(arr, target):
    prefix = {0: -1}
    best_before = [0] * len(arr)
    result = shortest = float("inf")
    accu = 0
    for right in range(len(arr)):
        accu += arr[right]
        prefix[accu] = right
        if accu - target in prefix:
            left = prefix[accu - target]
            shortest = min(shortest, right - left)
            if left != -1:
                result = min(result, best_before[left] + right - left)
        best_before[right] = shortest
    return result if result != float("inf") else -1`,
      steps: [
        {
          title: "Prefix sums remember where each total happened",
          body:
            "`prefix[s]` is the latest index where the running sum was `s`, seeded with `prefix[0] = -1` (the sum before any element).\n\nA window ending at `right` sums to `target` exactly when `accu - target` is already a prefix sum - then the window starts just after that index.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [3, 2, 2, 4, 3] },
            { kind: "hash", label: "prefix", entries: [{ key: "0", value: "-1" }] },
            { kind: "vars", items: [{ name: "target", value: "3" }] },
          ],
        },
        {
          title: "right = 0: accu = 0 + 3 = 3",
          body:
            "Add the current cell to the running sum and store its index: `prefix[3] = 0`.\n\nNow the map knows that a sum of 3 was last seen at index 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "active" },
              pointers: [{ name: "right", index: 0 }],
            },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "-1" },
                { key: "3", value: "0", state: "new" },
              ],
            },
            { kind: "calc", label: "accu = accu + arr[right]", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "Look up accu − target = 3 − 3 = 0",
          body:
            "The partner sum we need is `accu - target = 0`.\n\n0 is in `prefix` (at index -1), so a target window ends at `right = 0`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "-1", state: "found" },
                { key: "3", value: "0" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "3", result: "0" },
          ],
        },
        {
          title: "0 found at −1 → window [0..0], length 1",
          body:
            "`left = -1` is just before the array, so the window is `[0..0]` and its length is `right - left = 0 - (-1) = 1`. It becomes the shortest window so far.\n\nBut `left == -1` means there is no **earlier** window to pair with, so `result` stays ∞. `best_before[0] = 1`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "−", right: "(−1)", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "shortest", value: "1" },
                { name: "result", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "right = 1: accu = 5, look up 2 → miss",
          body:
            "`accu = 3 + 2 = 5`, stored as `prefix[5] = 1`. The partner `5 - 3 = 2` has never been a prefix sum, so no window ends here.\n\n`best_before[1]` stays 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "right", index: 1 }],
            },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "-1" },
                { key: "3", value: "0" },
                { key: "5", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "5", op: "−", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "2 in prefix?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "right = 2: accu = 7, look up 4 → miss",
          body:
            "`accu = 5 + 2 = 7` and `7 - 3 = 4` is not in the map.\n\nStill only one window known, so `best_before[2] = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "right", index: 2 }],
            },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "-1" },
                { key: "3", value: "0" },
                { key: "5", value: "1" },
                { key: "7", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "7", op: "−", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "4 in prefix?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "right = 3: accu = 11, look up 8 → miss",
          body:
            "`accu = 7 + 4 = 11` and `11 - 3 = 8` is absent too.\n\nFour cells read, still one window.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "right", index: 3 }],
            },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "-1" },
                { key: "3", value: "0" },
                { key: "5", value: "1" },
                { key: "7", value: "2" },
                { key: "11", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "11", op: "−", right: "3", result: "8" },
            { kind: "vars", items: [{ name: "8 in prefix?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "right = 4: accu = 14, look up 11",
          body:
            "`accu = 11 + 3 = 14`, stored as `prefix[14] = 4`. The partner is `14 - 3 = 11`.\n\nAnd 11 was the running sum at index 3 - so a window with sum 3 ends here.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "right", index: 4 }],
            },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "-1" },
                { key: "3", value: "0" },
                { key: "5", value: "1" },
                { key: "7", value: "2" },
                { key: "11", value: "3", state: "found" },
                { key: "14", value: "4", state: "new" },
              ],
            },
            { kind: "calc", left: "14", op: "−", right: "3", result: "11" },
          ],
        },
        {
          title: "11 found at 3 → result = 1 + 1 = 2",
          body:
            "`left = 3`, so the new window is `[4..4]` with length 1. `shortest` stays 1, and `best_before[3] = 1` is the shortest window ending before index 3.\n\n`result = min(∞, 1 + (4 - 3)) = 2`: one window on each side of the split.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 2, 4, 3],
              states: { 0: "found", 4: "found" },
              window: { from: 4, to: 4 },
              connectors: [{ from: 0, to: 4, label: "best_before[3] · [4..4]", tone: "mint" }],
            },
            {
              kind: "array",
              label: "best_before",
              values: ["1", "1", "1", "1", "·"],
              states: { 3: "found" },
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "calc", left: "1", op: "+", right: "(4 − 3)", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "Every index is visited once and each lookup is O(1) on average: O(n) time, O(n) space. `result` is finite, so return 2.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) prefix map + best_before" },
          ],
        },
      ],
    },
  ],
};
