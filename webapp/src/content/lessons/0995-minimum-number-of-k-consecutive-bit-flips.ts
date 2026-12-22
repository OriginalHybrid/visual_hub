import type { Lesson } from "../../lib/types";

export const minKConsecutiveBitFlips: Lesson = {
  question: 995,
  statement:
    "You are given a binary array `nums` and an integer `k`. A k-bit flip picks a window of length `k` and flips every bit inside it (0 becomes 1, 1 becomes 0). Return the minimum number of k-bit flips needed so that `nums` contains no `0`, or `-1` if that is impossible.",
  example: {
    input: "nums = [0,1,0], k = 1",
    output: "2",
    explanation: "Flip the window [0] → [1,1,0], then the window [2] → [1,1,1]. Two flips.",
  },
  tags: ["Array", "Greedy", "Sliding Window", "Bit Manipulation"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate the flips",
      tagline: "Scan left to right; whenever the current bit is 0, flip the k-window that starts there.",
      time: "O(nk)",
      space: "O(n)",
      pseudocode: [
        "flips = 0",
        "for i from 0 to n-1:",
        "    if nums[i] == 0:",
        "        if i + k > n: return -1",
        "        flip nums[i .. i+k-1]",
        "        flips += 1",
        "return flips",
      ],
      code: `def min_k_bit_flips(nums, k):
    nums = nums[:]
    n = len(nums)
    flips = 0
    for i in range(n):
        if nums[i] == 0:
            if i + k > n:
                return -1
            for j in range(i, i + k):
                nums[j] ^= 1
            flips += 1
    return flips`,
      steps: [
        {
          title: "Left to right, fix every 0",
          body:
            "Only a window starting at i - or earlier, already decided - can change `nums[i]`. So when `nums[i]` is 0, the only remaining choice is to flip the window starting at i: greediness is forced, not a heuristic.\n\nWe work on a copy so the caller's list is untouched.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "flips", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: bit 0 → does the window fit?",
          body:
            "`nums[0] = 0`, so a flip is needed. Before flipping, check the window `[i, i+k)` = `[0, 1)`: it ends at `0 + 1 = 1`, and 1 ≤ 3.\n\nIf it did not fit, this 0 could never be fixed → return -1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              label: "window end = i + k",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "1 ≤ n = 3 → the window fits",
            },
          ],
        },
        {
          title: "Flip nums[0] → flips = 1",
          body: "Flip every bit in the window (k = 1, so just `nums[0]`): 0 → 1. `flips` becomes 1.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "flips", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: bit is 1 → skip",
          body: "`nums[1] = 1` already - no flip needed, `flips` stays 1.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "flips", value: "1" }] },
          ],
        },
        {
          title: "i = 2: bit 0 → window fits",
          body:
            "`nums[2] = 0`. The window `[2, 3)` ends at `2 + 1 = 3`, and 3 ≤ 3 → it fits, so flip.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0],
              states: { 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 2 },
            },
            {
              kind: "calc",
              label: "window end = i + k",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdictText: "3 ≤ n = 3 → the window fits",
            },
          ],
        },
        {
          title: "Flip nums[2] → flips = 2",
          body: "0 → 1. The array is all 1s and `flips` becomes 2.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "flips", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return flips = 2",
          body:
            "The scan is done and no 0 remains → return 2. For [1,1,0] with k = 2 the window at i = 2 would not fit, and the answer would be -1.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "two single-bit flips" },
          ],
        },
      ],
    },
    {
      id: "flip-queue",
      name: "Greedy with a flip queue",
      tagline: "Remember only where flips started; an old start expires exactly k positions later.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "queue = empty · flips = 0",
        "for i, bit in enumerate(nums):",
        "    if queue and queue[0] == i - k:",
        "        queue.popleft()            # that flip no longer covers i",
        "    active = len(queue)",
        "    if (bit + active) % 2 == 0:     # effective bit is 0",
        "        if i + k > len(nums): return -1",
        "        queue.append(i)",
        "        flips += 1",
        "return flips",
      ],
      code: `from collections import deque

def min_k_bit_flips(nums, k):
    queue = deque()      # start indexes of flips still in effect
    flips = 0
    for i, bit in enumerate(nums):
        if queue and queue[0] == i - k:
            queue.popleft()
        if (bit + len(queue)) % 2 == 0:   # effective bit is 0
            if i + k > len(nums):
                return -1
            queue.append(i)
            flips += 1
    return flips`,
      steps: [
        {
          title: "Remember flip starts, not flip effects",
          body:
            "Flipping k bits one by one costs O(k) per flip. Instead remember only where each flip started: a flip at s covers s .. s+k-1. At position i the number of covering flips is exactly `len(queue)`, and the effective bit is `nums[i]` toggled once per covering flip.\n\nThis traces LeetCode's third example - [0,0,0,1,0,1,1,0] with k = 3 - so the queue actually grows.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 0, 1, 0, 1, 1, 0],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "flip queue", entries: [], emptyHint: "no active flips" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "flips", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 0 + 0 is even → flip",
          body:
            "No active flips yet. Compute the parity before deciding: bit 0 + 0 covering flips = 0, which is even → the effective bit is 0 → a flip is needed.\n\nAnd 0 + 3 = 3 ≤ 8, so the window fits.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 0, 1, 0, 1, 1, 0],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              label: "parity = bit + active flips",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdictText: "even → effective bit 0",
            },
          ],
        },
        {
          title: "Push start 0 → flips = 1",
          body:
            "Record the flip at index 0 and count it. The queue is [0] - that single entry flips every bit from 0 to 2.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 0, 1, 0, 1, 1, 0],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "flip queue", entries: [{ key: "start 0", value: "covers 0..2", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "flips", value: "1", state: "new" },
                { name: "active", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1 and 2: parity is odd → no flips",
          body:
            "At i = 1: 0 + 1 = 1 → odd → effective bit 1, already good. Same at i = 2. The queue does not change.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 0, 1, 0, 1, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              label: "parity at i = 2",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "odd → effective bit 1",
            },
            { kind: "hash", label: "flip queue", entries: [{ key: "start 0", value: "covers 0..2", state: "active" }] },
          ],
        },
        {
          title: "i = 3: the flip from 0 expires",
          body:
            "The flip started at 0 covers 0..2 - it does not reach 3. Since `i - k = 0` equals the front of the queue, pop it.\n\nThe queue is empty again, and the effective bit is just `nums[3] = 1` → no flip.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 0, 1, 0, 1, 1, 0],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "hash", label: "flip queue", entries: [], emptyHint: "flip 0 removed - it ended at index 2" },
            {
              kind: "vars",
              items: [
                { name: "active", value: "0" },
                { name: "flips", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 0 + 0 even → push 4",
          body:
            "No covering flips, and `nums[4] = 0` → parity 0 → flip. 4 + 3 = 7 ≤ 8 fits. Queue = [4], `flips` = 2.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 0, 1, 0, 1, 1, 0],
              states: { 4: "active", 5: "visited", 6: "visited" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 4, to: 6 },
            },
            {
              kind: "calc",
              label: "parity at i = 4",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdictText: "even → effective bit 0",
            },
            { kind: "hash", label: "flip queue", entries: [{ key: "start 4", value: "covers 4..6", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "flips", value: "2", state: "new" },
                { name: "active", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 5: 1 + 1 even → push 5",
          body:
            "`nums[5] = 1`, but one flip covers it → 1 + 1 = 2 → even → effective bit 0 → flip. 5 + 3 = 8 ≤ 8 fits. Queue = [4, 5], `flips` = 3.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 0, 1, 0, 1, 1, 0],
              states: { 4: "visited", 5: "active", 6: "visited" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 5, to: 7 },
            },
            {
              kind: "calc",
              label: "parity at i = 5",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "even → effective bit 0",
            },
            {
              kind: "hash",
              label: "flip queue",
              entries: [
                { key: "start 4", value: "covers 4..6", state: "active" },
                { key: "start 5", value: "covers 5..7", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "flips", value: "3", state: "new" },
                { name: "active", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 6: 1 + 2 is odd → no flip",
          body:
            "Two flips cover index 6: parity 1 + 2 = 3 → odd → effective bit 1. Nothing to do.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 0, 1, 0, 1, 1, 0],
              states: { 4: "visited", 5: "visited", 6: "active", 7: "visited" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "calc",
              label: "parity at i = 6",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdictText: "odd → effective bit 1",
            },
          ],
        },
        {
          title: "i = 7: flip 4 expires, parity odd → no flip",
          body:
            "`i - k = 4` equals the front → pop start 4. Only start 5 remains, so 0 + 1 = 1 → odd → no flip.\n\nThe scan ends here.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 0, 1, 0, 1, 1, 0],
              states: { 4: "out", 5: "visited", 6: "visited", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "calc",
              label: "parity at i = 7",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "odd → effective bit 1",
            },
            { kind: "hash", label: "flip queue", entries: [{ key: "start 5", value: "covers 5..7", state: "active" }] },
          ],
        },
        {
          title: "Return flips = 3",
          body:
            "Three flips, each placed at the leftmost 0 and each still in the queue only while it mattered. Every index is visited once with O(1) queue work → O(n).",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 0, 1, 0, 1, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "flips at starts 0, 4 and 5" },
          ],
        },
      ],
    },
    {
      id: "in-place-markers",
      name: "In-place flip markers",
      tagline: "Store each flip start inside the array itself: add 2, read it back k positions later.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = 0 · curr = 0        # curr = flips covering i",
        "for i in range(n):",
        "    if i >= k:",
        "        curr -= nums[i-k] // 2    # that flip just ended",
        "    if (curr + nums[i]) % 2 == 0:",
        "        if i + k > n: return -1",
        "        nums[i] += 2             # mark a flip starting here",
        "        curr += 1",
        "        result += 1",
        "return result",
      ],
      code: `def min_k_bit_flips(nums, k):
    result, curr = 0, 0
    for i in range(len(nums)):
        if i >= k:
            curr -= nums[i - k] // 2
        if (curr + nums[i]) % 2 == 0:
            if i + k > len(nums):
                return -1
            nums[i] += 2
            curr += 1
            result += 1
    return result`,
      steps: [
        {
          title: "Store flip markers in the array itself",
          body:
            "The queue version keeps flip starts in a deque. Here the array remembers: when a flip starts at i, add 2 to `nums[i]`. Later `nums[i-k] // 2` tells whether a flip started exactly k positions ago, so it can be cancelled then.\n\n`curr` is the number of flips covering the current index - the same `len(queue)` as before.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "curr", value: "0" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 0 + 0 even → flip needed",
          body:
            "No expiry yet (i < k). Compute first: `curr + nums[0] = 0 + 0 = 0`, even → the effective bit is 0 → flip.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "parity = curr + nums[i]",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdictText: "even → effective bit 0",
            },
          ],
        },
        {
          title: "Mark nums[0] += 2 → 2",
          body:
            "Write the marker into the cell: `nums[0]` becomes 0 + 2 = 2. `curr` becomes 1 and `result` becomes 1.\n\nBecause 2 is even, the parity check at this cell is unchanged - the marker rides along without disturbing the bit logic.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 0],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
              caption: "2 = 0 + 2 · the +2 marks a flip starting here",
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1", state: "new" },
                { name: "result", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: cancel the marker",
          body:
            "Since i ≥ k, the flip that started at i - k = 0 is over: `curr -= nums[0] // 2 = 2 // 2 = 1` → curr = 0.\n\nThen `curr + nums[1] = 0 + 1 = 1`, odd → effective bit 1 → no flip.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 0],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "expire: nums[0] // 2",
              left: "2",
              op: "//",
              right: "2",
              result: "1",
              verdictText: "curr = 1 - 1 = 0",
            },
            {
              kind: "calc",
              label: "parity = curr + nums[1]",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "odd → effective bit 1",
            },
          ],
        },
        {
          title: "i = 2: parity even → flip and mark",
          body:
            "Expire first: `nums[1] // 2 = 1 // 2 = 0`, so curr stays 0. Parity: 0 + 0 = 0 → even → flip. And 2 + 1 = 3 ≤ 3 fits, so mark `nums[2] += 2` and count it.\n\nresult = 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2],
              states: { 0: "muted", 1: "muted", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
              caption: "nums[2] = 0 + 2 marks the second flip",
            },
            {
              kind: "calc",
              label: "parity = curr + nums[2]",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdictText: "even → effective bit 0",
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1" },
                { name: "result", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return result = 2",
          body:
            "The scan ends: 2 flips were needed. Space cost: nothing beyond two integers - the markers live in the input array (which is why this version mutates it).",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums (mutated)",
              values: [2, 1, 2],
              caption: "even values in the marker positions encode where flips started",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
