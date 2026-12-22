import type { Lesson } from "../../lib/types";

/** "abbcccaa" as character tiles - the canonical LeetCode example. */
const S = ["a", "b", "b", "c", "c", "c", "a", "a"];

export const countNumberOfHomogenousSubstrings: Lesson = {
  question: 1759,
  statement:
    "A string is homogenous if every character in it is the same. Given a string `s`, return the number of homogenous substrings of `s`, modulo `10^9 + 7`. Two substrings count separately when they start or end at different positions.",
  example: {
    input: 's = "abbcccaa"',
    output: "13",
    explanation:
      "The runs are 'a', 'bb', 'ccc' and 'aa'; a run of length L holds L(L+1)/2 homogenous substrings, so 1 + 3 + 6 + 3 = 13.",
  },
  tags: ["String", "Math"],
  approaches: [
    {
      id: "check-every-substring",
      name: "Check every substring",
      tagline: "Enumerate all 36 substrings and test each one character by character.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in 0..n-1:",
        "    for j in i..n-1:",
        "        if all(s[k] == s[i] for k in i..j):",
        "            count += 1",
        "return count",
      ],
      code: `def count_homogenous(s):
    n = len(s)
    count = 0
    for i in range(n):
        for j in range(i, n):
            if all(s[k] == s[i] for k in range(i, j + 1)):
                count += 1
    return count`,
      steps: [
        {
          title: "Try all 36 substrings",
          body:
            "A substring is fixed by its two ends `i ≤ j`. The most literal solution tries every pair and asks: is every character of `s[i..j]` equal to `s[i]`?\n\nWith `n = 8` there are 8·9/2 = 36 substrings. `count` tallies the ones that pass.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "substrings", value: "36" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: 'a' passes",
          body:
            "The shortest substring is one character. Comparing `s[0]` with itself succeeds, so 'a' is homogenous and `count` becomes 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active" },
              window: { from: 0, to: 0 },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "'a'",
              op: "==",
              right: "'a'",
              result: "True",
              verdict: "match",
              verdictText: "count += 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 0, j = 1: 'ab' fails",
          body:
            "Extending to `j = 1` gives 'ab'. The check compares `s[1] = 'b'` with `s[0] = 'a'` - not equal - so 'ab' is rejected.\n\nAny longer substring starting at 0 contains that same mismatch, so none of them can be homogenous either.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active", 1: "compare" },
              window: { from: 0, to: 1 },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "i = 1: 'b' and 'bb' pass",
          body:
            "From the 'b' at index 1 the run extends: `j = 1` gives 'b' and `j = 2` gives 'bb'. At `j = 3` the character is 'c', so the streak stops.\n\nTwo more homogenous substrings: `count = 1 + 2 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 1: "visited", 2: "visited", 3: "compare" },
              window: { from: 1, to: 3 },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "'b'",
              op: "==",
              right: "'c'",
              result: "False",
              verdictText: "stop extending",
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "i = 2, 3: one 'b', then three 'c's",
          body:
            "Start 2 has only 'b' itself, because the next character is 'c' → `count = 4`.\n\nStart 3 sits inside 'ccc': 'c', 'cc', 'ccc' pass and 'ccca' fails → `count = 4 + 3 = 7`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "compare" },
              window: { from: 3, to: 6 },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "'c'",
              op: "==",
              right: "'a'",
              result: "False",
              verdictText: "stop extending",
            },
            { kind: "vars", items: [{ name: "count", value: "7", state: "new" }] },
          ],
        },
        {
          title: "i = 4..7: 6 more",
          body:
            "The remaining starts contribute 2 ('c', 'cc'), 1 ('c'), 2 ('a', 'aa') and 1 ('a') → 6 more.\n\n`count = 7 + 6 = 13`, the same number the run formula gives.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 6: "visited", 7: "visited" },
              window: { from: 6, to: 7 },
              pointers: [
                { name: "i", index: 6 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Return 13",
          body:
            "All 36 substrings were examined and 13 of them are homogenous.\n\nEach of the ~n²/2 substrings can cost up to n character comparisons, so this is O(n³) - fine for teaching, far too slow for `n = 100,000`.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Most of the work is repeated",
            text: "Neighbouring substrings share almost all their characters. The next approach reuses the streak instead of re-checking it.",
          },
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            { kind: "answer", label: "return", value: "13", sub: "brute force · O(n³)" },
          ],
        },
      ],
    },
    {
      id: "grow-from-each-start",
      name: "Grow from each start",
      tagline: "For every start, extend while the character matches - each successful extension is one substring.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in 0..n-1:",
        "    j = i",
        "    while j < n and s[j] == s[i]:",
        "        count += 1",
        "        j += 1",
        "return count",
      ],
      code: `def count_homogenous(s):
    count = 0
    for i in range(len(s)):
        j = i
        while j < len(s) and s[j] == s[i]:
            count += 1
            j += 1
    return count`,
      steps: [
        {
          title: "Extend while the character matches",
          body:
            "Fix a start `i`. The substring `s[i..j]` is homogenous exactly while every character equals `s[i]`, so we can grow `j` one cell at a time and count each successful extension.\n\nNo substring is ever checked twice - that is the whole improvement over the brute force.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 'a' then stop",
          body:
            "`j = 0`: 'a' equals 'a' → `count = 1`, `j` becomes 1. Then `s[1] = 'b'` does not equal 'a', so the while loop ends.\n\nStart 0 contributed exactly 1 substring.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 1: "compare" },
              window: { from: 0, to: 1 },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'a'", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "i = 1: 'b', 'bb' → +2",
          body:
            "`j = 1`: 'b' ✓ → `count = 2`. `j = 2`: 'b' ✓ → `count = 3`. `j = 3`: 'c' ✗ → stop.\n\nStart 1 contributed two substrings: 'b' and 'bb'. Start 2 will count 'b' again - same text, different position, so it counts separately.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 1: "visited", 2: "visited", 3: "compare" },
              window: { from: 1, to: 3 },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'c'", op: "==", right: "'b'", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "i = 2: just 'b' → +1",
          body:
            "The second 'b' starts a shorter run: only 'b' itself fits before 'c' → `count = 4`.\n\nSame character, different start - so its substrings are counted separately.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 2: "visited", 3: "compare" },
              window: { from: 2, to: 3 },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'c'", op: "==", right: "'b'", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "4", state: "new" }] },
          ],
        },
        {
          title: "i = 3: the 'ccc' run → +3",
          body:
            "Three matches in a row: 'c', 'cc', 'ccc' → `count = 4 + 3 = 7`. The fourth character is 'a', so the extension stops at `j = 6`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "compare" },
              window: { from: 3, to: 6 },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'c'", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "7", state: "new" }] },
          ],
        },
        {
          title: "i = 4..7: +6 more",
          body:
            "The rest adds 2 + 1 + 2 + 1 = 6: start 4 ('c', 'cc'), start 5 ('c'), start 6 ('a', 'aa'), start 7 ('a').\n\n`count = 7 + 6 = 13`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 6: "visited", 7: "visited" },
              window: { from: 6, to: 7 },
              pointers: [
                { name: "i", index: 6 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Return 13",
          body:
            "Each start scans forward only while its run continues. In the worst case - one long run like 'aaaa...' - start i scans n - i cells, so the total is n + (n-1) + ... + 1 = O(n²).\n\nThe next approach gets the same answer in a single pass.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            { kind: "answer", label: "return", value: "13", sub: "grow from each start · O(n²)" },
          ],
        },
      ],
    },
    {
      id: "running-count",
      name: "Running count",
      tagline: "Keep the current run length and add it at every character - the reference one-pass solution.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10**9 + 7",
        "count = run = 0",
        "for i, ch in enumerate(s):",
        "    if i > 0 and ch == s[i-1]:",
        "        run += 1",
        "    else:",
        "        run = 1",
        "    count = (count + run) % MOD",
        "return count",
      ],
      code: `def count_homogenous(s):
    MOD = 10**9 + 7
    count = run = 0
    for i, ch in enumerate(s):
        if i > 0 and ch == s[i - 1]:
            run += 1
        else:
            run = 1
        count = (count + run) % MOD
    return count`,
      steps: [
        {
          title: "The run length is the key",
          body:
            "At position `i`, every homogenous substring ending there is a suffix of the current run. If the run has length `run`, exactly `run` such suffixes exist: lengths 1, 2, ..., run.\n\nSo the whole answer is the sum of the run lengths, position by position - no substring is ever materialized.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            {
              kind: "vars",
              items: [
                { name: "run", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: first run",
          body:
            "There is no previous character, so the `else` branch starts a fresh run: `run = 1`.\n\nAdd it: `count = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "1", state: "new" },
                { name: "count", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 'b' ≠ 'a' → new run",
          body:
            "Compare with the previous character: `'b' == 'a'` is False, so the run restarts at 1.\n\n`count = 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'a'", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "run", value: "1" },
                { name: "count", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 'b' == 'b' → run grows",
          body:
            "The character repeats, so the run becomes 2 - both 'b' and 'bb' end here.\n\n`count = 2 + 2 = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "run", value: "2", state: "new" },
                { name: "count", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 'c' starts over",
          body:
            "`'c' == 'b'` is False → `run = 1`.\n\n`count = 4 + 1 = 5`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "'c'", op: "==", right: "'b'", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "run", value: "1" },
                { name: "count", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 4, 5: run 2 then 3",
          body:
            "Two more 'c's: `run` climbs 2 → 3 and `count` goes 5 → 7 → 10.\n\nAt `i = 5` there are three homogenous substrings ending here: 'c', 'cc', 'ccc'.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "'c'", op: "==", right: "'c'", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "run", value: "3", state: "new" },
                { name: "count", value: "10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 6: 'a' restarts",
          body:
            "`'a' == 'c'` is False → `run = 1` and `count = 10 + 1 = 11`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'c'", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "run", value: "1" },
                { name: "count", value: "11", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 7: final run 2",
          body:
            "The last 'a' repeats: `run = 2`, `count = 11 + 2 = 13`.\n\nThe modulo only matters for huge strings - here the count is small, but `(count + run) % MOD` keeps it bounded either way.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 6: "visited", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "run", value: "2", state: "new" },
                { name: "count", value: "13", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 13",
          body:
            "One pass, one counter: O(n) time and O(1) extra space.\n\n`run` is exactly the length of the run that ends at `i`, and adding it at every position counts each homogenous substring once - at its right end.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            { kind: "answer", label: "return", value: "13", sub: "one pass · O(n) time, O(1) space" },
          ],
        },
      ],
    },
    {
      id: "run-length-formula",
      name: "Run-length formula",
      tagline: "Jump from run to run: a run of length L contributes L(L+1)/2 substrings in one shot.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10**9 + 7",
        "i = 0",
        "count = 0",
        "while i < n:",
        "    j = i",
        "    while j < n and s[j] == s[i]:",
        "        j += 1",
        "    run = j - i",
        "    count = (count + run * (run + 1) // 2) % MOD",
        "    i = j",
        "return count",
      ],
      code: `def count_homogenous(s):
    MOD = 10**9 + 7
    count = 0
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        run = j - i
        count = (count + run * (run + 1) // 2) % MOD
        i = j
    return count`,
      steps: [
        {
          title: "A run of length L holds L(L+1)/2",
          body:
            "Inside a maximal run of `L` equal characters, every substring is homogenous. Counting by length: L substrings of length 1, L-1 of length 2, ..., 1 of length L.\n\nThat is L + (L-1) + ... + 1 = L(L+1)/2. So we can find each run, add its triangle number, and skip to the next run.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First run: one 'a'",
          body:
            "`j` starts at `i = 0` and walks right while `s[j] == s[i]`. The character at index 1 is 'b', so `j` stops at 1.\n\nThe run is `j - i = 1` long.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active", 1: "compare" },
              window: { from: 0, to: 0 },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "run", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Add 1·2/2 = 1",
          body:
            "The triangle number of 1 is 1: only the substring 'a' exists. `count = 0 + 1 = 1`, then `i` jumps to `j = 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "run(run+1)/2", left: "1 × 2", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Second run: 'bb'",
          body:
            "From `i = 1`, `j` advances over both 'b's and stops at the 'c' → `j = 3`, so `run = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 1: "active", 2: "visited", 3: "compare" },
              window: { from: 1, to: 2 },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "run", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Add 2·3/2 = 3",
          body:
            "A run of 2 holds 'b' and 'bb' → 3 substrings. `count = 1 + 3 = 4`, `i = 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 1: "visited", 2: "visited" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "run(run+1)/2", left: "2 × 3", op: "//", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "count", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Third run: 'ccc' → add 6",
          body:
            "`j` walks 3 → 6 across the three 'c's (the 'a' at 6 stops it), so `run = 3` and the triangle number is 3·4/2 = 6.\n\n`count = 4 + 6 = 10`, `i = 6`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "compare" },
              window: { from: 3, to: 5 },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", label: "run(run+1)/2", left: "3 × 4", op: "//", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "count", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Fourth run: 'aa' → add 3",
          body:
            "The last run is two 'a's: `run = 2` → 2·3/2 = 3. `count = 10 + 3 = 13`, `i = 8` reaches the end.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 6: "visited", 7: "visited" },
              window: { from: 6, to: 7 },
              pointers: [
                { name: "i", index: 6 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", label: "run(run+1)/2", left: "2 × 3", op: "//", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "count", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Return 13",
          body:
            "Four runs, four triangle numbers: 1 + 3 + 6 + 3 = 13.\n\n`j` only moves forward, so the total scanning is O(n); the modulo keeps the count bounded for long strings.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            { kind: "answer", label: "return", value: "13", sub: "run-length formula · O(n) time, O(1) space" },
          ],
        },
      ],
    },
  ],
};
