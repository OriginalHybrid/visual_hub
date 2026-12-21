import type { Lesson } from "../../lib/types";

export const rotateArray: Lesson = {
  question: 189,
  statement:
    "Given an integer array `nums`, rotate it to the right by `k` steps, in place. Rotating right means the last `k` elements move to the front, in their original order. `k` is non-negative and may be larger than the array.",
  example: {
    input: "nums = [1,2,3,4,5,6,7], k = 3",
    output: "[5,6,7,1,2,3,4]",
    explanation: "The last three elements 5, 6, 7 move to the front; the first four shift right.",
  },
  tags: ["Array", "Two Pointers", "Math"],
  approaches: [
    {
      id: "pop-insert",
      name: "Pop and insert",
      tagline: "Do literally what the problem says: k times, move the last element to the front.",
      time: "O(k·n)",
      space: "O(1)",
      pseudocode: [
        "k = k % len(nums)",
        "repeat k times:",
        "    nums.insert(0, nums.pop())    # last element to the front",
      ],
      code: `def rotate(nums, k):
    k %= len(nums)
    for _ in range(k):
        nums.insert(0, nums.pop())`,
      steps: [
        {
          title: "Normalize k first",
          body:
            "Rotating by `k = 10` on a 7-element array is the same as rotating by `10 % 7 = 3` - every full turn lands back where it started.\n\nHere `3 % 7 = 3`, so exactly 3 rounds are needed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 6: "active" },
              pointers: [{ name: "last", index: 6, tone: "mint" }],
            },
            { kind: "calc", label: "k % n", left: "3", op: "%", right: "7", result: "3" },
            { kind: "vars", items: [{ name: "k", value: "3" }, { name: "rounds left", value: "3" }] },
          ],
        },
        {
          title: "Round 1: 7 goes to the front",
          body:
            "`nums.pop()` removes the last element (7), then `insert(0, ...)` puts it at index 0. Everything else shifts one slot right.\n\n`[1,2,3,4,5,6,7] → [7,1,2,3,4,5,6]`",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums after round 1",
              values: [7, 1, 2, 3, 4, 5, 6],
              states: { 0: "found" },
              caption: "7 moved from the back to the front",
            },
            { kind: "vars", items: [{ name: "round", value: "1 of 3" }] },
          ],
        },
        {
          title: "Round 2: 6 goes to the front",
          body:
            "Again take the last element - now 6 - and insert it at index 0.\n\n`[7,1,2,3,4,5,6] → [6,7,1,2,3,4,5]`",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums after round 2",
              values: [6, 7, 1, 2, 3, 4, 5],
              states: { 0: "found", 1: "visited" },
            },
            { kind: "vars", items: [{ name: "round", value: "2 of 3" }] },
          ],
        },
        {
          title: "Round 3: 5 goes to the front",
          body:
            "One last round: `[6,7,1,2,3,4,5] → [5,6,7,1,2,3,4]`.\n\nThe rotated block `5,6,7` is now assembled at the front in the right order.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums after round 3",
              values: [5, 6, 7, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "round", value: "3 of 3" }] },
          ],
        },
        {
          title: "Correct, but shifting is expensive",
          body:
            "Every `insert(0, ...)` moves all `n` elements one position right, and we do it `k` times: O(k·n). With `k` close to `n` that is O(n²).\n\nThe next approaches rotate in one pass instead.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "warn",
            title: "Hidden cost",
            text: "A single insert looks cheap, but it is O(n) - the whole array is rewritten each round.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 7, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted", 6: "muted" },
            },
            { kind: "answer", label: "nums after rotation", value: "[5,6,7,1,2,3,4]" },
          ],
        },
      ],
    },
    {
      id: "slice-copy",
      name: "Slice and copy back",
      tagline: "Cut the array at n − k, then write tail + head back into the same list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "k = k % n",
        "tail = nums[n-k:]      # last k elements",
        "head = nums[:n-k]      # first n-k elements",
        "nums[:] = tail + head",
      ],
      code: `def rotate(nums, k):
    n = len(nums)
    k %= n
    tail = nums[n - k:]
    head = nums[:n - k]
    nums[:] = tail + head`,
      steps: [
        {
          title: "n = 7, k = 3 % 7 = 3",
          body:
            "One rotation by `k` is the same as a cut at position `n − k = 4`: the last 3 elements must end up in front.\n\nNormalizing `k` first keeps the cut index valid even when `k > n`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7],
              pointers: [{ name: "cut", index: 4, tone: "mint" }],
              caption: "cut index = n − k = 7 − 3 = 4",
            },
            { kind: "vars", items: [{ name: "n", value: "7" }, { name: "k", value: "3" }, { name: "n − k", value: "4" }] },
          ],
        },
        {
          title: "Take the tail: nums[4:] = [5,6,7]",
          body:
            "`nums[n-k:]` copies the last `k` elements. These are exactly the elements that end up at the front.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active", 5: "active", 6: "active" },
              window: { from: 4, to: 6 },
            },
            { kind: "array", label: "tail", values: [5, 6, 7], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Take the head: nums[:4] = [1,2,3,4]",
          body:
            "`nums[:n-k]` copies everything before the cut. Together the two slices contain every element exactly once.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "muted", 5: "muted", 6: "muted" },
              window: { from: 0, to: 3 },
            },
            { kind: "array", label: "head", values: [1, 2, 3, 4], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "Glue: tail + head",
          body:
            "The rotated array is just the two pieces in the other order: `[5,6,7] + [1,2,3,4] = [5,6,7,1,2,3,4]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "[5,6,7]", op: "+", right: "[1,2,3,4]", result: "[5,6,7,1,2,3,4]" },
            { kind: "array", label: "tail + head", values: [5, 6, 7, 1, 2, 3, 4], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Copy back in place",
          body:
            "`nums[:] = ...` replaces the contents of the existing list instead of rebinding the name - so the caller still sees the same object, and LeetCode's in-place check passes.\n\nThe price is the two temporary slices: O(n) extra space.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why nums[:] and not nums = ...",
            text: "nums = tail + head would only rebind the local name; the list held by the caller would stay unchanged.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 7, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "answer", label: "nums", value: "[5,6,7,1,2,3,4]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "cycle-swaps",
      name: "Cycle swaps",
      tagline: "Element i belongs at (i + k) % n - follow that chain, carrying each displaced value.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count, start = 0, 0",
        "while count < n:",
        "    curr, prev = start, nums[start]",
        "    while True:",
        "        nxt = (curr + k) % n",
        "        nums[nxt], prev = prev, nums[nxt]",
        "        curr = nxt",
        "        count += 1",
        "        if curr == start: break",
        "    start += 1",
      ],
      code: `def rotate(nums, k):
    n = len(nums)
    k %= n
    count, start = 0, 0
    while count < n:
        curr, prev = start, nums[start]
        while True:
            nxt = (curr + k) % n
            nums[nxt], prev = prev, nums[nxt]
            curr = nxt
            count += 1
            if curr == start:
                break
        start += 1`,
      steps: [
        {
          title: "Where does each element belong?",
          body:
            "Index `i` moves to `(i + k) % n`. Starting at 0 and following that rule: `0 → 3 → 6 → 2 → 5 → 1 → 4 → 0`.\n\nBecause `gcd(7, 3) = 1`, this is a single cycle containing all 7 indices. Walk it, carrying each displaced value to its new home.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
              connectors: [{ from: 0, to: 3, label: "+3", tone: "accent" }],
            },
            { kind: "vars", items: [{ name: "cycle", value: "0 → 3 → 6 → 2 → 5 → 1 → 4 → 0" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "Hop 1: 1 moves to index 3",
          body:
            "Carry `prev = nums[0] = 1`. The destination is `(0 + 3) % 7 = 3`; index 3 held 4, so write 1 there and carry 4 onward.\n\n`prev = 4`, `count = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 5, 6, 7],
              states: { 0: "muted", 3: "active" },
              pointers: [{ name: "curr", index: 3 }],
            },
            { kind: "calc", label: "next index", left: "(0 + 3)", op: "%", right: "7", result: "3" },
            { kind: "vars", items: [{ name: "prev (carried)", value: "4", state: "active" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "Hop 2: 4 moves to index 6",
          body:
            "Now `curr = 3` and `prev = 4`. Destination: `(3 + 3) % 7 = 6`; index 6 held 7, so write 4 and carry 7.\n\n`prev = 7`, `count = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1, 5, 6, 4],
              states: { 3: "muted", 6: "active" },
              pointers: [{ name: "curr", index: 6 }],
            },
            { kind: "calc", label: "next index", left: "(3 + 3)", op: "%", right: "7", result: "6" },
            { kind: "vars", items: [{ name: "prev (carried)", value: "7", state: "active" }, { name: "count", value: "2" }] },
          ],
        },
        {
          title: "Hop 3: 7 moves to index 2",
          body:
            "`curr = 6`, `prev = 7`. Destination: `(6 + 3) % 7 = 2`; index 2 held 3, so write 7 and carry 3.\n\n`prev = 3`, `count = 3`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 7, 1, 5, 6, 4],
              states: { 6: "muted", 2: "active" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "calc", label: "next index", left: "(6 + 3)", op: "%", right: "7", result: "2" },
            { kind: "vars", items: [{ name: "prev (carried)", value: "3", state: "active" }, { name: "count", value: "3" }] },
          ],
        },
        {
          title: "Seven hops close the loop",
          body:
            "Hops 4 to 7 place 3, 6, 2 and finally 5 back at index 0. The cursor has returned to `start`, so the inner loop breaks, and `count = 7 = n` ends the outer loop.\n\nWhen `gcd(n, k) > 1` there are several cycles and `start` advances to open the next one.",
          pseudoLine: 9,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why no element is overwritten",
            text: "The value that gets displaced is saved in prev before the write, then carried to the next hop - a rolling save slot of size 1.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 7, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "7" }, { name: "start", value: "0 → done" }] },
          ],
        },
        {
          title: "One pass, constant space",
          body:
            "Every element is written exactly once, so the work is O(n) - and the only extra variable is `prev`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [{ kind: "answer", label: "nums", value: "[5,6,7,1,2,3,4]", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
    {
      id: "triple-reverse",
      name: "Reverse three times",
      tagline: "Reverse everything, then reverse the first k and the rest - the rotation appears.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "k = k % n",
        "reverse(nums, 0, n)      # 1) whole array",
        "reverse(nums, 0, k)      # 2) first k",
        "reverse(nums, k, n)      # 3) the rest",
        "def reverse(lo, hi):      # flips nums[lo:hi], hi exclusive",
        "    while lo < hi:",
        "        hi -= 1",
        "        nums[lo], nums[hi] = nums[hi], nums[lo]",
        "        lo += 1",
      ],
      code: `def rotate(nums, k):
    n = len(nums)
    k %= n
    def reverse(lo, hi):
        while lo < hi:
            hi -= 1
            nums[lo], nums[hi] = nums[hi], nums[lo]
            lo += 1
    reverse(0, n)
    reverse(0, k)
    reverse(k, n)`,
      steps: [
        {
          title: "Normalize: k = 3 % 7 = 3",
          body:
            "Before touching the array, make sure `k` fits: `k %= n`. With `n = 7` and `k = 3` nothing changes, but `k = 10` would become 3.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7],
            },
            { kind: "calc", label: "k % n", left: "3", op: "%", right: "7", result: "3" },
            { kind: "vars", items: [{ name: "n", value: "7" }, { name: "k", value: "3" }] },
          ],
        },
        {
          title: "Whole reverse: swap 1 ↔ 7",
          body:
            "`reverse(0, 7)` puts `lo` at the left and `hi` at the right, then swaps inward. First: `hi` becomes 6, and `nums[0], nums[6] = 1, 7`.\n\nArray so far: `[7,2,3,4,5,6,1]`.",
          pseudoLine: 8,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 2, 3, 4, 5, 6, 1],
              states: { 0: "active", 6: "active" },
              pointers: [{ name: "lo", index: 0 }, { name: "hi", index: 6, tone: "mint" }],
              connectors: [{ from: 0, to: 6, label: "1 ↔ 7", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "lo", value: "1" }, { name: "hi", value: "6" }] },
          ],
        },
        {
          title: "Next pair: swap 2 ↔ 6",
          body:
            "Move both pointers inward: `lo = 1`, `hi = 5`. Swap `nums[1], nums[5] = 2, 6`.\n\nArray so far: `[7,6,3,4,5,2,1]`.",
          pseudoLine: 8,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 6, 3, 4, 5, 2, 1],
              states: { 1: "active", 5: "active", 0: "visited", 6: "visited" },
              pointers: [{ name: "lo", index: 1 }, { name: "hi", index: 5, tone: "mint" }],
              connectors: [{ from: 1, to: 5, label: "2 ↔ 6", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "lo", value: "2" }, { name: "hi", value: "5" }] },
          ],
        },
        {
          title: "Middle pair: swap 3 ↔ 5 → fully reversed",
          body:
            "`lo = 2`, `hi = 4`: swap 3 and 5. Then `lo = 3` and `hi = 4`, so the next round flips the middle element onto itself and stops - the middle 4 stays put.\n\nFull reverse done: `[7,6,5,4,3,2,1]`.",
          pseudoLine: 6,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 6, 5, 4, 3, 2, 1],
              states: { 2: "active", 4: "active", 0: "visited", 1: "visited", 5: "visited", 6: "visited" },
              pointers: [{ name: "lo", index: 2 }, { name: "hi", index: 4, tone: "mint" }],
              connectors: [{ from: 2, to: 4, label: "3 ↔ 5", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "meeting index", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Reverse the first k = 3: 7 ↔ 5",
          body:
            "`reverse(0, 3)` flips the prefix `[7,6,5]`: swap 7 and 5, the middle 6 stays.\n\n`[7,6,5,4,3,2,1] → [5,6,7,4,3,2,1]` - the rotated block is now correct at the front.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 7, 4, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted", 6: "muted" },
              pointers: [{ name: "lo", index: 0 }, { name: "hi", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "7 ↔ 5", tone: "amber" }],
              window: { from: 0, to: 2 },
            },
          ],
        },
        {
          title: "Reverse the rest → answer",
          body:
            "`reverse(3, 7)` flips `[4,3,2,1]` into `[1,2,3,4]`: swaps 4 ↔ 1 and 3 ↔ 2.\n\nFinal array: `[5,6,7,1,2,3,4]`. Why it works: the first reverse brings the tail to the front but backwards; the last two reverses fix the order inside each block.",
          pseudoLine: 4,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Rotation as two reversals of order",
            text: "(A B) reversed = Bᵀ Aᵀ; reversing each block again gives B A - exactly a right rotation.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 7, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
              connectors: [{ from: 3, to: 6, label: "4 ↔ 1", tone: "amber" }],
            },
            { kind: "answer", label: "nums", value: "[5,6,7,1,2,3,4]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
