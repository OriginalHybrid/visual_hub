import type { Lesson } from "../../lib/types";

export const createTargetArrayInTheGivenOrder: Lesson = {
  question: 1389,
  statement:
    "Given two integer arrays `nums` and `index`, build a `target` array: for each `i` in order, insert the value `nums[i]` at position `index[i]` of `target`. Return the final `target`.",
  example: {
    input: "nums = [0, 1, 2, 3, 4], index = [0, 1, 2, 2, 1]",
    output: "[0, 4, 1, 3, 2]",
    explanation:
      "Insert 0 at 0 → [0]; 1 at 1 → [0, 1]; 2 at 2 → [0, 1, 2]; 3 at 2 pushes 2 right → [0, 1, 3, 2]; 4 at 1 pushes 1, 3, 2 right → [0, 4, 1, 3, 2].",
  },
  tags: ["Array", "Simulation"],
  approaches: [
    {
      id: "insert",
      name: "List insert",
      tagline: "Do exactly what the statement says: insert each value at its index and let Python shift the rest.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "target = []",
        "for i in range(len(nums)):",
        "    target.insert(index[i], nums[i])",
        "return target",
      ],
      code: `def create_target(nums, index):
    target = []
    for i in range(len(nums)):
        target.insert(index[i], nums[i])
    return target`,
      steps: [
        {
          title: "Start with an empty target",
          body:
            "`nums[i]` is the value to add and `index[i]` is where it goes. The first slot is always empty, so we grow `target` one insert at a time.\n\n`insert(p, x)` puts `x` at position `p` and shifts everything from `p` onward one slot right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4] },
            { kind: "array", label: "index", values: [0, 1, 2, 2, 1] },
            { kind: "array", label: "target", values: [], caption: "empty to start" },
          ],
        },
        {
          title: "i = 0: insert 0 at 0",
          body:
            "`index[0] = 0`, so 0 becomes the first element: `target = [0]`.\n\nThe target had no cells, so nothing had to shift.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "index", values: [0, 1, 2, 2, 1], states: { 0: "active" } },
            { kind: "array", label: "target", values: [0], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 1: insert 1 at 1",
          body:
            "`index[1] = 1` equals the current length of `target`, so this insert is really an append: `target = [0, 1]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "index", values: [0, 1, 2, 2, 1], states: { 1: "active" } },
            { kind: "array", label: "target", values: [0, 1], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 2: insert 2 at 2",
          body:
            "Again `index[2] = 2` is the end of the list, so 2 is appended: `target = [0, 1, 2]`.\n\nSo far every insert landed past the last cell - the interesting ones come next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "array", label: "index", values: [0, 1, 2, 2, 1], states: { 2: "active" } },
            { kind: "array", label: "target", values: [0, 1, 2], states: { 2: "found" } },
          ],
        },
        {
          title: "i = 3: insert 3 at 2",
          body:
            "Now `index[3] = 2` points **inside** the list. 3 takes slot 2 and the old occupant (2) shifts one slot right: `[0, 1, 2]` → `[0, 1, 3, 2]`.\n\nThis shift is the hidden cost of `insert`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 3: "active" }, pointers: [{ name: "i", index: 3 }] },
            { kind: "array", label: "index", values: [0, 1, 2, 2, 1], states: { 3: "active" } },
            {
              kind: "array",
              label: "target",
              values: [0, 1, 3, 2],
              states: { 2: "found", 3: "compare" },
              caption: "2 was pushed from slot 2 to slot 3",
            },
          ],
        },
        {
          title: "i = 4: insert 4 at 1",
          body:
            "`index[4] = 1`, so 4 goes to slot 1 and **every** element from slot 1 on moves right: `[0, 1, 3, 2]` → `[0, 4, 1, 3, 2]`.\n\nFour cells shifted for a single insert - that is why this simulation is O(n²) in the worst case.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 4: "active" }, pointers: [{ name: "i", index: 4 }] },
            { kind: "array", label: "index", values: [0, 1, 2, 2, 1], states: { 4: "active" } },
            {
              kind: "array",
              label: "target",
              values: [0, 4, 1, 3, 2],
              states: { 1: "found", 2: "compare", 3: "compare", 4: "compare" },
              caption: "slots 1..4 all shifted right by one",
            },
          ],
        },
        {
          title: "Return [0, 4, 1, 3, 2]",
          body:
            "All five inserts are done, so the final `target` is the answer.\n\nThe simulation is correct but every insert may move O(n) cells - the next approaches avoid that shifting.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "target", values: [0, 4, 1, 3, 2], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "answer", label: "return", value: "[0, 4, 1, 3, 2]", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "shift-index",
      name: "Move the indexes, not the values",
      tagline: "A later insert at position p pushes every earlier element at position >= p. Count those pushes directly in `index`, then place each value once.",
      time: "O(n²)",
      space: "O(1) extra",
      pseudocode: [
        "for i in range(len(nums)):",
        "    for j in range(i):",
        "        if index[j] >= index[i]:",
        "            index[j] += 1",
        "result = [0] * len(nums)",
        "for i in range(len(nums)):",
        "    result[index[i]] = nums[i]",
        "return result",
      ],
      code: `def create_target(nums, index):
    for i in range(len(nums)):
        for j in range(i):
            if index[j] >= index[i]:
                index[j] += 1
    result = [0] * len(nums)
    for i in range(len(nums)):
        result[index[i]] = nums[i]
    return result`,
      steps: [
        {
          title: "Index j is element j's current position",
          body:
            "When element `i` is inserted at `index[i]`, every **earlier** element `j` sitting at or after that position slides one step right. So instead of moving values, we can just bump `index[j]`.\n\nAfter processing all `i`, `index[j]` is exactly where element `j` ends up - and one final pass places everything.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4] },
            { kind: "array", label: "index", values: [0, 1, 2, 2, 1], caption: "current positions, updated in place" },
          ],
        },
        {
          title: "i = 1 and i = 2: nobody shifts",
          body:
            "At `i = 1`, the only earlier element is `j = 0`: `index[0] = 0 >= index[1] = 1`? No. At `i = 2`, `j = 0` gives `0 >= 2`? No, and `j = 1` gives `1 >= 2`? No either.\n\nSo `index` stays `[0, 1, 2, 2, 1]` after the first three elements.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "index", values: [0, 1, 2, 2, 1], states: { 0: "compare", 1: "compare", 2: "active" } },
            { kind: "calc", label: "j = 1 vs i = 2", left: "1", op: ">=", right: "2", result: "False" },
          ],
        },
        {
          title: "i = 3: 2 >= 2 → index[2] = 3",
          body:
            "At `i = 3`, the first two comparisons fail (`0 >= 2`, `1 >= 2`), but `j = 2` hits: `index[2] = 2 >= index[3] = 2`.\n\nElement 2 was sitting exactly where 3 is inserted, so it gets pushed: `index[2]` becomes 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "index", values: [0, 1, 3, 2, 1], states: { 2: "found", 3: "active" }, pointers: [{ name: "j", index: 2 }, { name: "i", index: 3, tone: "mint" }] },
            { kind: "calc", left: "2", op: ">=", right: "2", result: "True", verdict: "match", verdictText: "shift element 2 right" },
          ],
        },
        {
          title: "i = 4, j = 0: 0 >= 1? no",
          body:
            "The last insert is at `index[4] = 1` - a low position, so it pushes almost everyone. Check `j = 0` first: `index[0] = 0` is before slot 1, so element 0 does not move.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "index", values: [0, 1, 3, 2, 1], states: { 0: "compare", 4: "active" }, pointers: [{ name: "j", index: 0 }, { name: "i", index: 4, tone: "mint" }] },
            { kind: "calc", left: "0", op: ">=", right: "1", result: "False" },
          ],
        },
        {
          title: "i = 4, j = 1: 1 >= 1 → index[1] = 2",
          body:
            "Element 1 sits at slot 1, exactly where 4 is inserted, so it shifts: `index[1]` becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "index", values: [0, 2, 3, 2, 1], states: { 1: "found", 4: "active" }, pointers: [{ name: "j", index: 1 }, { name: "i", index: 4, tone: "mint" }] },
            { kind: "calc", left: "1", op: ">=", right: "1", result: "True", verdict: "match" },
          ],
        },
        {
          title: "i = 4, j = 2: 3 >= 1 → index[2] = 4",
          body:
            "Element 2 is now at 3 (we moved it earlier) - still at or after slot 1, so it shifts again: `index[2]` becomes 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "index", values: [0, 2, 4, 2, 1], states: { 2: "found", 4: "active" }, pointers: [{ name: "j", index: 2 }, { name: "i", index: 4, tone: "mint" }] },
            { kind: "calc", left: "3", op: ">=", right: "1", result: "True", verdict: "match" },
          ],
        },
        {
          title: "i = 4, j = 3: 2 >= 1 → index[3] = 3",
          body:
            "Same story for element 3: `index[3] = 2 >= 1`, so it becomes 3.\n\nThe index array is now final: `[0, 2, 4, 3, 1]` - element 0 stays at 0, element 1 goes to 2, element 2 to 4, element 3 to 3 and element 4 to 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "index", values: [0, 2, 4, 3, 1], states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "visited" }, pointers: [{ name: "j", index: 3 }, { name: "i", index: 4, tone: "mint" }] },
            { kind: "calc", left: "2", op: ">=", right: "1", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Place each value once",
          body:
            "Now `index[i]` is element i's final slot, so a single pass writes `result[index[i]] = nums[i]`: 0 → 0, 1 → 2, 2 → 4, 3 → 3, 4 → 1.\n\nNo shifting ever happens in this pass.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "index (final)", values: [0, 2, 4, 3, 1], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" } },
            { kind: "array", label: "result", values: [0, 4, 1, 3, 2], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
          ],
        },
        {
          title: "Return [0, 4, 1, 3, 2]",
          body:
            "Same answer, but the only extra memory is the output array - `index` was rewritten in place.\n\nThe nested counting loop is still O(n²); the last approach removes that factor.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "[0, 4, 1, 3, 2]", sub: "O(n²) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "fenwick-select",
      name: "Fill from the back with a Fenwick tree",
      tagline: "The last value is never pushed, so place values from the end: each lands on the (index[i]+1)-th still-free slot, found in O(log n).",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "tree = Fenwick(n)            # all slots free: node i spans lowbit(i)",
        "pos = [0] * n",
        "for i from n-1 down to 0:",
        "    need = index[i] + 1      # find the need-th free slot",
        "    idx, step = 0, top power of two <= n",
        "    while step:",
        "        nxt = idx + step",
        "        if nxt <= n and tree[nxt] < need:",
        "            idx, need = nxt, need - tree[nxt]",
        "        step //= 2",
        "    pos[i] = idx",
        "    j = idx + 1",
        "    while j <= n:            # mark slot idx used",
        "        tree[j] -= 1",
        "        j += j & -j",
        "target = [0] * n",
        "for i in range(n):",
        "    target[pos[i]] = nums[i]",
        "return target",
      ],
      code: `def create_target(nums, index):
    n = len(nums)
    tree = [0] + [i & -i for i in range(1, n + 1)]
    pos = [0] * n
    for i in range(n - 1, -1, -1):
        need, idx, step = index[i] + 1, 0, 1 << (n.bit_length() - 1)
        while step:
            nxt = idx + step
            if nxt <= n and tree[nxt] < need:
                idx, need = nxt, need - tree[nxt]
            step >>= 1
        pos[i] = idx
        j = idx + 1
        while j <= n:
            tree[j] -= 1
            j += j & -j
    target = [0] * n
    for i in range(n):
        target[pos[i]] = nums[i]
    return target`,
      steps: [
        {
          title: "Work backwards: the last insert is final",
          body:
            "Element `n-1` is inserted last, so nothing can ever push it again: its final slot is exactly `index[n-1] = 1`.\n\nMore generally, once the later elements have claimed their slots, element `i` takes the `index[i]+1`-th **free** slot. Start with all 5 slots free.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "index", values: [0, 1, 2, 2, 1], states: { 4: "active" }, pointers: [{ name: "i", index: 4 }] },
            { kind: "array", label: "free slots", values: [1, 1, 1, 1, 1], caption: "1 = slot still free" },
            { kind: "array", label: "pos", values: ["?", "?", "?", "?", 1], states: { 4: "found" } },
          ],
        },
        {
          title: "i = 4: find the 2nd free slot",
          body:
            "Scanning left to right, the 2nd free slot is slot 1. A Fenwick tree finds it without scanning: `tree[x]` holds how many free slots sit in `x-lowbit(x)+1 .. x`, so we can jump whole ranges.\n\nStart at `idx = 0`, `step = 4` (largest power of two ≤ 5): `tree[4] = 4 < 2`? No. `step = 2`: `tree[2] = 2 < 2`? No. `step = 1`: `tree[1] = 1 < 2`? Yes → `idx = 1`, `need = 1`.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            { kind: "array", label: "tree", values: [1, 2, 1, 4, 1], indexLabels: [1, 2, 3, 4, 5], states: { 3: "compare", 1: "compare", 0: "active" }, caption: "probed tree[4], tree[2], then tree[1] - only tree[1] < need" },
            { kind: "vars", items: [{ name: "need", value: "2 → 1" }, { name: "idx", value: "0 → 1", state: "found" }, { name: "step", value: "4 → 2 → 1" }] },
          ],
        },
        {
          title: "pos[4] = 1, then mark slot 1 used",
          body:
            "Slot 1 is claimed by element 4. Removing it means subtracting 1 from every Fenwick node that covers slot 1: `tree[2]` (2→1) and `tree[4]` (4→3).\n\nThe update walks `j = idx+1 = 2`, then `j += j & -j = 4`.",
          pseudoLine: 15,
          codeLine: 15,
          visual: [
            { kind: "array", label: "tree", values: [1, 1, 1, 3, 1], indexLabels: [1, 2, 3, 4, 5], states: { 1: "found", 3: "found" } },
            { kind: "array", label: "free slots", values: [1, 0, 1, 1, 1], states: { 1: "out" } },
            { kind: "array", label: "pos", values: ["?", "?", "?", "?", 1], states: { 4: "found" } },
          ],
        },
        {
          title: "i = 3: find the 3rd free slot",
          body:
            "`need = index[3] + 1 = 3`. The free slots are now 0, 2, 3, 4, so the 3rd is slot 3.\n\nLifting: `step = 4`: `tree[4] = 3 < 3`? No. `step = 2`: `tree[2] = 1 < 3`? Yes → `idx = 2`, `need = 2`. `step = 1`: `tree[3] = 1 < 2`? Yes → `idx = 3`, `need = 1`.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            { kind: "array", label: "tree", values: [1, 1, 1, 3, 1], indexLabels: [1, 2, 3, 4, 5], states: { 3: "compare", 1: "compare", 2: "found" } },
            { kind: "vars", items: [{ name: "need", value: "3 → 2 → 1" }, { name: "idx", value: "0 → 2 → 3", state: "found" }] },
          ],
        },
        {
          title: "Mark slot 3 used",
          body:
            "`pos[3] = 3`, and the tree update touches `j = 4` only: `tree[4]` drops from 3 to 2.\n\nTwo slots are now taken: 1 and 3.",
          pseudoLine: 15,
          codeLine: 15,
          visual: [
            { kind: "array", label: "tree", values: [1, 1, 1, 2, 1], indexLabels: [1, 2, 3, 4, 5], states: { 3: "found" } },
            { kind: "array", label: "free slots", values: [1, 0, 1, 0, 1], states: { 1: "out", 3: "out" } },
            { kind: "array", label: "pos", values: ["?", "?", "?", 3, 1], states: { 3: "found", 4: "found" } },
          ],
        },
        {
          title: "i = 2: find the 3rd free slot",
          body:
            "`need = index[2] + 1 = 3`. Only slots 0, 2 and 4 are free, so the 3rd free slot is 4.\n\nLifting: `step = 4`: `tree[4] = 2 < 3`? Yes → `idx = 4`, `need = 1`. `step = 2`: `nxt = 6 > 5`, skip. `step = 1`: `tree[5] = 1 < 1`? No. Final `idx = 4`.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            { kind: "array", label: "tree", values: [1, 1, 1, 2, 1], indexLabels: [1, 2, 3, 4, 5], states: { 3: "active", 4: "compare" } },
            { kind: "vars", items: [{ name: "need", value: "3 → 1" }, { name: "idx", value: "0 → 4", state: "found" }] },
          ],
        },
        {
          title: "Mark slot 4 used",
          body:
            "`pos[2] = 4`; the update at `j = 5` makes `tree[5] = 0`.\n\nOnly slots 0 and 2 remain free for elements 1 and 0.",
          pseudoLine: 15,
          codeLine: 15,
          visual: [
            { kind: "array", label: "tree", values: [1, 1, 1, 2, 0], indexLabels: [1, 2, 3, 4, 5], states: { 4: "found" } },
            { kind: "array", label: "free slots", values: [1, 0, 1, 0, 0], states: { 1: "out", 3: "out", 4: "out" } },
            { kind: "array", label: "pos", values: ["?", "?", 4, 3, 1], states: { 2: "found", 3: "found", 4: "found" } },
          ],
        },
        {
          title: "The remaining two elements",
          body:
            "`i = 1` needs the 2nd free slot among {0, 2} → slot 2. `i = 0` needs the 1st → slot 0.\n\nFinal positions: `pos = [0, 2, 4, 3, 1]`.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            { kind: "array", label: "free slots", values: [0, 0, 0, 0, 0], states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out" } },
            { kind: "array", label: "pos", values: [0, 2, 4, 3, 1], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
          ],
        },
        {
          title: "Write the values into their slots",
          body:
            "Each element i goes to `pos[i]`: 0 → 0, 1 → 2, 2 → 4, 3 → 3, 4 → 1.\n\nThe target is filled in one final pass, exactly like the previous approach.",
          pseudoLine: 19,
          codeLine: 19,
          visual: [
            { kind: "array", label: "pos", values: [0, 2, 4, 3, 1] },
            { kind: "array", label: "target", values: [0, 4, 1, 3, 2], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
          ],
        },
        {
          title: "Return [0, 4, 1, 3, 2]",
          body:
            "Same output, but every free-slot lookup and removal costs O(log n) instead of O(n) - the whole construction is O(n log n).\n\nFor n ≤ 100 the simple insert is perfectly fine; this is the version that scales.",
          pseudoLine: 20,
          codeLine: 20,
          visual: [
            { kind: "answer", label: "return", value: "[0, 4, 1, 3, 2]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
