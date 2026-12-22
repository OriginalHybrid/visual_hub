import type { Lesson } from "../../lib/types";

export const maxConsecutiveOnesIII: Lesson = {
  question: 1004,
  statement:
    "Given a binary array `nums` and an integer `k`, return the maximum number of consecutive `1`s in the array if you can flip at most `k` `0`s.",
  example: {
    input: "nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2",
    output: "6",
    explanation:
      "Flip the 0 at index 5 and the 0 at index 10: indices 5..10 all become 1s, a run of 6. No window with at most two zeros is longer.",
  },
  tags: ["Array", "Binary Search", "Sliding Window", "Prefix Sum"],
  approaches: [
    {
      id: "try-every-start",
      name: "Try every start",
      tagline: "For each left end, extend right while at most k zeros are inside. Keep the longest.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for left in range(n):",
        "    zeros = 0",
        "    for right in range(left, n):",
        "        if nums[right] == 0:",
        "            zeros += 1",
        "        if zeros > k:",
        "            break",
        "        best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def longest_ones(nums, k):
    best = 0
    for left in range(len(nums)):
        zeros = 0
        for right in range(left, len(nums)):
            if nums[right] == 0:
                zeros += 1
            if zeros > k:
                break
            best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "left = 0: open the first window",
          body:
            "A window is any slice `[left..right]`. The plan: try every left end, push right as far as possible, and keep the longest slice that holds at most `k = 2` zeros - exactly the zeros we could flip.\n\nFix `left = 0`, reset `zeros = 0`, and start with `right` on the same cell.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "left", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "zeros", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 4: two zeros fit → best = 5",
          body:
            "`right` walks 0, 1, 2 - all ones, so `zeros` stays 0. Then come the zeros: at `right = 3` the counter goes 0 → 1, at `right = 4` it goes 1 → 2.\n\n`zeros = 2` equals `k`, so the check `zeros > k` fails and the window `[0..4]` is recorded: `4 - 0 + 1 = 5` cells, `best = 5`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            {
              kind: "calc",
              label: "zeros after nums[4]",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 = k → window still legal",
            },
            { kind: "vars", items: [{ name: "zeros", value: "2" }, { name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "right = 5: a third zero",
          body:
            "`nums[5]` is another 0. Before deciding anything, do the increment the code would do: `2 + 1 = 3`.\n\nNow `zeros = 3` is one more than `k = 2` - this window can no longer be fixed by flipping.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 3: "compare", 4: "compare", 5: "active" },
              pointers: [{ name: "right", index: 5, tone: "mint" }],
              window: { from: 0, to: 4 },
              caption: "the window still shown is the last legal one",
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "too-big", verdictText: "3 > k = 2" },
          ],
        },
        {
          title: "zeros > k → break",
          body:
            "The check `3 > 2` is true, so `break` ends the inner loop: no window starting at `left = 0` can be longer.\n\nThe outer loop moves `left` to 1. Its best window is `[1..4]`, length 4, because it starts one cell later inside the same block of zeros.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "out" },
              pointers: [{ name: "left", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "3", state: "muted" },
                { name: "best", value: "5" },
              ],
            },
          ],
        },
        {
          title: "left = 4: restart after the dead ends",
          body:
            "The starts at `left = 1`, 2 and 3 only re-enter the same three-zero block, so their best lengths are 4, 3 and 2 - none beats 5.\n\nAt `left = 4` a fresh window opens and `zeros` resets to 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active" },
              pointers: [{ name: "left", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "0" },
                { name: "best", value: "5" },
              ],
            },
          ],
        },
        {
          title: "right = 9: window [4..9] → best = 6",
          body:
            "From `left = 4`: `right = 4` and 5 are zeros (`zeros = 2`), then `right = 6..9` are ones. At `right = 9` the window is `9 - 4 + 1 = 6` cells long.\n\nThat beats 5, so `best` becomes 6.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 4: "compare", 5: "compare", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 9, tone: "mint" },
              ],
              window: { from: 4, to: 9 },
            },
            { kind: "vars", items: [{ name: "zeros", value: "2" }, { name: "best", value: "6", state: "found" }] },
          ],
        },
        {
          title: "right = 10: third zero again",
          body:
            "One more zero: `2 + 1 = 3 > k`, so the inner loop breaks once more. Afterwards `left = 5` reaches the same length 6 with `[5..10]`, and every later start is shorter.\n\n`best` stays 6.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 4: "visited", 5: "visited", 10: "active" },
              pointers: [{ name: "right", index: 10, tone: "mint" }],
              window: { from: 4, to: 9 },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "too-big", verdictText: "3 > k = 2" },
          ],
        },
        {
          title: "Return best = 6",
          body:
            "Every left end has been tried and 6 is the longest legal window.\n\nNotice the waste: for each start the same zeros are counted again from scratch, which is what makes this O(n²).",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 5: "found", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "window [4..9] or [5..10] with two zeros flipped" },
          ],
        },
      ],
    },
    {
      id: "prefix-plus-binary-search",
      name: "Prefix zeros + binary search",
      tagline: "Count zeros up to every index once, then binary-search the earliest left edge that keeps the window within k.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "prefix[i] = zeros in nums[0:i]      # n + 1 values",
        "best = 0",
        "for right in range(n):",
        "    need = prefix[right + 1] - k",
        "    left = first index with prefix[left] >= need",
        "    best = max(best, right - left + 1)",
        "return best",
      ],
      code: `from bisect import bisect_left

def longest_ones(nums, k):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + (x == 0))
    best = 0
    for right in range(len(nums)):
        need = prefix[right + 1] - k
        left = bisect_left(prefix, need)
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "Prefix zeros: one pass of counting",
          body:
            "`prefix[i]` = how many zeros sit in `nums[0:i]`. It has one extra slot at the front: `prefix[0] = 0`.\n\nWhy bother? The zeros inside `[left..right]` become `prefix[right + 1] - prefix[left]` - a subtraction instead of a re-scan. And since prefix never decreases, we can binary-search it.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 0, 0, 1, 2, 3, 3, 3, 3, 3, 4],
              caption: "prefix[i] = zeros in nums[0:i] · e.g. prefix[6] = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 4: need = 2 − 2 = 0",
          body:
            "For a window ending at `right = 4`, the zeros inside are `prefix[5] - prefix[left] = 2 - prefix[left]`. To keep that at most `k = 2` we need `prefix[left] >= 2 - 2 = 0`.\n\nCompute `need` first - it is the smallest prefix value the left edge may have.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 4: "active" },
              pointers: [{ name: "right", index: 4, tone: "mint" }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 0, 0, 1, 2, 3, 3, 3, 3, 3, 4],
              states: { 5: "active" },
              pointers: [{ name: "right+1", index: 5 }],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
          ],
        },
        {
          title: "Binary search 0 → left = 0",
          body:
            "`prefix` is non-decreasing, so `bisect_left` finds the first index with `prefix[i] >= 0`: it is index 0.\n\nThe window `[0..4]` is legal and `4 - 0 + 1 = 5` cells long → `best = 5`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 0: "visited", 3: "compare", 4: "compare" },
              window: { from: 0, to: 4 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 0, 0, 1, 2, 3, 3, 3, 3, 3, 4],
              states: { 0: "found" },
              pointers: [{ name: "left", index: 0 }],
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "right = 5: need = 3 − 2 = 1",
          body:
            "`nums[5]` is another zero, so `prefix[6] = 3`. Now the left edge must satisfy `prefix[left] >= 3 - 2 = 1`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 5: "active" },
              pointers: [{ name: "right", index: 5, tone: "mint" }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 0, 0, 1, 2, 3, 3, 3, 3, 3, 4],
              states: { 6: "active" },
              pointers: [{ name: "right+1", index: 6 }],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "First prefix ≥ 1 is index 4",
          body:
            "`prefix[4] = 1` is the earliest value that reaches 1 (indices 0-3 hold 0), so `left = 4`.\n\nThe window `[4..5]` has exactly two zeros - legal, but only `5 - 4 + 1 = 2` long, so `best` stays 5.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 4: "compare", 5: "compare" },
              window: { from: 4, to: 5 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 0, 0, 1, 2, 3, 3, 3, 3, 3, 4],
              states: { 4: "found" },
              pointers: [{ name: "left", index: 4 }],
            },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "right = 9: need = 1 again → best = 6",
          body:
            "By `right = 9`, `prefix[10] = 3` (the same three zeros), so `need = 3 - 2 = 1` and the search returns `left = 4` again.\n\nLength `9 - 4 + 1 = 6` beats 5: `best = 6`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 4: "compare", 5: "compare", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "right", index: 9, tone: "mint" }],
              window: { from: 4, to: 9 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 0, 0, 1, 2, 3, 3, 3, 3, 3, 4],
              states: { 4: "found", 10: "active" },
              pointers: [{ name: "left", index: 4 }],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "6", state: "found" }] },
          ],
        },
        {
          title: "right = 10: need = 4 − 2 = 2 → left = 5",
          body:
            "The final zero makes `prefix[11] = 4`, so `need = 2`. The first prefix value ≥ 2 is at index 5 → `left = 5`.\n\nWindow `[5..10]` is 6 long again - `best` stays 6.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 10: "active" },
              pointers: [{ name: "right", index: 10, tone: "mint" }],
              window: { from: 5, to: 10 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 0, 0, 1, 2, 3, 3, 3, 3, 3, 4],
              states: { 5: "found", 11: "active" },
              pointers: [{ name: "left", index: 5 }],
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "Return best = 6",
          body:
            "One O(n) pass builds the prefix, then one O(log n) search per right edge → O(n log n) time and O(n) space.\n\nThe sliding window on the next tab removes the log factor by never re-searching.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "One window that only moves forward: grow right, shrink left only while it holds more than k zeros.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left, zeros, best = 0, 0, 0",
        "for right in range(n):",
        "    if nums[right] == 0:",
        "        zeros += 1",
        "    while zeros > k:",
        "        if nums[left] == 0:",
        "            zeros -= 1",
        "        left += 1",
        "    best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def longest_ones(nums, k):
    left, zeros, best = 0, 0, 0
    for right, x in enumerate(nums):
        if x == 0:
            zeros += 1
        while zeros > k:
            if nums[left] == 0:
                zeros -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "right = 0: open the window",
          body:
            "Instead of restarting for every left end, keep **one** window `[left..right]`. `right` always moves forward; `left` moves only when the window holds too many zeros.\n\nStart with `left = 0`, `zeros = 0`, `best = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "zeros", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 4: second zero → zeros = 2",
          body:
            "`right = 3` added the first zero (0 → 1); `right = 4` adds the second: `1 + 1 = 2`.\n\n`2` is not greater than `k = 2`, so the window survives and `best = 4 - 0 + 1 = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 3: "compare", 4: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 = k → still valid" },
            { kind: "vars", items: [{ name: "zeros", value: "2" }, { name: "best", value: "5" }] },
          ],
        },
        {
          title: "right = 5: third zero → zeros = 3",
          body:
            "`nums[5]` is another zero: `2 + 1 = 3`.\n\nNow `zeros > k`, so the window `[0..5]` is over budget - the while loop has work to do.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 5: "active" },
              pointers: [{ name: "right", index: 5, tone: "mint" }],
              window: { from: 0, to: 5 },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "too-big", verdictText: "3 > k = 2" },
            { kind: "vars", items: [{ name: "zeros", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Shrink: nums[0] = 1 is not a zero",
          body:
            "The while loop examines the left edge before dropping it: `nums[0] == 0` is false, so `zeros` stays 3 - only `left` advances to 1.\n\nThe window is `[1..5]`, still holding three zeros.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 0: "out" },
              pointers: [{ name: "left", index: 1 }],
              window: { from: 1, to: 5 },
            },
            { kind: "vars", items: [{ name: "zeros", value: "3" }, { name: "left", value: "1" }] },
          ],
        },
        {
          title: "left sweeps 1 → 2 → 3 over ones",
          body:
            "`nums[1]` and `nums[2]` are also ones, so two more checks drop nothing: `left` becomes 2 then 3.\n\nThe window `[3..5]` still has three zeros - the loop keeps going.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [{ name: "left", index: 3 }],
              window: { from: 3, to: 5 },
            },
            { kind: "vars", items: [{ name: "zeros", value: "3" }, { name: "left", value: "3" }] },
          ],
        },
        {
          title: "nums[3] = 0 leaves → zeros = 2",
          body:
            "Finally a zero at the left edge: dropping it costs one zero, `3 - 1 = 2`, and `left` becomes 4.\n\nThe window `[4..5]` is legal again (length 2), so `best` stays 5.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              pointers: [{ name: "left", index: 4 }],
              window: { from: 4, to: 5 },
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdict: "match", verdictText: "back within k" },
            { kind: "vars", items: [{ name: "zeros", value: "2" }, { name: "best", value: "5" }] },
          ],
        },
        {
          title: "right = 9: four ones → best = 6",
          body:
            "Indices 6, 7, 8, 9 are all ones: no zeros are added, the window simply grows. At `right = 9` it is `9 - 4 + 1 = 6` long.\n\n`best` becomes 6.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 9, tone: "mint" },
              ],
              window: { from: 4, to: 9 },
            },
            { kind: "vars", items: [{ name: "zeros", value: "2" }, { name: "best", value: "6", state: "found" }] },
          ],
        },
        {
          title: "right = 10: third zero again",
          body:
            "The last cell is a zero: `2 + 1 = 3`. Over budget once more, so the while loop runs again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 10: "active" },
              pointers: [{ name: "right", index: 10, tone: "mint" }],
              window: { from: 4, to: 10 },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "too-big", verdictText: "3 > k = 2" },
          ],
        },
        {
          title: "Drop the zero at index 4 → zeros = 2",
          body:
            "`nums[4]` is a zero, so it leaves the window: `3 - 1 = 2`, `left` becomes 5.\n\nWindow `[5..10]` is 6 long again - `best` stays 6.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 4: "out" },
              pointers: [{ name: "left", index: 5 }],
              window: { from: 5, to: 10 },
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdict: "match", verdictText: "back within k" },
            { kind: "vars", items: [{ name: "zeros", value: "2" }, { name: "best", value: "6" }] },
          ],
        },
        {
          title: "Return best = 6",
          body:
            "`right` visited each cell once and `left` only ever moved forward - each cell enters and leaves the window at most once, so the total work is about 2n.\n\nThat is O(n) time with O(1) extra space, the expected interview solution.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
              states: { 5: "found", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found" },
              window: { from: 5, to: 10 },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
