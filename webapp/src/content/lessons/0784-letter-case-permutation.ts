import type { Lesson } from "../../lib/types";

const S = ["a", "1", "b", "2"];

export const letterCasePermutation: Lesson = {
  question: 784,
  statement:
    "Given a string `s`, return every string you can build by changing each letter to lowercase or uppercase. Digits stay exactly as they are, and the characters keep their original order.",
  example: {
    input: 's = "a1b2"',
    output: '["a1b2", "a1B2", "A1b2", "A1B2"]',
    explanation: "Two letters, each with 2 cases: 2 × 2 = 4 strings. The order of the list does not matter.",
  },
  tags: ["String", "Backtracking", "Bit Manipulation"],
  approaches: [
    {
      id: "grow-the-list",
      name: "Grow the list",
      tagline: "Every letter doubles the list: keep the lowercase originals, append the uppercase copies.",
      time: "O(n · 2^n)",
      space: "O(n · 2^n)",
      pseudocode: [
        'result = [""]',
        "for c in s:",
        "    if c.isalpha():",
        "        n = len(result)",
        "        for i in range(n):",
        "            result.append(result[i] + c.upper())",
        "            result[i] = result[i] + c.lower()",
        "    else:",
        "        result = [prefix + c for prefix in result]",
        "return result",
      ],
      code: `def letter_case_permutation(s):
    result = [""]
    for c in s:
        if c.isalpha():
            n = len(result)
            for i in range(n):
                result.append(result[i] + c.upper())
                result[i] = result[i] + c.lower()
        else:
            result = [prefix + c for prefix in result]
    return result`,
      steps: [
        {
          title: "One empty prefix to start",
          body:
            "Think of the answer as a list of growing prefixes. Before reading any character there is exactly one prefix: the empty string.\n\nEach character will either double the list (a letter has two cases) or keep its size (a digit has one form).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            { kind: "array", label: "result", values: ['""'] },
          ],
        },
        {
          title: "c = 'a': a letter → 2 choices",
          body:
            "`c.isalpha()` computes True for `'a'`, so this character has two forms: `'a'` and `'A'`.\n\nThe rule of the algorithm: every existing prefix will produce one lowercase version and one uppercase version - 1 prefix becomes 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "c", value: "'a'" },
                { name: "c.isalpha()", value: "True", state: "found" },
                { name: "choices", value: "'a', 'A'" },
              ],
            },
            { kind: "array", label: "result", values: ['""'] },
          ],
        },
        {
          title: 'Append the copy: [""] → ["", "A"]',
          body:
            "First the list is duplicated: for the one existing prefix, append `\"\" + 'A'` = `\"A\"`.\n\nNow the list is `[\"\", \"A\"]` - the original slot is still untouched, the uppercase copy sits at the end.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 0: "active" } },
            { kind: "array", label: "result", values: ['""', '"A"'], states: { 1: "found" } },
            { kind: "calc", label: "new entry", left: '""', op: "+", right: "'A'", result: '"A"' },
          ],
        },
        {
          title: 'Rewrite the original: "" → "a"',
          body:
            "Then the original slot is overwritten with the lowercase form: `\"\" + 'a'` = `\"a\"`.\n\nFinal list after `'a'`: `[\"a\", \"A\"]`. Two prefixes, two cases - the duplication trick in two lines.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 0: "visited" } },
            { kind: "array", label: "result", values: ['"a"', '"A"'], states: { 0: "active" } },
            { kind: "calc", label: "rewritten entry", left: '""', op: "+", right: "'a'", result: '"a"' },
          ],
        },
        {
          title: "c = '1': a digit → one form",
          body:
            "`'1'.isalpha()` computes False, so there is nothing to branch on - the digit is appended to every prefix: `[\"a1\", \"A1\"]`.\n\nDigits never multiply the list, they only lengthen each string.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 0: "visited", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "c", value: "'1'" },
                { name: "c.isalpha()", value: "False", state: "muted" },
              ],
            },
            { kind: "array", label: "result", values: ['"a1"', '"A1"'] },
          ],
        },
        {
          title: "c = 'b': n = 2 → 4 strings",
          body:
            "`'b'` is a letter again, and now `n = len(result) = 2`. Each of the 2 prefixes will split into 2 cases: `2 × 2 = 4` strings after this character.\n\nThe `range(n)` loop runs over the **old** length only - the copies appended during the loop must not be expanded again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 0: "visited", 1: "visited", 2: "active" } },
            { kind: "calc", label: "prefixes × cases", left: "2", op: "×", right: "2", result: "4" },
            { kind: "array", label: "result", values: ['"a1"', '"A1"'] },
          ],
        },
        {
          title: 'i = 0: "a1" → "a1b" + "a1B"',
          body:
            "First old prefix `\"a1\"`: append its uppercase copy `\"a1B\"`, then rewrite it lowercase as `\"a1b\"`.\n\nResult so far: `[\"a1b\", \"A1\", \"a1B\"]` - the untouched second prefix still sits in the middle.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 2: "active" } },
            { kind: "array", label: "result", values: ['"a1b"', '"A1"', '"a1B"'], states: { 0: "active", 2: "found" } },
            { kind: "vars", items: [{ name: "prefix", value: '"a1"' }] },
          ],
        },
        {
          title: 'i = 1: "A1" → "A1b" + "A1B"',
          body:
            "Second old prefix `\"A1\"`: append `\"A1B\"` and rewrite it as `\"A1b\"`.\n\nNow all 4 combinations exist: `[\"a1b\", \"A1b\", \"a1B\", \"A1B\"]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 2: "visited" } },
            { kind: "array", label: "result", values: ['"a1b"', '"A1b"', '"a1B"', '"A1B"'], states: { 1: "active", 3: "found" } },
            { kind: "vars", items: [{ name: "prefix", value: '"A1"' }] },
          ],
        },
        {
          title: "c = '2': append to all four",
          body:
            "The last character is a digit, so each of the 4 strings simply gets `'2'` at the end.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 3: "active" } },
            { kind: "array", label: "result", values: ['"a1b2"', '"A1b2"', '"a1B2"', '"A1B2"'] },
          ],
        },
        {
          title: "Return 4 strings",
          body:
            "The list holds `2^k` strings where k is the number of letters, each of length n - that is the unavoidable size of the answer.\n\nThe order here is `a1b2, A1b2, a1B2, A1B2`; the example lists the same four in a different order, which LeetCode accepts.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "array", label: "result", values: ['"a1b2"', '"A1b2"', '"a1B2"', '"A1B2"'] },
            { kind: "answer", label: "return", value: '["a1b2", "A1b2", "a1B2", "A1B2"]', sub: "O(n · 2^n) time · any order is accepted" },
          ],
        },
      ],
    },
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Build one string character by character, trying lowercase before uppercase, and undo on the way back.",
      time: "O(n · 2^n)",
      space: "O(n) path + results",
      pseudocode: [
        "result, path = [], []",
        "def backtrack(i):",
        "    if i == len(s):",
        '        result.append("".join(path))',
        "        return",
        "    if s[i].isalpha():",
        "        for c in (s[i].lower(), s[i].upper()):",
        "            path.append(c)",
        "            backtrack(i + 1)",
        "            path.pop()",
        "    else:",
        "        path.append(s[i])",
        "        backtrack(i + 1)",
        "        path.pop()",
        "backtrack(0)",
        "return result",
      ],
      code: `def letter_case_permutation(s):
    result = []

    def backtrack(i, path):
        if i == len(s):
            result.append("".join(path))
            return
        if s[i].isalpha():
            for c in (s[i].lower(), s[i].upper()):
                path.append(c)
                backtrack(i + 1, path)
                path.pop()
        else:
            path.append(s[i])
            backtrack(i + 1, path)
            path.pop()

    backtrack(0, [])
    return result`,
      steps: [
        {
          title: "Path in, result out",
          body:
            "Instead of keeping every prefix alive at once, keep **one** string under construction (`path`) and a list of finished answers (`result`).\n\nAt each index there is a choice to make, so the recursion is called `backtrack(i)` - here `backtrack(0)`.",
          pseudoLine: 1,
          codeLine: 18,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack", args: "i=0, path=[]", state: "active" }] },
            { kind: "array", label: "result", values: [] },
          ],
        },
        {
          title: "i = 0: 'a' is a letter → branch",
          body:
            "`s[0] = 'a'`, `isalpha()` is True, so the loop tries both cases of this character - **lowercase first**, then uppercase.\n\nLowercase first is what produces the example's order.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "'a'" },
                { name: "isalpha", value: "True", state: "found" },
                { name: "try", value: "'a', then 'A'" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack", args: "i=0, path=[]", state: "active" }] },
          ],
        },
        {
          title: "Push 'a' → recurse to i = 1",
          body:
            "`path.append('a')` makes the path `\"a\"`, then `backtrack(1)` starts. The frame of i = 0 is frozen at the call - it will resume only after the whole subtree below returns.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 0: "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "i=1, path=['a']", state: "active" },
                { name: "backtrack", args: "i=0, path=[]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 1: '1' is a digit → single push",
          body:
            "`'1'.isalpha()` is False, so the `else` branch runs: append the digit, recurse, pop. One choice only.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 1: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "i=2, path=['a','1']", state: "active" },
                { name: "backtrack", args: "i=1, path=['a']", state: "waiting" },
                { name: "backtrack", args: "i=0, path=[]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 'b' → try 'b' first",
          body:
            "Another letter. The loop tries `'b'` first: push, recurse, and later pop to try `'B'`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 2: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "i=2, path=['a','1']", state: "active" },
                { name: "backtrack", args: "i=1, path=['a']", state: "waiting" },
                { name: "backtrack", args: "i=0, path=[]", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "trying", value: "'b' (then 'B')" }] },
          ],
        },
        {
          title: "i = 3: push '2' → i = 4",
          body:
            "The digit `'2'` is pushed, and the recursive call goes to `i = 4`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 3: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "i=4, path=['a','1','b','2']", state: "active" },
                { name: "backtrack", args: "i=3, path=['a','1','b']", state: "waiting" },
                { name: "backtrack", args: "i=2, path=['a','1']", state: "waiting" },
                { name: "backtrack", args: "i=1, path=['a']", state: "waiting" },
                { name: "backtrack", args: "i=0, path=[]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 4 == len(s) → save \"a1b2\"",
          body:
            "The base case: every index was decided, so the path is a complete string. `\"\".join(path)` gives `\"a1b2\"` and it is appended to `result`.\n\nThen the frame returns - and the caller pops `'2'` to try its next option.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack", args: "i=4 → returns", state: "returning" }] },
            { kind: "array", label: "result", values: ['"a1b2"'], states: { 0: "found" } },
            { kind: "array", label: "path", chars: true, values: ["a", "1", "b", "2"] },
          ],
        },
        {
          title: "Pop '2', swap to 'B' → \"a1B2\"",
          body:
            "Back at i = 3 the pop removes `'2'`, but a digit has no second option, so the frame returns too. At i = 2 the loop continues with `'B'`: push it, descend through `'2'`, and the next leaf saves `\"a1B2\"`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack", args: "i=2 → 'B' branch", state: "active" }] },
            { kind: "array", label: "path", chars: true, values: ["a", "1", "B", "2"], states: { 2: "active" } },
            { kind: "array", label: "result", values: ['"a1b2"', '"a1B2"'], states: { 1: "found" } },
          ],
        },
        {
          title: "Unwind to 'a', try 'A'",
          body:
            "The whole `'b'/'B'` subtree finishes, then i = 1 and i = 0 unwind. At i = 0 the loop moves to its second option `'A'`, and the same process yields `\"A1b2\"` and `\"A1B2\"`.\n\nEvery leaf of the choice tree is one answer.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "backtrack", args: "i=0 → 'A' branch", state: "active" }],
            },
            { kind: "array", label: "path", chars: true, values: ["A", "1", "b", "2"], states: { 0: "active" } },
            { kind: "array", label: "result", values: ['"a1b2"', '"a1B2"', '"A1b2"', '"A1B2"'] },
          ],
        },
        {
          title: "Return all four",
          body:
            "`backtrack(0)` has exhausted both branches, so `result` is complete: 4 strings for 2 letters.\n\nAt most n frames are alive at once (the path length), which is why the extra space is O(n) plus the output itself.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            { kind: "array", label: "result", values: ['"a1b2"', '"a1B2"', '"A1b2"', '"A1B2"'] },
            { kind: "answer", label: "return", value: '["a1b2", "a1B2", "A1b2", "A1B2"]', sub: "O(n · 2^n) time · O(n) recursion depth" },
          ],
        },
      ],
    },
    {
      id: "bitmask",
      name: "Bitmask",
      tagline: "Number the letters, count masks from 0 to 2^k − 1, and read each bit as lower/upper.",
      time: "O(n · 2^k)",
      space: "O(n · 2^k)",
      pseudocode: [
        "letters = [i for i, c in enumerate(s) if c.isalpha()]",
        "result = []",
        "for mask in range(1 << len(letters)):",
        "    out = list(s)",
        "    for t, i in enumerate(letters):",
        "        bit = (mask >> t) & 1",
        "        out[i] = out[i].upper() if bit else out[i].lower()",
        '    result.append("".join(out))',
        "return result",
      ],
      code: `def letter_case_permutation(s):
    letters = [i for i, c in enumerate(s) if c.isalpha()]
    result = []
    for mask in range(1 << len(letters)):
        out = list(s)
        for t, i in enumerate(letters):
            bit = (mask >> t) & 1
            out[i] = out[i].upper() if bit else out[i].lower()
        result.append("".join(out))
    return result`,
      steps: [
        {
          title: "Find the letter positions",
          body:
            "Number the choices instead of branching. `letters` stores the indexes of the characters with two cases: `s[0] = 'a'` and `s[2] = 'b'`, so `k = 2`.\n\nEvery assignment of lower/upper to these letters is exactly one output string.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active", 1: "muted", 2: "active", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "letters", value: "[0, 2]" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "1 << 2 = 4 masks",
          body:
            "One bit per letter: 0 means lowercase, 1 means uppercase. With 2 letters the masks are the 2-bit numbers 00, 01, 10, 11 - and `1 << 2` is exactly their count, 4.\n\nThe loop just counts from 0 to 3 and decodes each mask.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "<<", right: "2", result: "4", verdictText: "masks 00, 01, 10, 11" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0 … 3" },
                { name: "strings", value: "4" },
              ],
            },
          ],
        },
        {
          title: "mask = 0 (00): both lowercase",
          body:
            "Decode bit by bit. For `t = 0`: `0 >> 0 & 1 = 0`. For `t = 1`: `0 >> 1 & 1 = 0`. Both bits are 0, so both letters stay lowercase.\n\nThe output starts as a copy of `s` and only the letter cells are rewritten: `\"a1b2\"`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "mask bits", values: [0, 0], indexLabels: ["t = 0 → s[0]", "t = 1 → s[2]"] },
            {
              kind: "array",
              label: "out",
              chars: true,
              values: S,
              states: { 0: "compare", 2: "compare" },
            },
            { kind: "array", label: "result", values: ['"a1b2"'] },
          ],
        },
        {
          title: "mask = 1 (01): 1 >> 0 = 1 → 'A'",
          body:
            "Lowest bit first: `1 >> 0 & 1 = 1`, so the letter at `s[0]` becomes `'A'`. The second letter: `1 >> 1 & 1 = 0`, so `s[2]` stays `'b'`.\n\nEach bit is read before its case is chosen - the bit decides, not the other way round.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "mask bits", values: [1, 0], indexLabels: ["t = 0 → s[0]", "t = 1 → s[2]"], states: { 0: "active" } },
            { kind: "calc", left: "1", op: ">>", right: "0", result: "1", verdict: "match", verdictText: "1 & 1 = 1 → uppercase" },
            {
              kind: "array",
              label: "out",
              chars: true,
              values: ["A", "1", "b", "2"],
              states: { 0: "found", 2: "compare" },
            },
            { kind: "array", label: "result", values: ['"a1b2"', '"A1b2"'], states: { 1: "found" } },
          ],
        },
        {
          title: "mask = 2 (10): 2 >> 1 = 1 → 'B'",
          body:
            "Now the higher bit is set: `2 >> 1 & 1 = 1`, so the letter at `s[2]` becomes `'B'`. The first letter: `2 >> 0 & 1 = 0` → `'a'`.\n\nOutput: `\"a1B2\"`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "mask bits", values: [0, 1], indexLabels: ["t = 0 → s[0]", "t = 1 → s[2]"], states: { 1: "active" } },
            { kind: "calc", left: "2", op: ">>", right: "1", result: "1", verdict: "match", verdictText: "1 & 1 = 1 → uppercase" },
            {
              kind: "array",
              label: "out",
              chars: true,
              values: ["a", "1", "B", "2"],
              states: { 0: "compare", 2: "found" },
            },
            { kind: "array", label: "result", values: ['"a1b2"', '"A1b2"', '"a1B2"'], states: { 2: "found" } },
          ],
        },
        {
          title: "mask = 3 (11): both uppercase",
          body:
            "Last mask: `3 >> 0 & 1 = 1` and `3 >> 1 & 1 = 1`, so both letters are uppercase → `\"A1B2\"`.\n\nAll 4 masks are done - every combination appears exactly once.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "mask bits", values: [1, 1], indexLabels: ["t = 0 → s[0]", "t = 1 → s[2]"], states: { 0: "found", 1: "found" } },
            { kind: "calc", left: "3", op: ">>", right: "1", result: "1", verdict: "match", verdictText: "and 3 >> 0 = 3, & 1 = 1 → 'A' and 'B'" },
            {
              kind: "array",
              label: "out",
              chars: true,
              values: ["A", "1", "B", "2"],
              states: { 0: "found", 2: "found" },
            },
            { kind: "array", label: "result", values: ['"a1b2"', '"A1b2"', '"a1B2"', '"A1B2"'], states: { 3: "found" } },
          ],
        },
        {
          title: "Return 4 strings",
          body:
            "`result` holds all four strings and the loop is exhausted.\n\nThe cost is `2^k` masks × n characters = O(n · 2^n) - the same as backtracking, but the recursion is replaced by a counter.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "result", values: ['"a1b2"', '"A1b2"', '"a1B2"', '"A1B2"'] },
            { kind: "answer", label: "return", value: '["a1b2", "A1b2", "a1B2", "A1B2"]', sub: "O(n · 2^k) time · O(n · 2^k) output" },
          ],
        },
      ],
    },
  ],
};
