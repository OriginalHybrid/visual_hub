import type { Lesson } from "../../lib/types";

export const queriesOnAPermutationWithKey: Lesson = {
  question: 1409,
  statement:
    "Start with the permutation `P = [1, 2, ..., m]`. For every value in `queries`, record its 0-indexed position in `P`, then move it to the front of `P`. Return the recorded positions.",
  example: {
    input: "m = 5, queries = [3, 1, 2, 1]",
    output: "[2, 1, 2, 1]",
    explanation:
      "P = [1,2,3,4,5]: 3 is at index 2 → [3,1,2,4,5]; 1 is at index 1 → [1,3,2,4,5]; 2 is at index 2 → [2,1,3,4,5]; 1 is at index 1 → [1,2,3,4,5].",
  },
  tags: ["Array", "Simulation", "Binary Indexed Tree"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate with a list",
      tagline: "Keep P as a real list and do exactly what the statement says: find, record, move.",
      time: "O(q · m)",
      space: "O(m)",
      pseudocode: [
        "perm = [1, 2, ..., m]",
        "ans = []",
        "for x in queries:",
        "    i = perm.index(x)          # scan left to right",
        "    ans.append(i)",
        "    perm.pop(i)                # remove x ...",
        "    perm.insert(0, x)          # ... and put it at the front",
        "return ans",
      ],
      code: `def process_queries(queries, m):
    perm = list(range(1, m + 1))
    ans = []
    for x in queries:
        i = perm.index(x)
        ans.append(i)
        perm.pop(i)
        perm.insert(0, x)
    return ans`,
      steps: [
        {
          title: "Start: P = [1, 2, 3, 4, 5]",
          body:
            "`m = 5`, so `P` begins as every number from 1 to 5 in order. Each query is looked up in this list and then moved to the front.\n\nThere are `q = 4` queries: `[3, 1, 2, 1]` - four lookups and four moves.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "perm", values: [1, 2, 3, 4, 5] },
            {
              kind: "vars",
              items: [
                { name: "m", value: "5" },
                { name: "queries", value: "[3, 1, 2, 1]" },
                { name: "ans", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Query 3: scan until found",
          body:
            "`perm.index(3)` checks cells left to right: 1 is not 3, 2 is not 3, and 3 matches at index 2.\n\nThat index is exactly what the problem asks us to record.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3, 4, 5],
              states: { 0: "compare", 1: "compare", 2: "found" },
              indexLabels: [0, 1, 2, 3, 4],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "i", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Move 3 to the front",
          body:
            "First `ans.append(2)` records the position. Then `pop(2)` removes 3 and `insert(0, 3)` puts it at the front: `[3, 1, 2, 4, 5]`.\n\nBoth operations shift the rest of the list by one - that is where the cost hides.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [3, 1, 2, 4, 5],
              states: { 0: "found" },
            },
            { kind: "array", label: "ans", values: [2], states: { 0: "found" } },
          ],
        },
        {
          title: "Query 1: scan again",
          body:
            "In `[3, 1, 2, 4, 5]`, the value 1 is the second element - index 1. Notice that 3 is now first, so every index shifted after the last move.\n\nThat shifting is why positions cannot be precomputed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [3, 1, 2, 4, 5],
              states: { 0: "compare", 1: "found" },
              indexLabels: [0, 1, 2, 3, 4],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "i", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Record 1, move it front",
          body:
            "`ans` becomes `[2, 1]`, and popping index 1 then inserting at 0 gives `[1, 3, 2, 4, 5]`.\n\nTwo queries replayed, two left.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "perm", values: [1, 3, 2, 4, 5], states: { 0: "found" } },
            { kind: "array", label: "ans", values: [2, 1], states: { 0: "visited", 1: "found" } },
          ],
        },
        {
          title: "Query 2: index 2",
          body:
            "In `[1, 3, 2, 4, 5]` the value 2 sits at index 2 - the scan passes 1 and 3 before it.\n\nRecord 2: `ans = [2, 1, 2]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 3, 2, 4, 5],
              states: { 0: "compare", 1: "compare", 2: "found" },
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "array", label: "ans", values: [2, 1, 2], states: { 2: "found" } },
          ],
        },
        {
          title: "Move 2 to the front",
          body:
            "`pop(2)` and `insert(0, 2)` rearrange the list into `[2, 1, 3, 4, 5]`.\n\nEvery query so far touched the whole front of the list twice: once to find, once to shift.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "perm", values: [2, 1, 3, 4, 5], states: { 0: "found" } },
            { kind: "array", label: "ans", values: [2, 1, 2] },
          ],
        },
        {
          title: "Query 1: index 1",
          body:
            "In `[2, 1, 3, 4, 5]`, 1 is at index 1. Record it and `ans = [2, 1, 2, 1]` has all four answers.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [2, 1, 3, 4, 5],
              states: { 0: "compare", 1: "found" },
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "array", label: "ans", values: [2, 1, 2, 1], states: { 3: "found" } },
          ],
        },
        {
          title: "Move 1 back to the front",
          body:
            "One more `pop` + `insert` returns the list to `[1, 2, 3, 4, 5]` - a full cycle. The loop has consumed every query.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "perm", values: [1, 2, 3, 4, 5], states: { 0: "found" } },
            { kind: "array", label: "ans", values: [2, 1, 2, 1] },
          ],
        },
        {
          title: "Return the recorded indexes",
          body:
            "`return ans` gives `[2, 1, 2, 1]`.\n\nEach query scans up to m cells and shifts up to m cells, so the total is O(q · m) time. Correct - but wasteful when the list is long.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Where the time goes",
            text: "The scan and the shift are both O(m). With q queries that is O(q · m) - around 10⁶ operations at the problem's limits, but O(q · m) grows badly if m does.",
          },
          visual: [
            { kind: "array", label: "ans", values: [2, 1, 2, 1], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[2, 1, 2, 1]", sub: "O(q · m) time · O(m) space" },
          ],
        },
      ],
    },
    {
      id: "fenwick",
      name: "Fenwick tree (BIT)",
      tagline: "Park each value in a fixed slot and let a Fenwick tree count the occupied slots in front of it.",
      time: "O((m + q) log(m + q))",
      space: "O(m + q)",
      pseudocode: [
        "add(i, d):                    # Fenwick update",
        "    while i <= n:",
        "        tree[i] += d",
        "        i += i & -i",
        "prefix(i):                    # occupied slots in 1..i",
        "    s = 0",
        "    while i > 0:",
        "        s += tree[i]",
        "        i -= i & -i",
        "    return s",
        "place[v] = q + v              # values start at the back",
        "for v in 1..m: add(place[v], 1)",
        "front = q                     # next free slot on the left",
        "for x in queries:",
        "    p = place[x]",
        "    ans.append(prefix(p) - 1)  # elements before x",
        "    add(p, -1)                # remove x from p",
        "    place[x] = front",
        "    add(front, 1)             # reinsert x at the front",
        "    front -= 1",
        "return ans",
      ],
      code: `def process_queries(queries, m):
    n = m + len(queries)
    tree = [0] * (n + 1)
    place = [0] * (m + 1)
    def add(i, d):
        while i <= n:
            tree[i] += d
            i += i & -i
    def prefix(i):
        s = 0
        while i > 0:
            s += tree[i]
            i -= i & -i
        return s
    front = len(queries)
    for v in range(1, m + 1):
        place[v] = front + v
        add(place[v], 1)
    ans = []
    for x in queries:
        p = place[x]
        ans.append(prefix(p) - 1)
        add(p, -1)
        place[x] = front
        add(front, 1)
        front -= 1
    return ans`,
      steps: [
        {
          title: "Slots instead of a shifting list",
          body:
            "Give every value a permanent slot: an array of `m + q = 9` cells. Values 1..5 start in slots 5..9, leaving slots 1..4 free for values pushed to the front.\n\n`front = 4` is the next free slot on the left, and `place[v] = front + v` maps each value to its slot. Slot numbers are 1-based, matching the Fenwick tree.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "slots",
              values: ["_", "_", "_", "_", 1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
              pointers: [{ name: "front", index: 3 }],
            },
            {
              kind: "hash",
              label: "place",
              entries: [
                { key: "1", value: "slot 5" },
                { key: "2", value: "slot 6" },
                { key: "3", value: "slot 7" },
                { key: "4", value: "slot 8" },
                { key: "5", value: "slot 9" },
              ],
            },
          ],
        },
        {
          title: "Fill the Fenwick tree",
          body:
            "Each occupied slot adds 1 along its climb (`i += i & -i`). After the five inserts the tree reads `[0, 0, 0, 0, 1, 2, 1, 4, 1]`.\n\nIt stores block sums: `tree[8]` covers slots 1..8 (four values) and `tree[6]` covers slots 5..6 (two values), so a prefix count touches only a handful of cells.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 0, 0, 1, 2, 1, 4, 1],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 5: "active", 7: "active" },
              caption: "index 0 is unused - every cell is 1-based",
            },
          ],
        },
        {
          title: "Query 3: prefix(7) = 1 + 2 + 0",
          body:
            "`p = place[3] = 7`. Everything before 3 in the permutation is exactly the set of occupied slots left of 7, so `prefix(7)` counts them.\n\nWalk down the tree: `i = 7` adds `tree[7] = 1`, `i = 6` adds `tree[6] = 2`, `i = 4` adds `tree[4] = 0`, then `i = 0` stops. Three occupied slots ≤ 7.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "slots",
              values: ["_", "_", "_", "_", 1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 6: "active" },
            },
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 0, 0, 1, 2, 1, 4, 1],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 6: "active", 5: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdictText: "then tree[4] = 0 → still 3" },
          ],
        },
        {
          title: "Index 2 → move 3 to slot 4",
          body:
            "`prefix(7) - 1 = 2`, because the count includes 3 itself. Record it: `ans = [2]`.\n\nThen clear slot 7 (`add(7, -1)`) and reinsert 3 at `front = 4` (`add(4, 1)`); `front` slides to 3. The tree keeps answering “how many before me” for every value.",
          pseudoLine: 19,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "slots",
              values: ["_", "_", "_", 3, 1, 2, "_", 4, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 3: "found" },
              pointers: [{ name: "front", index: 2 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdict: "match", verdictText: "position of 3" },
            {
              kind: "vars",
              items: [
                { name: "ans", value: "[2]" },
                { name: "place[3]", value: "slot 4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Query 1: prefix(5) = 1 + 1",
          body:
            "`p = place[1] = 5`. Walk: `i = 5` adds `tree[5] = 1`, `i = 4` adds `tree[4] = 1`, `i = 0` stops. Two occupied slots ≤ 5, so 1 has two elements in front of it.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "slots",
              values: ["_", "_", "_", 3, 1, 2, "_", 4, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 4: "active" },
            },
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 0, 1, 1, 2, 0, 4, 1],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 4: "active", 3: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Index 1 → move 1 to slot 3",
          body:
            "`2 - 1 = 1`, so `ans = [2, 1]`. Remove 1 from slot 5 and place it in slot 3; `front` becomes 2.",
          pseudoLine: 19,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "slots",
              values: ["_", "_", 1, 3, "_", 2, "_", 4, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 2: "found" },
              pointers: [{ name: "front", index: 1 }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdict: "match", verdictText: "position of 1" },
            {
              kind: "vars",
              items: [
                { name: "ans", value: "[2, 1]" },
                { name: "place[1]", value: "slot 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Query 2: prefix(6) = 1 + 2",
          body:
            "`p = place[2] = 6`. Walk: `i = 6` adds `tree[6] = 1`, `i = 4` adds `tree[4] = 2`, `i = 0` stops. Three occupied slots ≤ 6.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "slots",
              values: ["_", "_", 1, 3, "_", 2, "_", 4, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 5: "active" },
            },
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 1, 2, 0, 1, 0, 4, 1],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 5: "active", 3: "visited" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Index 2 → move 2 to slot 2",
          body:
            "`3 - 1 = 2`, so `ans = [2, 1, 2]`. Slot 6 is cleared, 2 goes into slot 2, and `front` becomes 1.",
          pseudoLine: 19,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "slots",
              values: ["_", 2, 1, 3, "_", "_", "_", 4, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 1: "found" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdict: "match", verdictText: "position of 2" },
            {
              kind: "vars",
              items: [
                { name: "ans", value: "[2, 1, 2]" },
                { name: "place[2]", value: "slot 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Query 1 again: prefix(3) = 1 + 1",
          body:
            "1 was moved once, so `p = place[1] = 3` now. Walk: `i = 3` adds `tree[3] = 1`, `i = 2` adds `tree[2] = 1`, `i = 0` stops. Two occupied slots ≤ 3.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "slots",
              values: ["_", 2, 1, 3, "_", "_", "_", 4, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 2: "active" },
            },
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 1, 3, 0, 0, 0, 4, 1],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 2: "active", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Index 1 → move 1 to slot 1",
          body:
            "`2 - 1 = 1`, so `ans = [2, 1, 2, 1]` - every query answered. 1 moves into slot 1 and `front` reaches 0: no free slot is left, which is fine because the queries are done.",
          pseudoLine: 19,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "slots",
              values: [1, 2, "_", 3, "_", "_", "_", 4, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found" },
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdict: "match", verdictText: "position of 1" },
            {
              kind: "vars",
              items: [
                { name: "ans", value: "[2, 1, 2, 1]" },
                { name: "front", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return [2, 1, 2, 1]",
          body:
            "`return ans` gives `[2, 1, 2, 1]` - the same answer as the simulation, but each query now costs O(log(m + q)) instead of O(m).\n\nEvery value lives in one slot forever; the tree turns “how many slots are occupied before mine” into a logarithmic walk.",
          pseudoLine: 21,
          codeLine: 27,
          note: {
            kind: "tip",
            title: "Why the slots work",
            text: "The order of the permutation is exactly the order of the occupied slots. Counting occupied slots before p is the position of that value - no list ever shifts.",
          },
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 0, 0, 0, 5, 1],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
            },
            { kind: "answer", label: "return", value: "[2, 1, 2, 1]", sub: "O((m + q) log(m + q)) time · O(m + q) space" },
          ],
        },
      ],
    },
  ],
};
