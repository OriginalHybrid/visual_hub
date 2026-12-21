import type { Lesson } from "../../lib/types";

export const circularArrayLoop: Lesson = {
  question: 457,
  statement:
    "You are given a circular array `nums` of non-zero integers. From index `i` you move `nums[i]` steps - forward when it is positive, backward when it is negative - wrapping around the ends. Return `true` if some cycle of length greater than 1 exists in which every value has the same sign.",
  example: {
    input: "nums = [2,-1,1,2,2]",
    output: "true",
    explanation: "0 → 2 → 3 → 0 is a cycle of length 3, and nums[0], nums[2], nums[3] are all positive.",
  },
  tags: ["Array", "Two Pointers", "Hash Table"],
  approaches: [
    {
      id: "walk-with-seen",
      name: "Walk from every start",
      tagline: "Follow the jumps from each index, remembering the cells of the current walk in a set.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "for start in range(n):",
        "    seen = set();  i = start;  sign = nums[start]",
        "    while i not in seen and nums[i] * sign > 0:",
        "        seen.add(i)",
        "        i = (i + nums[i]) % n",
        "    if i in seen and (i + nums[i]) % n != i:",
        "        return True",
        "return False",
      ],
      code: `def circular_array_loop(nums):
    n = len(nums)
    for start in range(n):
        seen = set()
        sign = nums[start]
        i = start
        while i not in seen and nums[i] * sign > 0:
            seen.add(i)
            i = (i + nums[i]) % n
        if i in seen and i != (i + nums[i]) % n:
            return True
    return False`,
      steps: [
        {
          title: "start = 0: sign is +",
          body:
            "Try every index as a starting point and simply walk the jumps. A walk is only valid while every cell keeps the **same sign** as the start, and it ends when a cell repeats.\n\nAt `start = 0`, `nums[0] = 2` sets `sign = 2` (forward) and `seen` is empty.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 1, 2, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "sign", value: "2" }, { name: "seen", value: "{}" }] },
          ],
        },
        {
          title: "Jump 0 → 2",
          body:
            "Compute the next index first: `(0 + nums[0]) % 5 = (0 + 2) % 5 = 2`.\n\nOnly then check the direction: `nums[2] = 1`, and `1 · 2 = 2 > 0`, so the sign survives. Record 0 in `seen` and move `i` to 2.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 1, 2, 2],
              states: { 0: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 0, to: 2, label: "0→2" }],
            },
            { kind: "calc", left: "0 + 2", op: "%", right: "5", result: "2" },
            { kind: "vars", items: [{ name: "nums[2]", value: "1" }, { name: "1 · sign", value: "2 > 0", state: "found" }] },
          ],
        },
        {
          title: "Jump 2 → 3",
          body:
            "From 2: `(2 + 1) % 5 = 3`. And `nums[3] = 2` keeps the sign (`2 · 2 = 4 > 0`), so the walk continues.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 1, 2, 2],
              states: { 0: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 0, to: 2 }, { from: 2, to: 3, label: "2→3" }],
            },
            { kind: "calc", left: "2 + 1", op: "%", right: "5", result: "3" },
          ],
        },
        {
          title: "Jump 3 → 0",
          body:
            "From 3: `(3 + 2) % 5 = 0`. `nums[0] = 2` is still positive, so `i` moves to 0 - a cell that is already in `seen`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 1, 2, 2],
              states: { 0: "active", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 0, label: "3→0" }],
            },
            { kind: "calc", left: "3 + 2", op: "%", right: "5", result: "0" },
            { kind: "vars", items: [{ name: "seen", value: "{0, 2, 3}" }] },
          ],
        },
        {
          title: "Repeat → check cycle length",
          body:
            "The while loop stops because `0 in seen`. A repeated index closes a cycle, but a cycle of length 1 (a cell pointing at itself) is invalid - so compute one more jump: `(0 + 2) % 5 = 2`.\n\nSince `2 ≠ 0`, the cycle is `0 → 2 → 3 → 0`, length 3.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 1, 2, 2],
              states: { 0: "found", 1: "muted", 2: "found", 3: "found", 4: "muted" },
              connectors: [
                { from: 0, to: 2, tone: "mint" },
                { from: 2, to: 3, tone: "mint" },
                { from: 3, to: 0, label: "closes", tone: "mint" },
              ],
            },
            { kind: "calc", left: "0 + 2", op: "%", right: "5", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "cycle", value: "0 → 2 → 3 → 0" },
                { name: "length", value: "3 > 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return true",
          body:
            "A valid cycle exists → return `True`. If every start had ended in a sign change or a self-loop, the outer loop would finish and return `False`.\n\nCost: each start may walk up to n cells → O(n²) time, and the set holds up to n cells → O(n) space.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "0 → 2 → 3 → 0" }],
        },
      ],
    },
    {
      id: "floyd-per-start",
      name: "Fast & slow from every start",
      tagline: "Two pointers inside one direction: slow jumps 1, fast jumps 2 - if the path loops they must collide.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for start in range(n):",
        "    sign = nums[start];  slow = fast = start",
        "    while next(slow), next(fast), next(next(fast)) keep the sign:",
        "        slow, fast = next(slow), next(next(fast))",
        "        if slow == fast:",
        "            if next(slow) == slow: break    # self-loop, length 1",
        "            return True",
        "return False",
      ],
      code: `def circular_array_loop(nums):
    n = len(nums)

    def nxt(i):
        return (i + nums[i]) % n

    for start in range(n):
        sign, slow, fast = nums[start], start, start
        while nums[nxt(slow)] * sign > 0 and nums[nxt(fast)] * sign > 0 and nums[nxt(nxt(fast))] * sign > 0:
            slow, fast = nxt(slow), nxt(nxt(fast))
            if slow == fast:
                if slow == nxt(slow):
                    break
                return True
    return False`,
      steps: [
        {
          title: "start = 0: both pointers at 0",
          body:
            "Same outer scan, but no set: Floyd's tortoise-and-hare detects the loop. `slow` moves one jump, `fast` two - on a finite path they either collide or leave the direction.\n\nBefore moving, the while condition checks the **next** cells: `nxt(0) = 2` and `nxt(nxt(0)) = nxt(2) = 3`. `nums[2] = 1` and `nums[3] = 2` both keep `sign = 2`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 1, 2, 2],
              states: { 0: "active", 2: "compare", 3: "compare" },
              pointers: [{ name: "slow", index: 0 }, { name: "fast", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "next(slow)", left: "0 + 2", op: "%", right: "5", result: "2" },
            { kind: "calc", label: "next(next(fast))", left: "2 + 1", op: "%", right: "5", result: "3" },
            { kind: "vars", items: [{ name: "sign", value: "2" }, { name: "nums[2] · sign", value: "2 > 0" }, { name: "nums[3] · sign", value: "4 > 0" }] },
          ],
        },
        {
          title: "Move: slow = 2, fast = 3",
          body:
            "`slow = nxt(0) = 2` and `fast = nxt(nxt(0)) = nxt(2) = 3`.\n\nCompare: `2 == 3` is False, so the meeting check is skipped.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 1, 2, 2],
              states: { 0: "visited", 2: "active", 3: "active" },
              pointers: [{ name: "slow", index: 2 }, { name: "fast", index: 3, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "slow", tone: "mint" }, { from: 0, to: 3, label: "fast", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "slow == fast", value: "2 == 3 → False", state: "muted" }] },
          ],
        },
        {
          title: "Check again from slow = 2, fast = 3",
          body:
            "Compute the next cells: `nxt(2) = 3`, `nxt(3) = 0`, `nxt(nxt(3)) = nxt(0) = 2`.\n\nAll three keep the sign: `nums[3] = 2 > 0`, `nums[0] = 2 > 0`, `nums[2] = 1 > 0`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 1, 2, 2],
              states: { 0: "compare", 2: "active", 3: "active" },
              pointers: [{ name: "slow", index: 2 }, { name: "fast", index: 3, tone: "mint" }],
            },
            { kind: "calc", label: "next(slow)", left: "2 + 1", op: "%", right: "5", result: "3" },
            { kind: "calc", label: "next(fast)", left: "3 + 2", op: "%", right: "5", result: "0" },
            { kind: "calc", label: "next(next(fast))", left: "0 + 2", op: "%", right: "5", result: "2" },
          ],
        },
        {
          title: "Move: slow = 3, fast = 2",
          body:
            "`slow = nxt(2) = 3` and `fast = nxt(nxt(3)) = nxt(0) = 2`.\n\n`3 == 2` is False - still no meeting. Note that fast has wrapped around the array.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 1, 2, 2],
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "slow", index: 3 }, { name: "fast", index: 2, tone: "mint" }],
              connectors: [{ from: 3, to: 2, label: "fast: 3→0→2", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "slow == fast", value: "3 == 2 → False", state: "muted" }] },
          ],
        },
        {
          title: "Check again from slow = 3, fast = 2",
          body:
            "`nxt(3) = 0`, `nxt(2) = 3`, `nxt(nxt(2)) = nxt(3) = 0`.\n\nSigns: `nums[0] = 2`, `nums[3] = 2`, `nums[0] = 2` - all positive, the condition holds.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 1, 2, 2],
              states: { 0: "compare", 2: "active", 3: "active" },
              pointers: [{ name: "slow", index: 3 }, { name: "fast", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "next(slow)", left: "3 + 2", op: "%", right: "5", result: "0" },
            { kind: "calc", label: "next(fast)", left: "2 + 1", op: "%", right: "5", result: "3" },
            { kind: "calc", label: "next(next(fast))", left: "3 + 2", op: "%", right: "5", result: "0" },
          ],
        },
        {
          title: "Move: slow = 0, fast = 0 → meet",
          body:
            "`slow = nxt(3) = 0` and `fast = nxt(nxt(2)) = nxt(3) = 0`.\n\nNow `0 == 0` - the pointers meet, which means the path entered a cycle.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 1, 2, 2],
              states: { 0: "found" },
              pointers: [{ name: "slow", index: 0 }, { name: "fast", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "slow == fast", value: "0 == 0 → True", state: "found" }] },
          ],
        },
        {
          title: "Is the cycle long enough?",
          body:
            "A meeting can also be a single cell pointing at itself, which is not a valid cycle. Compute `nxt(0) = (0 + 2) % 5 = 2`.\n\n`2 ≠ 0` → the cycle has length 3 → `return True`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 1, 2, 2],
              states: { 0: "found", 2: "found", 3: "found" },
              pointers: [{ name: "meet", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "0 + 2", op: "%", right: "5", result: "2" },
            { kind: "vars", items: [{ name: "nxt(0)", value: "2 ≠ 0" }, { name: "verdict", value: "valid cycle", state: "found" }] },
          ],
        },
        {
          title: "Return true",
          body:
            "The pointers found `0 → 2 → 3 → 0` using O(1) space - but the outer loop still restarts the search for every index, so the worst case stays O(n²).\n\nThe next approach removes that restart cost.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "O(n²) time · O(1) space" }],
        },
      ],
    },
    {
      id: "floyd-erase",
      name: "Fast & slow + erase visited",
      tagline: "After exploring a start, erase its directional path - every index is walked once, so the whole scan is O(n).",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i in range(n):",
        "    if nums[i] == 0: continue",
        "    sign = nums[i];  slow = fast = i",
        "    while next(slow), next(fast), next(next(fast)) keep the sign:",
        "        slow, fast = next(slow), next(next(fast))",
        "        if slow == fast:",
        "            if next(slow) == slow: break",
        "            return True",
        "    j = i",
        "    while nums[j] * sign > 0:",
        "        nums[j], j = 0, next(j)",
        "return False",
      ],
      code: `def circular_array_loop(nums):
    n = len(nums)

    def nxt(i):
        return (i + nums[i]) % n

    for i in range(n):
        if nums[i] == 0:
            continue
        sign, slow, fast = nums[i], i, i
        while nums[nxt(slow)] * sign > 0 and nums[nxt(fast)] * sign > 0 and nums[nxt(nxt(fast))] * sign > 0:
            slow, fast = nxt(slow), nxt(nxt(fast))
            if slow == fast:
                if slow == nxt(slow):
                    break
                return True
        j = i
        while nums[j] * sign > 0:
            nums[j], j = 0, nxt(j)
    return False`,
      steps: [
        {
          title: "i = 0: sign = -1, slow = fast = 0",
          body:
            "The final trick: once a start has been fully explored, every cell on its path is set to 0. Later starts skip erased cells with `if nums[i] == 0: continue`, so no cell is ever walked twice.\n\nLeetCode's second example, `nums = [-1, 2]`, has no cycle and shows the erasing well. At `i = 0`: `sign = -1` and both pointers sit at 0.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2],
              states: { 0: "active" },
              pointers: [{ name: "slow", index: 0 }, { name: "fast", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "sign", value: "−1" }, { name: "slow", value: "0" }, { name: "fast", value: "0" }] },
          ],
        },
        {
          title: "Next cell points the other way",
          body:
            "Compute the next cell before deciding anything: `nxt(0) = (0 + (−1)) % 2 = 1`, and `nums[1] = 2`.\n\nThe while condition tests `nums[1] · sign = 2 · (−1) = −2`, which is not positive - so no cycle can start at 0 and the while body never runs.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "slow", index: 0 }, { name: "fast", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "0 + (−1)", op: "%", right: "2", result: "1" },
            { kind: "calc", label: "nums[1] · sign", left: "2", op: "×", right: "(−1)", result: "−2" },
            { kind: "vars", items: [{ name: "−2 > 0", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Erase the dead-end path",
          body:
            "Now the erase loop. At `j = 0`: `nums[0] · sign = (−1)·(−1) = 1 > 0`, so set `nums[0] = 0` and move `j` to `nxt(0) = 1`.\n\nAt `j = 1`: `2 · (−1) = −2` is not positive → stop. Index 1 points the other way and is left alone.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2],
              states: { 0: "out", 1: "muted" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "(−1)", op: "×", right: "(−1)", result: "1" },
            { kind: "vars", items: [{ name: "erased", value: "[0]" }, { name: "nums[1] · sign", value: "−2 → stop", state: "muted" }] },
          ],
        },
        {
          title: "i = 1: sign = 2, slow = fast = 1",
          body:
            "The for loop reaches `i = 1`: `nums[1] = 2` is not 0, so `sign = 2` and both pointers start at 1.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "slow", index: 1 }, { name: "fast", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "sign", value: "2" }, { name: "nums[0]", value: "0 → skipped" }] },
          ],
        },
        {
          title: "Next cells keep the sign",
          body:
            "Check the while condition: `nxt(1) = (1 + 2) % 2 = 1`, and `nxt(nxt(1)) = nxt(1) = 1`.\n\n`nums[1] · sign = 2 · 2 = 4 > 0` for every check - same direction, so the loop may move.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2],
              states: { 1: "active" },
              pointers: [{ name: "slow", index: 1 }, { name: "fast", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "1 + 2", op: "%", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "nums[1] · sign", value: "4 > 0", state: "found" }] },
          ],
        },
        {
          title: "Move: slow = 1, fast = 1 → meet",
          body:
            "`slow = nxt(1) = 1` and `fast = nxt(nxt(1)) = nxt(1) = 1`.\n\nThey are equal immediately - but neither pointer ever left index 1.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2],
              states: { 1: "active" },
              pointers: [{ name: "slow", index: 1 }, { name: "fast", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "slow", value: "1" }, { name: "fast", value: "1" }, { name: "slow == fast", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Meet at 1 - but it self-loops",
          body:
            "Check the length: `nxt(1) = (1 + 2) % 2 = 1`, so the meeting point jumps to itself. A cycle of length 1 is not allowed → `break` instead of returning True.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2],
              states: { 1: "compare" },
              pointers: [{ name: "meet", index: 1 }],
            },
            { kind: "calc", left: "1 + 2", op: "%", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "nxt(1)", value: "1 == 1" }, { name: "verdict", value: "self-loop → break", state: "muted" }] },
          ],
        },
        {
          title: "Erase this path too",
          body:
            "`j = 1`: `nums[1] · sign = 2 · 2 = 4 > 0` → `nums[1] = 0`, `j = nxt(1) = 1`. The next test is `0 · 2 = 0`, not positive → stop.\n\nBoth cells are 0 now.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "array", label: "nums", values: [0, 0], states: { 0: "out", 1: "out" } },
            { kind: "vars", items: [{ name: "erased", value: "[0, 1]" }] },
          ],
        },
        {
          title: "Return false",
          body:
            "The loop ends: every start was either erased or skipped as 0, and no valid cycle was found → `False`.\n\nEach index is visited, erased once, then skipped forever - total work O(n) with O(1) extra space (only the input array is mutated).",
          pseudoLine: 12,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "false", sub: "nums = [-1, 2] · no valid cycle" }],
        },
      ],
    },
  ],
};
