import type { Lesson } from "../../lib/types";

export const stringCompressionII: Lesson = {
  question: 1531,
  statement:
    "Run-length encode `s`: each maximal group of equal characters becomes the character followed by the group length, and the length is omitted when the group has one character. You may delete at most `k` characters. Return the smallest possible length of the encoded string.",
  example: {
    input: 's = "aaabcccd", k = 2',
    output: "4",
    explanation: 'Delete "b" and "d" → "aaaccc" → "a3c3", which is 4 characters long.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-subsets",
      name: "Try every deletion set",
      tagline: "Delete each possible subset (up to k of them), compress the rest, keep the shortest.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "from itertools import combinations",
        "encoded_length(t):",
        "    walk each maximal group of equal characters",
        "    total += 1 + digits(group size)   # digits only when size > 1",
        "get_length_of_optimal_compression(s, k):",
        "    best = len(s)",
        "    for r in 0 .. k:                  # how many to delete",
        "        for gone in combinations(range(n), r):",
        "            t = s with the characters at gone removed",
        "            best = min(best, encoded_length(t))",
        "    return best",
      ],
      code: `from itertools import combinations

def encoded_length(t):
    i, total = 0, 0
    while i < len(t):
        j = i
        while j < len(t) and t[j] == t[i]:
            j += 1
        run = j - i
        total += 1 + (len(str(run)) if run > 1 else 0)
        i = j
    return total

def get_length_of_optimal_compression(s, k):
    best = len(s)
    for r in range(k + 1):
        for gone in combinations(range(len(s)), r):
            t = "".join(c for i, c in enumerate(s) if i not in gone)
            best = min(best, encoded_length(t))
    return best`,
      steps: [
        {
          title: "At most k deletions - just try them",
          body:
            "Compression only pays off when a run gets shorter or two runs of the same letter merge - so with `k` small the most literal solution is to enumerate every way to delete up to `k` characters, compress each result and keep the smallest.\n\n`best` starts at `len(s) = 8`: deleting nothing is always allowed, and encoding never makes a string longer.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            { kind: "array", label: "s", values: ["a", "a", "a", "b", "c", "c", "c", "d"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "k", value: "2" },
                { name: "best", value: "8" },
              ],
            },
          ],
        },
        {
          title: "r = 0: keep everything",
          body:
            "The only 0-deletion set is the empty set, so `t = \"aaabcccd\"`. Compressing walks the groups aaa, b, ccc, d and writes `a3` + `b` + `c3` + `d` = `\"a3bc3d\"`, 6 characters.\n\n`best = min(8, 6) = 6`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "t = s",
              values: ["a", "a", "a", "b", "c", "c", "c", "d"],
              chars: true,
            },
            {
              kind: "vars",
              items: [
                { name: "groups", value: "aaa · b · ccc · d" },
                { name: "encoded", value: '"a3bc3d"' },
                { name: "best", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "r = 1: delete b → 5",
          body:
            "Singleton sets come in index order. Removing index 3 (`b`) leaves `t = \"aaacccd\"`, whose groups are aaa, ccc, d → `a3c3d`, 5 characters.\n\n`best` drops to 5.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "t",
              values: ["a", "a", "a", "b", "c", "c", "c", "d"],
              chars: true,
              states: { 3: "out", 0: "found", 1: "found", 2: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "encoded", value: '"a3c3d"' },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "r = 1: delete d also gives 5",
          body:
            "Later, removing index 7 (`d`) gives `t = \"aaabccc\"` → `a3bc3`, also 5. A tie - `best` stays 5.\n\nAfter all 8 singletons, nothing beat 5.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "t",
              values: ["a", "a", "a", "b", "c", "c", "c", "d"],
              chars: true,
              states: { 7: "out", 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "encoded", value: '"a3bc3"' },
                { name: "best", value: "5" },
              ],
            },
          ],
        },
        {
          title: 'r = 2: delete b and d → "a3c3"',
          body:
            "Among the 28 pairs, remove `b` and `d`: `t = \"aaaccc\"` → `a3c3`, only 4 characters - two runs, two characters each.\n\n`best = 4`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "t",
              values: ["a", "a", "a", "b", "c", "c", "c", "d"],
              chars: true,
              states: { 3: "out", 7: "out", 0: "found", 1: "found", 2: "found", 4: "found", 5: "found", 6: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "encoded", value: '"a3c3"' },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "All `1 + 8 + 28 = 37` deletion sets were compressed; the shortest result is 4.\n\nExponential, but a perfect oracle - the next approaches find the same answer without enumerating anything.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "4", sub: '"aaaccc" → "a3c3"' }],
        },
      ],
    },
    {
      id: "memoized-dp",
      name: "Memoized DP on (index, deletions left)",
      tagline: "Decide one position at a time: delete it, or keep it and swallow the rest of its run.",
      time: "O(n² · k)",
      space: "O(n · k)",
      pseudocode: [
        "cost(cnt) = 1 if cnt == 1 else 1 + digits(cnt)",
        "dp(i, left):",
        "    if i == n or n - i <= left: return 0       # delete everything left",
        "    if (i, left) in cache: return cached",
        "    best = dp(i + 1, left - 1) if left else n  # delete s[i]",
        "    same = deleted = 0",
        "    for j in i .. n-1:",
        "        if s[j] == s[i]: same += 1",
        "        else: deleted += 1; if deleted > left: break",
        "        best = min(best, cost(same) + dp(j + 1, left - deleted))",
        "    cache[(i, left)] = best",
        "return dp(0, k)",
      ],
      code: `from functools import lru_cache

def get_length_of_optimal_compression(s, k):
    n = len(s)

    def cost(cnt):
        return 1 if cnt == 1 else 1 + len(str(cnt))

    @lru_cache(None)
    def dp(i, left):
        if i == n or n - i <= left:
            return 0
        best = dp(i + 1, left - 1) if left else n
        same = deleted = 0
        for j in range(i, n):
            if s[j] == s[i]:
                same += 1
            else:
                deleted += 1
                if deleted > left:
                    break
            best = min(best, cost(same) + dp(j + 1, left - deleted))
        return best

    return dp(0, k)`,
      steps: [
        {
          title: "State: suffix + deletions left",
          body:
            "`dp(i, left)` is the best encoded length for `s[i:]` when `left` deletions are still allowed. The run containing `s[i]` starts at `i`, so deciding its fate decides the next chunk.\n\nIf `left` covers the whole suffix, everything can be deleted and the cost is 0.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "a", "b", "c", "c", "c", "d"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "memo", value: "{}" },
              ],
            },
          ],
        },
        {
          title: "Branch 1: delete s[0] → dp(1, 1)",
          body:
            "Dropping the first 'a' spends one deletion and leaves `\"aabcccd\"` with one deletion to spend. That suffix compresses to 5 - delete one more 'a' and it becomes `a b c3 d`.\n\nSo 5 is the score to beat.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "a", "b", "c", "c", "c", "d"],
              chars: true,
              states: { 0: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "dp(1, 1)", value: "5", state: "found" },
                { name: "deletions used", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Branch 2: keep the run of a's",
          body:
            "Keeping `s[0]` means `j` scans forward: matching letters grow `same`, different letters would have to be deleted, growing `deleted`.\n\nj = 0, 1, 2 are all 'a', so `same = 3` and `deleted = 0`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "a", "b", "c", "c", "c", "d"],
              chars: true,
              states: { 0: "active", 1: "compare", 2: "compare", 3: "muted" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "same", value: "3", state: "found" },
                { name: "deleted", value: "0" },
              ],
            },
          ],
        },
        {
          title: "cost(3) = 2: 'aaa' → 'a3'",
          body:
            "A run of 3 is the letter plus one digit - 2 characters. In general `cost = 1 + digits(cnt)`, and a lone letter costs 1.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "kept", value: "aaa" },
                { name: "encoded", value: '"a3"' },
                { name: "cost", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Remaining suffix: dp(3, 2) = 2",
          body:
            "After the kept run the suffix starts at index 3 with all 2 deletions still available. Best for `\"bcccd\"`: delete b and d → `\"ccc\"` → `\"c3\"` = 2 characters.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "s[3:]",
              values: ["b", "c", "c", "c", "d"],
              chars: true,
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "vars", items: [{ name: "dp(3, 2)", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Candidate: 2 + 2 = 4",
          body:
            "`cost(same) + dp(j + 1, left - deleted) = 2 + 2 = 4` at j = 2 - the plan `a3c3`.\n\nj = 3 ('b' deleted) also gives `2 + dp(4, 1) = 2 + 2 = 4`, a tie.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "best so far = 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "j = 4: second deletion → 2 + 3 = 5",
          body:
            "At j = 4 the 'c' must be deleted too: `deleted = 2`. Now `2 + dp(5, 0)`, and `dp(5, 0) = 3` for `\"ccd\"` → `\"c2d\"`.\n\n5 is worse, so `best` stays 4. At j = 5, `deleted` would hit 3 > 2 and the loop breaks.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "a", "b", "c", "c", "c", "d"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "active", 3: "out", 4: "out", 5: "out" },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "too-big",
              verdictText: "5 > best 4 → keep 4",
            },
          ],
        },
        {
          title: "Return dp(0, 2) = 4",
          body:
            "Every state is computed once and cached: O(n² · k) time, O(n · k) space. The winning plan deletes b and d and encodes `a3c3`.",
          pseudoLine: 12,
          codeLine: 25,
          visual: [
            {
              kind: "hash",
              label: "candidates at dp(0, 2)",
              entries: [
                { key: "delete a", value: "5" },
                { key: "j = 0 (a)", value: "5" },
                { key: "j = 1 (aa)", value: "5" },
                { key: "j = 2 (aaa)", value: "4", state: "found" },
                { key: "j = 3 (b deleted)", value: "4", state: "found" },
                { key: "j = 4 (c deleted)", value: "5" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "a3c3" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP table",
      tagline: "Fill dp[i][j] = best length for the first i characters with j deletions, extending runs in place.",
      time: "O(n² · k)",
      space: "O(n · k)",
      pseudocode: [
        "dp[i][j] = best length for s[:i] using j deletions",
        "dp[0][0] = 0; every other cell = INF",
        "for i in 1 .. n:",
        "    for j in 0 .. k:",
        "        if j: dp[i][j] = min(dp[i][j], dp[i-1][j-1])   # delete s[i-1]",
        "        keep = deleted = 0",
        "        for m in i .. n:                              # extend a run from i-1",
        "            if s[m-1] == s[i-1]: keep += 1",
        "            else: deleted += 1",
        "            if j + deleted > k: break",
        "            dp[m][j+deleted] = min(dp[m][j+deleted], dp[i-1][j] + cost(keep))",
        "return dp[n][k]",
      ],
      code: `def get_length_of_optimal_compression(s, k):
    n = len(s)
    INF = float("inf")

    def cost(cnt):
        return 1 if cnt == 1 else 1 + len(str(cnt))

    dp = [[INF] * (k + 1) for _ in range(n + 1)]
    dp[0][0] = 0
    for i in range(1, n + 1):
        for j in range(k + 1):
            if j:
                dp[i][j] = min(dp[i][j], dp[i - 1][j - 1])
            keep = deleted = 0
            for m in range(i, n + 1):
                if s[m - 1] == s[i - 1]:
                    keep += 1
                else:
                    deleted += 1
                if j + deleted > k:
                    break
                dp[m][j + deleted] = min(dp[m][j + deleted], dp[i - 1][j] + cost(keep))
    return dp[n][k]`,
      steps: [
        {
          title: "A table of answers for prefixes",
          body:
            "`dp[i][j]` = shortest encoded length of the first `i` characters when `j` deletions are allowed. The empty prefix with no deletions costs 0; every other cell starts at infinity.\n\nThe final answer will be `dp[n][k]` - the whole string with all `k` deletions available.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp  (rows i = prefix length, cols j = deletions)",
              rows: [
                [0, "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 1: grow the run of a's",
          body:
            "From each `dp[i-1][j]` we extend a run starting at `s[i-1]`: matching letters grow `keep`, different letters spend a deletion. With `i = 1` and `dp[0][0] = 0`:\n\nm=1 → dp[1][0] = 1 · m=2 → dp[2][0] = 2 · m=3 → dp[3][0] = 2 · m=4 ('b', 1 delete) → dp[4][1] = 2 · m=5 ('c', 2 deletes) → dp[5][2] = 2 · m=6 needs 3 deletes → stop.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp after i = 1",
              rows: [
                [0, "∞", "∞"],
                [1, 0, "∞"],
                [2, "∞", "∞"],
                [2, "∞", "∞"],
                ["∞", 2, "∞"],
                ["∞", "∞", 2],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "1,0": "found", "1,1": "found", "2,0": "found", "3,0": "found", "4,1": "found", "5,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "keep", value: "3" },
                { name: "deleted", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 2: the delete transition",
          body:
            "The second 'a'. Deleting `s[1]` inherits a shorter prefix: `dp[2][1] = dp[1][0] = 1` and `dp[2][2] = dp[1][1] = 0` - both a's gone.\n\nRun extension from `dp[1][1] = 0` then writes `dp[3][1] = 2` and `dp[4][2] = 2`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp after i = 2",
              rows: [
                [0, "∞", "∞"],
                [1, 0, "∞"],
                [2, 1, 0],
                [2, 2, "∞"],
                ["∞", 2, 2],
                ["∞", "∞", 2],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "2,1": "found", "2,2": "found", "3,1": "found", "4,2": "found" },
            },
            { kind: "vars", items: [{ name: "dp[2][2]", value: "0", state: "found" }] },
          ],
        },
        {
          title: "i = 4: 'b' starts a new run",
          body:
            "From `dp[3][0] = 2` (the prefix 'aaa'), keeping 'b' gives `dp[4][0] = 3`; the c's that follow can join the same run if deleted: `dp[5][1] = 3` and `dp[6][2] = 3`.\n\nDeleting instead: `dp[4][1] = dp[3][0] = 2` - 'aaab' with one deletion is just 'aaa'.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "dp after i = 4",
              rows: [
                [0, "∞", "∞"],
                [1, 0, "∞"],
                [2, 1, 0],
                [2, 2, 1],
                [3, 2, 2],
                ["∞", 3, 2],
                ["∞", "∞", 3],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "4,0": "found", "5,1": "found", "6,2": "found" },
            },
          ],
        },
        {
          title: "i = 5: the c-run reaches the goal",
          body:
            "At i = 5 ('c') start from `dp[4][1] = 2`. Keeping the three c's and deleting the d is allowed because `j + deleted = 1 + 1 = 2 <= k`, and it writes `dp[8][2] = 2 + cost(3) = 4`.\n\nThat is exactly the plan `a3c3`.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "dp after i = 5",
              rows: [
                [0, "∞", "∞"],
                [1, 0, "∞"],
                [2, 1, 0],
                [2, 2, 1],
                [3, 2, 2],
                [4, 3, 2],
                [5, 4, 3],
                [5, 4, 4],
                ["∞", 5, 4],
              ],
              states: { "8,2": "found", "4,1": "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "dp[8][2] = 4",
            },
          ],
        },
        {
          title: "i = 8: the last row",
          body:
            "The final 'd' completes the last row: `dp[8][0] = 6`, `dp[8][1] = 5`, and `dp[8][2]` stays 4.\n\nEvery cell is filled once - O(n² · k) time - and the table is O(n · k) memory.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "dp final",
              rows: [
                [0, "∞", "∞"],
                [1, 0, "∞"],
                [2, 1, 0],
                [2, 2, 1],
                [3, 2, 2],
                [4, 3, 2],
                [5, 4, 3],
                [5, 4, 4],
                [6, 5, 4],
              ],
              states: { "8,2": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "dp[8][2] · the plan a3c3" },
          ],
        },
      ],
    },
  ],
};
