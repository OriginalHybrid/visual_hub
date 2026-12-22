import type { Lesson } from "../../lib/types";

const seats = [
  ["#", ".", "#", "#", ".", "#"],
  [".", "#", "#", "#", "#", "."],
  ["#", ".", "#", "#", ".", "#"],
];

export const maximumStudentsTakingExam: Lesson = {
  question: 1349,
  statement:
    "Given an `m × n` matrix `seats` where `'.'` is a working seat and `'#'` is broken, seat as many students as possible. Two students may not sit where one can see the other's answers - directly left, right, upper-left or upper-right (and the symmetric directions). Return the maximum number of students.",
  example: {
    input:
      'seats = [["#",".","#","#",".","#"],[".","#","#","#","#","."],["#",".","#","#",".","#"]]',
    output: "4",
    explanation:
      "Place students at (0,1), (0,4), (2,1) and (2,4) - four students, nobody can cheat.",
  },
  tags: ["Array", "Dynamic Programming", "Bitmask", "Matrix"],
  approaches: [
    {
      id: "row-dp-all",
      name: "Row DP (every mask)",
      tagline: "Sweep row by row and remember the previous row as a bitmask.",
      time: "O(m · 4^n)",
      space: "O(2^n)",
      pseudocode: [
        "dp = {0: 0}                     # prev-row mask -> best total",
        "for each row i:",
        "    blocked = '#' bitmask of row i",
        "    ndp = {}",
        "    for prev, best in dp:",
        "        for mask in 0 .. 2^n - 1:",
        "            if mask & blocked: skip        # broken seat",
        "            if mask & (mask << 1): skip    # two side by side",
        "            if mask & (prev << 1) or mask & (prev >> 1): skip",
        "            ndp[mask] = max(ndp[mask], best + popcount(mask))",
        "    dp = ndp",
        "return max(dp.values())",
      ],
      code: `def max_students(seats):
    m, n = len(seats), len(seats[0])
    dp = {0: 0}
    for i in range(m):
        blocked = sum(1 << j for j in range(n) if seats[i][j] == '#')
        ndp = {}
        for prev, best in dp.items():
            for mask in range(1 << n):
                if mask & blocked or mask & (mask << 1):
                    continue
                if mask & (prev << 1) or mask & (prev >> 1):
                    continue
                ndp[mask] = max(ndp.get(mask, 0), best + bin(mask).count('1'))
        dp = ndp
    return max(dp.values())`,
      steps: [
        {
          title: "State: last row's mask",
          body:
            "Students only conflict inside a row or with the row directly above/below, at columns j−1 and j+1. Nothing older matters, so the DP state is just the bitmask of the row above.\n\n`dp = {0: 0}`: empty previous row, zero students placed. With `n = 6` columns there are 2⁶ = 64 possible masks per row.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "seats", rows: seats },
            { kind: "hash", label: "dp: mask → students", entries: [{ key: "000000", value: "0" }] },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "6" },
                { name: "masks / row", value: "2⁶ = 64" },
              ],
            },
          ],
        },
        {
          title: "Row 0: blocked = 101101",
          body:
            "Row 0 is `#.##.#`: columns 0, 2, 3 and 5 are broken. Pack that into a bitmask - bit j = 1 means column j is unusable: `101101` = 45.\n\nFrom now on a candidate mask is rejected whenever `mask & blocked` is non-zero.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "row 0",
              rows: [seats[0]],
              states: { "0,0": "out", "0,2": "out", "0,3": "out", "0,5": "out", "0,1": "active", "0,4": "active" },
            },
            {
              kind: "array",
              label: "blocked bits",
              values: [1, 0, 1, 1, 0, 1],
              caption: "bit j = 1 → column j is broken",
            },
            { kind: "vars", items: [{ name: "blocked", value: "101101 = 45", state: "active" }] },
          ],
        },
        {
          title: "Mask 000001 hits a broken seat",
          body:
            "The 64 masks are tried in order, each AND-ed with `blocked`. Mask `000001` wants a student in column 0 - a broken seat. `000001 & 101101 = 000001 ≠ 0`, so it is skipped.\n\nNothing is stored for it: a mask that sits on a broken seat can never be part of a valid row.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "row 0",
              rows: [seats[0]],
              states: { "0,0": "active", "0,2": "out", "0,3": "out", "0,5": "out" },
            },
            { kind: "array", label: "mask", values: [1, 0, 0, 0, 0, 0] },
            {
              kind: "vars",
              items: [
                { name: "mask & blocked", value: "000001 ≠ 0", state: "muted" },
                { name: "action", value: "skip" },
              ],
            },
          ],
        },
        {
          title: "Mask 010010 → dp[18] = 2",
          body:
            "Mask `010010` (18) puts students in columns 1 and 4 - both seats work, and they are 3 columns apart, so nobody is side by side (`010010 & 100100 = 0`).\n\nWith the row above empty: `ndp[18] = max(0, 0 + 2) = 2`. After row 0 the DP is `{0: 0, 2: 1, 16: 1, 18: 2}`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "row 0",
              rows: [seats[0]],
              states: { "0,1": "found", "0,4": "found", "0,0": "out", "0,2": "out", "0,3": "out", "0,5": "out" },
            },
            {
              kind: "hash",
              label: "dp after row 0",
              entries: [
                { key: "000000", value: "0" },
                { key: "000010", value: "1" },
                { key: "010000", value: "1" },
                { key: "010010", value: "2", state: "new" },
              ],
            },
            { kind: "calc", label: "ndp[18] = best + students", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "Row 1: blocked = 011110",
          body:
            "Row 1 is `. #### .`: the four middle seats are broken → `011110` = 30. `dp` now has 4 entries, so row 1 tests 4 × 64 = 256 mask pairs.\n\nSame rule as before: any mask touching bits 1-4 is skipped.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "row 1",
              rows: [seats[1]],
              states: { "0,0": "active", "0,5": "active", "0,1": "out", "0,2": "out", "0,3": "out", "0,4": "out" },
            },
            { kind: "array", label: "blocked bits", values: [0, 1, 1, 1, 1, 0] },
            {
              kind: "vars",
              items: [
                { name: "blocked", value: "011110 = 30" },
                { name: "dp entries", value: "4" },
                { name: "mask tests", value: "4 × 64 = 256" },
              ],
            },
          ],
        },
        {
          title: "prev 010010 vs mask 100000: diagonal clash",
          body:
            "Take `prev = 010010` - students in columns 1 and 4 of row 0 - and try `mask = 100000`, a student at column 5 of row 1. Columns 4 and 5 are diagonal neighbours: they would see each other.\n\nThe bit trick catches it: `prev << 1 = 100100`, and `mask & (prev << 1) = 100000 ≠ 0` → skip. The mirrored shift `prev >> 1` catches the other diagonal.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "rows 0-1",
              rows: [seats[0], seats[1]],
              states: { "0,1": "visited", "0,4": "visited", "1,5": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "010010" },
                { name: "prev << 1", value: "100100" },
                { name: "mask & (prev << 1)", value: "100000 ≠ 0", state: "muted" },
                { name: "action", value: "skip" },
              ],
            },
          ],
        },
        {
          title: "Mask 000000 fits everything → dp[0] = 2",
          body:
            "Mask 0 seats nobody, so it never conflicts. From `prev = 010010` (best 2): `ndp[0] = 2`.\n\nAfter row 1: `dp = {0: 2, 1: 2, 32: 2, 33: 2}` - every survivor already counts 2 students.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "rows 0-1",
              rows: [seats[0], seats[1]],
              states: { "0,1": "visited", "0,4": "visited" },
            },
            {
              kind: "hash",
              label: "dp after row 1",
              entries: [
                { key: "000000", value: "2", state: "new" },
                { key: "000001", value: "2" },
                { key: "100000", value: "2" },
                { key: "100001", value: "2" },
              ],
            },
            { kind: "calc", label: "ndp[0] = best + students", left: "2", op: "+", right: "0", result: "2" },
          ],
        },
        {
          title: "Row 2: 2 + 2 = 4 → answer",
          body:
            "Row 2 repeats row 0. Under `prev = 0` (best 2) mask `010010` is legal again and adds 2 more: `ndp[18] = 4`. Nothing beats it, so `max(dp.values()) = 4`.\n\nAll four students sit in rows 0 and 2 - every seat of the middle row is diagonally adjacent to one of them, so it stays empty.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: seats,
              states: { "0,1": "found", "0,4": "found", "2,1": "found", "2,4": "found" },
            },
            { kind: "calc", label: "best so far + row 2", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "the best dp value" },
            { kind: "answer", label: "return", value: "4", sub: "3 rows × 6 columns, 6 usable seats" },
          ],
        },
      ],
    },
    {
      id: "row-dp-valid",
      name: "Row DP (valid masks only)",
      tagline: "Precompute each row's legal masks once - the DP then only tries pairs that can fit.",
      time: "O(m · 3^n)",
      space: "O(m · 2^n)",
      pseudocode: [
        "for each row: valid[i] = masks with no '#' and no neighbours",
        "dp = {0: 0}",
        "for masks in valid:",
        "    ndp = {}",
        "    for prev, best in dp:",
        "        for mask in masks:",
        "            if mask & (prev << 1) or mask & (prev >> 1): skip",
        "            ndp[mask] = max(ndp[mask], best + popcount(mask))",
        "    dp = ndp",
        "return max(dp.values())",
      ],
      code: `def max_students(seats):
    m, n = len(seats), len(seats[0])
    valid = []
    for row in seats:
        blocked = sum(1 << j for j, c in enumerate(row) if c == '#')
        valid.append([mask for mask in range(1 << n)
                      if not (mask & blocked or mask & (mask << 1))])
    dp = {0: 0}
    for masks in valid:
        ndp = {}
        for prev, best in dp.items():
            for mask in masks:
                if mask & (prev << 1) or mask & (prev >> 1):
                    continue
                ndp[mask] = max(ndp.get(mask, 0), best + bin(mask).count('1'))
        dp = ndp
    return max(dp.values())`,
      steps: [
        {
          title: "Precompute each row's legal masks",
          body:
            "The two tests that don't depend on the previous row - no broken seat, no side-by-side students - are lifted out of the DP. Row 0 keeps only 4 of its 64 masks: `000000`, `000010`, `010000`, `010010`, because columns 1 and 4 are its only usable seats.\n\nThe list is built once per row and then reused for every `prev`.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "row 0",
              rows: [seats[0]],
              states: { "0,1": "active", "0,4": "active", "0,0": "out", "0,2": "out", "0,3": "out", "0,5": "out" },
            },
            {
              kind: "hash",
              label: "valid[0]: mask → students",
              entries: [
                { key: "000000", value: "0" },
                { key: "000010", value: "1" },
                { key: "010000", value: "1" },
                { key: "010010", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "masks tried", value: "64" },
                { name: "kept", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Rows 1 and 2: four masks each",
          body:
            "Row 1's usable seats are columns 0 and 5 → `valid[1] = {000000, 000001, 100000, 100001}`. Row 2 repeats row 0's list.\n\nEvery row now offers exactly 4 candidates instead of 64.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "rows 1-2",
              rows: [seats[1], seats[2]],
              states: { "0,0": "active", "0,5": "active", "1,1": "active", "1,4": "active" },
            },
            {
              kind: "hash",
              label: "valid[1]",
              entries: [
                { key: "000000", value: "0" },
                { key: "000001", value: "1" },
                { key: "100000", value: "1" },
                { key: "100001", value: "2" },
              ],
            },
            {
              kind: "hash",
              label: "valid[2] (= valid[0])",
              entries: [
                { key: "000000", value: "0", state: "muted" },
                { key: "000010", value: "1", state: "muted" },
                { key: "010000", value: "1", state: "muted" },
                { key: "010010", value: "2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Row 0: 4 tests, same dp",
          body:
            "With `prev` only 0, all 4 masks are compatible: `ndp[mask] = 0 + popcount(mask)` → `{0: 0, 2: 1, 16: 1, 18: 2}`.\n\nThe table is identical to the naive DP - but it took 1 × 4 = 4 mask tests instead of 64.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "dp after row 0",
              entries: [
                { key: "000000", value: "0" },
                { key: "000010", value: "1" },
                { key: "010000", value: "1" },
                { key: "010010", value: "2", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mask tests", value: "1 × 4 = 4", state: "found" },
                { name: "naive", value: "1 × 64 = 64", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Row 1: prev 010010 vs mask 100000",
          body:
            "Only 4 × 4 = 16 pairs are checked now. Most still fail the diagonal test: `prev << 1 = 100100` overlaps mask `100000` at column 5 → skip.\n\nThe pruned list did not remove this check - it only removed masks that could never be legal on their own.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "rows 0-1",
              rows: [seats[0], seats[1]],
              states: { "0,1": "visited", "0,4": "visited", "1,5": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "pairs", value: "4 × 4 = 16" },
                { name: "prev", value: "010010" },
                { name: "mask", value: "100000" },
                { name: "mask & (prev << 1)", value: "100000 ≠ 0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Row 1 done: dp = {0: 2, 1: 2, 32: 2, 33: 2}",
          body:
            "Mask 0 under prev 18 → 2; masks 1 and 32 each fit under a row-0 mask with 1 student → 2; mask 33 (columns 0 and 5) fits only under prev 0 → 2.\n\nTests so far: 4 + 16 = 20, against 64 + 256 = 320 for the naive version.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "dp after row 1",
              entries: [
                { key: "000000", value: "2" },
                { key: "000001", value: "2" },
                { key: "100000", value: "2" },
                { key: "100001", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "tests so far", value: "20", state: "found" },
                { name: "naive", value: "320", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Row 2: 2 + 2 = 4 → answer",
          body:
            "Under `prev = 0` (best 2), mask `010010` adds 2 → 4. The final table is `{0: 2, 2: 3, 16: 3, 18: 4}` and `max(dp.values()) = 4`.",
          pseudoLine: 10,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why O(m · 3ⁿ)",
            text: "In a pair of neighbouring rows each column is empty, a student only above, or a student only below - never both, since those are diagonal neighbours. That caps compatible pairs at 3ⁿ per row: O(m · 3ⁿ) instead of O(m · 4ⁿ). The DP table itself stays O(2ⁿ).",
          },
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: seats,
              states: { "0,1": "found", "0,4": "found", "2,1": "found", "2,4": "found" },
            },
            {
              kind: "hash",
              label: "dp after row 2",
              entries: [
                { key: "000000", value: "2" },
                { key: "000010", value: "3" },
                { key: "010000", value: "3" },
                { key: "010010", value: "4", state: "found" },
              ],
            },
            { kind: "calc", label: "best prev + row 2", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "max(dp.values())" },
            { kind: "answer", label: "return", value: "4" },
          ],
        },
      ],
    },
    {
      id: "matching-kuhn",
      name: "Bipartite matching",
      tagline: "Conflicts only join different column parities - so answer = seats − maximum matching.",
      time: "O(V · E)",
      space: "O(V)",
      pseudocode: [
        "total = number of usable seats",
        "match = {}                    # right seat -> left seat",
        "augment(i, j, seen):          # can (i, j) find a partner?",
        "    for each conflicting neighbour (ni, nj):",
        "        if broken or already seen: continue",
        "        mark (ni, nj) seen",
        "        if (ni, nj) free or augment(its partner, seen):",
        "            match[(ni, nj)] = (i, j)",
        "            return True",
        "    return False",
        "matched = 0",
        "for each usable seat with even column:",
        "    matched += augment(seat, empty set)",
        "return total - matched",
      ],
      code: `def max_students(seats):
    m, n = len(seats), len(seats[0])
    total = sum(row.count('.') for row in seats)
    match = {}                        # right seat -> left seat
    def augment(i, j, seen):
        for di in (-1, 0, 1):
            for dj in (-1, 1):
                ni, nj = i + di, j + dj
                if not (0 <= ni < m and 0 <= nj < n):
                    continue
                if seats[ni][nj] != '.' or (ni, nj) in seen:
                    continue
                seen.add((ni, nj))
                if (ni, nj) not in match or augment(*match[(ni, nj)], seen):
                    match[(ni, nj)] = (i, j)
                    return True
        return False
    matched = 0
    for i in range(m):
        for j in range(0, n, 2):
            if seats[i][j] == '.':
                matched += augment(i, j, set())
    return total - matched`,
      steps: [
        {
          title: "Columns split the seats in two",
          body:
            "Every conflict changes the column by exactly 1: same-row left/right and all four diagonals. Vertical neighbours - same column, row in front or behind - are allowed, since a student cannot see directly forward or backward.\n\nSo even columns never conflict with each other, and neither do odd columns: the conflict graph is bipartite. Left side = even columns, right side = odd columns.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: seats,
              states: { "0,4": "active", "1,0": "active", "2,4": "active", "0,1": "compare", "1,5": "compare", "2,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "left (even cols)", value: "(0,4) (1,0) (2,4)" },
                { name: "right (odd cols)", value: "(0,1) (1,5) (2,1)" },
              ],
            },
          ],
        },
        {
          title: "Kept students = seats − vertex cover",
          body:
            "Draw an edge for every conflicting pair. A legal set of students contains no edge - an independent set. The seats we leave empty must touch every edge - a vertex cover.\n\nEvery student set leaves a cover (the rest), and removing any cover leaves a legal set: max students = total seats − min vertex cover. Here total = 6 usable seats.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "seats", rows: seats },
            {
              kind: "hash",
              label: "conflict edges",
              entries: [
                { key: "(0,4)", value: "(1,5)" },
                { key: "(1,0)", value: "(0,1), (2,1)" },
              ],
            },
            { kind: "vars", items: [{ name: "total seats", value: "6" }] },
          ],
        },
        {
          title: "König: cover = matching",
          body:
            "In a bipartite graph the minimum vertex cover has the same size as the maximum matching (König's theorem). So we never build a cover explicitly: find a maximum matching, and answer = total − matching size.\n\n`match` maps a right seat to the left seat it is paired with.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: seats,
              states: { "0,4": "active", "1,0": "active", "2,4": "active", "0,1": "compare", "1,5": "compare", "2,1": "compare" },
            },
            { kind: "hash", label: "match: right → left", entries: [], emptyHint: "no pairs yet" },
            {
              kind: "vars",
              items: [
                { name: "matching", value: "?" },
                { name: "answer", value: "6 − ?" },
              ],
            },
          ],
        },
        {
          title: "augment (0,4): (1,5) is free",
          body:
            "Left seats are processed in order: (0,4), (1,0), (2,4). For (0,4) the only conflicting neighbour is (1,5), and it is not matched yet - so pair them: `match[(1,5)] = (0,4)`. matched = 1.\n\nA failed attempt leaves the matching unchanged; a successful one grows it by exactly one.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "rows 0-1",
              rows: [seats[0], seats[1]],
              states: { "0,4": "active", "1,5": "found" },
            },
            { kind: "hash", label: "match: right → left", entries: [{ key: "(1,5)", value: "(0,4)", state: "new" }] },
            { kind: "vars", items: [{ name: "matched", value: "1", state: "new" }] },
          ],
        },
        {
          title: "augment (1,0): (0,1) is free",
          body:
            "(1,0) conflicts with (0,1) and (2,1). The first is free → `match[(0,1)] = (1,0)`. matched = 2.\n\n(1,0) sits in an even column - every left seat does.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: seats,
              states: { "1,0": "active", "0,1": "found", "2,1": "compare" },
            },
            {
              kind: "hash",
              label: "match: right → left",
              entries: [
                { key: "(1,5)", value: "(0,4)" },
                { key: "(0,1)", value: "(1,0)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "matched", value: "2", state: "new" }] },
          ],
        },
        {
          title: "augment (2,4): (1,5) is taken → recurse",
          body:
            "(2,4)'s only neighbour is (1,5), already matched to (0,4). We don't give up: try to re-seat (0,4) somewhere else, recursively. `seen` stops us from revisiting (1,5) during this search.\n\nThe call stack shows the recursive call on top.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "augment(0,4)", args: "seen = {(1,5)}", state: "active" },
                { name: "augment(2,4)", args: "wants (1,5)", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "seats",
              rows: seats,
              states: { "2,4": "active", "1,5": "compare", "0,4": "visited" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "(1,5)", value: "taken", state: "active" }] },
          ],
        },
        {
          title: "(0,4) has no other seat → fail",
          body:
            "(0,4) only conflicts with (1,5), which is already in `seen`, so the recursion returns False. (2,4) has no other neighbour either: it stays unmatched, matched remains 2.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "augment(0,4)", args: "return False", state: "done" },
                { name: "augment(2,4)", args: "return False", state: "done" },
              ],
            },
            { kind: "matrix", label: "seats", rows: seats, states: { "2,4": "out", "1,5": "visited", "0,4": "visited" } },
            { kind: "vars", items: [{ name: "matched", value: "2" }] },
          ],
        },
        {
          title: "Answer: 6 − 2 = 4",
          body:
            "Maximum matching = 2, so minimum vertex cover = 2 and 6 − 2 = 4 students fit - the same count the DP approaches found.",
          pseudoLine: 14,
          codeLine: 23,
          visual: [
            {
              kind: "calc",
              label: "seats − matching",
              left: "6",
              op: "−",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "maximum independent set",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(V · E) matching, no exponential DP" },
          ],
        },
      ],
    },
    {
      id: "hopcroft-karp",
      name: "Hopcroft-Karp",
      tagline: "Batch the augmenting paths: one BFS layers the graph, one DFS finds many shortest paths.",
      time: "O(E · √V)",
      space: "O(V + E)",
      pseudocode: [
        "left = usable seats in even columns",
        "adj = conflicting neighbours of each left seat",
        "pair_u, pair_v, dist = {}, {}, {}",
        "while bfs() finds a free right seat:",
        "    for u in left:",
        "        if u is free and dfs(u): matched += 1",
        "return total seats - matched",
        "",
        "bfs():                                  # layer the graph",
        "    queue = free left seats, dist 0; matched left seats get -1",
        "    dist[None] = -1                      # None = a free right seat",
        "    while queue:",
        "        u = queue.popleft()",
        "        for v in adj[u]:",
        "            w = pair_v.get(v)           # None if v is free",
        "            if w is None: dist[None] = dist[u] + 1",
        "            elif dist[w] < 0: dist[w] = dist[u] + 1; queue.append(w)",
        "    return dist[None] >= 0",
        "",
        "dfs(u):                                 # follow the layers",
        "    for v in adj[u]:",
        "        w = pair_v.get(v)",
        "        if w is None or (dist[w] == dist[u] + 1 and dfs(w)):",
        "            pair_u[u], pair_v[v] = v, u",
        "            return True",
        "    dist[u] = -1                        # dead end: prune it",
        "    return False",
      ],
      code: `from collections import deque

def max_students(seats):
    m, n = len(seats), len(seats[0])
    left = [(i, j) for i in range(m) for j in range(0, n, 2) if seats[i][j] == '.']
    adj = {s: [(s[0] + di, s[1] + dj) for di in (-1, 0, 1) for dj in (-1, 1)
               if 0 <= s[0] + di < m and 0 <= s[1] + dj < n and seats[s[0] + di][s[1] + dj] == '.']
           for s in left}
    pair_u, pair_v, dist = {}, {}, {}
    def bfs():
        queue = deque(u for u in left if u not in pair_u)
        for u in left:
            dist[u] = 0 if u not in pair_u else -1
        dist[None] = -1
        while queue:
            u = queue.popleft()
            for v in adj[u]:
                w = pair_v.get(v)
                if w is None:
                    dist[None] = dist[u] + 1
                elif dist[w] < 0:
                    dist[w] = dist[u] + 1
                    queue.append(w)
        return dist[None] >= 0
    def dfs(u):
        for v in adj[u]:
            w = pair_v.get(v)
            if w is None or (dist[w] == dist[u] + 1 and dfs(w)):
                pair_u[u], pair_v[v] = v, u
                return True
        dist[u] = -1
        return False
    matched = 0
    while bfs():
        for u in left:
            if u not in pair_u and dfs(u):
                matched += 1
    return sum(row.count('.') for row in seats) - matched`,
      steps: [
        {
          title: "Same graph, better search",
          body:
            "Kuhn restarts a full DFS for every left seat. Hopcroft-Karp works in phases instead: one BFS layers the graph from all free left seats, then a DFS harvests many shortest augmenting paths at once.\n\n`pair_u` and `pair_v` are the two halves of the matching, `dist` stores the BFS layers. `None` stands for a free right seat.",
          pseudoLine: 4,
          codeLine: 34,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: seats,
              states: { "0,4": "active", "1,0": "active", "2,4": "active", "0,1": "compare", "1,5": "compare", "2,1": "compare" },
            },
            { kind: "hash", label: "pair_v: right → left", entries: [], emptyHint: "nothing matched yet" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3 seats" },
                { name: "right", value: "3 seats" },
              ],
            },
          ],
        },
        {
          title: "BFS: layer from the free left seats",
          body:
            "All three left seats are free, so they get layer 0. Their neighbours are right seats: (0,4) and (2,4) reach (1,5), (1,0) reaches (0,1) and (2,1). Every one of them is free, so `dist[None] = 1` - a shortest augmenting path has length 1.\n\nNo right seat is matched yet, so no left seat gets a deeper layer.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: seats,
              states: { "0,4": "active", "1,0": "active", "2,4": "active", "0,1": "compare", "1,5": "compare", "2,1": "compare" },
            },
            {
              kind: "hash",
              label: "dist: seat → layer",
              entries: [
                { key: "(0,4)", value: "0" },
                { key: "(1,0)", value: "0" },
                { key: "(2,4)", value: "0" },
                { key: "None", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "phase", value: "1" }] },
          ],
        },
        {
          title: "Shortest path found → run DFS",
          body:
            "`dist[None] = 1 ≥ 0` means at least one augmenting path exists, so the phase continues: for each free left seat, a DFS follows only edges that go exactly one layer deeper.\n\nIt is the same augmenting search as before, but it cannot wander onto longer paths.",
          pseudoLine: 18,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "dist: seat → layer",
              entries: [
                { key: "(0,4)", value: "0" },
                { key: "(1,0)", value: "0" },
                { key: "(2,4)", value: "0" },
                { key: "None", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "dist[None]", value: "1 ≥ 0", state: "found" },
                { name: "phase", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dfs (0,4): (1,5) is free → match",
          body:
            "(0,4) → (1,5). The right seat is free, so flip the path: `pair_u[(0,4)] = (1,5)` and `pair_v[(1,5)] = (0,4)`. matched = 1.\n\nEvery successful DFS grows the matching by exactly one.",
          pseudoLine: 24,
          codeLine: 29,
          visual: [
            {
              kind: "matrix",
              label: "rows 0-1",
              rows: [seats[0], seats[1]],
              states: { "0,4": "active", "1,5": "found" },
            },
            { kind: "hash", label: "pair_v: right → left", entries: [{ key: "(1,5)", value: "(0,4)", state: "new" }] },
            { kind: "vars", items: [{ name: "matched", value: "1", state: "new" }] },
          ],
        },
        {
          title: "dfs (1,0): (0,1) is free → match",
          body:
            "(1,0)'s first neighbour (0,1) is free → `pair_v[(0,1)] = (1,0)`. matched = 2. The second neighbour (2,1) is never reached because the first one already succeeded.",
          pseudoLine: 24,
          codeLine: 29,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: seats,
              states: { "1,0": "active", "0,1": "found", "2,1": "muted" },
            },
            {
              kind: "hash",
              label: "pair_v: right → left",
              entries: [
                { key: "(1,5)", value: "(0,4)" },
                { key: "(0,1)", value: "(1,0)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "matched", value: "2", state: "new" }] },
          ],
        },
        {
          title: "dfs (2,4): (1,5) leads to layer 0, not 1",
          body:
            "(2,4) is at layer 0 and its only neighbour (1,5) is matched to (0,4) - also layer 0. The DFS only follows `dist[w] == dist[u] + 1`, and 0 ≠ 0 + 1, so the edge is rejected and (2,4) fails.\n\n`dist[(2,4)] = -1` prunes it for the rest of the phase.",
          pseudoLine: 23,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: seats,
              states: { "2,4": "active", "1,5": "compare", "0,4": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "dist[(2,4)]", value: "0" },
                { name: "dist[(0,4)]", value: "0" },
                { name: "needed", value: "dist + 1 = 1", state: "muted" },
                { name: "result", value: "no path" },
              ],
            },
          ],
        },
        {
          title: "Phase 2: nothing reachable",
          body:
            "New BFS with (2,4) as the only free left seat: layer 0. Its neighbour (1,5) is matched to (0,4), so (0,4) gets layer 1. From (0,4) the only neighbour is (1,5) again - already layered - and no free right seat is ever reached.\n\n`dist[None]` stays −1, `bfs()` returns False and the loop stops.",
          pseudoLine: 4,
          codeLine: 34,
          visual: [
            {
              kind: "hash",
              label: "dist: seat → layer",
              entries: [
                { key: "(2,4)", value: "0" },
                { key: "(0,4)", value: "1" },
                { key: "(1,0)", value: "-1", state: "muted" },
                { key: "None", value: "-1", state: "muted" },
              ],
            },
            { kind: "matrix", label: "seats", rows: seats, states: { "2,4": "active", "1,5": "visited", "0,4": "visited" } },
            {
              kind: "vars",
              items: [
                { name: "phase", value: "2" },
                { name: "bfs()", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Answer: 6 − 2 = 4",
          body:
            "Maximum matching = 2, so 6 − 2 = 4 students fit. HK finds the same matching as Kuhn - it just needs O(E√V) edge scans instead of O(V·E), because each phase augments a whole batch of shortest paths.",
          pseudoLine: 7,
          codeLine: 38,
          visual: [
            {
              kind: "calc",
              label: "seats − matching",
              left: "6",
              op: "−",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "same answer, faster matching",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(E · √V)" },
          ],
        },
      ],
    },
  ],
};
