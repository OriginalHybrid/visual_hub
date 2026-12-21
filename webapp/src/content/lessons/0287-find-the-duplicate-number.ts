import type { Lesson } from "../../lib/types";

export const findTheDuplicateNumber: Lesson = {
  question: 287,
  statement:
    "Given an array `nums` of `n + 1` integers where every value lies in `1..n`, exactly one value is repeated (it may appear many times). Return that value - without modifying `nums` and using only constant extra space.",
  example: {
    input: "nums = [1,3,4,2,2]",
    output: "2",
    explanation: "2 appears twice; 1, 3 and 4 appear once.",
  },
  tags: ["Array", "Two Pointers", "Binary Search"],
  approaches: [
    {
      id: "brute-count",
      name: "Brute force count",
      tagline: "For every candidate value, scan the whole array and count how often it occurs.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for x from 1 to n:                    # every possible value",
        "    count = 0",
        "    for num in nums:",
        "        if num == x: count += 1",
        "    if count > 1:",
        "        return x",
      ],
      code: `def find_duplicate(nums):
    for x in range(1, len(nums)):
        count = 0
        for num in nums:
            if num == x:
                count += 1
        if count > 1:
            return x`,
      steps: [
        {
          title: "Try every possible value",
          body:
            "The most literal idea: the duplicate is some value between 1 and n, so test each candidate. For a candidate `x`, count how often it occurs - more than once means it is the answer.\n\nStart with `x = 1` and `count = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 4, 2, 2] },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1", state: "active" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: one match at index 0",
          body:
            "Walk the array and tally `num == 1`: index 0 matches, while 3, 4, 2 and 2 do not. So `count = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              states: { 0: "compare", 1: "out", 2: "out", 3: "out", 4: "out" },
            },
            { kind: "vars", items: [{ name: "x", value: "1" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "1 > 1 is false → next candidate",
          body:
            "A count of 1 does not exceed 1, so 1 is not the duplicate. The loop moves on to `x = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: ">", right: "1", result: "False", verdictText: "no repeat · keep looking" },
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              states: { 0: "visited" },
            },
            { kind: "vars", items: [{ name: "x", value: "2", state: "active" }] },
          ],
        },
        {
          title: "x = 2: index 3 matches",
          body:
            "Reset `count = 0` and rescan for 2. Indices 0, 1 and 2 fail; index 3 holds 2 → `count = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare" },
            },
            { kind: "vars", items: [{ name: "x", value: "2" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "Index 4 also holds 2 → count = 2",
          body: "The scan continues and index 4 is 2 as well, so the count grows to 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "compare" },
            },
            { kind: "vars", items: [{ name: "x", value: "2" }, { name: "count", value: "2", state: "active" }] },
          ],
        },
        {
          title: "2 > 1 → return 2",
          body:
            "Now `count > 1` is true: 2 occurs twice and no other value repeats. Return 2.\n\nThe cost: n candidates × n comparisons in the worst case - O(n²).",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "match", verdictText: "2 repeats" },
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "the only repeated value" },
          ],
        },
      ],
    },
    {
      id: "seen-set",
      name: "Seen set",
      tagline: "Walk once and remember every value. The first value met twice is the duplicate.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = set()",
        "for num in nums:",
        "    if num in seen:",
        "        return num",
        "    seen.add(num)",
      ],
      code: `def find_duplicate(nums):
    seen = set()
    for num in nums:
        if num in seen:
            return num
        seen.add(num)`,
      steps: [
        {
          title: "First number: 1",
          body:
            "A set remembers the values already met. Each number is checked against it first - the first one already inside must be the duplicate.\n\nStart empty and take `nums[0] = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 4, 2, 2], pointers: [{ name: "i", index: 0 }] },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing seen yet" },
          ],
        },
        {
          title: "1 is new → store it",
          body: "`1 in seen` is false, so it is added: `seen = {1}`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 4, 2, 2], states: { 0: "visited" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "3 is new → store it",
          body: "`3 in seen` is false as well: `seen = {1, 3}`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 4, 2, 2], states: { 0: "visited", 1: "visited" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓" }, { key: "3", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "4 is new → store it",
          body: "Same miss again: `seen = {1, 3, 4}`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓" }, { key: "3", value: "✓" }, { key: "4", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "2 is new → store it",
          body: "The first 2 is still unseen: `seen = {1, 3, 4, 2}`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "1", value: "✓" }, { key: "3", value: "✓" }, { key: "4", value: "✓" }, { key: "2", value: "✓", state: "new" }],
            },
          ],
        },
        {
          title: "2 again → already in seen",
          body:
            "The last element is 2, and `2 in seen` is now true - it was stored at index 3. A repeat is exactly the duplicate, so the lookup decides the answer.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "1", value: "✓" }, { key: "3", value: "✓" }, { key: "4", value: "✓" }, { key: "2", value: "seen again!", state: "found" }],
            },
            { kind: "vars", items: [{ name: "2 in seen", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "Return the repeated value: 2. Every element is inserted at most once, so the walk is O(n) - but the set holds up to n values, which is the O(n) space the problem wants to avoid.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search-values",
      name: "Binary search on value",
      tagline: "Count how many numbers are ≤ mid. If the count overflows mid, the duplicate hides in that half.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 1, n",
        "while left < right:",
        "    mid = (left + right) // 2",
        "    count = number of values <= mid",
        "    if count > mid: right = mid",
        "    else: left = mid + 1",
        "return left",
      ],
      code: `def find_duplicate(nums):
    left, right = 1, len(nums) - 1
    while left < right:
        mid = (left + right) // 2
        count = sum(1 for num in nums if num <= mid)
        if count > mid:
            right = mid
        else:
            left = mid + 1
    return left`,
      steps: [
        {
          title: "Search the value range 1..4",
          body:
            "The duplicate is a value, so binary search over **values**, not indices: 5 numbers squeeze into the values 1..4, so at least one repeats (pigeonhole).\n\n`left = 1`, `right = 4` - the window of values that could still contain the answer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 4, 2, 2], indexLabels: [0, 1, 2, 3, 4] },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1", state: "active" },
                { name: "right", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 4) // 2 = 2",
          body: "Split the value window in half. `mid = 2` is the boundary the next step counts against.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "(1 + 4)", op: "//", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "left", value: "1" }, { name: "right", value: "4" }, { name: "mid", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Count values ≤ 2",
          body:
            "Scan the whole array once: 1 ✓, 3 ✗, 4 ✗, 2 ✓, 2 ✓ → `count = 3`. This count is the entire input to the decision - compute it fully before choosing a half.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              states: { 0: "compare", 1: "out", 2: "out", 3: "compare", 4: "compare" },
            },
            { kind: "vars", items: [{ name: "mid", value: "2" }, { name: "count", value: "3", state: "active" }] },
          ],
        },
        {
          title: "3 > 2 → duplicate is ≤ 2",
          body:
            "Three numbers fit in the two values {1, 2}, so one of them must repeat below or at 2. `3 > 2` is true → `right = mid = 2`.\n\nThe upper half is discarded without ever looking at it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdict: "too-big", verdictText: "shrink to the left half" },
            { kind: "vars", items: [{ name: "left", value: "1" }, { name: "right", value: "2", state: "new" }] },
          ],
        },
        {
          title: "mid = (1 + 2) // 2 = 1",
          body: "The window is now {1, 2}; split it again.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "(1 + 2)", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "left", value: "1" }, { name: "right", value: "2" }, { name: "mid", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Count values ≤ 1: count = 1",
          body: "Only the single 1 qualifies, so `count = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 4, 2, 2], states: { 0: "compare", 1: "out", 2: "out", 3: "out", 4: "out" } },
            { kind: "vars", items: [{ name: "mid", value: "1" }, { name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "1 > 1 is false → left = 2",
          body:
            "One number ≤ 1 fits the one slot {1} - no overflow, so the duplicate must be larger. `left = mid + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: ">", right: "1", result: "False", verdictText: "no overflow · search above" },
            { kind: "vars", items: [{ name: "left", value: "2", state: "new" }, { name: "right", value: "2" }] },
          ],
        },
        {
          title: "left == right → return 2",
          body:
            "The window collapsed to a single value and the `while` stops. `left = 2` is the duplicate.\n\nEach round scans n numbers and the window halves, so the total is O(n log n) time with O(1) extra space.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              states: { 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "floyd-cycle",
      name: "Floyd cycle detection",
      tagline: "Treat i → nums[i] as a linked list. The entry of its cycle is the duplicated value.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "slow, fast = nums[0], nums[nums[0]]",
        "while slow != fast:               # phase 1 - meet on the ring",
        "    slow, fast = nums[slow], nums[nums[fast]]",
        "fast = 0",
        "while slow != fast:               # phase 2 - walk to the entry",
        "    slow, fast = nums[slow], nums[fast]",
        "return slow",
      ],
      code: `def find_duplicate(nums):
    slow, fast = nums[0], nums[nums[0]]
    while slow != fast:
        slow, fast = nums[slow], nums[nums[fast]]
    fast = 0
    while slow != fast:
        slow, fast = nums[slow], nums[fast]
    return slow`,
      steps: [
        {
          title: "The array is a linked list",
          body:
            "Read index `i` as a node whose `next` pointer is `nums[i]`: 0 → 1 → 3 → 2 → 4 → 2 → … Because values are indices, the array **is** a functional graph - and since every value is in 1..n, no edge ever points back to 0.\n\nTwo indices hold the duplicate 2, so two arrows point at node 2. A node with two incoming arrows is the entry of the only cycle - finding the entry finds the duplicate.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why a cycle must exist",
            text: "n + 1 nodes each point to one of n targets, so some target has two predecessors - that shared node closes a cycle.",
          },
          visual: [
            {
              kind: "array",
              label: "nums · node i points to nums[i]",
              values: [1, 3, 4, 2, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "found", 3: "active", 4: "active" },
              connectors: [
                { from: 0, to: 1, label: "next" },
                { from: 1, to: 3 },
                { from: 3, to: 2, label: "2", tone: "amber" },
                { from: 2, to: 4 },
                { from: 4, to: 2, label: "2", tone: "amber" },
              ],
            },
          ],
        },
        {
          title: "Init: slow = 1, fast = 3",
          body:
            "Phase 1 is the tortoise and hare race: `slow` hops one node, `fast` hops two. Both leave from node 0 - slow after one hop, fast after two.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "hop 1 · slow and fast", left: "0", op: "→", right: "nums[0]", result: "1" },
            { kind: "calc", label: "hop 2 · fast only", left: "1", op: "→", right: "nums[1]", result: "3" },
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "active", 3: "compare" },
              pointers: [
                { name: "slow", index: 1 },
                { name: "fast", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 1: slow → 3, fast → 4",
          body:
            "`slow` takes one hop: 1 → nums[1] = 3. `fast` takes two: 3 → nums[3] = 2 → nums[2] = 4.\n\nThen compare the two new positions: 3 ≠ 4, so keep racing.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "slow hop", left: "1", op: "→", right: "nums[1]", result: "3" },
            { kind: "calc", label: "fast hop 1", left: "3", op: "→", right: "nums[3]", result: "2" },
            { kind: "calc", label: "fast hop 2", left: "2", op: "→", right: "nums[2]", result: "4" },
            { kind: "calc", label: "compare", left: "slow", op: "==", right: "fast", result: "False", verdictText: "3 ≠ 4 · keep racing" },
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "active", 4: "compare" },
              pointers: [
                { name: "slow", index: 3 },
                { name: "fast", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 2: slow → 2, fast → 4",
          body:
            "`slow`: 3 → nums[3] = 2. `fast`: 4 → nums[4] = 2 → nums[2] = 4.\n\n2 ≠ 4 again - fast has already run more than a full lap and keeps coming around.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "slow hop", left: "3", op: "→", right: "nums[3]", result: "2" },
            { kind: "calc", label: "fast hop 1", left: "4", op: "→", right: "nums[4]", result: "2" },
            { kind: "calc", label: "fast hop 2", left: "2", op: "→", right: "nums[2]", result: "4" },
            { kind: "calc", label: "compare", left: "slow", op: "==", right: "fast", result: "False", verdictText: "2 ≠ 4 · keep racing" },
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "active", 4: "compare" },
              pointers: [
                { name: "slow", index: 2 },
                { name: "fast", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 3: both land on 4 → meet",
          body:
            "`slow`: 2 → nums[2] = 4. `fast`: 4 → nums[4] = 2 → nums[2] = 4.\n\n4 == 4 - the pointers meet inside the ring and phase 1 ends.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "slow hop", left: "2", op: "→", right: "nums[2]", result: "4" },
            { kind: "calc", label: "fast hop 1", left: "4", op: "→", right: "nums[4]", result: "2" },
            { kind: "calc", label: "fast hop 2", left: "2", op: "→", right: "nums[2]", result: "4" },
            { kind: "calc", label: "compare", left: "slow", op: "==", right: "fast", result: "True", verdict: "match", verdictText: "4 == 4 · meeting point" },
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 4: "found" },
              pointers: [
                { name: "slow", index: 4, tone: "mint" },
                { name: "fast", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Reset fast to 0: a ≡ c (mod ring)",
          body:
            "Name the distances: `a` = head → entry = 3 (0→1→3→2), `b` = entry → meeting = 1 (2→4), `c` = meeting → entry = 1 (4→2). The ring is `b + c = 2`.\n\nSlow walked `a + b = 4`; fast walked twice that, `8 = a + b + 2 × ring`. Cancel `a + b`: `a = 2 × ring − b = c + ring = 3`. The head and the meeting point are the same distance from the entry modulo the ring, so walking both one step at a time must land them on the entry together.\n\nSend `fast` back to node 0; `slow` waits at 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "3" },
                { name: "b", value: "1" },
                { name: "c", value: "1" },
                { name: "ring", value: "2" },
              ],
            },
            { kind: "calc", left: "a", op: "=", right: "c + ring", result: "1 + 2 = 3", verdict: "match", verdictText: "same node modulo the ring" },
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              indexLabels: [0, 1, 2, 3, 4],
              pointers: [
                { name: "fast", index: 0 },
                { name: "slow", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Phase 2 round 1: slow → 2, fast → 1",
          body: "Both move one hop: `slow` 4 → nums[4] = 2, `fast` 0 → nums[0] = 1. Compare: 2 ≠ 1, continue.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "slow hop", left: "4", op: "→", right: "nums[4]", result: "2" },
            { kind: "calc", label: "fast hop", left: "0", op: "→", right: "nums[0]", result: "1" },
            { kind: "calc", label: "compare", left: "slow", op: "==", right: "fast", result: "False", verdictText: "2 ≠ 1" },
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "active", 1: "compare" },
              pointers: [
                { name: "slow", index: 2 },
                { name: "fast", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 2: slow → 4, fast → 3",
          body: "`slow` 2 → nums[2] = 4, `fast` 1 → nums[1] = 3. Compare: 4 ≠ 3, continue.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "slow hop", left: "2", op: "→", right: "nums[2]", result: "4" },
            { kind: "calc", label: "fast hop", left: "1", op: "→", right: "nums[1]", result: "3" },
            { kind: "calc", label: "compare", left: "slow", op: "==", right: "fast", result: "False", verdictText: "4 ≠ 3" },
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 4: "active", 3: "compare" },
              pointers: [
                { name: "slow", index: 4 },
                { name: "fast", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 3: both land on 2 → entry",
          body:
            "`slow` 4 → nums[4] = 2, `fast` 3 → nums[3] = 2. Equal - and by the distance argument this node is exactly the cycle entry.\n\nThe while loop stops.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "slow hop", left: "4", op: "→", right: "nums[4]", result: "2" },
            { kind: "calc", label: "fast hop", left: "3", op: "→", right: "nums[3]", result: "2" },
            { kind: "calc", label: "compare", left: "slow", op: "==", right: "fast", result: "True", verdict: "match", verdictText: "entry found" },
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "found" },
              pointers: [
                { name: "slow", index: 2, tone: "mint" },
                { name: "fast", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Return slow = 2",
          body:
            "`return slow` gives 2 - the **node index** (not `nums[2]`, which is 4). Two pointers, no set, no modification: O(n) time and O(1) space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 2, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "found", 3: "visited", 4: "visited" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
