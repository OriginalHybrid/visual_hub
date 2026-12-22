import type { Lesson } from "../../lib/types";

export const guessTheMajorityInAHiddenArray: Lesson = {
  question: 1538,
  statement:
    "A hidden array `nums` of 0s and 1s is only reachable through an `ArrayReader`: `length()` returns the size, and `query(a, b, c, d)` returns `4` if the four values are all equal, `2` if exactly three are equal, and `0` if it is a 2-2 split. Return any index of the most frequent value, or `-1` if 0 and 1 are tied.",
  example: {
    input: "nums = [0,0,1,0,1,1,1,1]",
    output: "5",
    explanation:
      "query(0,1,2,3) = 2 and query(4,5,6,7) = 4, so the last four elements share the most frequent value. Any index holding 1 - 2, 4, 5, 6 or 7 - is accepted.",
  },
  tags: ["Array", "Interactive"],
  approaches: [
    {
      id: "try-every-candidate",
      name: "Try every candidate",
      tagline: "For each index, count how many indices agree with it - one query pair per comparison.",
      time: "O(n²) queries",
      space: "O(1)",
      pseudocode: [
        "n = reader.length()",
        "# same(i, j) compares two indices:",
        "#   pick 3 indices t outside {i, j}",
        "#   query(t, i) == query(t, j)  <=>  nums[i] == nums[j]",
        "for c in range(n):",
        "    votes = 1",
        "    for i in range(n):",
        "        if i != c and same(c, i):",
        "            votes += 1",
        "    if votes * 2 > n:",
        "        return c",
        "return -1",
      ],
      code: `def guess_majority(reader):
    n = reader.length()

    def same(i, j):
        t = [x for x in range(n) if x != i and x != j][:3]
        return reader.query(*sorted(t + [i])) == reader.query(*sorted(t + [j]))

    for c in range(n):
        votes = 1
        for i in range(n):
            if i != c and same(c, i):
                votes += 1
        if votes * 2 > n:
            return c
    return -1`,
      steps: [
        {
          title: "No peeking at nums",
          body:
            "The array is hidden; the only access is `query`, which summarizes four positions: `4` if all four values are equal, `2` if exactly three are equal, `0` if it is a 2-2 split.\n\nThe trace uses the hidden array `[0,0,1,0,1,1,1,1]`, but the algorithm never sees it - only query summaries.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: {
                0: "muted",
                1: "muted",
                2: "muted",
                3: "muted",
                4: "muted",
                5: "muted",
                6: "muted",
                7: "muted",
              },
              caption: "shown only so the trace is readable - query is the real access",
            },
            { kind: "vars", items: [{ name: "n", value: "8" }] },
          ],
        },
        {
          title: "Compare two indices",
          body:
            "To ask `nums[i] == nums[j]?`, pick three other indices `t` and compare `query(t, i)` with `query(t, j)`: the calls differ by exactly one element, so equal summaries mean equal values and different summaries mean different values.\n\nFor `i = 0, j = 1` (t = 2,3,4): `query(0,2,3,4) = 0` and `query(1,2,3,4) = 0` - equal, so `nums[0] == nums[1]`. For `i = 0, j = 2` (t = 1,3,4): `query(0,1,3,4) = 2` but `query(1,2,3,4) = 0` - different.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "query(0,2,3,4)", value: "0" },
                { name: "query(1,2,3,4)", value: "0" },
                { name: "query(0,1,3,4)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Candidate 0 · count",
          body:
            "Try index 0 as the answer and count agreeing indices: 1 and 3 agree, 2 and 4..7 do not. `votes = 3`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 0: "found", 1: "found", 3: "found", 2: "out", 4: "out", 5: "out", 6: "out", 7: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "0" },
                { name: "votes", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "3 votes · reject",
          body:
            "A majority needs `votes * 2 > n`: `3 * 2 = 6`, not greater than 8. Reject index 0. Index 1 holds the same value, gets the same 3 votes and is rejected too.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "2",
              result: "6",
              verdict: "too-small",
              verdictText: "6 ≤ 8 → reject",
            },
            { kind: "vars", items: [{ name: "next candidate", value: "1" }] },
          ],
        },
        {
          title: "Candidate 2 · count",
          body: "`nums[2] = 1`, and the 1s sit at 2, 4, 5, 6 and 7: `votes = 5`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 2: "found", 4: "found", 5: "found", 6: "found", 7: "found", 0: "out", 1: "out", 3: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "2" },
                { name: "votes", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "5 votes · majority",
          body:
            "`5 * 2 = 10 > 8`, so more than half the array agrees with index 2: it holds the most frequent value. Return 2.\n\nIf no candidate had passed, the loop would fall through to `return -1`. The official example prints 5, but any index holding 1 is accepted.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "×",
              right: "2",
              result: "10",
              verdict: "match",
              verdictText: "10 > 8 → majority",
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "nums[2] = 1 is the most frequent value",
            },
          ],
        },
      ],
    },
    {
      id: "majority-vote",
      name: "Majority vote (Boyer-Moore)",
      tagline: "Pair off disagreeing indices; the survivor is the only possible majority, then verify it.",
      time: "O(n) queries",
      space: "O(1)",
      pseudocode: [
        "n = reader.length()",
        "# same(i, j): nums[i] == nums[j] via two queries",
        "candidate, balance = 0, 1",
        "for i in range(1, n):",
        "    if same(candidate, i):",
        "        balance += 1",
        "    else:",
        "        balance -= 1",
        "        if balance == 0:",
        "            candidate, balance = i, 1",
        "votes = 1 + count of same(candidate, i) for i != candidate",
        "return candidate if votes * 2 > n else -1",
      ],
      code: `def guess_majority(reader):
    n = reader.length()

    def same(i, j):
        t = [x for x in range(n) if x != i and x != j][:3]
        return reader.query(*sorted(t + [i])) == reader.query(*sorted(t + [j]))

    candidate, balance = 0, 1
    for i in range(1, n):
        if same(candidate, i):
            balance += 1
        else:
            balance -= 1
            if balance == 0:
                candidate, balance = i, 1

    votes = 1 + sum(same(candidate, i) for i in range(n) if i != candidate)
    return candidate if votes * 2 > n else -1`,
      steps: [
        {
          title: "Pair off disagreements",
          body:
            "Boyer-Moore keeps a `candidate` and a `balance`. An agreeing index adds a supporter; a disagreeing index cancels one. If the balance hits zero, everything seen so far is paired off, so the current index becomes the new candidate.\n\nStart: `candidate = 0`, `balance = 1`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              pointers: [{ name: "cand", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "0" },
                { name: "balance", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · agrees",
          body: "`nums[1]` equals `nums[0]`, so the candidate gains a supporter: `balance = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "cand", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "same(0,1)", value: "true", state: "found" },
                { name: "balance", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · disagrees",
          body: "`nums[2] = 1` differs, so one pair cancels: `balance = 1`. Not zero, so the candidate stays 0.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "cand", index: 0 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "balance", value: "1", state: "active" }] },
          ],
        },
        {
          title: "i = 3 · agrees",
          body: "`nums[3] = 0` agrees with the candidate: `balance = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "cand", index: 0 },
                { name: "i", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "balance", value: "2", state: "active" }] },
          ],
        },
        {
          title: "i = 4 · disagrees",
          body: "`nums[4] = 1` differs: `balance = 1`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 0: "active", 4: "compare" },
              pointers: [
                { name: "cand", index: 0 },
                { name: "i", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "balance", value: "1", state: "active" }] },
          ],
        },
        {
          title: "i = 5 · balance 0",
          body:
            "Another disagreement empties the balance: everything seen so far splits into cancelling pairs. Start over with `candidate = 5`, `balance = 1`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "5", state: "new" },
                { name: "balance", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 6 · agrees",
          body: "`nums[6] = 1` matches the new candidate: `balance = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 5: "active", 6: "compare" },
              pointers: [
                { name: "cand", index: 5 },
                { name: "i", index: 6, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "balance", value: "2", state: "active" }] },
          ],
        },
        {
          title: "i = 7 · agrees",
          body: "One more supporter: `balance = 3`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 5: "active", 7: "compare" },
              pointers: [
                { name: "cand", index: 5 },
                { name: "i", index: 7, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "balance", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Verify candidate 5",
          body:
            "A survivor is not automatically a majority, so count honestly: 5 indices (2, 4, 5, 6, 7) hold `nums[5] = 1`, and `5 * 2 = 10 > 8`. Return 5.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 2: "found", 4: "found", 5: "found", 6: "found", 7: "found", 0: "out", 1: "out", 3: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "1 appears 5 times in 8 slots",
            },
          ],
        },
      ],
    },
    {
      id: "group-and-count",
      name: "Group and count",
      tagline: "Compare every index with index 3 once - the two group sizes decide the majority.",
      time: "O(n) queries",
      space: "O(1)",
      pseudocode: [
        "n = reader.length()",
        "base = query(0, 1, 2, 3)",
        "same, diff, other = 1, 0, -1",
        "for i in range(4, n):",
        "    if query(0, 1, 2, i) == base:",
        "        same += 1",
        "    else:",
        "        diff, other = diff + 1, i",
        "pivot = query(0, 1, 2, 4)",
        "for i in range(3):",
        "    if query(all of 0..4 except i) == pivot:",
        "        same += 1",
        "    else:",
        "        diff, other = diff + 1, i",
        "if same == diff:",
        "    return -1",
        "return 3 if same > diff else other",
      ],
      code: `def guess_majority(reader):
    n = reader.length()
    base = reader.query(0, 1, 2, 3)
    same, diff, other = 1, 0, -1
    for i in range(4, n):
        if reader.query(0, 1, 2, i) == base:
            same += 1
        else:
            diff, other = diff + 1, i

    pivot = reader.query(0, 1, 2, 4)
    for i in range(3):
        q = reader.query(*[x for x in (0, 1, 2, 3, 4) if x != i])
        if q == pivot:
            same += 1
        else:
            diff, other = diff + 1, i

    if same == diff:
        return -1
    return 3 if same > diff else other`,
      steps: [
        {
          title: "Index 3 is the reference",
          body:
            "`base = query(0,1,2,3) = 2`: the first four values are split 3-1. Every index `i` can be compared with index 3 by swapping it into the same query - `query(0,1,2,i)` differs from `base` by one element only.\n\nSo an equal summary means `nums[i] == nums[3]`. Start with `same = 1` for index 3 itself and `diff = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "base", value: "2", state: "active" },
                { name: "same", value: "1" },
                { name: "diff", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 4 · different",
          body:
            "`query(0,1,2,4)` has sum 2, so it returns 0 - not equal to `base = 2`. Therefore `nums[4] != nums[3]`: `diff = 1`, `other = 4`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 3: "active", 4: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "query(0,1,2,4)", value: "0" },
                { name: "base", value: "2" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 5, 6, 7 · all different",
          body: "Each of these queries also returns 0, so none matches index 3. After the loop: `diff = 4`, `other = 7`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 3: "active", 4: "out", 5: "out", 6: "out", 7: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "diff", value: "4", state: "active" },
                { name: "other", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Pivot for indices 0..2",
          body:
            "Now classify 0, 1 and 2 against index 3 the same way, using the fixed foursome 0,1,2,3,4: `pivot = query(0,1,2,4) = 0`.\n\nFor index `i`, `query(all of 0..4 except i)` swaps `i` for 3 - an equal summary still means an equal value.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (hidden)",
              values: [0, 0, 1, 0, 1, 1, 1, 1],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active", 4: "active" },
            },
            { kind: "vars", items: [{ name: "pivot", value: "0", state: "active" }] },
          ],
        },
        {
          title: "i = 0 · same",
          body: "`query(1,2,3,4)` returns 0, equal to the pivot, so `nums[0] == nums[3]`: `same = 2`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [{ kind: "vars", items: [{ name: "same", value: "2", state: "active" }] }],
        },
        {
          title: "i = 1 · same",
          body: "`query(0,2,3,4)` also returns 0: `same = 3`. Indeed `nums[1] = nums[3] = 0`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [{ kind: "vars", items: [{ name: "same", value: "3", state: "active" }] }],
        },
        {
          title: "i = 2 · different",
          body:
            "`query(0,1,3,4)` returns 2, not 0: `nums[2] = 1` while `nums[3] = 0`. `diff = 5`, `other = 2`.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "diff", value: "5", state: "active" },
                { name: "other", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Counts decide · return 2",
          body:
            "`same = 3` and `diff = 5` - not a tie, and the diff group is larger, so its representative `other = 2` holds the most frequent value. Return 2.\n\nThe official example shows 5; any index with value 1 is accepted.",
          pseudoLine: 17,
          codeLine: 21,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "5 ones vs 3 zeros",
            },
          ],
        },
      ],
    },
  ],
};
