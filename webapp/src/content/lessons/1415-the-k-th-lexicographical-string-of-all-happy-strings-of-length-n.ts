import type { Lesson } from "../../lib/types";

export const kthLexicographicalHappyString: Lesson = {
  question: 1415,
  statement:
    "A happy string is made only of `a`, `b` and `c`, and no two adjacent letters are equal. Given `n` and `k`, return the `k`-th lexicographically smallest happy string of length `n`, or `\"\"` if there are fewer than `k` happy strings.",
  example: {
    input: "n = 3, k = 9",
    output: '"cab"',
    explanation:
      "There are 3 · 2² = 12 happy strings of length 3; the 9th in lexicographic order is cab.",
  },
  tags: ["String", "Backtracking", "Math"],
  approaches: [
    {
      id: "generate-all",
      name: "Generate all, sort, index",
      tagline: "Build every happy string of length n, sort them, and take the k-th.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        "def get_happy_string(n, k):",
        "    happy = []                     # every happy string",
        "    def build(prefix):",
        "        if len(prefix) == n:        # complete string",
        "            happy.append(prefix)",
        "            return",
        "        for ch in \"abc\":",
        "            if not prefix or prefix[-1] != ch:   # no repeat",
        "                build(prefix + ch)",
        "    build(\"\")",
        "    happy.sort()",
        "    return happy[k - 1] if k <= len(happy) else \"\"",
      ],
      code: `def get_happy_string(n, k):
    happy = []
    def build(prefix):
        if len(prefix) == n:
            happy.append(prefix)
            return
        for ch in "abc":
            if not prefix or prefix[-1] != ch:
                build(prefix + ch)
    build("")
    happy.sort()
    return happy[k - 1] if k <= len(happy) else ""`,
      steps: [
        {
          title: "Collect every happy string",
          body:
            "The most literal plan: generate **all** happy strings of length `n`, sort them, and take the `k`-th.\n\n`build` grows a prefix one letter at a time and recurses on every allowed extension. Goal: `n = 3`, `k = 9`, `happy` still empty.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "9" },
                { name: "len(happy)", value: "0" },
              ],
            },
            {
              kind: "frames",
              label: "recursion",
              frames: [{ name: "build('')", args: "prefix = ''", state: "active" }],
            },
          ],
        },
        {
          title: "Skip the repeat, extend to 'ab'",
          body:
            "Inside `build('a')` the loop tries `a`, `b`, `c`. The candidate `a` equals the last letter `a`, so it is skipped - `'aa'` would not be happy.\n\nThe next candidate `b` is different, so recurse into `build('ab')`.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prefix",
              chars: true,
              values: ["a"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'a'" },
                { name: "prefix[-1]", value: "'a'" },
                { name: "equal?", value: "true → skip", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "recursion",
              frames: [
                { name: "build('ab')", args: "prefix = 'ab'", state: "active" },
                { name: "build('a')", args: "waiting", state: "waiting" },
                { name: "build('')", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Is 'aba' complete?",
          body:
            "Following the leftmost branch gives the prefix `'aba'`. Check the stopping rule: `len(prefix) == n` is `3 == 3` → true.\n\nWhen this is true the prefix is a finished happy string, not something to extend.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prefix",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            {
              kind: "calc",
              label: "len(prefix) == n",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "a leaf - append it",
            },
          ],
        },
        {
          title: "Append 'aba' → backtrack",
          body:
            "`happy.append('aba')` stores the first happy string; `return` then ends this branch.\n\nThe parent `build('ab')` wakes up and tries the next letter.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "happy",
              entries: [{ key: "#1", value: "aba", state: "new" }],
            },
            {
              kind: "frames",
              label: "recursion",
              frames: [
                { name: "build('aba')", args: "len = n → return", state: "returning" },
                { name: "build('ab')", args: "next ch", state: "active" },
                { name: "build('a')", args: "waiting", state: "waiting" },
                { name: "build('')", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Next leaf: 'abc'",
          body:
            "Back in `build('ab')` after `'aba'`: the next candidate `b` repeats the last letter and is skipped, while `c` is different → `build('abc')` → length 3 → append.\n\nEvery branch of the tree ends in exactly one leaf, so this same append runs once per happy string.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            {
              kind: "hash",
              label: "happy",
              entries: [
                { key: "#1", value: "aba" },
                { key: "#2", value: "abc", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The full harvest: 12 strings",
          body:
            "Exhausting every branch collects exactly `3 · 2^(n-1) = 3 · 4 = 12` happy strings. They are already produced in lexicographic order, so `sort()` changes nothing: aba, abc, aca, acb, bab, bac, bca, bcb, cab, cac, cba, cbc.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "happy (sorted)",
              chars: true,
              values: [
                "aba",
                "abc",
                "aca",
                "acb",
                "bab",
                "bac",
                "bca",
                "bcb",
                "cab",
                "cac",
                "cba",
                "cbc",
              ],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              caption: "small numbers are 1-based ranks",
            },
            {
              kind: "vars",
              items: [{ name: "len(happy)", value: "12", state: "found" }],
            },
          ],
        },
        {
          title: "Take index k - 1 = 8",
          body:
            "The list is 0-based in Python, so the 9th string is `happy[8] = 'cab'`.\n\nCorrect - but we built 12 strings to use one. For `n = 20` that would be 1.5 million strings.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "happy",
              chars: true,
              values: [
                "aba",
                "abc",
                "aca",
                "acb",
                "bab",
                "bac",
                "bca",
                "bcb",
                "cab",
                "cac",
                "cba",
                "cbc",
              ],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: {
                0: "muted",
                1: "muted",
                2: "muted",
                3: "muted",
                4: "muted",
                5: "muted",
                6: "muted",
                7: "muted",
                8: "found",
                9: "muted",
                10: "muted",
                11: "muted",
              },
            },
            { kind: "answer", label: "return", value: '"cab"', sub: "happy[9 - 1]" },
          ],
        },
      ],
    },
    {
      id: "dfs-stack",
      name: "DFS with a stack",
      tagline: "Generate the same strings in lexicographic order and stop as soon as the k-th appears.",
      time: "O(k · n)",
      space: "O(n)",
      pseudocode: [
        "def get_happy_string(n, k):",
        "    stack = [\"\"]",
        "    while stack:",
        "        prefix = stack.pop()",
        "        if len(prefix) == n:",
        "            k -= 1                 # one more complete string",
        "            if k == 0:",
        "                return prefix",
        "        else:",
        "            for ch in reversed(\"abc\"):",
        "                if not prefix or prefix[-1] != ch:",
        "                    stack.append(prefix + ch)",
        "    return \"\"",
      ],
      code: `def get_happy_string(n, k):
    stack = [""]
    while stack:
        prefix = stack.pop()
        if len(prefix) == n:
            k -= 1
            if k == 0:
                return prefix
        else:
            for ch in reversed("abc"):
                if not prefix or prefix[-1] != ch:
                    stack.append(prefix + ch)
    return ""`,
      steps: [
        {
          title: "Prefixes wait on a stack",
          body:
            "Same generation order as the brute force, but the pending prefixes live on an explicit stack: every pop is either a complete string (length `n`) or a prefix to extend.\n\nStart with just the empty prefix and `k = 9`.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "''", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Pop the empty prefix",
          body:
            "`stack.pop()` returns `''` and removes it - the stack is momentarily empty.\n\nIts length is `0 ≠ 3`, so it must be extended, not counted.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "''" },
                { name: "len(prefix)", value: "0" },
                { name: "len == n?", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Push children in reverse",
          body:
            "The loop runs over `reversed(\"abc\")`, pushing `c`, then `b`, then `a`. A stack is last-in-first-out, so `a` - the smallest letter - comes out first and the strings emerge in lexicographic order.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "c" }, { value: "b" }, { value: "a", state: "active" }],
              topLabel: "top · pops first",
            },
          ],
        },
        {
          title: "Pop 'a'",
          body:
            "`a` has length 1, so it is extended like every other short prefix. The stack keeps `c` and `b` for later - `b` is now on top.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "c" }, { value: "b", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "prefix", value: "'a'" }] },
          ],
        },
        {
          title: "Push 'ac' then 'ab'",
          body:
            "For prefix `a`, the reversed loop skips `a` (a repeat), pushes `ac`, then `ab`.\n\n`ab` sits on top, so the next pop keeps walking the leftmost branch - exactly the order the brute force recursed in.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "c" },
                { value: "b" },
                { value: "ac" },
                { value: "ab", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "ch = 'a'", value: "repeat → skip", state: "muted" },
                { name: "ch = 'c'", value: "push 'ac'" },
                { name: "ch = 'b'", value: "push 'ab'" },
              ],
            },
          ],
        },
        {
          title: "Pop 'ab'",
          body: "`ab` is popped next; the stack now holds `c`, `b`, `ac`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "c" }, { value: "b" }, { value: "ac", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "prefix", value: "'ab'" }] },
          ],
        },
        {
          title: "Push 'abc' then 'aba'",
          body:
            "Extending `ab`: `c` is pushed first, `b` is skipped, `a` is pushed last - so `aba` is on top and pops before `abc`.\n\nThat is what makes the output sorted without a final `sort()`.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "c" },
                { value: "b" },
                { value: "ac" },
                { value: "abc" },
                { value: "aba", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Complete string: 'aba' → k = 8",
          body:
            "Popping `aba` gives length 3 → it is a complete happy string. `k -= 1` turns 9 into 8; since it is not 0, we keep going.\n\nWe never store the strings - only the countdown matters.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "c" }, { value: "b" }, { value: "ac" }, { value: "abc", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "complete strings so far",
              entries: [{ key: "#1", value: "aba", state: "new" }],
            },
            { kind: "vars", items: [{ name: "k", value: "8", state: "active" }] },
          ],
        },
        {
          title: "Seven more complete strings → k = 1",
          body:
            "Continuing the pops yields `abc`, `aca`, `acb`, `bab`, `bac`, `bca`, `bcb`. `k` drops by one after each: 7, 6, 5, 4, 3, 2, 1.\n\nNothing is appended anywhere - we count until the k-th string appears.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "complete strings so far",
              entries: [
                { key: "#1", value: "aba" },
                { key: "#2", value: "abc" },
                { key: "#3", value: "aca" },
                { key: "#4", value: "acb" },
                { key: "#5", value: "bab" },
                { key: "#6", value: "bac" },
                { key: "#7", value: "bca" },
                { key: "#8", value: "bcb" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "1", state: "active" }] },
          ],
        },
        {
          title: "The 9th is 'cab' → return",
          body:
            "More pushes and pops churn the stack; the next complete string that comes out is `cab`. `k -= 1` makes it 0, so `return prefix` hands back `'cab'`.\n\nThe stack after the pop still holds `cb` and `cac` - discarded when the function returns.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "cb" }, { value: "cac", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "k", value: "0", state: "found" }] },
            { kind: "answer", label: "return", value: '"cab"', sub: "the 9th happy string" },
          ],
        },
      ],
    },
    {
      id: "block-counting",
      name: "Count blocks, pick letters",
      tagline: "Each position splits the remaining strings into equal blocks - divide to place the k-th directly.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "def get_happy_string(n, k):",
        "    total = 3 * 2 ** (n - 1)",
        "    if k > total:",
        "        return \"\"",
        "    k -= 1                         # 0-based rank",
        "    block = 2 ** (n - 1)            # strings per first letter",
        "    result = [\"abc\"[k // block]]",
        "    k %= block",
        "    for _ in range(n - 1):",
        "        block //= 2",
        "        options = [c for c in \"abc\" if c != result[-1]]",
        "        result.append(options[k // block])",
        "        k %= block",
        "    return \"\".join(result)",
      ],
      code: `def get_happy_string(n, k):
    total = 3 * 2 ** (n - 1)
    if k > total:
        return ""
    k -= 1
    block = 2 ** (n - 1)
    result = ["abc"[k // block]]
    k %= block
    for _ in range(n - 1):
        block //= 2
        options = [c for c in "abc" if c != result[-1]]
        result.append(options[k // block])
        k %= block
    return "".join(result)`,
      steps: [
        {
          title: "How many happy strings exist?",
          body:
            "The first letter has 3 choices; every later position has 2 (anything except the previous letter): `total = 3 · 2^(n-1)`.\n\nFor `n = 3`: `3 · 2² = 3 · 4 = 12`.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              label: "total = 3 · 2^(n-1)",
              left: "3",
              op: "·",
              right: "4",
              result: "12",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "9" },
                { name: "total", value: "12" },
              ],
            },
          ],
        },
        {
          title: "Does the k-th exist?",
          body:
            "`k = 9` compared with `total = 12`: `9 > 12` is false, so the k-th happy string exists and we may continue.\n\n(For `k = 13` the function would return `\"\"` right here.)",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "k > total ?",
              left: "9",
              op: ">",
              right: "12",
              result: "False",
            },
          ],
        },
        {
          title: "Switch to a 0-based rank",
          body:
            "The k-th item of a 0-based list sits at index `k - 1`: the 9th string is at rank 8.\n\nEvery division from here works on this rank.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k (1-based)", value: "9", state: "muted" },
                { name: "rank k", value: "8", state: "active" },
              ],
            },
          ],
        },
        {
          title: "First letter: block of 4",
          body:
            "Each first letter owns `block = 2^(n-1) = 4` strings: a → 1-4, b → 5-8, c → 9-12.\n\n`8 // 4 = 2`, and `\"abc\"[2] = 'c'` - the 9th string lives in the c block.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "blocks (1-based positions)",
              entries: [
                { key: "a", value: "1-4" },
                { key: "b", value: "5-8" },
                { key: "c", value: "9-12", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "letter index = k // block",
              left: "8",
              op: "//",
              right: "4",
              result: "2",
              verdict: "match",
              verdictText: "\"abc\"[2] = 'c'",
            },
            { kind: "array", label: "result", chars: true, values: ["c"], states: { 0: "active" } },
          ],
        },
        {
          title: "Drop the block offset: k = 0",
          body:
            "`k %= block` → `8 % 4 = 0`: inside the c block we are at rank 0, the first of its 4 strings (`cab`, `cac`, `cba`, `cbc`).",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: "mod",
              right: "4",
              result: "0",
            },
            { kind: "vars", items: [{ name: "k", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Second letter: blocks of 2",
          body:
            "Halve the block: `block = 2`. After `c` the allowed letters are `a` and `b`, each owning 2 strings (`cab`, `cac` vs `cba`, `cbc`).\n\n`0 // 2 = 0` → `options[0] = 'a'`; the leftover is `0 % 2 = 0`.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "options after 'c'",
              entries: [
                { key: "a", value: "index 0 · cab, cac", state: "active" },
                { key: "b", value: "index 1 · cba, cbc" },
              ],
            },
            { kind: "calc", left: "0", op: "//", right: "2", result: "0" },
            { kind: "array", label: "result", chars: true, values: ["c", "a"], states: { 1: "active" } },
          ],
        },
        {
          title: "Third letter: blocks of 1",
          body:
            "`block = 1`. After `a` the options are `b` and `c`, one string each: `0 // 1 = 0` → `'b'`.\n\nThe leftover stays 0, and the loop ends.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "options after 'a'",
              entries: [
                { key: "b", value: "index 0 · cab", state: "active" },
                { key: "c", value: "index 1 · cac" },
              ],
            },
            { kind: "calc", left: "0", op: "//", right: "1", result: "0" },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "a", "b"],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
          ],
        },
        {
          title: "Join → 'cab'",
          body:
            "`\"\".join(['c', 'a', 'b'])` is `'cab'`. Three divisions placed every letter - no string was ever generated.\n\nThat is O(n) time and O(1) extra space: the best possible, since reading the input already costs O(n).",
          pseudoLine: 14,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"cab"', sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
