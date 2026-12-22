import type { Lesson } from "../../lib/types";

export const studentAttendanceRecordII: Lesson = {
  question: 552,
  statement:
    "An attendance record of length `n` is a string over `P` (present), `A` (absent) and `L` (late). A record earns an award when it contains at most one `A` and never three `L`s in a row. Given `n`, return how many records earn the award, modulo 10⁹ + 7.",
  example: {
    input: "n = 2",
    output: "8",
    explanation: "There are 3² = 9 records of length 2; only `AA` is ineligible, so 8 earn the award.",
  },
  tags: ["Dynamic Programming", "Memoization"],
  approaches: [
    {
      id: "enumerate",
      name: "Enumerate all records",
      tagline: "Generate every string of length n and keep the ones with at most one A and no LLL.",
      time: "O(n · 3ⁿ)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        'for record in "PAL" × n:',
        '    if record has 2 or more "A": skip',
        '    if record contains "LLL": skip',
        "    total += 1",
        "return total",
      ],
      code: `from itertools import product

def check_record(n):
    total = 0
    for record in product("PAL", repeat=n):
        if record.count("A") >= 2:
            continue
        if "LLL" in "".join(record):
            continue
        total += 1
    return total`,
      steps: [
        {
          title: "All 9 records for n = 2",
          body:
            "A record is any string over `P`, `A`, `L`, so there are `3ⁿ` of them. For `n = 2`: `3² = 9`, small enough to list every one.\n\nEach record is checked against the two award rules - at most one `A`, and no `LLL` in a row.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "records",
              values: ["PP", "PA", "PL", "AP", "AA", "AL", "LP", "LA", "LL"],
              caption: "generated in the order P, A, L",
            },
            { kind: "calc", left: "3", op: "^", right: "2", result: "9" },
            { kind: "vars", items: [{ name: "n", value: "2" }] },
          ],
        },
        {
          title: "Check PP: 0 absences, no LLL",
          body:
            "Start with `PP`. Its absence count is 0 - under the limit of 2 - and its longest late run is 0.\n\nBoth rules pass, so it counts: `total` becomes 1.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "records",
              values: ["PP", "PA", "PL", "AP", "AA", "AL", "LP", "LA", "LL"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0", op: "<", right: "2", result: "True", verdict: "match", verdictText: "at most one A" },
            {
              kind: "vars",
              items: [
                { name: "L run", value: "0" },
                { name: "total", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "PA, PL, AP pass too → total = 4",
          body:
            "The next three records also have at most one `A` and no `LLL`, so the counter climbs to 4.\n\nA record is only rejected when one of the two `if` checks fires.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "records",
              values: ["PP", "PA", "PL", "AP", "AA", "AL", "LP", "LA", "LL"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Check AA: 2 absences",
          body:
            "Now `AA`: count the absences first - 2. The award allows at most 1, so this record cannot qualify.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "records",
              values: ["PP", "PA", "PL", "AP", "AA", "AL", "LP", "LA", "LL"],
              states: { 4: "active" },
            },
            { kind: "calc", left: "2", op: "≥", right: "2", result: "True", verdict: "too-big", verdictText: "2 absences → reject" },
          ],
        },
        {
          title: "AA is skipped",
          body:
            "`continue` jumps to the next record without incrementing `total` - it stays 4. The rejected candidate is greyed out.\n\nFor `n = 2` this is the only rejection: a run `LLL` needs at least three days.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "records",
              values: ["PP", "PA", "PL", "AP", "AA", "AL", "LP", "LA", "LL"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "AL, LP, LA, LL pass → total = 8",
          body:
            "The last four records satisfy both rules. `LL` is the interesting one: two lates in a row is legal, the limit is three.\n\nFinal count: 8.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "records",
              values: ["PP", "PA", "PL", "AP", "AA", "AL", "LP", "LA", "LL"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "out",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
              },
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "match", verdictText: "LL is fine, LLL is not" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Return 8",
          body:
            "Nine candidates, one rejection: `9 - 1 = 8`. The example is confirmed - but the enumeration is exponential: at `n = 100` there are 3¹⁰⁰ strings.\n\nThe next approaches count instead of enumerating.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "1", result: "8" },
            { kind: "answer", label: "return", value: "8", sub: "3² − 1 ineligible" },
          ],
        },
      ],
    },
    {
      id: "memoized-dp",
      name: "Memoized recursion",
      tagline: "Count suffixes with a cache keyed by (day, absences, trailing lates) so each state is solved once.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "ways(day, a, l):                  # a absences, l trailing lates",
        "    if day == n: return 1",
        "    if (day, a, l) in cache: return it",
        "    total = ways(day+1, a, 0)                 # P",
        "    if a < 1: total += ways(day+1, a+1, 0)    # A",
        "    if l < 2: total += ways(day+1, a, l+1)    # L",
        "    cache[(day, a, l)] = total % MOD",
        "    return total",
        "answer = ways(0, 0, 0)",
      ],
      code: `def check_record(n):
    MOD = 10**9 + 7
    memo = {}
    def ways(day, absences, lates):
        if day == n:
            return 1
        if (day, absences, lates) in memo:
            return memo[(day, absences, lates)]
        total = ways(day + 1, absences, 0)               # present
        if absences < 1:
            total += ways(day + 1, absences + 1, 0)      # absent
        if lates < 2:
            total += ways(day + 1, absences, lates + 1)  # late
        memo[(day, absences, lates)] = total % MOD
        return memo[(day, absences, lates)]
    return ways(0, 0, 0)`,
      steps: [
        {
          title: "A state is (day, a, l)",
          body:
            "Build a record day by day. Only two facts matter: how many absences are used (`a`, at most 1) and how many lates are trailing (`l`, at most 2). So `ways(day, a, l)` counts the valid completions of a prefix.\n\nWe trace `n = 3`: at `n = 2` (the example) three lates are impossible, so the LLL rule never fires; `n = 3` exercises every branch.",
          pseudoLine: 1,
          codeLine: 4,
          note: {
            kind: "notice",
            title: "Why trace n = 3",
            text: "The example n = 2 is checked in the first approach. The recursion is identical - n = 3 just shows the late-streak guard and a few cache hits.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "ways(0, 0, 0)", args: "day = 0 · a = 0 · l = 0", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Follow P twice: ways(2, 0, 0)",
          body:
            "`(0, 0, 0)` misses the cache, so the first branch `ways(1, 0, 0)` is called; it misses too and calls `ways(2, 0, 0)` for its own `P` branch.\n\nThe stack now holds three frames - each caller is waiting for the callee above it.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(2, 0, 0)", args: "day = 2 · a = 0 · l = 0", state: "active" },
                { name: "ways(1, 0, 0)", args: "waiting", state: "waiting" },
                { name: "ways(0, 0, 0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty - nothing has returned yet" },
          ],
        },
        {
          title: "ways(2,0,0) = 1 + 1 + 1 = 3",
          body:
            "`day = 3 = n` is the base case for each child: any full record is valid, so `P`, `A` and `L` each return 1. Their sum is 3.\n\nStore it - `memo[(2,0,0)] = 3` - so every later request for this state is a free lookup.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(2, 0, 0)", args: "returns 3", state: "returning" },
                { name: "ways(1, 0, 0)", args: "waiting", state: "waiting" },
                { name: "ways(0, 0, 0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1 + 1", op: "+", right: "1", result: "3" },
            { kind: "hash", label: "memo", entries: [{ key: "(2, 0, 0)", value: "3", state: "new" }] },
          ],
        },
        {
          title: "ways(2,1,0): A is blocked",
          body:
            "Next is the `A` branch of `(1, 0, 0)`: `ways(2, 1, 0)`, one absence already used. Appending `A` would make two, so the guard `absences < 1` is checked first: `1 < 1` is false.\n\n`P` and `L` still run: `1 + 1 = 2`, stored as `memo[(2,1,0)] = 2`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(2, 1, 0)", args: "returns 2", state: "returning" },
                { name: "ways(1, 0, 0)", args: "waiting", state: "waiting" },
                { name: "ways(0, 0, 0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "absences", op: "+", right: "1", result: "2", verdict: "too-big", verdictText: "2 > 1 → skip A" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 0, 0)", value: "3" },
                { key: "(2, 1, 0)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "ways(2,0,1): all three children",
          body:
            "The `L` branch of `(1, 0, 0)` is `(2, 0, 1)`: no absences, one trailing late. Since `l < 2`, one more `L` is still allowed, so all three appends run: `1 + 1 + 1 = 3`.\n\n`memo[(2,0,1)] = 3`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(2, 0, 1)", args: "returns 3", state: "returning" },
                { name: "ways(1, 0, 0)", args: "waiting", state: "waiting" },
                { name: "ways(0, 0, 0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1 + 1", op: "+", right: "1", result: "3" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 0, 0)", value: "3" },
                { key: "(2, 1, 0)", value: "2" },
                { key: "(2, 0, 1)", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "ways(1,0,0) = 3 + 2 + 3 = 8",
          body:
            "All three children of `(1, 0, 0)` are solved: 3, 2 and 3. Add them and cache the result: `memo[(1,0,0)] = 8`.\n\n8 is the complete answer for `n = 2`; at `n = 3` it is only one branch of the tree.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(1, 0, 0)", args: "returns 8", state: "returning" },
                { name: "ways(0, 0, 0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3 + 2", op: "+", right: "3", result: "8" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 0, 0)", value: "3" },
                { key: "(2, 1, 0)", value: "2" },
                { key: "(2, 0, 1)", value: "3" },
                { key: "(1, 0, 0)", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "ways(2,1,1) = 1 + 1 = 2",
          body:
            "Now the `A` branch of the root: `ways(1, 1, 0)`. Its `P` child `(2, 1, 0)` is a **cache hit** - 2, no work. `A` is blocked again. `L` calls the new state `(2, 1, 1)`: `P` gives 1 and `L` gives 1 (`l = 1`, so one more late is allowed), so it returns 2.\n\n`memo[(2,1,1)] = 2`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(2, 1, 1)", args: "returns 2", state: "returning" },
                { name: "ways(1, 1, 0)", args: "waiting", state: "waiting" },
                { name: "ways(0, 0, 0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 0, 0)", value: "3" },
                { key: "(2, 1, 0)", value: "2", state: "found" },
                { key: "(2, 0, 1)", value: "3" },
                { key: "(1, 0, 0)", value: "8" },
                { key: "(2, 1, 1)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "ways(1,1,0) = 2 + 2 = 4",
          body:
            "The two available children return 2 (the hit) and 2 (the new state), so `memo[(1,1,0)] = 4`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 0, 0)", value: "3" },
                { key: "(2, 1, 0)", value: "2" },
                { key: "(2, 0, 1)", value: "3" },
                { key: "(1, 0, 0)", value: "8" },
                { key: "(2, 1, 1)", value: "2" },
                { key: "(1, 1, 0)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "ways(2,0,2): L is blocked",
          body:
            "The last branch of the root is `L` → `ways(1, 0, 1)`. Its first two children are hits - `(2,0,0)` returns 3 and `(2,1,0)` returns 2 - and the third is `ways(2, 0, 2)`: two trailing lates, so `lates < 2` fails and `L` is skipped.\n\n`P` and `A` give `1 + 1 = 2`, cached.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "lates", op: "+", right: "1", result: "3", verdict: "too-big", verdictText: "LLL → skip L" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 0, 0)", value: "3" },
                { key: "(2, 1, 0)", value: "2" },
                { key: "(2, 0, 1)", value: "3" },
                { key: "(1, 0, 0)", value: "8" },
                { key: "(2, 1, 1)", value: "2" },
                { key: "(1, 1, 0)", value: "4" },
                { key: "(2, 0, 2)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "ways(1,0,1) = 3 + 2 + 2 = 7",
          body:
            "The three children of `(1, 0, 1)` are now known: `P` → 3 (hit), `A` → 2 (hit), `L` → 2 (just computed). Cache `memo[(1,0,1)] = 7`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "3 + 2", op: "+", right: "2", result: "7" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 0, 0)", value: "3" },
                { key: "(2, 1, 0)", value: "2" },
                { key: "(2, 0, 1)", value: "3" },
                { key: "(1, 0, 0)", value: "8" },
                { key: "(2, 1, 1)", value: "2" },
                { key: "(1, 1, 0)", value: "4" },
                { key: "(2, 0, 2)", value: "2" },
                { key: "(1, 0, 1)", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root: 8 + 4 + 7 = 19",
          body:
            "All three branches of `ways(0, 0, 0)` have returned: `8 + 4 + 7 = 19`. Only `(n+1) · 2 · 3 = 24` distinct states exist, and each was solved at most once.\n\nReturn 19.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "ways(0, 0, 0)", args: "returns 19", state: "returning" }],
            },
            { kind: "calc", left: "8 + 4", op: "+", right: "7", result: "19", verdict: "match", verdictText: "the whole tree" },
            { kind: "answer", label: "return", value: "19", sub: "n = 3 · the example n = 2 gives 8" },
          ],
        },
      ],
    },
    {
      id: "state-machine",
      name: "Six-counter state machine",
      tagline: "Only (absences, trailing lates) matters - roll six counters forward one day at a time in O(1) space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "a0l0, a0l1, a0l2 = 1, 0, 0    # no absence, 0/1/2 trailing lates",
        "a1l0, a1l1, a1l2 = 0, 0, 0    # exactly one absence",
        "repeat n times:",
        "    s0 = a0l0 + a0l1 + a0l2    # all 0-absence records",
        "    s1 = a1l0 + a1l1 + a1l2    # all 1-absence records",
        "    a0l0, a0l1, a0l2 = s0, a0l0, a0l1        # append P, L, LL",
        "    a1l0, a1l1, a1l2 = s0 + s1, a1l0, a1l1   # append A or P, L, LL",
        "return a0l0 + a0l1 + a0l2 + a1l0 + a1l1 + a1l2",
      ],
      code: `def check_record(n):
    MOD = 10**9 + 7
    a0l0, a0l1, a0l2 = 1, 0, 0
    a1l0, a1l1, a1l2 = 0, 0, 0
    for _ in range(n):
        s0 = a0l0 + a0l1 + a0l2
        s1 = a1l0 + a1l1 + a1l2
        a0l0, a0l1, a0l2 = s0 % MOD, a0l0, a0l1
        a1l0, a1l1, a1l2 = (s0 + s1) % MOD, a1l0, a1l1
    return (a0l0 + a0l1 + a0l2 + a1l0 + a1l1 + a1l2) % MOD`,
      steps: [
        {
          title: "Six counters, no recursion",
          body:
            "Eligibility depends only on the current (absences, trailing lates) - at most 2 × 3 = 6 combinations. Keep one counter per state: `a0l0` = 0 absences, 0 trailing lates, ..., `a1l2` = 1 absence, 2 lates in a row.\n\nInitially only the empty record exists: `a0l0 = 1`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "counters",
              rows: [
                ["A \\ L", "0", "1", "2"],
                ["0 A", "1", "0", "0"],
                ["1 A", "0", "0", "0"],
              ],
              states: { "1,1": "found" },
              caption: "cell = records with that many absences and trailing lates",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "What each state accepts",
          body:
            "Appending `P` resets trailing lates; `A` is allowed only with 0 absences so far; `L` only with fewer than 2 trailing lates.\n\nThe table shows where each append lands - note the two forbidden edges: `a0l2` cannot take another `L` (that would be `LLL`) and `a1*` cannot take `A` (two absences).",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "transitions",
              rows: [
                ["from", "+P", "+A", "+L"],
                ["a0l0", "a0l0", "a1l0", "a0l1"],
                ["a0l1", "a0l0", "a1l0", "a0l2"],
                ["a0l2", "a0l0", "a1l0", "✗"],
                ["a1l0", "a1l0", "✗", "a1l1"],
                ["a1l1", "a1l0", "✗", "a1l2"],
                ["a1l2", "a1l0", "✗", "✗"],
              ],
              caption: "s0 = total flowing into a0l0 via P; a1l0 receives s0 via A plus s1 via P",
            },
          ],
        },
        {
          title: "Day 1: s0 = 1, s1 = 0",
          body:
            "Iteration 1. Sum the 0-absence counters: `s0 = 1 + 0 + 0 = 1`. Sum the 1-absence counters: `s1 = 0 + 0 + 0 = 0`.\n\nThese two totals are all the loop needs - every append reads only from them.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "counters",
              rows: [
                ["A \\ L", "0", "1", "2"],
                ["0 A", "1", "0", "0"],
                ["1 A", "0", "0", "0"],
              ],
              states: { "1,1": "compare" },
            },
            { kind: "calc", left: "1 + 0", op: "+", right: "0", result: "1" },
            { kind: "calc", left: "0 + 0", op: "+", right: "0", result: "0" },
          ],
        },
        {
          title: "Day 1 shift: P, L, A",
          body:
            "Assign the new counters from the old ones: `a0l0 = s0 = 1` (append `P`), `a0l1 = old a0l0 = 1` (append `L`), `a0l2 = old a0l1 = 0`; then `a1l0 = s0 + s1 = 1` (append `A` to a 0-absence record, or `P` to a 1-absence one), `a1l1 = old a1l0 = 0`, `a1l2 = old a1l1 = 0`.\n\nThat is exactly the three one-day records `P`, `L`, `A`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "s0 + s1", op: "=", right: "1 + 0", result: "1" },
            {
              kind: "matrix",
              label: "counters",
              rows: [
                ["A \\ L", "0", "1", "2"],
                ["0 A", "1", "1", "0"],
                ["1 A", "1", "0", "0"],
              ],
              states: { "1,1": "active", "1,2": "active", "2,1": "active" },
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Day 2: s0 = 2, s1 = 1",
          body:
            "Iteration 2 on the new counters: `s0 = 1 + 1 + 0 = 2` and `s1 = 1 + 0 + 0 = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "counters",
              rows: [
                ["A \\ L", "0", "1", "2"],
                ["0 A", "1", "1", "0"],
                ["1 A", "1", "0", "0"],
              ],
              states: { "1,1": "compare", "1,2": "compare", "2,1": "compare" },
            },
            { kind: "calc", left: "1 + 1", op: "+", right: "0", result: "2" },
            { kind: "calc", left: "1 + 0", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "Day 2 shift: LL appears",
          body:
            "`a0l0 = 2`, `a0l1 = 1`, `a0l2 = 1` - the first `LL` - and `a1l0 = s0 + s1 = 3`, `a1l1 = 1`, `a1l2 = 0`.\n\nTotal records of length 2: `2 + 1 + 1 + 3 + 1 + 0 = 8`, the example's answer.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "s0 + s1", op: "=", right: "2 + 1", result: "3" },
            {
              kind: "matrix",
              label: "counters",
              rows: [
                ["A \\ L", "0", "1", "2"],
                ["0 A", "2", "1", "1"],
                ["1 A", "3", "1", "0"],
              ],
              states: { "1,1": "active", "1,2": "active", "1,3": "found", "2,1": "active", "2,2": "active" },
            },
            { kind: "vars", items: [{ name: "total", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Day 3: s0 = 4, s1 = 4",
          body: "Iteration 3: `s0 = 2 + 1 + 1 = 4` and `s1 = 3 + 1 + 0 = 4`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "counters",
              rows: [
                ["A \\ L", "0", "1", "2"],
                ["0 A", "2", "1", "1"],
                ["1 A", "3", "1", "0"],
              ],
              states: { "1,1": "compare", "1,2": "compare", "1,3": "compare", "2,1": "compare", "2,2": "compare" },
            },
            { kind: "calc", left: "2 + 1", op: "+", right: "1", result: "4" },
            { kind: "calc", left: "3 + 1", op: "+", right: "0", result: "4" },
          ],
        },
        {
          title: "Day 3 shift: a1l0 = 4 + 4 = 8",
          body:
            "`a0l0 = 4`, `a0l1 = 2`, `a0l2 = 1`, and `a1l0 = s0 + s1 = 8`, `a1l1 = 3`, `a1l2 = 1`.\n\nA second `A` or a third `L` never appears - those records are never created.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "s0 + s1", op: "=", right: "4 + 4", result: "8" },
            {
              kind: "matrix",
              label: "counters",
              rows: [
                ["A \\ L", "0", "1", "2"],
                ["0 A", "4", "2", "1"],
                ["1 A", "8", "3", "1"],
              ],
              states: { "1,1": "active", "1,2": "active", "1,3": "active", "2,1": "found", "2,2": "active", "2,3": "active" },
            },
          ],
        },
        {
          title: "Return 19",
          body:
            "Sum the six counters (modulo `10⁹ + 7` once n is large): `4 + 2 + 1 + 8 + 3 + 1 = 19`.\n\nThe memoized approach reached the same 19 for `n = 3` - two different ways to count the same records.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "4 + 2 + 1",
              op: "+",
              right: "8 + 3 + 1",
              result: "19",
              verdict: "match",
              verdictText: "matches the memoized count",
            },
            { kind: "answer", label: "return", value: "19", sub: "n = 3 · O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
