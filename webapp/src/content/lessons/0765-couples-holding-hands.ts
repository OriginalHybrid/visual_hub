import type { Lesson } from "../../lib/types";

export const couplesHoldingHands: Lesson = {
  question: 765,
  statement:
    "N couples sit in 2N seats arranged in a row: seat i holds person `row[i]`, and the couples are (0,1), (2,3), ..., (2N-2, 2N-1). One swap exchanges the seats of any two people. Return the minimum number of swaps needed so that every couple sits side by side.",
  example: {
    input: "row = [0, 2, 1, 3]",
    output: "1",
    explanation: "Swap the people in seats 1 and 2: [0, 1, 2, 3] - both couples now share a couch.",
  },
  tags: ["Array", "Greedy", "Union Find", "Graph"],
  approaches: [
    {
      id: "greedy-linear-search",
      name: "Greedy swaps (linear search)",
      tagline: "Walk the couches left to right; when a couch is not a couple, find the missing partner and swap it in.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "swaps = 0",
        "for i in range(0, len(row), 2):",
        "    partner = row[i] ^ 1",
        "    if row[i + 1] == partner:",
        "        continue",
        "    j = row.index(partner, i + 1)",
        "    row[i + 1], row[j] = row[j], row[i + 1]",
        "    swaps += 1",
        "return swaps",
      ],
      code: `def min_swaps_couples(row):
    swaps = 0
    for i in range(0, len(row), 2):
        partner = row[i] ^ 1
        if row[i + 1] == partner:
            continue
        j = row.index(partner, i + 1)
        row[i + 1], row[j] = row[j], row[i + 1]
        swaps += 1
    return swaps`,
      steps: [
        {
          title: "Couch 0: seats 0 and 1",
          body:
            "Seats are processed two at a time: seats 0-1 are couch 0, seats 2-3 are couch 1. `row = [0, 2, 1, 3]` holds 4 people, i.e. 2 couples, and `swaps` starts at 0.\n\nWe always look at the left seat of the current couch first.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 2, 1, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              caption: "seats come in pairs - one couch per pair",
            },
            {
              kind: "vars",
              items: [
                { name: "swaps", value: "0" },
                { name: "couples", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Partner of 0 is 0 ^ 1 = 1",
          body:
            "For person `p`, the partner is `p ^ 1`: flipping the last bit pairs 0 with 1, 2 with 3, and so on. Seat 0 holds person 0, so the partner must be 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 2, 1, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "partner = row[i] ^ 1",
              left: "0",
              op: "^",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "Seat 1 holds 2, not 1",
          body:
            "Compare the right seat with the partner: `row[1] = 2`, but the partner is 1. They differ, so this couch does not hold a couple - something has to move.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 2, 1, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "couch 0", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "row[1]", value: "2" },
                { name: "partner", value: "1" },
                { name: "match", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Find 1: scan from seat 1",
          body:
            "`row.index(partner, i + 1)` searches from seat 1 onward: seat 1 holds 2 (no), seat 2 holds 1 (yes). So the partner sits at `j = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 2, 1, 3],
              states: { 0: "active", 1: "visited", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "partner found", tone: "mint" }],
            },
          ],
        },
        {
          title: "Swap seats 1 and 2 → [0, 1, 2, 3]",
          body:
            "Exchange the two people: `row[1], row[2] = row[2], row[1]`. Couch 0 now holds (0, 1), and the swap counter becomes 1.\n\nOne couch was off by one person - one swap fixed it.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "muted" },
              connectors: [{ from: 1, to: 2, label: "swapped", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "swaps", value: "1", state: "found" },
                { name: "couch 0", value: "(0, 1) ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Couch 1: partner of 2 is 3",
          body: "The next couch starts at `i = 2`. Its left seat holds 2, so `partner = 2 ^ 1 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "partner = row[i] ^ 1",
              left: "2",
              op: "^",
              right: "1",
              result: "3",
            },
          ],
        },
        {
          title: "Seat 3 already holds 3 → continue",
          body:
            "`row[3] = 3` equals the partner, so this couch is already a couple. `continue` skips to the next couch - and there is none left.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 1, 2, 3],
              states: { 2: "active", 3: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "row[3]", value: "3" },
                { name: "partner", value: "3" },
                { name: "match", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return swaps = 1",
          body: "Every couch was checked and only couch 0 needed a swap. Return 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "row (final)",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "one swap was enough" },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union find (cycle counting)",
      tagline: "Each couple is a node; every couch merges two couples. A group of k couples costs k - 1 swaps.",
      time: "O(n·α(n))",
      space: "O(n)",
      pseudocode: [
        "n = len(row) // 2",
        "parent = list(range(n))      # each couple its own group",
        "for i in range(0, len(row), 2):",
        "    c1, c2 = row[i] // 2, row[i + 1] // 2",
        "    a, b = find(c1), find(c2)",
        "    if a != b:",
        "        parent[a] = b        # merge the two groups",
        "components = number of roots",
        "return n - components        # each extra couple costs one swap",
      ],
      code: `def min_swaps_couples(row):
    n = len(row) // 2
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for i in range(0, len(row), 2):
        c1, c2 = row[i] // 2, row[i + 1] // 2
        a, b = find(c1), find(c2)
        if a != b:
            parent[a] = b

    components = sum(find(x) == x for x in range(n))
    return n - components`,
      steps: [
        {
          title: "Two couples, two groups",
          body:
            "Model every couple as a node. A couch that mixes couples a and b links them; a connected group of k couples needs k - 1 swaps to untangle.\n\nHere `n = 2` couples, so `parent = [0, 1]` - each starts as its own group.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 2, 1, 3],
              caption: "people 0,1 are couple 0 · people 2,3 are couple 1",
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "couples", value: "2" },
                { name: "components", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Couch 0 holds couples 0 and 1",
          body:
            "Seats 0 and 1 hold people 0 and 2. The couple id is `person // 2`: `0 // 2 = 0` and `2 // 2 = 1`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 2, 1, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "couch 0", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "c1", value: "0" },
                { name: "c2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Roots: find(0) = 0, find(1) = 1",
          body: "No merges yet, so each couple is its own root: `a = 0`, `b = 1`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "0", value: "0", state: "active" },
                { key: "1", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "0" },
                { name: "b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Different roots → union",
          body:
            "`a != b`, so attach one group under the other: `parent[0] = 1`. The two couples are now one component - and a component of size 2 needs exactly one swap.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "0", value: "1", state: "found" },
                { key: "1", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "components", value: "1", state: "active" }],
            },
          ],
        },
        {
          title: "Couch 1 holds couples 0 and 1 again",
          body: "Seats 2 and 3 hold people 1 and 3: `1 // 2 = 0` and `3 // 2 = 1` - the same two couples.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 2, 1, 3],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 2, to: 3, label: "couch 1", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "c1", value: "0" },
                { name: "c2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "find(0) = 1, find(1) = 1 - same root",
          body:
            "`find(0)` follows `parent[0] = 1` up to root 1; `find(1)` is already 1. Both couples share a group, so this couch closes a cycle.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "a == b → skip the merge",
          body:
            "The condition `a != b` is false: no union. A cycle means the group already had enough edges, so this couch costs nothing extra.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "merge", value: "skipped", state: "muted" }],
            },
          ],
        },
        {
          title: "Count roots: components = 1",
          body:
            "Node 0 points at 1, so only node 1 is its own root. That leaves `components = 1` connected group.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "parent (final)",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "components", value: "1", state: "found" }],
            },
          ],
        },
        {
          title: "Return 2 − 1 = 1",
          body:
            "A component of k couples takes k - 1 swaps, so total = `n - components` = 2 - 1 = 1. The graph view gives the same answer as the greedy scan.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              label: "n − components",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
            },
            { kind: "answer", label: "return", value: "1", sub: "n − components" },
          ],
        },
      ],
    },
    {
      id: "greedy-seat-map",
      name: "Greedy + seat map",
      tagline: "Remember where each person sits, so every partner lookup is one dictionary probe.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "pos = {person: seat for seat, person in enumerate(row)}",
        "swaps = 0",
        "for i in range(0, len(row), 2):",
        "    partner = row[i] ^ 1",
        "    j = pos[partner]",
        "    if j == i + 1:",
        "        continue",
        "    row[i + 1], row[j] = row[j], row[i + 1]",
        "    pos[partner] = i + 1",
        "    pos[row[j]] = j",
        "    swaps += 1",
        "return swaps",
      ],
      code: `def min_swaps_couples(row):
    pos = {person: seat for seat, person in enumerate(row)}
    swaps = 0
    for i in range(0, len(row), 2):
        partner = row[i] ^ 1
        j = pos[partner]
        if j == i + 1:
            continue
        row[i + 1], row[j] = row[j], row[i + 1]
        pos[partner] = i + 1
        pos[row[j]] = j
        swaps += 1
    return swaps`,
      steps: [
        {
          title: "Map every person to a seat",
          body:
            "The first greedy scan wasted time searching for partners. Trade memory for speed: build `pos`, a dictionary from person → seat, once.\n\nFor `[0, 2, 1, 3]`: `pos = {0: 0, 2: 1, 1: 2, 3: 3}`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 2, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "0", value: "0" },
                { key: "2", value: "1" },
                { key: "1", value: "2" },
                { key: "3", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Couch 0: partner = 0 ^ 1 = 1",
          body: "Same start as the simple scan: `i = 0`, and the partner of the person at seat 0 is 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 2, 1, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "partner = row[i] ^ 1",
              left: "0",
              op: "^",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "Look up pos[1] = 2",
          body:
            "One dictionary probe gives the partner's seat: `pos[1] = 2`. No scanning needed - this is the whole improvement.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 2, 1, 3],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "0", value: "0" },
                { key: "2", value: "1" },
                { key: "1", value: "2", state: "active" },
                { key: "3", value: "3" },
              ],
            },
          ],
        },
        {
          title: "2 ≠ 1 → a swap is needed",
          body:
            "The partner sits at seat 2, but the right seat of the couch is seat 1. Compare `j` with `i + 1`: 2 ≠ 1, so we do not skip.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "j", value: "2" },
                { name: "i + 1", value: "1" },
                { name: "equal", value: "no", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "row",
              values: [0, 2, 1, 3],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "Swap seats 1 and 2",
          body:
            "Exchange the partner with whoever sits on the couch: `[0, 2, 1, 3]` becomes `[0, 1, 2, 3]`, and `swaps` becomes 1.\n\nThe `pos` map is now stale for persons 1 and 2 - it must be repaired before the next lookup.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "swap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [{ name: "swaps", value: "1", state: "found" }],
            },
          ],
        },
        {
          title: "Repair pos[1] = 1",
          body:
            "The partner now sits at seat 1, so update its entry: `pos[partner] = i + 1` gives `pos[1] = 1`. Until the next line runs, persons 1 and 2 both claim seat 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "0", value: "0" },
                { key: "2", value: "1", state: "muted" },
                { key: "1", value: "1", state: "found" },
                { key: "3", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "row",
              values: [0, 1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "partner", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Repair pos[2] = 2",
          body:
            "The displaced person (2) moved to seat `j = 2`: `pos[row[j]] = j` gives `pos[2] = 2`. The map is accurate again.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "0", value: "0" },
                { key: "2", value: "2", state: "found" },
                { key: "1", value: "1" },
                { key: "3", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "row",
              values: [0, 1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "Couch 1: partner = 2 ^ 1 = 3",
          body: "Move to `i = 2`. The left seat holds 2, so the partner is `2 ^ 1 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [0, 1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "partner = row[i] ^ 1",
              left: "2",
              op: "^",
              right: "1",
              result: "3",
            },
          ],
        },
        {
          title: "pos[3] = 3 = i + 1 → continue",
          body:
            "The partner is already on this couch (seat 3 = 2 + 1), so `j == i + 1` is true and `continue` skips the swap.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "0", value: "0" },
                { key: "2", value: "2" },
                { key: "1", value: "1" },
                { key: "3", value: "3", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "3" },
                { name: "i + 1", value: "3" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "The loop ends with `swaps = 1`. Each partner lookup was O(1), so the whole scan is O(n) - the optimal approach.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "row (final)",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
