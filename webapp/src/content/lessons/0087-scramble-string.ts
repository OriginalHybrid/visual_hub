import type { Lesson } from "../../lib/types";

export const scrambleString: Lesson = {
  question: 87,
  statement:
    "Given two strings `s1` and `s2` of the same length, return `true` if `s2` is a scramble of `s1`. A scramble is built recursively: split a string into two non-empty parts, optionally swap them, and scramble each part the same way.",
  example: {
    input: 's1 = "great", s2 = "rgeat"',
    output: "true",
    explanation: 'Split "great" into "gr" + "eat", scramble "gr" into "rg" by swapping "g" and "r", keep "eat" → "rgeat".',
  },
  tags: ["String", "Dynamic Programming", "Recursion"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "At every length, try every split in both the straight and the swapped order - no memory.",
      time: "Exponential",
      space: "O(n²)",
      pseudocode: [
        "def solve(a, b):",
        "    if a == b: return True",
        "    if sorted(a) != sorted(b): return False",
        "    for k in 1..len(a)-1:",
        "        if solve(a[:k], b[:k]) and solve(a[k:], b[k:]):",
        "            return True",
        "        if solve(a[:k], b[-k:]) and solve(a[k:], b[:-k]):",
        "            return True",
        "    return False",
        "return solve(s1, s2)",
      ],
      code: `def is_scramble(s1, s2):
    def solve(a, b):
        if a == b:
            return True
        if sorted(a) != sorted(b):
            return False
        for k in range(1, len(a)):
            if solve(a[:k], b[:k]) and solve(a[k:], b[k:]):
                return True
            if solve(a[:k], b[-k:]) and solve(a[k:], b[:-k]):
                return True
        return False
    return solve(s1, s2)`,
      steps: [
        {
          title: "Root call: solve('great', 'rgeat')",
          body:
            "A scramble only ever rearranges characters, so the recursion will guard itself with a character-count check. First, though, comes the cheap shortcut.\n\nAt the root, `a = 'great'` and `b = 'rgeat'` are different strings - `a == b` is False and does not fire.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["g", "r", "e", "a", "t"],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["r", "g", "e", "a", "t"],
            },
            { kind: "calc", left: "great", op: "==", right: "rgeat", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve('great', 'rgeat')", args: "len 5", state: "active" }],
            },
          ],
        },
        {
          title: "Same letters? sorted == sorted",
          body:
            "Sorting both strings gives `'aegrt'` twice. Equal multisets of characters are a **necessary** condition - a scramble can never invent a letter.\n\nThis check is what keeps the recursion from exploding on hopeless pairs.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted(s1)",
              chars: true,
              values: ["a", "e", "g", "r", "t"],
            },
            {
              kind: "array",
              label: "sorted(s2)",
              chars: true,
              values: ["a", "e", "g", "r", "t"],
            },
            { kind: "calc", left: "sorted('great')", op: "==", right: "sorted('rgeat')", result: "True", verdict: "match", verdictText: "same letters - keep going" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve('great', 'rgeat')", args: "letters match", state: "active" }],
            },
          ],
        },
        {
          title: "k = 1 · straight split",
          body:
            "Try the first split: `a[:1] = 'g'` against `b[:1] = 'r'`, and the remainders against each other.\n\n`'g'` and `'r'` are different letters, so the very first sub-call returns False - Python's `and` short-circuits and the second call is never made.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "a = great",
              chars: true,
              values: ["g", "r", "e", "a", "t"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "b = rgeat",
              chars: true,
              values: ["r", "g", "e", "a", "t"],
              states: { 0: "compare" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "solve('g', 'r')", op: "and", right: "solve('reat', 'geat')", result: "False", verdictText: "'g' vs 'r' fails first" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('g', 'r')", args: "pruned: different letters", state: "returning" },
                { name: "solve('great', 'rgeat')", args: "k = 1 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "k = 1 · swapped split",
          body:
            "The second chance at k = 1 is the swapped order: `a[:1]` with the **end** of `b`, and `a[1:]` with the **start** of `b`.\n\nNow `'g'` faces `'t'` - again different letters, so this branch dies immediately too.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "a = great",
              chars: true,
              values: ["g", "r", "e", "a", "t"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "b = rgeat",
              chars: true,
              values: ["r", "g", "e", "a", "t"],
              states: { 4: "compare" },
              window: { from: 4, to: 4 },
            },
            { kind: "calc", left: "solve('g', 't')", op: "and", right: "solve('reat', 'gea')", result: "False", verdictText: "'g' vs 't' fails first" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('g', 't')", args: "pruned: different letters", state: "returning" },
                { name: "solve('great', 'rgeat')", args: "k = 1 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "k = 2 · split into halves",
          body:
            "Next split: after two characters. The straight order pairs `'gr'` with `'rg'` and `'eat'` with `'eat'`.\n\nBoth windows are highlighted - left halves first, right halves second.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a = great",
              chars: true,
              values: ["g", "r", "e", "a", "t"],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "b = rgeat (straight)",
              chars: true,
              values: ["r", "g", "e", "a", "t"],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "left pair", value: "'gr' vs 'rg'" },
                { name: "right pair", value: "'eat' vs 'eat'" },
              ],
            },
          ],
        },
        {
          title: "Left pair: solve('gr', 'rg')",
          body:
            "Inside the left pair, k = 1 tries the straight split: `'g'` vs `'r'` again.\n\nThat is the **exact same call** the root made a moment ago - and plain recursion has no memory, so it is computed from scratch.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "a = gr",
              chars: true,
              values: ["g", "r"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "b = rg",
              chars: true,
              values: ["r", "g"],
              states: { 0: "compare" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "solve('g', 'r')", op: "and", right: "solve('r', 'g')", result: "False", verdictText: "recomputed, same failure" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('gr', 'rg')", args: "k = 1 · straight", state: "active" },
                { name: "solve('great', 'rgeat')", args: "waiting on k = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Swap inside: 'g'|'g' and 'r'|'r'",
          body:
            "The swapped order inside `gr` vs `rg` gives `'g'` vs `'g'` and `'r'` vs `'r'` - both are immediately equal, the base case.\n\nSo `solve('gr', 'rg')` returns True and the stack unwinds one level.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "solve('g', 'g')", op: "and", right: "solve('r', 'r')", result: "True", verdict: "match", verdictText: "both base cases" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('r', 'r')", args: "a == b → True", state: "returning" },
                { name: "solve('g', 'g')", args: "a == b → True", state: "done" },
                { name: "solve('gr', 'rg')", args: "both true → True", state: "returning" },
                { name: "solve('great', 'rgeat')", args: "waiting on k = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right pair: solve('eat', 'eat')",
          body:
            "Back in the root, the second half of the `and`: `'eat'` vs `'eat'`.\n\nEqual strings hit the base case at the top of the function - no split is even attempted.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "a = eat",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "b = eat",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "'eat'", op: "==", right: "'eat'", result: "True", verdict: "match", verdictText: "base case → True" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('eat', 'eat')", args: "a == b → True", state: "returning" },
                { name: "solve('great', 'rgeat')", args: "waiting on k = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Both halves true → return True",
          body:
            "`solve('gr', 'rg')` and `solve('eat', 'eat')` are both True, so the k = 2 straight split succeeds and the root returns True.\n\nCorrect - but note that `solve('g', 'r')` ran twice. Every extra length doubles the repeated work; the next approach fixes that.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve('great', 'rgeat')", args: "k = 2 · returns True", state: "done" }],
            },
            { kind: "answer", label: "return", value: "True", sub: "great → rgeat is a scramble" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "The same recursion, but every solved (a, b) pair is cached - repeated subproblems return instantly.",
      time: "O(n⁴)",
      space: "O(n³)",
      pseudocode: [
        "memo = {}",
        "def solve(a, b):",
        "    if a == b: return True",
        "    if (a, b) in memo: return memo[(a, b)]",
        "    if sorted(a) != sorted(b):",
        "        memo[(a, b)] = False",
        "        return False",
        "    for k in 1..len(a)-1:",
        "        if solve(a[:k], b[:k]) and solve(a[k:], b[k:]):",
        "            memo[(a, b)] = True",
        "            return True",
        "        if solve(a[:k], b[-k:]) and solve(a[k:], b[:-k]):",
        "            memo[(a, b)] = True",
        "            return True",
        "    memo[(a, b)] = False",
        "    return False",
        "return solve(s1, s2)",
      ],
      code: `def is_scramble(s1, s2):
    memo = {}
    def solve(a, b):
        if a == b:
            return True
        if (a, b) in memo:
            return memo[(a, b)]
        if sorted(a) != sorted(b):
            memo[(a, b)] = False
            return False
        for k in range(1, len(a)):
            if solve(a[:k], b[:k]) and solve(a[k:], b[k:]):
                memo[(a, b)] = True
                return True
            if solve(a[:k], b[-k:]) and solve(a[k:], b[:-k]):
                memo[(a, b)] = True
                return True
        memo[(a, b)] = False
        return False
    return solve(s1, s2)`,
      steps: [
        {
          title: "A notebook for subproblems",
          body:
            "The plain recursion solved `('g', 'r')` twice already. A dictionary keyed by the pair `(a, b)` fixes that: look it up before doing any work, store the answer right after.\n\n`memo` starts empty and `solve('great', 'rgeat')` is called.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["g", "r", "e", "a", "t"],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["r", "g", "e", "a", "t"],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no entries yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve('great', 'rgeat')", args: "len 5", state: "active" }],
            },
          ],
        },
        {
          title: "solve('g', 'r') · prune and cache",
          body:
            "The letter-count check fails (`'g'` and `'r'` share nothing), but this time the False is **written into the memo** before returning.\n\nThat one stored fact is what turns the next identical call into a free lookup.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "sorted('g')", op: "!=", right: "sorted('r')", result: "True", verdictText: "prune this branch" },
            { kind: "hash", label: "memo", entries: [{ key: "('g', 'r')", value: "False", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('g', 'r')", args: "returns False", state: "returning" },
                { name: "solve('great', 'rgeat')", args: "k = 1 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "solve('g', 't') · another cached False",
          body:
            "The swapped branch at k = 1 asks for `'g'` vs `'t'` - also impossible. It is pruned and stored the same way.\n\nThe memo now holds two facts about one-character pairs.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "sorted('g')", op: "!=", right: "sorted('t')", result: "True", verdictText: "prune this branch" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "('g', 'r')", value: "False" },
                { key: "('g', 't')", value: "False", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('g', 't')", args: "returns False", state: "returning" },
                { name: "solve('great', 'rgeat')", args: "k = 1 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "k = 2 · solve('g', 'r') again → hit",
          body:
            "Inside `solve('gr', 'rg')`, k = 1 asks for `('g', 'r')` - the pair cached two steps ago.\n\nThe lookup finds False and returns immediately: no sorting, no splitting, no recursion.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "('g', 'r')", value: "False", state: "found" },
                { key: "('g', 't')", value: "False" },
              ],
            },
            { kind: "calc", left: "memo[('g', 'r')]", op: "=", right: "False", result: "False", verdict: "match", verdictText: "cache hit - return instantly" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('gr', 'rg')", args: "k = 1 · straight", state: "active" },
                { name: "solve('great', 'rgeat')", args: "waiting on k = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Store the solved ('gr', 'rg')",
          body:
            "The swapped split `'g'|'g'` and `'r'|'r'` succeeds, so `solve('gr', 'rg')` is True - and the whole answer for that pair is stored.\n\nThe matrix is the length-2 slice of the memo: rows are 2-letter pieces of `s1`, columns of `s2`, and only the solved pair is marked.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "solve('g', 'g')", op: "and", right: "solve('r', 'r')", result: "True", verdict: "match", verdictText: "both base cases" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "('g', 'r')", value: "False" },
                { key: "('g', 't')", value: "False" },
                { key: "('gr', 'rg')", value: "True", state: "new" },
              ],
            },
            {
              kind: "matrix",
              label: "memo · length 2",
              rows: [
                ["i \\ j", "rg", "ge", "ea", "at"],
                ["gr", "T", "·", "·", "·"],
                ["re", "·", "·", "·", "·"],
                ["ea", "·", "·", "·", "·"],
                ["at", "·", "·", "·", "·"],
              ],
              states: { "1,1": "found" },
              caption: "base cases return before storing - only ('gr', 'rg') is in the memo",
            },
          ],
        },
        {
          title: "Right half: solve('eat', 'eat')",
          body:
            "Back at the root, the second half is `'eat'` vs `'eat'` - equal strings hit the `a == b` base case and return True without touching the memo.\n\nBoth halves of the k = 2 straight split are now True.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "'eat'", op: "==", right: "'eat'", result: "True", verdict: "match", verdictText: "base case → True" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('eat', 'eat')", args: "a == b → True", state: "returning" },
                { name: "solve('great', 'rgeat')", args: "waiting on k = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root cached → return True",
          body:
            "The root's split succeeds, so the result is stored under `('great', 'rgeat')` and returned.\n\nAt most O(n³) distinct substring pairs exist and each costs O(n) splits - O(n⁴) time, with the memo doing the heavy lifting.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "('g', 'r')", value: "False" },
                { key: "('g', 't')", value: "False" },
                { key: "('gr', 'rg')", value: "True" },
                { key: "('great', 'rgeat')", value: "True", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n⁴) time · O(n³) space" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill dp[length][i][j] for growing lengths: every split is just a lookup of two smaller solved cells.",
      time: "O(n⁴)",
      space: "O(n³)",
      pseudocode: [
        "n = len(s1)",
        "dp = 3-D table of False, (n+1) × n × n",
        "for i in 0..n-1:",
        "    for j in 0..n-1:",
        "        dp[1][i][j] = s1[i] == s2[j]",
        "for length in 2..n:",
        "    for i in 0..n-length:",
        "        for j in 0..n-length:",
        "            for k in 1..length-1:",
        "                if dp[k][i][j] and dp[length-k][i+k][j+k]:",
        "                    dp[length][i][j] = True; break",
        "                if dp[k][i][j+length-k] and dp[length-k][i+k][j]:",
        "                    dp[length][i][j] = True; break",
        "return dp[n][0][0]",
      ],
      code: `def is_scramble(s1, s2):
    n = len(s1)
    dp = [[[False] * n for _ in range(n)] for _ in range(n + 1)]
    for i in range(n):
        for j in range(n):
            dp[1][i][j] = s1[i] == s2[j]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            for j in range(n - length + 1):
                for k in range(1, length):
                    if (dp[k][i][j] and dp[length - k][i + k][j + k]
                            or dp[k][i][j + length - k] and dp[length - k][i + k][j]):
                        dp[length][i][j] = True
                        break
    return dp[n][0][0]`,
      steps: [
        {
          title: "A table indexed by length",
          body:
            "`dp[length][i][j]` answers one yes/no question: is `s2[j:j+length]` a scramble of `s1[i:i+length]`?\n\nLength 1 is the base layer, and every longer layer is built only from shorter ones - no recursion needed, just loops in increasing length. Here is the empty length-1 slice: rows are starts in `s1`, columns starts in `s2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp[1][i][j]",
              rows: [
                ["i \\ j", "r", "g", "e", "a", "t"],
                ["g", "·", "·", "·", "·", "·"],
                ["r", "·", "·", "·", "·", "·"],
                ["e", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·"],
                ["t", "·", "·", "·", "·", "·"],
              ],
              caption: "s1 = great (rows) · s2 = rgeat (columns)",
            },
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["g", "r", "e", "a", "t"],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["r", "g", "e", "a", "t"],
            },
          ],
        },
        {
          title: "Length 1: equal characters",
          body:
            "A one-character string is a scramble of another only if the characters match: `dp[1][i][j] = s1[i] == s2[j]`.\n\nRow `g` has a single True - column `g`. The same happens for `r`, `e`, `a` and `t`: exactly one match each.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp[1][i][j]",
              rows: [
                ["i \\ j", "r", "g", "e", "a", "t"],
                ["g", "F", "T", "F", "F", "F"],
                ["r", "T", "F", "F", "F", "F"],
                ["e", "F", "F", "T", "F", "F"],
                ["a", "F", "F", "F", "T", "F"],
                ["t", "F", "F", "F", "F", "T"],
              ],
              states: { "1,2": "found", "2,1": "found", "3,3": "found", "4,4": "found", "5,5": "found" },
              caption: "exactly one match per row - each character appears once in s2",
            },
            { kind: "calc", left: "'g'", op: "==", right: "'g'", result: "True", verdict: "match", verdictText: "dp[1][0][1] = True" },
          ],
        },
        {
          title: "Length 2 · cell (0, 0): 'gr' vs 'rg'",
          body:
            "For length 2 there is one split, k = 1. Straight: `dp[1][0][0]` (g vs r) and `dp[1][1][1]` (r vs g) - both False. Swapped: `dp[1][0][1]` (g vs g) and `dp[1][1][0]` (r vs r) - both True.\n\nOne working split is enough: `dp[2][0][0] = True`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp[2][i][j]",
              rows: [
                ["i \\ j", "rg", "ge", "ea", "at"],
                ["gr", "T", "·", "·", "·"],
                ["re", "·", "·", "·", "·"],
                ["ea", "·", "·", "·", "·"],
                ["at", "·", "·", "·", "·"],
              ],
              states: { "1,1": "found" },
              caption: "cell (0, 0) solved",
            },
            { kind: "calc", label: "straight k = 1", left: "dp[1][0][0]", op: "and", right: "dp[1][1][1]", result: "False" },
            { kind: "calc", label: "swapped k = 1", left: "dp[1][0][1]", op: "and", right: "dp[1][1][0]", result: "True", verdict: "match", verdictText: "swap the halves → True" },
          ],
        },
        {
          title: "Length 3 · cell (2, 2): 'eat' vs 'eat'",
          body:
            "Identical substrings are trivially scrambles. With k = 1: `dp[1][2][2]` is `e == e` and `dp[2][3][3]` is `'at'` vs `'at'` - both True.\n\nSo `dp[3][2][2] = True`. This cell is exactly the right half of the final split.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp[3][i][j]",
              rows: [
                ["i \\ j", "rge", "gea", "eat"],
                ["gre", "·", "·", "·"],
                ["rea", "·", "·", "·"],
                ["eat", "·", "·", "T"],
              ],
              states: { "3,3": "found" },
              caption: "cell (2, 2) solved",
            },
            { kind: "calc", label: "k = 1", left: "dp[1][2][2]", op: "and", right: "dp[2][3][3]", result: "True", verdict: "match", verdictText: "'e'=='e' and 'at'=='at'" },
          ],
        },
        {
          title: "Length 4 · cell (1, 1): 'reat' vs 'geat'",
          body:
            "Now a cell that fails. `'reat'` and `'geat'` have the same letters, but no split works: every k pairs a True with a False.\n\nAt k = 3 the closest miss is `dp[3][1][1]` (`'rea'` vs `'gea'`) = False combined with `dp[1][4][4]` (`'t'` vs `'t'`) = True. The cell stays False.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp[4][i][j]",
              rows: [
                ["i \\ j", "rgea", "geat"],
                ["grea", "T", "·"],
                ["reat", "·", "F"],
              ],
              states: { "2,2": "compare", "1,1": "found" },
              caption: "cell (1, 1) checked every k - none worked",
            },
            { kind: "calc", label: "closest miss, k = 3", left: "dp[3][1][1]", op: "and", right: "dp[1][4][4]", result: "False", verdictText: "False and True = False" },
          ],
        },
        {
          title: "Length 5 · dp[5][0][0] = True",
          body:
            "The last layer has a single cell: `'great'` vs `'rgeat'`. At k = 2 the straight split reads two already-solved cells: `dp[2][0][0]` (`'gr'` vs `'rg'`) and `dp[3][2][2]` (`'eat'` vs `'eat'`) - both True.\n\nThe table is complete: O(n³) states × O(n) splits = O(n⁴) time, and the answer is the only cell of the last layer.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp[5][i][j]",
              rows: [
                ["i \\ j", "rgeat"],
                ["great", "T"],
              ],
              states: { "1,1": "found" },
              caption: "the answer cell",
            },
            { kind: "calc", label: "k = 2 · straight", left: "dp[2][0][0]", op: "and", right: "dp[3][2][2]", result: "True", verdict: "match", verdictText: "both halves solved" },
            { kind: "answer", label: "return", value: "True", sub: "O(n⁴) time · O(n³) space" },
          ],
        },
      ],
    },
  ],
};
