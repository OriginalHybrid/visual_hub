import type { Lesson } from "../../lib/types";

export const lexicographicalNumbers: Lesson = {
  question: 386,
  statement:
    "Given an integer `n`, return all the numbers from `1` to `n` sorted in lexicographical order - the order they appear in a dictionary, comparing their decimal strings character by character.",
  example: {
    input: "n = 13",
    output: "[1,10,11,12,13,2,3,4,5,6,7,8,9]",
    explanation:
      "As strings: '1' < '10' < '11' < '12' < '13' < '2' < ... < '9'. Every number starting with 1 comes before 2.",
  },
  tags: ["Depth-First Search", "Trie", "Sorting"],
  approaches: [
    {
      id: "sort-strings",
      name: "Sort as strings",
      tagline: "Turn every number into text, sort, and keep the integers - one line, obviously correct.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "numbers = [1, 2, ..., n]",
        "sort by str(number)          # lexicographic = dictionary order",
        "return the sorted list",
      ],
      code: `def lexical_order(n):
    numbers = list(range(1, n + 1))
    return sorted(numbers, key=str)`,
      steps: [
        {
          title: "Start with 1..13",
          body:
            "We need every number from 1 to n, but ordered like words in a dictionary - that is what lexicographical means.\n\nBuild the plain list first: `range(1, n + 1)` gives 1, 2, 3, ... 13 in numeric order.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              caption: "numeric order - 13 sits next to 12, not next to 2",
            },
          ],
        },
        {
          title: "The sort key is text, not value",
          body:
            "`key=str` turns each number into its string form before comparing. The list still holds integers - only the comparisons use the text.\n\nFor 1..13 the keys are '1', '2', ... '13'.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "keys (str of each number)",
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13"],
              caption: "comparisons happen character by character",
            },
          ],
        },
        {
          title: "Compare '13' with '2'",
          body:
            "As numbers, `13 < 2` is false. As text it is true: compare the first characters, `'1' < '2'`, so `'13'` comes before `'2'` no matter what follows.\n\nThat single comparison is why the answer starts 1, 10, 11, 12, 13, 2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "string comparison",
              left: "'13'",
              op: "<",
              right: "'2'",
              result: "True",
              verdict: "match",
              verdictText: "'1' < '2' → 13 comes first",
            },
          ],
        },
        {
          title: "A prefix sorts first",
          body:
            "When one string is a prefix of another, the shorter one wins: `'1' < '10' < '100'`. That is why 1 is immediately followed by 10, then 11, 12, 13.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "string comparison",
              left: "'1'",
              op: "<",
              right: "'10'",
              result: "True",
              verdictText: "prefix → shorter string first",
            },
          ],
        },
        {
          title: "The 13 keys, sorted",
          body:
            "Python compares strings character by character, exactly like a dictionary. The sorted keys are '1', '10', '11', '12', '13', '2', ... '9'.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sorted keys",
              values: ["1", "10", "11", "12", "13", "2", "3", "4", "5", "6", "7", "8", "9"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "all five numbers starting with 1 come before 2",
            },
          ],
        },
        {
          title: "Map back to integers",
          body:
            "The key was only for sorting - the elements themselves are still integers, so the result is just the sorted order.\n\nCost: sorting n items with text comparisons → O(n log n) time and O(n) space.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 10, 11, 12, 13, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 10, 11, 12, 13, 2, 3, 4, 5, 6, 7, 8, 9]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-10-ary-tree",
      name: "DFS on the 10-ary tree",
      tagline: "The numbers form an implicit tree; pre-order traversal prints them in lexicographic order.",
      time: "O(n)",
      space: "O(log n) call stack",
      pseudocode: [
        "result = []",
        "dfs(cur):",
        "    if cur > n: return          # prune",
        "    result.append(cur)",
        "    for digit in 0..9:",
        "        dfs(cur * 10 + digit)",
        "for first in 1..9: dfs(first)",
        "return result",
      ],
      code: `def lexical_order(n):
    result = []
    def dfs(cur):
        if cur > n:
            return
        result.append(cur)
        for digit in range(10):
            dfs(cur * 10 + digit)
    for first in range(1, 10):
        dfs(first)
    return result`,
      steps: [
        {
          title: "The implicit 10-ary tree",
          body:
            "Think of every number as a node: `x` has ten possible children `10x + d` for digits 0..9. The numbers 1..9 are the roots; 1's children are 10..19, 10's children are 100..109, and so on.\n\nLexicographical order is exactly **pre-order**: visit a node, then its whole subtree, then the next sibling. That is what `dfs` does.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "roots",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              caption: "each node x has children 10x, 10x+1, ... 10x+9",
            },
            { kind: "vars", items: [{ name: "n", value: "13" }] },
          ],
        },
        {
          title: "dfs(1): append 1",
          body:
            "Start the root loop at 1. `1 ≤ 13`, so append it - the first number in lex order - then loop over its children 10, 11, ... 19.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1],
              states: { 0: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1)", args: "cur = 1", state: "active" }],
            },
          ],
        },
        {
          title: "First child: dfs(10)",
          body:
            "`cur * 10 + 0 = 10 ≤ 13` → append 10. Its own children 100..109 are all greater than 13, so each of those calls returns immediately - the whole subtree of 10 is just the node 10.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 10],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(10)", args: "cur = 10", state: "active" },
                { name: "dfs(1)", args: "after child 10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Prune: dfs(100) > 13",
          body:
            "Inside dfs(10), the first child call is dfs(100). `100 > 13`, so it returns without appending - and the same happens for 101..109.\n\nPruning is the `if cur > n: return` at the top: no node above n is ever visited.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "before appending 100",
              left: "100",
              op: ">",
              right: "13",
              result: "True",
              verdict: "too-big",
              verdictText: "return without appending",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(100)", args: "cur = 100", state: "returning" },
                { name: "dfs(10)", args: "trying 100..109", state: "waiting" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(11), dfs(12), dfs(13)",
          body:
            "Back in dfs(1), the next children are 11, 12, 13. Each is ≤ 13, so each is appended, and each of their child ranges (110..139) is pruned.\n\nThe result is now five numbers long.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 10, 11, 12, 13],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(13)", args: "cur = 13", state: "active" },
                { name: "dfs(1)", args: "children 11..13", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(14): 14 > 13 → prune",
          body:
            "The next child is 14. `14 > 13` → return immediately; 15..19 are pruned the same way.\n\nThis is why the subtrees under 20..90 will collapse too - one comparison per call.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "before appending 14",
              left: "14",
              op: ">",
              right: "13",
              result: "True",
              verdict: "too-big",
              verdictText: "return without appending",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(14)", args: "cur = 14", state: "returning" },
                { name: "dfs(1)", args: "children exhausted", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2): append 2, prune its children",
          body:
            "dfs(1) is finished, so the root loop calls dfs(2): append 2, then try 20..29 - all > 13, all pruned. Same story for 3 through 9.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 10, 11, 12, 13, 2],
              states: { 5: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "cur = 2", state: "active" },
                { name: "root loop", args: "first = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return the result",
          body:
            "Every number 1..13 is appended exactly once, in pre-order of the tree → lexicographic order. Each node tries 10 children, so the work is O(10n) = O(n); the recursion depth is the number of digits of n, O(log n).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 10, 11, 12, 13, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 10, 11, 12, 13, 2, 3, 4, 5, 6, 7, 8, 9]",
              sub: "O(n) time · O(log n) call stack",
            },
          ],
        },
      ],
    },
    {
      id: "iterative-preorder",
      name: "Iterative pre-order",
      tagline: "The same tree walk with one number: descend to the first child, or climb and step to the next sibling.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "result = [], num = 1",
        "repeat n times:",
        "    result.append(num)",
        "    if num * 10 <= n:",
        "        num *= 10               # first child",
        "    else:",
        "        while num % 10 == 9 or num + 1 > n:",
        "            num //= 10          # climb to parent",
        "        num += 1                # next sibling",
        "return result",
      ],
      code: `def lexical_order(n):
    result = []
    num = 1
    for _ in range(n):
        result.append(num)
        if num * 10 <= n:
            num *= 10
        else:
            while num % 10 == 9 or num + 1 > n:
                num //= 10
            num += 1
    return result`,
      steps: [
        {
          title: "Walk the tree with one number",
          body:
            "Pre-order can be produced iteratively. Keep `num`, the next node to visit, and repeat exactly n times:\n\n1. append `num`;\n2. if `num * 10 <= n`, descend to the first child;\n3. otherwise move to the next sibling: climb while the node is a 9 or the sibling would exceed n, then add 1.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "num", value: "1" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Visit 1 · 10 ≤ 13 → descend",
          body:
            "Append 1. Then the child test: `1 * 10 = 10`, and `10 ≤ 13` → descend to 10. This visits 10 before 2, exactly like the DFS.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
            {
              kind: "calc",
              label: "child test",
              left: "10",
              op: "≤",
              right: "13",
              result: "True",
              verdict: "match",
              verdictText: "child exists → num = 10",
            },
            { kind: "vars", items: [{ name: "num", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Visit 10 · 100 > 13 → no child",
          body:
            "Append 10. `10 * 10 = 100 > 13`, so there is no child within range - the else branch runs.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", values: [1, 10], states: { 1: "found" } },
            {
              kind: "calc",
              label: "child test",
              left: "100",
              op: ">",
              right: "13",
              result: "True",
              verdict: "too-big",
              verdictText: "cannot descend",
            },
            { kind: "vars", items: [{ name: "num", value: "10" }] },
          ],
        },
        {
          title: "Sibling: 10 % 10 = 0, 11 ≤ 13 → 11",
          body:
            "The while condition checks two things before climbing: is `num` a 9 (no sibling to the right)? would `num + 1` exceed n?\n\n`10 % 10 = 0` and `10 + 1 = 11 ≤ 13`, so the loop is skipped and `num` simply becomes 11.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "rightmost?",
              left: "10 % 10",
              op: "=",
              right: "9",
              result: "False",
            },
            {
              kind: "calc",
              label: "sibling in range?",
              left: "11",
              op: "≤",
              right: "13",
              result: "True",
            },
            { kind: "vars", items: [{ name: "num", value: "11", state: "new" }] },
          ],
        },
        {
          title: "Visit 11 · next sibling 12",
          body:
            "Append 11; `110 > 13` → no child; `11 % 10 = 1` and `12 ≤ 13` → num = 12.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", values: [1, 10, 11], states: { 2: "found" } },
            {
              kind: "calc",
              label: "child test",
              left: "110",
              op: ">",
              right: "13",
              result: "True",
              verdict: "too-big",
              verdictText: "no child → next sibling",
            },
            { kind: "vars", items: [{ name: "num", value: "12", state: "new" }] },
          ],
        },
        {
          title: "Visit 12 · next sibling 13",
          body:
            "Append 12; `120 > 13`; `12 % 10 = 2` and `13 ≤ 13` → num = 13.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", values: [1, 10, 11, 12], states: { 3: "found" } },
            {
              kind: "calc",
              label: "child test",
              left: "120",
              op: ">",
              right: "13",
              result: "True",
              verdict: "too-big",
              verdictText: "no child → next sibling",
            },
            { kind: "vars", items: [{ name: "num", value: "13", state: "new" }] },
          ],
        },
        {
          title: "Visit 13 · climb back to 2",
          body:
            "Append 13. `130 > 13` → no child. Now the while does real work: `13 % 10 = 3` is not 9, but `13 + 1 = 14 > 13` - there is no sibling 14. Climb: `13 // 10 = 1`. Re-check: `1 % 10 = 1` and `1 + 1 = 2 ≤ 13` → stop. Finally `num = 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "result", values: [1, 10, 11, 12, 13], states: { 4: "found" } },
            {
              kind: "calc",
              label: "sibling test",
              left: "14",
              op: ">",
              right: "13",
              result: "True",
              verdict: "too-big",
              verdictText: "no sibling → climb",
            },
            { kind: "calc", label: "climb", left: "13 // 10", op: "=", right: "1", result: "1" },
            { kind: "calc", label: "stop climbing?", left: "1 + 1", op: "≤", right: "13", result: "True" },
            { kind: "vars", items: [{ name: "num", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Visit 2..9 · then stop",
          body:
            "Append 2; `20 > 13` → no child; sibling 3. Same for every number up to 9 - each has no child ≤ 13, so the walk just moves right. After the 13th append the loop stops, even though `num` would climb back to 1.\n\nEvery iteration is O(1) amortized (the while climbs only a few levels), so the walk is O(n) time with O(1) extra space.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 10, 11, 12, 13, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 10, 11, 12, 13, 2, 3, 4, 5, 6, 7, 8, 9]",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
