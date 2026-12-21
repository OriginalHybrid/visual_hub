import type { Lesson } from "../../lib/types";

export const interleavingString: Lesson = {
  question: 97,
  statement:
    "Given strings `s1`, `s2` and `s3`, return `true` if `s3` is formed by interleaving `s1` and `s2`. An interleaving keeps the relative order of the characters inside each source string, but the two sources may be mixed arbitrarily.",
  example: {
    input: 's1 = "aabcc", s2 = "dbbca", s3 = "aadbbcbcac"',
    output: "true",
    explanation: 's1 supplies s3 positions 0, 1, 6, 7, 9 ("aabcc" in order) and s2 supplies positions 2, 3, 4, 5, 8 ("dbbca" in order).',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "At every position try s1's next character, then s2's, and backtrack when a branch dies.",
      time: "O(2^(m+n))",
      space: "O(m + n)",
      pseudocode: [
        "def dfs(i, j):",
        "    k = i + j",
        "    if k == len(s3): return True",
        "    if i < len(s1) and s1[i] == s3[k]:",
        "        if dfs(i + 1, j): return True",
        "    if j < len(s2) and s2[j] == s3[k]:",
        "        if dfs(i, j + 1): return True",
        "    return False",
        "return len(s1) + len(s2) == len(s3) and dfs(0, 0)",
      ],
      code: `def is_interleave(s1, s2, s3):
    if len(s1) + len(s2) != len(s3):
        return False
    def dfs(i, j):
        k = i + j
        if k == len(s3):
            return True
        if i < len(s1) and s1[i] == s3[k]:
            if dfs(i + 1, j):
                return True
        if j < len(s2) and s2[j] == s3[k]:
            if dfs(i, j + 1):
                return True
        return False
    return dfs(0, 0)`,
      steps: [
        {
          title: "k = 0: s1[0] = 'a' matches",
          body:
            "`i` and `j` count how many characters of `s1` and `s2` are already used, so `k = i + j` is the next position of `s3` to fill. All three start at 0 and `s3[0] = 'a'`.\n\nThe first candidate is `s1`: `s1[0] = 'a'` equals `s3[0]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["d", "b", "b", "c", "a"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "array",
              label: "s3",
              chars: true,
              values: ["a", "a", "d", "b", "b", "c", "b", "c", "a", "c"],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "calc", label: "s1 candidate", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "s1[0] can fill s3[0]" },
          ],
        },
        {
          title: "s2[0] = 'd' does not match",
          body:
            "The same `s3[0] = 'a'` is compared with `s2[0] = 'd'` - not equal. So at `(0, 0)` only one branch is open: take from `s1`.\n\nWhen both sources match, the code tries `s1` first and only falls back to `s2` if that whole subtree fails.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["d", "b", "b", "c", "a"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "array",
              label: "s3",
              chars: true,
              values: ["a", "a", "d", "b", "b", "c", "b", "c", "a", "c"],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "calc", label: "s2 candidate", left: "'d'", op: "==", right: "'a'", result: "False" },
          ],
        },
        {
          title: "Take s1's 'a' → compare k = 1",
          body:
            "Follow the match: `i` becomes 1 and `k` becomes 1. Now `s3[1] = 'a'` must be filled, and `s1[1] = 'a'` matches again (`s2[0] = 'd'` still does not).\n\nEach decision adds one call frame - the stack is the path we are currently exploring.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["d", "b", "b", "c", "a"],
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "array",
              label: "s3",
              chars: true,
              values: ["a", "a", "d", "b", "b", "c", "b", "c", "a", "c"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "k", index: 1 }],
            },
            { kind: "calc", label: "next character", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0)", args: "k = 1", state: "active" },
                { name: "dfs(0, 0)", args: "waiting on s1 branch", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At (2, 0): 'b' ≠ 'd' → use s2",
          body:
            "After taking the second `'a'`, `i = 2` and `s3[2] = 'd'`. Compare both candidates before choosing: `s1[2] = 'b'` fails, but `s2[0] = 'd'` matches.\n\nSo the next character must come from `s2`: `j` becomes 1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["d", "b", "b", "c", "a"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "array",
              label: "s3",
              chars: true,
              values: ["a", "a", "d", "b", "b", "c", "b", "c", "a", "c"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "k", index: 2 }],
            },
            { kind: "calc", label: "s1 candidate", left: "'b'", op: "==", right: "'d'", result: "False" },
            { kind: "calc", label: "s2 candidate", left: "'d'", op: "==", right: "'d'", result: "True", verdict: "match" },
          ],
        },
        {
          title: "At (2, 1) both 'b's match → fork",
          body:
            "Now `k = 3` and `s3[3] = 'b'`. This time `s1[2] = 'b'` **and** `s2[1] = 'b'` both match, so the search truly branches: the `s1` branch `dfs(3, 1)` is explored first.\n\nIf that entire subtree fails, the code comes back here and tries `dfs(2, 2)`.",
          pseudoLine: 4,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Where the exponential cost comes from",
            text: "Every fork doubles the work, and the same (i, j) is reached by many different paths. Memoizing (i, j) is the next approach.",
          },
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["d", "b", "b", "c", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "array",
              label: "s3",
              chars: true,
              values: ["a", "a", "d", "b", "b", "c", "b", "c", "a", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "k", index: 3 }],
            },
            { kind: "calc", label: "s1 candidate", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match" },
            { kind: "calc", label: "s2 candidate", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match" },
          ],
        },
        {
          title: "The first branch descends and dies",
          body:
            "Following the `s1` branch: (3, 1) uses `s2[1]`, (3, 2) uses `s1[3]`, (4, 2) uses `s2[2]`, (4, 3) uses `s1[4]` - every move forced by a single match.\n\nAt `(5, 3)`, `k = 8` and `s3[8] = 'a'`. But `s1` is exhausted and `s2[3] = 'c'` does not match, so the call returns False and the search backtracks.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["d", "b", "b", "c", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "array",
              label: "s3",
              chars: true,
              values: ["a", "a", "d", "b", "b", "c", "b", "c", "a", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "active" },
              pointers: [{ name: "k", index: 8 }],
            },
            { kind: "calc", label: "last chance at (5, 3)", left: "'c'", op: "==", right: "'a'", result: "False" },
            {
              kind: "frames",
              label: "call stack (top)",
              frames: [
                { name: "dfs(5, 3)", args: "no source can fill s3[8] → False", state: "returning" },
                { name: "dfs(4, 3)", args: "waiting", state: "waiting" },
                { name: "dfs(4, 2)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: (4, 3) tries s2's 'c'",
          body:
            "The failed call returns to `(4, 3)`, which still has an untried option: `s2[3] = 'c'` against `s3[7] = 'c'` - a match. So `j` advances to 4, `k` to 8, and the search continues at `(4, 4)`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["d", "b", "b", "c", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "array",
              label: "s3",
              chars: true,
              values: ["a", "a", "d", "b", "b", "c", "b", "c", "a", "c"],
              states: { 7: "active", 8: "compare" },
              pointers: [{ name: "k", index: 7 }],
            },
            { kind: "calc", label: "retry at (4, 3)", left: "'c'", op: "==", right: "'c'", result: "True", verdict: "match", verdictText: "take from s2 this time" },
            {
              kind: "frames",
              label: "call stack (top)",
              frames: [
                { name: "dfs(4, 4)", args: "k = 8", state: "active" },
                { name: "dfs(4, 3)", args: "second branch open", state: "waiting" },
                { name: "dfs(4, 2)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: k = 10 → True",
          body:
            "At `(4, 4)`, `s3[8] = 'a'`: `s1[4] = 'c'` fails but `s2[4] = 'a'` matches, so the call moves to `(4, 5)`. There `k = 9` and `s3[9] = 'c'` matches `s1[4] = 'c'` → `dfs(5, 5)`.\n\nNow `k = 5 + 5 = 10 = len(s3)`: every character of `s3` has been consumed - the base case returns True, and that True travels all the way up. Answer: `true`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["d", "b", "b", "c", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "s3",
              chars: true,
              values: ["a", "a", "d", "b", "b", "c", "b", "c", "a", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
              pointers: [{ name: "k", index: 9 }],
            },
            {
              kind: "frames",
              label: "call stack (top)",
              frames: [{ name: "dfs(5, 5)", args: "k == len(s3) → True", state: "returning" }],
            },
            { kind: "calc", label: "base case", left: "10", op: "==", right: "10", result: "True", verdict: "match", verdictText: "k == len(s3)" },
            { kind: "answer", label: "return", value: "true", sub: "all of s3 consumed" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "Same search, but every (i, j) pair is solved once and cached in a dictionary.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "memo = {}",
        "def dfs(i, j):",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    k = i + j",
        "    if k == len(s3): return True",
        "    if i < len(s1) and s1[i] == s3[k] and dfs(i + 1, j):",
        "        return True",
        "    if j < len(s2) and s2[j] == s3[k] and dfs(i, j + 1):",
        "        return True",
        "    memo[(i, j)] = False",
        "    return False",
        "return dfs(0, 0)",
      ],
      code: `def is_interleave(s1, s2, s3):
    if len(s1) + len(s2) != len(s3):
        return False
    memo = {}
    def dfs(i, j):
        if (i, j) in memo:
            return memo[(i, j)]
        k = i + j
        if k == len(s3):
            return True
        if i < len(s1) and s1[i] == s3[k] and dfs(i + 1, j):
            return True
        if j < len(s2) and s2[j] == s3[k] and dfs(i, j + 1):
            return True
        memo[(i, j)] = False
        return False
    return dfs(0, 0)`,
      steps: [
        {
          title: "Trace a case that repeats states",
          body:
            "The first official example succeeds on its first path, so it never revisits anything. The second official example - `s1 = \"aabcc\"`, `s2 = \"dbbca\"`, `s3 = \"aadbbbaccc\"` - fails, and a failing search does revisit states.\n\nAdd `memo`, keyed by `(i, j)`: the position pair alone decides the rest of the problem. It starts empty.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s3",
              chars: true,
              values: ["a", "a", "d", "b", "b", "b", "a", "c", "c", "c"],
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no states solved yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0)", args: "i = 0 · j = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Fork at (2, 1)",
          body:
            "The first moves are forced: `s3[0..1] = \"aa\"` comes from `s1`, then `s3[2] = 'd'` comes from `s2` - so the search sits at `(2, 1)` with `k = 3`.\n\nThere `s3[3] = 'b'` matches `s1[2] = 'b'`, so the `s1` branch goes first: `dfs(3, 1)`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["d", "b", "b", "c", "a"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match" },
            {
              kind: "frames",
              label: "call stack (top)",
              frames: [
                { name: "dfs(2, 1)", args: "first try s1", state: "active" },
                { name: "dfs(2, 0)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(3, 3) has no move → store False",
          body:
            "The branch descends: (3, 1) uses `s2[1]`, (3, 2) uses `s2[2]`, and at `(3, 3)` the position `k = 6` needs `s3[6] = 'a'`. But `s1[3] = 'c'` and `s2[3] = 'c'` both fail.\n\nThis state is solved forever: `memo[(3, 3)] = False`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["d", "b", "b", "c", "a"],
              states: { 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "array",
              label: "s3",
              chars: true,
              values: ["a", "a", "d", "b", "b", "b", "a", "c", "c", "c"],
              states: { 6: "active" },
              pointers: [{ name: "k", index: 6 }],
            },
            { kind: "calc", label: "s1 candidate", left: "'c'", op: "==", right: "'a'", result: "False" },
            { kind: "calc", label: "s2 candidate", left: "'c'", op: "==", right: "'a'", result: "False" },
            { kind: "hash", label: "memo", entries: [{ key: "(3, 3)", value: "False", state: "new" }] },
          ],
        },
        {
          title: "(3, 2) and (3, 1) fail too",
          body:
            "Both callers had only one move each - the one that just failed - so they also return False, and each result is stored: `memo[(3, 2)] = False`, `memo[(3, 1)] = False`.\n\nWithout the memo, the next branch would replay this entire descent.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3, 3)", value: "False", state: "muted" },
                { key: "(3, 2)", value: "False", state: "new" },
                { key: "(3, 1)", value: "False", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack (top)",
              frames: [
                { name: "dfs(3, 1)", args: "returning False", state: "returning" },
                { name: "dfs(2, 1)", args: "s1 branch is done", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at (2, 1): try s2's 'b'",
          body:
            "The `s1` branch is exhausted, so `(2, 1)` finally tries the other option: `s2[1] = 'b'` against `s3[3] = 'b'` - a match. Move to `(2, 2)`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["d", "b", "b", "c", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "take from s2" },
            {
              kind: "frames",
              label: "call stack (top)",
              frames: [
                { name: "dfs(2, 2)", args: "second branch", state: "active" },
                { name: "dfs(2, 1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(2, 2): ask (3, 2) → memo hit",
          body:
            "At `(2, 2)`, `k = 4` and `s3[4] = 'b'`. The `s1` candidate is `s1[2] = 'b'` - a match - so the code would recurse into `(3, 2)`.\n\nBut `(3, 2)` is already in `memo` with value False: one dictionary lookup returns instantly instead of re-running the descent.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["d", "b", "b", "c", "a"],
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3, 3)", value: "False", state: "muted" },
                { key: "(3, 2)", value: "False", state: "found" },
                { key: "(3, 1)", value: "False", state: "muted" },
              ],
            },
            { kind: "calc", label: "cache hit", left: "dfs(3, 2)", op: "=", right: "memo[(3, 2)]", result: "False", verdict: "too-big", verdictText: "skip the whole subtree" },
          ],
        },
        {
          title: "Then (2, 3) hits (3, 3)",
          body:
            "The `s2` branch from `(2, 2)` leads to `(2, 3)`, where `s1[2] = 'b'` matches `s3[5] = 'b'` and asks for `(3, 3)` - another memo hit, False. `s2[3] = 'c'` does not match `'b'`, so `memo[(2, 3)] = False`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3, 3)", value: "False", state: "found" },
                { key: "(3, 2)", value: "False", state: "muted" },
                { key: "(3, 1)", value: "False", state: "muted" },
                { key: "(2, 3)", value: "False", state: "new" },
              ],
            },
            { kind: "calc", label: "cache hit", left: "dfs(3, 3)", op: "=", right: "memo[(3, 3)]", result: "False" },
          ],
        },
        {
          title: "Everything unwinds → false",
          body:
            "`(2, 2)` stores False, then `(2, 1)`, `(2, 0)`, `(1, 0)` and `(0, 0)` all exhaust their options and store False as well.\n\nThe answer is `false`, reached with each state computed at most once - O(m · n) states instead of an exponential tree.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(3, 3)", value: "False" },
                { key: "(3, 2)", value: "False" },
                { key: "(3, 1)", value: "False" },
                { key: "(2, 3)", value: "False" },
                { key: "(2, 2)", value: "False" },
                { key: "(2, 1)", value: "False" },
                { key: "(2, 0)", value: "False" },
                { key: "(1, 0)", value: "False" },
                { key: "(0, 0)", value: "False", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "false", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "Fill a grid of prefixes: dp[i][j] is true when s3[:i+j] interleaves s1[:i] and s2[:j].",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "if len(s1) + len(s2) != len(s3): return False",
        "dp = (m + 1) × (n + 1) table of False",
        "dp[0][0] = True",
        "for i in 1..m:",
        "    dp[i][0] = dp[i-1][0] and s1[i-1] == s3[i-1]",
        "for j in 1..n:",
        "    dp[0][j] = dp[0][j-1] and s2[j-1] == s3[j-1]",
        "for i in 1..m:",
        "    for j in 1..n:",
        "        dp[i][j] = (dp[i-1][j] and s1[i-1] == s3[i+j-1]) or (dp[i][j-1] and s2[j-1] == s3[i+j-1])",
        "return dp[m][n]",
      ],
      code: `def is_interleave(s1, s2, s3):
    m, n = len(s1), len(s2)
    if m + n != len(s3):
        return False
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True
    for i in range(1, m + 1):
        dp[i][0] = dp[i - 1][0] and s1[i - 1] == s3[i - 1]
    for j in range(1, n + 1):
        dp[0][j] = dp[0][j - 1] and s2[j - 1] == s3[j - 1]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            dp[i][j] = (dp[i - 1][j] and s1[i - 1] == s3[i + j - 1]) \\
                       or (dp[i][j - 1] and s2[j - 1] == s3[i + j - 1])
    return dp[m][n]`,
      steps: [
        {
          title: "A grid of prefixes",
          body:
            "`dp[i][j]` answers a precise question: can `s3[:i+j]` be built by interleaving `s1[:i]` and `s2[:j]`? Rows are prefixes of `s1` (empty, `a`, `aa`, ...), columns are prefixes of `s2` (empty, `d`, `db`, ...).\n\nThe empty prefix works trivially: `dp[0][0] = True`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "d", "b", "b", "c", "a"],
                ["∅", "T", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "·", "·", "·", "·", "·"],
                ["c", "·", "·", "·", "·", "·", "·"],
                ["c", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "1,1": "found" },
              caption: "dp[5][5] (bottom right) will be the final answer",
            },
            { kind: "vars", items: [{ name: "m", value: "5" }, { name: "n", value: "5" }] },
          ],
        },
        {
          title: "First column: only s1",
          body:
            "With no `s2` characters, `dp[i][0]` is true only while `s1[:i]` equals `s3[:i]` exactly: `dp[1][0]` compares `'a'` with `'a'` → T, `dp[2][0]` compares `'a'` with `'a'` → T, and `dp[3][0]` compares `'b'` with `'d'` → F.\n\nOnce false it stays false - every later cell also needs `dp[i-1][0]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "d", "b", "b", "c", "a"],
                ["∅", "T", "·", "·", "·", "·", "·"],
                ["a", "T", "·", "·", "·", "·", "·"],
                ["a", "T", "·", "·", "·", "·", "·"],
                ["b", "F", "·", "·", "·", "·", "·"],
                ["c", "F", "·", "·", "·", "·", "·"],
                ["c", "F", "·", "·", "·", "·", "·"],
              ],
              states: { "2,1": "found", "3,1": "found", "4,1": "active", "5,1": "out", "6,1": "out" },
              caption: "dp[i][0] = dp[i-1][0] and s1[i-1] == s3[i-1]",
            },
            { kind: "calc", label: "dp[3][0]", left: "'b'", op: "==", right: "'d'", result: "False" },
          ],
        },
        {
          title: "First row: only s2",
          body:
            "Symmetrically, `dp[0][j]` compares `s2[:j]` with `s3[:j]`. The very first comparison fails - `s2[0] = 'd'` vs `s3[0] = 'a'` - so the whole row is false.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "d", "b", "b", "c", "a"],
                ["∅", "T", "F", "F", "F", "F", "F"],
                ["a", "T", "·", "·", "·", "·", "·"],
                ["a", "T", "·", "·", "·", "·", "·"],
                ["b", "F", "·", "·", "·", "·", "·"],
                ["c", "F", "·", "·", "·", "·", "·"],
                ["c", "F", "·", "·", "·", "·", "·"],
              ],
              states: { "1,2": "active", "1,3": "out", "1,4": "out", "1,5": "out", "1,6": "out" },
              caption: "dp[0][j] = dp[0][j-1] and s2[j-1] == s3[j-1]",
            },
            { kind: "calc", label: "dp[0][1]", left: "'d'", op: "==", right: "'a'", result: "False" },
          ],
        },
        {
          title: "dp[2][1]: a cell that becomes true",
          body:
            "Every inner cell offers two ways in, so evaluate both before deciding. `dp[2][1]` asks about `s3[:3] = \"aad\"`: come from above - `dp[1][1] = F` - or from the left, taking `s2[0] = 'd'` after `dp[2][0] = T`.\n\nThe left route works: `s2[0] = 'd'` equals `s3[2] = 'd'`, so `dp[2][1] = True`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "d", "b", "b", "c", "a"],
                ["∅", "T", "F", "F", "F", "F", "F"],
                ["a", "T", "F", "F", "F", "F", "F"],
                ["a", "T", "T", "·", "·", "·", "·"],
                ["b", "F", "·", "·", "·", "·", "·"],
                ["c", "F", "·", "·", "·", "·", "·"],
                ["c", "F", "·", "·", "·", "·", "·"],
              ],
              states: { "3,2": "active", "2,2": "compare", "3,1": "compare" },
              caption: "above (2,2) is F · left (3,1) is T with 'd' == 'd'",
            },
            { kind: "calc", label: "from above", left: "dp[1][1]", op: "∧", right: "'a' == 'd'", result: "False" },
            { kind: "calc", label: "from left", left: "dp[2][0]", op: "∧", right: "'d' == 'd'", result: "True", verdict: "match" },
          ],
        },
        {
          title: "dp[3][3]: both routes die",
          body:
            "Now a false cell. From above: `dp[2][3] = T`, but the next `s1` character is `'b'` while `s3[5] = 'c'`. From the left: `dp[3][2] = T`, but `s2[2] = 'b'` also misses `'c'`.\n\nBoth candidate routes fail, so `dp[3][3] = False`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "d", "b", "b", "c", "a"],
                ["∅", "T", "F", "F", "F", "F", "F"],
                ["a", "T", "F", "F", "F", "F", "F"],
                ["a", "T", "T", "T", "T", "T", "F"],
                ["b", "F", "T", "T", "F", "·", "·"],
                ["c", "F", "·", "·", "·", "·", "·"],
                ["c", "F", "·", "·", "·", "·", "·"],
              ],
              states: { "4,4": "active", "3,4": "compare", "4,3": "compare" },
              caption: "dp[3][3] needs s3[5] = 'c' from either side",
            },
            { kind: "calc", label: "s1 route", left: "'b'", op: "==", right: "'c'", result: "False" },
            { kind: "calc", label: "s2 route", left: "'b'", op: "==", right: "'c'", result: "False" },
          ],
        },
        {
          title: "dp[4][3]: rescued by the left neighbour",
          body:
            "`dp[4][3]`: from above `dp[3][3] = F` - dead. From the left `dp[4][2] = T`, and this time `s2[2] = 'b'` matches `s3[6] = 'b'`.\n\nSo `dp[4][3] = True` even though one neighbour is false - one working route is enough.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "d", "b", "b", "c", "a"],
                ["∅", "T", "F", "F", "F", "F", "F"],
                ["a", "T", "F", "F", "F", "F", "F"],
                ["a", "T", "T", "T", "T", "T", "F"],
                ["b", "F", "T", "T", "F", "T", "·"],
                ["c", "F", "F", "T", "T", "·", "·"],
                ["c", "F", "·", "·", "·", "·", "·"],
              ],
              states: { "5,4": "active", "4,4": "compare", "5,3": "compare" },
              caption: "above (4,4) is F, left (5,3) is T with 'b' == 'b'",
            },
            { kind: "calc", label: "from left", left: "dp[4][2]", op: "∧", right: "'b' == 'b'", result: "True", verdict: "match" },
          ],
        },
        {
          title: "dp[5][5] = True",
          body:
            "The last cell: from above `dp[4][5] = T` and the final `s1` character `'c'` matches `s3[9] = 'c'` - enough for True.\n\nEvery cell was computed once from its top and left neighbours: O(m·n) time.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "∅", "d", "b", "b", "c", "a"],
                ["∅", "T", "F", "F", "F", "F", "F"],
                ["a", "T", "F", "F", "F", "F", "F"],
                ["a", "T", "T", "T", "T", "T", "F"],
                ["b", "F", "T", "T", "F", "T", "F"],
                ["c", "F", "F", "T", "T", "T", "T"],
                ["c", "F", "F", "F", "T", "F", "T"],
              ],
              states: { "6,6": "found" },
              caption: "bottom right = dp[5][5] = True",
            },
            { kind: "calc", label: "dp[5][5]", left: "dp[4][5]", op: "∧", right: "'c' == 'c'", result: "True", verdict: "match" },
            { kind: "answer", label: "return", value: "true", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling row (1D DP)",
      tagline: "Keep one array that holds the current column of the table - each cell reads its above and left neighbours in place.",
      time: "O(m · n)",
      space: "O(min(m, n))",
      pseudocode: [
        "if len(s1) + len(s2) != len(s3): return False",
        "if len(s1) > len(s2): swap(s1, s2)",
        "match = [False] * (len(s1) + 1)",
        "match[0] = True",
        "for i in 1..len(s1):",
        "    match[i] = match[i-1] and s1[i-1] == s3[i-1]",
        "for j in 1..len(s2):",
        "    match[0] = match[0] and s2[j-1] == s3[j-1]",
        "    for i in 1..len(s1):",
        "        match[i] = (match[i-1] and s1[i-1] == s3[i+j-1]) or (match[i] and s2[j-1] == s3[i+j-1])",
        "return match[-1]",
      ],
      code: `def is_interleave(s1, s2, s3):
    m, n = len(s1), len(s2)
    if m + n != len(s3):
        return False
    if m > n:
        s1, s2 = s2, s1
        m, n = n, m
    match = [False] * (m + 1)
    match[0] = True
    for i in range(1, m + 1):
        match[i] = match[i - 1] and s1[i - 1] == s3[i - 1]
    for j in range(1, n + 1):
        match[0] = match[0] and s2[j - 1] == s3[j - 1]
        for i in range(1, m + 1):
            match[i] = (match[i - 1] and s1[i - 1] == s3[i + j - 1]) \\
                       or (match[i] and s2[j - 1] == s3[i + j - 1])
    return match[-1]`,
      steps: [
        {
          title: "One array = one column",
          body:
            "`dp[i][j]` only reads two cells: above `dp[i-1][j]` and left `dp[i][j-1]`. Keep just the current column in `match`: when `match[i]` is written, `match[i-1]` already holds the new above value and `match[i]` still holds the old left value.\n\nStart with column 0: `match[0] = True`, then walk `s1` against `s3` - here `[T, T, T, F, F, F]`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "match (column j = 0)",
              values: ["T", "T", "T", "F", "F", "F"],
              indexLabels: ["∅", "a", "aa", "aab", "aabc", "aabcc"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out", 5: "out" },
              caption: "match[i] = dp[i][0]",
            },
            { kind: "calc", label: "match[3]", left: "match[2] ∧ 'b' == 'd'", op: "=", right: "T ∧ F", result: "False" },
          ],
        },
        {
          title: "j = 1: first column update",
          body:
            "Column `j = 1` uses `s2[0] = 'd'`. First `match[0]` becomes `T ∧ 'd' == 'a' = F`. Then each `match[i]` is recomputed: it stays true only if the cell above (already updated) can take `s1[i-1]`, or the old value could take `s2[0]`.\n\nAt `i = 2`: `match[1] = F`, but the old `match[2] = T` and `'d' == s3[2] = 'd'` - so it stays true. Result: `[F, F, T, T, F, F]`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "match (column j = 1)",
              values: ["F", "F", "T", "T", "F", "F"],
              indexLabels: ["∅", "a", "aa", "aab", "aabc", "aabcc"],
              states: { 0: "out", 1: "out", 2: "active", 3: "found", 4: "out", 5: "out" },
            },
            { kind: "calc", label: "match[2]", left: "match[2]", op: "=", right: "(F ∧ F) ∨ (T ∧ T)", result: "True" },
            { kind: "vars", items: [{ name: "above", value: "F" }, { name: "old", value: "T" }, { name: "s2[0]", value: "d" }, { name: "s3[2]", value: "d", state: "found" }] },
          ],
        },
        {
          title: "j = 2: 'b' unlocks more cells",
          body:
            "Now `s2[1] = 'b'`. `match[0]` stays false, `match[1]` stays false, and `match[2]` stays true because its previous value (`dp[2][1] = T`) can take `s2[1] = 'b'` at `s3[3] = 'b'`.\n\nAt `i = 4` the cell above can take `s1[3] = 'c'` at `s3[5] = 'c'`: `[F, F, T, T, T, F]`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "match (column j = 2)",
              values: ["F", "F", "T", "T", "T", "F"],
              indexLabels: ["∅", "a", "aa", "aab", "aabc", "aabcc"],
              states: { 2: "found", 3: "found", 4: "active", 5: "out" },
            },
            { kind: "calc", label: "match[4]", left: "match[4]", op: "=", right: "(T ∧ T) ∨ (F ∧ F)", result: "True" },
            { kind: "vars", items: [{ name: "above", value: "T" }, { name: "old", value: "F" }, { name: "s1[3]", value: "c" }, { name: "s3[5]", value: "c", state: "found" }] },
          ],
        },
        {
          title: "j = 3: a cell that drops to F",
          body:
            "With `s2[2] = 'b'`, position `k = i + j` shifts for every i. At `i = 3`: above `match[2] = T`, but `s1[2] = 'b'` vs `s3[5] = 'c'` fails; old `match[3] = T`, but `s2[2] = 'b'` vs `'c'` fails too.\n\nBoth routes die, so `match[3]` becomes false: `[F, F, T, F, T, T]`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "match (column j = 3)",
              values: ["F", "F", "T", "F", "T", "T"],
              indexLabels: ["∅", "a", "aa", "aab", "aabc", "aabcc"],
              states: { 2: "found", 3: "active", 4: "found", 5: "found" },
            },
            { kind: "calc", label: "match[3]", left: "match[3]", op: "=", right: "(T ∧ F) ∨ (T ∧ F)", result: "False" },
          ],
        },
        {
          title: "j = 4: the final 'a' of s2 fails",
          body:
            "`s2[3] = 'c'` fills most of the column, but the last cell compares `s3[8] = 'a'` with `s1[4] = 'c'` (above) and `s2[3] = 'c'` (left) - both fail, so `match[5] = F` again: `[F, F, T, T, T, F]`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "match (column j = 4)",
              values: ["F", "F", "T", "T", "T", "F"],
              indexLabels: ["∅", "a", "aa", "aab", "aabc", "aabcc"],
              states: { 2: "found", 3: "found", 4: "found", 5: "active" },
            },
            { kind: "calc", label: "match[5]", left: "match[5]", op: "=", right: "(T ∧ F) ∨ (T ∧ F)", result: "False" },
          ],
        },
        {
          title: "j = 5: return match[5] = True",
          body:
            "The last column uses `s2[4] = 'a'`. At `i = 4` the left neighbour can take `'a'` at `s3[8] = 'a'`; at `i = 5` the above neighbour can take `s1[4] = 'c'` at `s3[9] = 'c'`.\n\nFinal array: `[F, F, F, F, T, T]` - and `match[-1] = True` is the answer, using O(n) memory instead of the full table.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "match (final)",
              values: ["F", "F", "F", "F", "T", "T"],
              indexLabels: ["∅", "a", "aa", "aab", "aabc", "aabcc"],
              states: { 5: "found" },
            },
            { kind: "calc", label: "match[5]", left: "match[4] ∧ 'c' == 'c'", op: "=", right: "T ∧ T", result: "True", verdict: "match" },
            { kind: "answer", label: "return", value: "true", sub: "O(m · n) time · O(min(m, n)) space" },
          ],
        },
      ],
    },
  ],
};
