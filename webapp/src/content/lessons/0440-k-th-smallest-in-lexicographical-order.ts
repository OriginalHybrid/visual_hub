import type { Lesson } from "../../lib/types";

export const kthSmallestInLexicographicalOrder: Lesson = {
  question: 440,
  statement:
    "Given two integers `n` and `k`, return the k-th smallest number in the range `[1, n]` when the numbers are ordered lexicographically - compared as strings, like words in a dictionary. `k` is 1-indexed.",
  example: {
    input: "n = 13, k = 2",
    output: "10",
    explanation: "Lex order is 1, 10, 11, 12, 13, 2, 3, ... so the 2nd number is 10.",
  },
  tags: ["Trie", "Math"],
  approaches: [
    {
      id: "sort-strings",
      name: "Sort the strings",
      tagline: "Turn every number into text, sort, and take index k-1 - obviously correct, obviously slow.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "words = [str(i) for i in 1..n]",
        "words.sort()",
        "return int(words[k - 1])",
      ],
      code: `def find_kth_number(n, k):
    words = [str(i) for i in range(1, n + 1)]
    words.sort()
    return int(words[k - 1])`,
      steps: [
        {
          title: "Write 1..13 as strings",
          body:
            "Lexicographic order compares numbers as text: `'10'` comes before `'2'` because `'1' < '2'`.\n\nThe most literal solution writes every number as a string first.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13"],
              caption: "13 strings, still in numeric order",
            },
          ],
        },
        {
          title: "Sort the strings",
          body:
            "Python compares strings character by character. Every word starting with `'1'` - `'1'`, `'10'`, `'11'`, `'12'`, `'13'` - now sits before `'2'`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sorted words",
              values: ["1", "10", "11", "12", "13", "2", "3", "4", "5", "6", "7", "8", "9"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "the five numbers sharing prefix '1' are consecutive",
            },
          ],
        },
        {
          title: "Why '13' beats '2'",
          body:
            "Only the first characters are compared: `'1' < '2'`, so `'13'` sorts before `'2'` - the `'3'` of `'13'` is never examined.\n\nThat is exactly dictionary order, and exactly why numeric order is useless here.",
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
              verdictText: "'1' < '2' decides it",
            },
          ],
        },
        {
          title: "words[k-1] = '10' → 10",
          body:
            "`k = 2` is 1-indexed, so the answer is `words[1] = '10'`, converted back to an integer.\n\nSorting n strings costs O(n log n) - fine for small n, impossible for n = 10⁹.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted words",
              values: ["1", "10", "11", "12", "13", "2", "3", "4", "5", "6", "7", "8", "9"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "k-1", index: 1 }],
            },
            { kind: "answer", label: "return", value: "10", sub: "int('10')" },
          ],
        },
      ],
    },
    {
      id: "dfs-lex-order",
      name: "DFS in lex order",
      tagline: "The numbers form a 10-ary prefix tree - walk it pre-order and count k down.",
      time: "O(k)",
      space: "O(log n)",
      pseudocode: [
        "def dfs(cur):",
        "    if cur > n: return None",
        "    k -= 1",
        "    if k == 0: return cur",
        "    for digit in 0..9:",
        "        found = dfs(cur*10 + digit)",
        "        if found is not None: return found",
        "    return None",
        "for first in 1..9:",
        "    found = dfs(first)",
        "    if found is not None: return found",
      ],
      code: `def find_kth_number(n, k):
    def dfs(cur):
        nonlocal k
        if cur > n:
            return None
        k -= 1
        if k == 0:
            return cur
        for digit in range(10):
            found = dfs(cur * 10 + digit)
            if found is not None:
                return found
        return None
    for first in range(1, 10):
        found = dfs(first)
        if found is not None:
            return found`,
      steps: [
        {
          title: "The numbers form a prefix tree",
          body:
            "Every number `x` has children `10x + d`. The roots are 1..9, the children of 1 are 10..19, the children of 10 are 100..109...\n\nLexicographic order is exactly **pre-order**: a node, then its whole subtree, then its next sibling. So walk the tree and decrement `k` on every node.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "roots",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              caption: "each node x has children 10x ... 10x+9",
            },
            { kind: "vars", items: [{ name: "n", value: "13" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "dfs(1): visit 1 → k = 1",
          body:
            "Start at root 1. `1 ≤ 13` so the node counts: `k` drops from 2 to 1. It is not zero yet - descend to the first child, 10.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "lex order so far", values: [1], states: { 0: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1)", args: "cur = 1", state: "active" }],
            },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "Child 10 ≤ 13 → call dfs(10)",
          body:
            "Inside the loop the first child is `1 * 10 + 0 = 10`, and the guard `10 ≤ 13` passes - the call proceeds instead of being pruned.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "child exists?",
              left: "10",
              op: "≤",
              right: "13",
              result: "True",
              verdict: "match",
              verdictText: "enter dfs(10)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(10)", args: "cur = 10", state: "active" },
                { name: "dfs(1)", args: "waiting on child 10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Visit 10 → k = 0 → return",
          body:
            "`10 ≤ 13`, so count it: `k` becomes 0. The check `if k == 0` fires and returns 10 immediately - children 11..19 and roots 2..9 are never visited.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "lex order so far", values: [1, 10], states: { 1: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(10)", args: "returns 10", state: "returning" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "0" }] },
          ],
        },
        {
          title: "Return 10",
          body:
            "The value bubbles up through both calls. This visits k nodes and recurses only log n deep - but k can be 10⁹, so a full walk is still too slow.\n\nNumbers above n are pruned by the `cur > n` guard, which keeps the tree small when k is small.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "10", sub: "2nd in lex order · O(k) time" }],
        },
      ],
    },
    {
      id: "count-prefix-subtrees",
      name: "Count prefix subtrees",
      tagline: "Count how many numbers share a prefix, then skip the whole subtree or descend into it.",
      time: "O(log² n)",
      space: "O(1)",
      pseudocode: [
        "def count_subtree(prefix):",
        "    total = 0",
        "    first = last = prefix",
        "    while first <= n:",
        "        total += min(n, last) - first + 1",
        "        first, last = first*10, last*10 + 9",
        "    return total",
        "cur = 1; k -= 1",
        "while k > 0:",
        "    cnt = count_subtree(cur)",
        "    if cnt <= k:",
        "        k -= cnt; cur += 1",
        "    else:",
        "        cur *= 10; k -= 1",
        "return cur",
      ],
      code: `def find_kth_number(n, k):
    def count_subtree(prefix):
        total = 0
        first, last = prefix, prefix
        while first <= n:
            total += min(n, last) - first + 1
            first, last = first * 10, last * 10 + 9
        return total
    cur = 1
    k -= 1
    while k > 0:
        cnt = count_subtree(cur)
        if cnt <= k:
            k -= cnt
            cur += 1
        else:
            cur *= 10
            k -= 1
    return cur`,
      steps: [
        {
          title: "Count a subtree instead of walking it",
          body:
            "Walking the tree costs O(k). Instead, count how many numbers start with a prefix `p` and decide with one comparison.\n\n`count_subtree(p)` visits the levels `p`, `p0..p9`, `p00..p99`... and adds how many numbers of each level are ≤ n. Start with `cur = 1` and `k -= 1` (the 1-indexed offset).",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "1..13",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "vars", items: [{ name: "cur", value: "1" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: "Level 0: the prefix itself",
          body:
            "For `prefix = 1`: `first = last = 1` and `1 ≤ 13`, so the level contributes `min(13, 1) - 1 + 1 = 1` number - just `1`.\n\nThen move one level down: `first = 10`, `last = 19`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "1..13", values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "last", value: "1" },
                { name: "total", value: "+1 = 1" },
              ],
            },
          ],
        },
        {
          title: "Level 1: 10..19 clamped to 13",
          body:
            "Now `first = 10` and `last = 19`. Only numbers ≤ 13 count, so the level really holds `13 - 10 + 1 = 4` numbers: 10, 11, 12, 13.\n\nTotal so far: 1 + 4 = 5 - the subtree of 1 holds exactly 1, 10, 11, 12, 13.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "1..13",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "found", 9: "compare", 10: "compare", 11: "compare", 12: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "10" },
                { name: "last", value: "19" },
                { name: "min(n, last)", value: "13" },
              ],
            },
            { kind: "calc", label: "count this level", left: "13 − 10", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "1 + 4 = 5", state: "found" }] },
          ],
        },
        {
          title: "Level 2: first = 100 > 13 → stop",
          body:
            "After the level-1 count, `first = 100`, already greater than n - the while loop ends. The subtree of 1 holds exactly 5 numbers.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "1..13",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "found", 9: "found", 10: "found", 11: "found", 12: "found" },
            },
            {
              kind: "calc",
              label: "next level exists?",
              left: "100",
              op: ">",
              right: "13",
              result: "True",
              verdict: "too-big",
              verdictText: "no level-2 numbers ≤ 13",
            },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
          ],
        },
        {
          title: "Compare: cnt = 5 vs k = 1",
          body:
            "Now the only decision: if `cnt <= k`, the whole subtree can be skipped. Here `5 ≤ 1` is false - the target is **inside** subtree 1, so we must descend.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "skip the subtree?",
              left: "5",
              op: "≤",
              right: "1",
              result: "False",
              verdictText: "5 > 1 → target is inside → descend",
            },
            { kind: "vars", items: [{ name: "cnt", value: "5" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: "Descend: cur = 10, k = 0",
          body:
            "The else branch descends to the first child, `cur = 10`, and removes the node `10` itself from the count: `k -= 1` → 0.\n\nThe while loop ends because `k == 0`.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "1..13",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 9: "active" },
              pointers: [{ name: "cur", index: 9 }],
            },
            { kind: "vars", items: [{ name: "cur", value: "10", state: "active" }, { name: "k", value: "0" }] },
          ],
        },
        {
          title: "Return cur = 10",
          body:
            "`k` reached 0, so `cur` is the k-th number: `10`.\n\nIf `k` had been 6 (so `k - 1 = 5`): `5 ≤ 5` would be true, the subtree of 1 would be skipped (`k = 0`, `cur = 2`) and the answer would be 2 - five numbers jumped with one comparison.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "10", sub: "2nd in lex order · O(log² n) time" }],
        },
      ],
    },
  ],
};
