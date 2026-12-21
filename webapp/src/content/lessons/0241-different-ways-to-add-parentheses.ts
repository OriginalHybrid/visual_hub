import type { Lesson } from "../../lib/types";

export const differentWaysToAddParentheses: Lesson = {
  question: 241,
  statement:
    "Given a string `expression` of numbers and operators (`+`, `-`, `*`), return every possible result from computing all the different ways to group the numbers and operators. You may return the answer in any order.",
  example: {
    input: 'expression = "2-1-1"',
    output: "[0, 2]",
    explanation: "((2-1)-1) = 0 and (2-(1-1)) = 2: the two ways to parenthesize the two minus signs.",
  },
  tags: ["Math", "String", "Dynamic Programming", "Recursion"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Divide & conquer",
      tagline: "Split at every operator, solve both sides, combine every pair - with no memory between calls.",
      time: "Exponential",
      space: "O(n · Catalan(n))",
      pseudocode: [
        "def ways(expr):",
        "    results = []",
        "    for i, ch in enumerate(expr):",
        "        if ch is an operator:",
        "            left = ways(expr[:i])",
        "            right = ways(expr[i+1:])",
        "            for a in left:",
        "                for b in right:",
        "                    if ch == \"+\": results.append(a + b)",
        "                    elif ch == \"-\": results.append(a - b)",
        "                    else: results.append(a * b)",
        "    if results is empty:",
        "        results = [int(expr)]",
        "    return results",
      ],
      code: `def diff_ways(expr):
    results = []
    for i, ch in enumerate(expr):
        if ch in "+-*":
            left = diff_ways(expr[:i])
            right = diff_ways(expr[i + 1:])
            for a in left:
                for b in right:
                    if ch == "+": results.append(a + b)
                    elif ch == "-": results.append(a - b)
                    else: results.append(a * b)
    if not results:
        results = [int(expr)]
    return results`,
      steps: [
        {
          title: "Every operator can be last",
          body:
            "A fully parenthesized expression always evaluates one operator **last**. So pick any operator in `2-1-1`, solve the part on its left and the part on its right independently, then combine every left result with every right result.\n\nTwo operators means two ways to split at the top level: `(2)-(1-1)` and `(2-1)-(1)`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["2", "-", "1", "-", "1"],
              states: { 1: "compare", 3: "compare" },
              caption: "operators at indices 1 and 3",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "ways", args: '"2-1-1"', state: "active" }] },
          ],
        },
        {
          title: "i = 1: split '2' | '1-1'",
          body:
            "The first operator is `-` at index 1. Left of it is `\"2\"`, right of it is `\"1-1\"`.\n\nBoth recursive calls must finish before anything can be combined, so we follow the left call first, then the right one.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["2", "-", "1", "-", "1"],
              states: { 0: "active", 1: "found", 2: "compare", 3: "compare", 4: "compare" },
              caption: "left = expr[:1] · right = expr[2:]",
            },
            {
              kind: "vars",
              items: [
                { name: "left expr", value: '"2"' },
                { name: "right expr", value: '"1-1"' },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "ways", args: '"2-1-1"', state: "active" }] },
          ],
        },
        {
          title: "ways('2') returns [2]",
          body:
            "`\"2\"` contains no operator: the loop finds nothing and `results` stays empty. The base case at the bottom turns that into `[int(\"2\")] = [2]`.\n\nEvery call returns a **list** of values, even when there is only one.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways", args: '"2"', state: "returning" },
                { name: "ways", args: '"2-1-1"', state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "results", value: "[] (no operator)" },
                { name: "returns", value: "[2]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "ways('1-1') enters",
          body:
            "Now the right side of the first split. `\"1-1\"` is a fresh expression with one operator, so it splits into `\"1\"` and `\"1\"`.\n\nEach half is a single number and returns `[1]` immediately.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways", args: '"1-1"', state: "active" },
                { name: "ways", args: '"2-1-1"', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "sub-expression",
              chars: true,
              values: ["1", "-", "1"],
              states: { 1: "compare" },
              caption: "left [1] × right [1]",
            },
          ],
        },
        {
          title: "Combine inside: 1 − 1 = 0",
          body:
            "The nested loops pair every left value with every right value - one pair here - and append the result: `1 - 1 = 0`.\n\nSo `ways(\"1-1\")` returns `[0]`, and the first split now has both sides: `[2]` and `[0]`.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways", args: '"1-1"', state: "returning" },
                { name: "ways", args: '"2-1-1"', state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "the only pair: [1] × [1]" },
            { kind: "vars", items: [{ name: "returns", value: "[0]", state: "found" }] },
          ],
        },
        {
          title: "Top combine: 2 − 0 = 2",
          body:
            "Back in the top call: `left = [2]` and `right = [0]`, so the single combination is `2 - 0 = 2`. It is appended to the top-level `results`, which is now `[2]`.\n\nThe first split is done - move on to the second operator.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "ways", args: '"2-1-1"', state: "active" }] },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2", verdictText: "left [2] × right [0]" },
            { kind: "vars", items: [{ name: "results", value: "[2]", state: "new" }] },
          ],
        },
        {
          title: "i = 3: split '2-1' | '1'",
          body:
            "The second operator is at index 3. This time the left part `\"2-1\"` is itself a compound expression, while the right part `\"1\"` is a leaf.\n\nSame procedure: solve left, solve right, then combine.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["2", "-", "1", "-", "1"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "found", 4: "active" },
              caption: "left = expr[:3] · right = expr[4:]",
            },
            {
              kind: "vars",
              items: [
                { name: "left expr", value: '"2-1"' },
                { name: "right expr", value: '"1"' },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "ways", args: '"2-1-1"', state: "active" }] },
          ],
        },
        {
          title: "ways('2-1') gives 2 − 1 = 1",
          body:
            "`\"2-1\"` splits into `[2]` and `[1]` (both leaves), so its only result is `2 - 1 = 1`.\n\nNotice that this call recomputes `\"2\"` and `\"1\"` even though the first split already solved them.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways", args: '"2-1"', state: "returning" },
                { name: "ways", args: '"2-1-1"', state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "left [2] × right [1]" },
            { kind: "vars", items: [{ name: "returns", value: "[1]", state: "found" }] },
          ],
        },
        {
          title: "ways('1') returns [1]",
          body: "The right side of the second split is a leaf: no operator, so `results` is empty and the base case returns `[1]`.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways", args: '"1"', state: "returning" },
                { name: "ways", args: '"2-1-1"', state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "results", value: "[]" },
                { name: "returns", value: "[1]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Top combine: 1 − 1 = 0",
          body:
            "Second split: left `[1]` with right `[1]` gives `1 - 1 = 0`. Appended to the existing `[2]`, so `results` becomes `[2, 0]`.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "ways", args: '"2-1-1"', state: "active" }] },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "left [1] × right [1]" },
            { kind: "vars", items: [{ name: "results", value: "[2, 0]", state: "found" }] },
          ],
        },
        {
          title: "Return [2, 0]",
          body:
            "The top call returns `[2, 0]` - the same multiset as the expected `[0, 2]`, and LeetCode accepts any order.\n\nThe recursion is correct, but it keeps solving subexpressions it has already solved. The next approach remembers them.",
          pseudoLine: 14,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: 'For "2*3-4*5" the substring "4*5" is solved more than once, and longer expressions repeat far more.',
          },
          visual: [
            { kind: "answer", label: "return", value: "[2, 0]", sub: "same as [0, 2] - order does not matter" },
          ],
        },
      ],
    },
    {
      id: "memo-recursion",
      name: "Memoized recursion",
      tagline: "The same divide & conquer, but every solved substring is cached and reused.",
      time: "O(n · Catalan(n))",
      space: "O(n · Catalan(n))",
      pseudocode: [
        "def ways(part):",
        "    if part in memo:",
        "        return memo[part]",
        "    results = []",
        "    for i, ch in enumerate(part):",
        "        if ch is an operator:",
        "            left = ways(part[:i])",
        "            right = ways(part[i+1:])",
        "            for a in left:",
        "                for b in right:",
        "                    if ch == \"+\": results.append(a + b)",
        "                    elif ch == \"-\": results.append(a - b)",
        "                    else: results.append(a * b)",
        "    if results is empty:",
        "        results = [int(part)]",
        "    memo[part] = results",
        "    return results",
      ],
      code: `def different_ways(expr):
    memo = {}
    def ways(part):
        if part in memo:
            return memo[part]
        results = []
        for i, ch in enumerate(part):
            if ch in "+-*":
                left = ways(part[:i])
                right = ways(part[i + 1:])
                for a in left:
                    for b in right:
                        if ch == "+": results.append(a + b)
                        elif ch == "-": results.append(a - b)
                        else: results.append(a * b)
        if not results:
            results = [int(part)]
        memo[part] = results
        return results
    return ways(expr)`,
      steps: [
        {
          title: "Same recursion, plus a memo",
          body:
            "The recursion keeps solving the same substrings. Add a dictionary `memo` that maps a substring to the list of results it produced: check it first, store into it last.\n\nOn a tiny input the savings look small - on longer expressions they are exponential.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "ways", args: '"2-1-1"', state: "active" }] },
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty - nothing cached yet" },
          ],
        },
        {
          title: "ways('2'): no operator → [2]",
          body:
            "`\"2\"` is not in `memo` yet. The loop finds no operator, so `results` stays empty and the fallback turns it into `[int(\"2\")] = [2]`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways", args: '"2"', state: "active" },
                { name: "ways", args: '"2-1-1"', state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: 'no entry for "2" yet' },
            {
              kind: "vars",
              items: [
                { name: "results", value: "[]" },
                { name: "fallback", value: "[2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Cache memo['2'] = [2]",
          body:
            "Before returning, store the result. Any later call with `\"2\"` hits the lookup at the top and returns instantly.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways", args: '"2"', state: "returning" },
                { name: "ways", args: '"2-1-1"', state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [{ key: '"2"', value: "[2]", state: "new" }] },
          ],
        },
        {
          title: "ways('1-1'): '1' computed, then reused",
          body:
            "`\"1-1\"` is not cached, so it splits. `left = ways(\"1\")` runs first and caches `[1]`; then `right = ways(\"1\")` asks for the same substring and gets `[1]` straight from the memo.\n\nThat second call does no work at all.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways", args: '"1-1"', state: "active" },
                { name: "ways", args: '"2-1-1"', state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: '"1"', value: "[1]", state: "found" },
                { key: '"2"', value: "[2]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "[1]" },
                { name: "right", value: "[1] (cache hit)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Combine: 1 − 1 = 0",
          body:
            "Every left value with every right value: `1 - 1 = 0`, so `ways(\"1-1\")` has results `[0]`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways", args: '"1-1"', state: "active" },
                { name: "ways", args: '"2-1-1"', state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "left [1] × right [1]" },
            { kind: "vars", items: [{ name: "results", value: "[0]", state: "new" }] },
          ],
        },
        {
          title: "Cache memo['1-1'] = [0]",
          body: "Store it too. The first split of the top call now has both sides ready: `[2]` and `[0]`.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways", args: '"1-1"', state: "returning" },
                { name: "ways", args: '"2-1-1"', state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: '"1-1"', value: "[0]", state: "new" },
                { key: '"1"', value: "[1]" },
                { key: '"2"', value: "[2]" },
              ],
            },
          ],
        },
        {
          title: "Top combine: 2 − 0 = 2",
          body: "Back at the top: `2 - 0 = 2`, so the first split contributes `2` to `results`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "ways", args: '"2-1-1"', state: "active" }] },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2", verdictText: "left [2] × right [0]" },
            { kind: "vars", items: [{ name: "results", value: "[2]", state: "new" }] },
          ],
        },
        {
          title: "ways('2-1'): both halves hit",
          body:
            "Second split: `ways(\"2\")` and `ways(\"1\")` are both already in `memo`, so the two lookups return `[2]` and `[1]` with zero recursion.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways", args: '"2-1"', state: "active" },
                { name: "ways", args: '"2-1-1"', state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: '"1"', value: "[1]", state: "found" },
                { key: '"2"', value: "[2]", state: "found" },
                { key: '"1-1"', value: "[0]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "[2] (hit)" },
                { name: "right", value: "[1] (hit)" },
              ],
            },
          ],
        },
        {
          title: "Combine: 2 − 1 = 1",
          body:
            "Apply the operator to the cached values: `2 - 1 = 1`. It is cached as `memo[\"2-1\"] = [1]` on the way out.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways", args: '"2-1"', state: "returning" },
                { name: "ways", args: '"2-1-1"', state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "left [2] × right [1]" },
            { kind: "hash", label: "memo", entries: [{ key: '"2-1"', value: "[1]", state: "new" }] },
          ],
        },
        {
          title: "ways('1') hits, 1 − 1 = 0",
          body:
            "The right side `\"1\"` is a cache hit (`[1]`), so the second split contributes `1 - 1 = 0` and `results` becomes `[2, 0]`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "ways", args: '"2-1-1"', state: "active" }] },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: '"1"', value: "[1]", state: "found" },
                { key: '"2-1"', value: "[1]" },
              ],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "right came from the cache" },
            { kind: "vars", items: [{ name: "results", value: "[2, 0]", state: "found" }] },
          ],
        },
        {
          title: "Cache and return [2, 0]",
          body:
            "The top call stores its answer and returns `[2, 0]`. Every substring is now solved at most once - that is the whole win of memoization.",
          pseudoLine: 17,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: '"2-1-1"', value: "[2, 0]", state: "new" },
                { key: '"2-1"', value: "[1]" },
                { key: '"1-1"', value: "[0]" },
                { key: '"1"', value: "[1]" },
                { key: '"2"', value: "[2]" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 0]", sub: "O(n · Catalan(n)) · same answer, no repeated work" },
          ],
        },
      ],
    },
  ],
};
