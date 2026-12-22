import type { Lesson } from "../../lib/types";

export const numberOfWaysToSplitAString: Lesson = {
  question: 1573,
  statement:
    "You are given a binary string `s`. Split it into three non-empty parts `s1 + s2 + s3 = s` and count the splits where `s1`, `s2` and `s3` each contain the same number of `1`s. Return that count modulo 10⁹ + 7.",
  example: {
    input: 's = "10101"',
    output: "4",
    explanation:
      'The four valid splits are "1|01|01", "1|010|1", "10|1|01" and "10|10|1" - every part holds exactly one 1.',
  },
  tags: ["String", "Prefix Sum", "Math"],
  approaches: [
    {
      id: "every-pair-of-cuts",
      name: "Every pair of cuts",
      tagline: "Try each pair of cut positions and literally count the ones in each part.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "ways = 0",
        "for i in 1..n-2:            # s1 = s[:i]",
        "    for j in i+1..n-1:      # s2 = s[i:j]",
        "        if ones(s[:i]) == ones(s[i:j]) == ones(s[j:]):",
        "            ways += 1",
        "return ways",
      ],
      code: `def num_ways(s):
    n = len(s)
    ways = 0
    for i in range(1, n - 1):
        for j in range(i + 1, n):
            if s[:i].count('1') == s[i:j].count('1') == s[j:].count('1'):
                ways += 1
    return ways`,
      steps: [
        {
          title: "Two cuts make three parts",
          body:
            "A split is just two cut positions: `i` ends `s1` (`s1 = s[:i]`) and `j` ends `s2` (`s2 = s[i:j]`, `s3 = s[j:]`). All three parts must be non-empty, so `1 <= i < j <= n-1`.\n\nFor `n = 5` that is 4·3/2 = 6 pairs to try. The pointers mark where each cut sits - right before the cell they point at.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              caption: "the cut sits right before the cell each pointer marks",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "pairs", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Cuts (1, 2): 1 | 0 | 101",
          body:
            "`s1 = s[:1] = \"1\"`, `s2 = s[1:2] = \"0\"`, `s3 = s[2:] = \"101\"`. Counting `1`s gives 1, 0 and 2.\n\nNow compare: 1 ≠ 0, so this split fails and the loop moves `j` on.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "second", value: "0" },
                { name: "third", value: "2" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "0", result: "False", verdictText: "1 ≠ 0 → advance j" },
            {
              kind: "hash",
              label: "tried",
              entries: [{ key: "(1, 2)", value: "1 = 0 = 2", state: "muted" }],
            },
          ],
        },
        {
          title: "Cuts (1, 3): 1 | 01 | 01",
          body:
            "`j` moves to 3: `s2 = s[1:3] = \"01\"`, `s3 = s[3:] = \"01\"`. The counts are now 1, 1 and 1.\n\nAll three parts agree → `ways += 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "second", value: "1" },
                { name: "third", value: "1" },
                { name: "ways", value: "1", state: "found" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "balanced" },
            {
              kind: "hash",
              label: "tried",
              entries: [
                { key: "(1, 2)", value: "1 = 0 = 2", state: "muted" },
                { key: "(1, 3)", value: "1 = 1 = 1 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Cuts (1, 4): 1 | 010 | 1",
          body:
            "`j` moves again: `s2 = s[1:4] = \"010\"`, `s3 = s[4:] = \"1\"`. Still exactly one `1` in every part.\n\nMatch → `ways = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "compare", 4: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "second", value: "1" },
                { name: "third", value: "1" },
                { name: "ways", value: "2", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "tried",
              entries: [
                { key: "(1, 2)", value: "1 = 0 = 2", state: "muted" },
                { key: "(1, 3)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(1, 4)", value: "1 = 1 = 1 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2, j = 3: 10 | 1 | 01",
          body:
            "The inner loop is exhausted, so `i` advances to 2 and `j` restarts at 3. Now `s1 = \"10\"`, `s2 = \"1\"`, `s3 = \"01\"` - one `1` each.\n\nMatch → `ways = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "active", 1: "active", 2: "compare", 3: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "second", value: "1" },
                { name: "third", value: "1" },
                { name: "ways", value: "3", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "tried",
              entries: [
                { key: "(1, 2)", value: "1 = 0 = 2", state: "muted" },
                { key: "(1, 3)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(1, 4)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(2, 3)", value: "1 = 1 = 1 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Cuts (2, 4): 10 | 10 | 1",
          body:
            "`j` slides to 4: `s2 = s[2:4] = \"10\"`, `s3 = s[4:] = \"1\"`. The counts stay 1, 1, 1.\n\nMatch → `ways = 4`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare", 4: "muted" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "second", value: "1" },
                { name: "third", value: "1" },
                { name: "ways", value: "4", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "tried",
              entries: [
                { key: "(1, 2)", value: "1 = 0 = 2", state: "muted" },
                { key: "(1, 3)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(1, 4)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(2, 3)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(2, 4)", value: "1 = 1 = 1 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Cuts (3, 4): 101 | 0 | 1",
          body:
            "Last pair: `i = 3`, `j = 4`. `s1 = \"101\"` already holds two `1`s while `s2 = \"0\"` holds none.\n\n2 ≠ 0 → no match, and both loops are finished.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "muted" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "0", result: "False", verdictText: "2 ≠ 0 → skip" },
            {
              kind: "hash",
              label: "tried",
              entries: [
                { key: "(1, 2)", value: "1 = 0 = 2", state: "muted" },
                { key: "(1, 3)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(1, 4)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(2, 3)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(2, 4)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(3, 4)", value: "2 = 0 = 1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return ways = 4",
          body:
            "Four of the six splits balanced - `(1,3)`, `(1,4)`, `(2,3)` and `(2,4)` - so the answer is 4.\n\nCorrect, but every pair re-slices and recounts the string: on `n = 10⁵` this is hopeless.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "tried",
              entries: [
                { key: "(1, 2)", value: "1 = 0 = 2", state: "muted" },
                { key: "(1, 3)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(1, 4)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(2, 3)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(2, 4)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(3, 4)", value: "2 = 0 = 1", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "4 of the 6 cut pairs balance" },
          ],
        },
      ],
    },
    {
      id: "prefix-ones",
      name: "Prefix counts",
      tagline: "Precompute ones-so-far so each part's count becomes one subtraction.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "prefix[0] = 0",
        "for i, ch in enumerate(s):",
        "    prefix[i+1] = prefix[i] + (ch == '1')",
        "total = prefix[n]; ways = 0",
        "for i in 1..n-2:",
        "    for j in i+1..n-1:",
        "        a = prefix[i]; b = prefix[j] - prefix[i]; c = total - prefix[j]",
        "        if a == b == c: ways += 1",
        "return ways",
      ],
      code: `def num_ways(s):
    n = len(s)
    prefix = [0] * (n + 1)
    for i, ch in enumerate(s):
        prefix[i + 1] = prefix[i] + (ch == '1')
    total = prefix[n]
    ways = 0
    for i in range(1, n - 1):
        for j in range(i + 1, n):
            a = prefix[i]
            b = prefix[j] - prefix[i]
            c = total - prefix[j]
            if a == b == c:
                ways += 1
    return ways`,
      steps: [
        {
          title: "prefix[k] = ones in s[:k]",
          body:
            "Build a running count: `prefix[k]` is how many `1`s sit in the first `k` characters. Start with `prefix[0] = 0`.\n\nAt `s[0] = '1'` the count grows: `prefix[1] = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "array", label: "prefix", values: [0, 1], indexLabels: [0, 1], caption: "first two entries" },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "prefix[1]" },
          ],
        },
        {
          title: "Finish the table: total = 3",
          body:
            "Continuing over the string - a `0` adds nothing, a `1` adds one - the final table is `[0, 1, 1, 2, 2, 3]`.\n\nSo `total = prefix[5] = 3`, and `ways` starts at 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "array", label: "prefix", values: [0, 1, 1, 2, 2, 3], indexLabels: [0, 1, 2, 3, 4, 5] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3" },
                { name: "ways", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Cuts (1, 2): a=1, b=0, c=2",
          body:
            "For cuts `i = 1`, `j = 2`: `a = prefix[1] = 1` (s1), `b = prefix[2] - prefix[1] = 1 - 1 = 0` (s2), `c = total - prefix[2] = 3 - 1 = 2` (s3).\n\n1 ≠ 0 → no match.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 1, 2, 2, 3],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a = prefix[i]", value: "1" },
                { name: "b = prefix[j] − prefix[i]", value: "0" },
                { name: "c = total − prefix[j]", value: "2" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "0", result: "False", verdictText: "1 ≠ 0 → advance j" },
            {
              kind: "hash",
              label: "tried",
              entries: [{ key: "(1, 2)", value: "1 = 0 = 2", state: "muted" }],
            },
          ],
        },
        {
          title: "Cuts (1, 3): a=1, b=1, c=1",
          body:
            "`a = prefix[1] = 1`, `b = prefix[3] - prefix[1] = 2 - 1 = 1`, `c = total - prefix[3] = 3 - 2 = 1`.\n\nAll equal → `ways = 1`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 1, 2, 2, 3],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a = prefix[i]", value: "1" },
                { name: "b = prefix[j] − prefix[i]", value: "1" },
                { name: "c = total − prefix[j]", value: "1" },
                { name: "ways", value: "1", state: "found" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "balanced" },
            {
              kind: "hash",
              label: "tried",
              entries: [
                { key: "(1, 2)", value: "1 = 0 = 2", state: "muted" },
                { key: "(1, 3)", value: "1 = 1 = 1 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The other pairs give 3 more",
          body:
            "Same arithmetic for the rest: `(1,4)`, `(2,3)` and `(2,4)` all give `1 = 1 = 1`, while `(3,4)` gives `2 = 0 = 1`.\n\n`ways` ends at 4 - the same answer, but each pair now costs O(1) instead of O(n).",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "tried",
              entries: [
                { key: "(1, 2)", value: "1 = 0 = 2", state: "muted" },
                { key: "(1, 3)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(1, 4)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(2, 3)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(2, 4)", value: "1 = 1 = 1 ✓", state: "found" },
                { key: "(3, 4)", value: "2 = 0 = 1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "ways", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "The prefix table turns each part count into a subtraction, dropping a pair from O(n) to O(1) - O(n²) overall.\n\nStill, every pair is visited. Can we avoid the pairs entirely?",
          pseudoLine: 9,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(n) space" }],
        },
      ],
    },
    {
      id: "count-cut-gaps",
      name: "Count cut gaps",
      tagline: "Each part needs exactly k ones - the cuts can only live in the gaps between one-blocks.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "ones = s.count('1')",
        "if ones % 3 != 0: return 0",
        "k = ones // 3",
        "if k == 0: return (n-1) * (n-2) // 2",
        "count = left = right = 0",
        "for c in s:",
        "    if c == '1': count += 1",
        "    if count == k: left += 1",
        "    elif count == 2*k: right += 1",
        "return left * right % (10**9 + 7)",
      ],
      code: `def num_ways(s):
    MOD = 10**9 + 7
    n = len(s)
    ones = s.count('1')
    if ones % 3:
        return 0
    k = ones // 3
    if k == 0:
        return (n - 1) * (n - 2) // 2 % MOD
    count = left = right = 0
    for c in s:
        if c == '1':
            count += 1
        if count == k:
            left += 1
        elif count == 2 * k:
            right += 1
    return left * right % MOD`,
      steps: [
        {
          title: "Three equal parts → k = 1",
          body:
            "Count the `1`s: `s.count('1') = 3`. A split needs three equal parts, so if that total is not divisible by 3 the answer is 0 - here `3 % 3 = 0`, so each part must hold exactly `k = 3 // 3 = 1` one.\n\nThat is the whole constraint: every valid split gives each part exactly one `1`.",
          pseudoLine: 3,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "The all-zero string",
            text: "If ones == 0 then k = 0: every pair of cuts works, so the answer is (n-1)(n-2)/2. The code handles that case on its own line.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "found", 2: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "ones", value: "3" }, { name: "k", value: "1", state: "new" }] },
            { kind: "calc", left: "3", op: "mod", right: "3", result: "0", verdictText: "divisible by 3" },
          ],
        },
        {
          title: "Scan with three counters",
          body:
            "`count` tracks how many `1`s we have passed. `left` counts positions where exactly `k` ones are behind us, `right` where exactly `2k` are.\n\nEach such position is a legal place for the first (or the second) cut.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "left", value: "0" },
                { name: "right", value: "0" },
              ],
            },
          ],
        },
        {
          title: "s[0] = '1' → count = 1 → left = 1",
          body:
            "Read the first character: it is a `1`, so `count` becomes 1.\n\nNow `count == k`, so `left` becomes 1: a first cut after index 0 works (it leaves exactly one `1` in `s1`).",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "left", value: "1", state: "new" },
                { name: "right", value: "0" },
              ],
            },
          ],
        },
        {
          title: "s[1] = '0' → left = 2",
          body:
            "A `0` does not change `count` - it stays 1. But the position still has exactly `k = 1` ones behind it, so `left` grows to 2.\n\nTwo possible first cuts now: after index 0 or after index 1.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "left", value: "2", state: "new" },
                { name: "right", value: "0" },
              ],
            },
          ],
        },
        {
          title: "s[2] = '1' → count = 2 → right = 1",
          body:
            "The second `1` arrives: `count` becomes 2 = 2k, so the `elif` fires and `right` becomes 1.\n\nNote it is an `elif`: at this position `left` does **not** grow, because `s1` would then contain two ones.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "c", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "left", value: "2" },
                { name: "right", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "s[3] = '0' → right = 2",
          body:
            "Count stays at 2, so `right` becomes 2: the second cut may sit after index 2 or after index 3.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "c", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "left", value: "2" },
                { name: "right", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "s[4] = '1' → count = 3, no branch",
          body:
            "The last `1` pushes `count` to 3. Neither `3 == 1` nor `3 == 2` holds, so no counter changes - the scan is done.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "c", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "3" },
                { name: "left", value: "2" },
                { name: "right", value: "2" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "2", result: "False", verdictText: "no cut counter grows" },
          ],
        },
        {
          title: "2 × 2 = 4 independent choices",
          body:
            "The first cut has `left = 2` legal positions and the second has `right = 2` - and they are independent, because the second cut is always later than the first.\n\n`2 × 2 = 4`, returned modulo 10⁹ + 7.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "1", "0", "1"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
