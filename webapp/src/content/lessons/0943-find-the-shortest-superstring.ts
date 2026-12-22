import type { Lesson } from "../../lib/types";

export const findTheShortestSuperstring: Lesson = {
  question: 943,
  statement:
    "Given an array of distinct strings `words`, return the shortest string that contains every word as a substring. If several strings have the same shortest length, any of them is accepted.",
  example: {
    input: 'words = ["alex", "loves", "leetcode"]',
    output: '"alexlovesleetcode"',
    explanation: "No two words overlap, so the length is 4 + 5 + 8 = 17 - the minimum possible.",
  },
  tags: ["Array", "String", "Dynamic Programming", "Bitmask", "Bit Manipulation"],
  approaches: [
    {
      id: "all-orderings",
      name: "Try every ordering",
      tagline: "Merge the words greedily in every possible order and keep the shortest result.",
      time: "O(n! · n · L)",
      space: "O(n · L)",
      pseudocode: [
        "best = None",
        "for order in permutations(words):",
        "    merged = order[0]",
        "    for w in order[1:]:",
        "        k = longest suffix of merged that is a prefix of w",
        "        merged += w[k:]",
        "    if best is None or len(merged) < len(best):",
        "        best = merged",
        "return best",
      ],
      code: `from itertools import permutations

def shortest_superstring(words):
    best = None
    for order in permutations(words):
        merged = order[0]
        for w in order[1:]:
            k = 0
            for t in range(min(len(merged), len(w)), 0, -1):
                if merged.endswith(w[:t]):
                    k = t
                    break
            merged += w[k:]
        if best is None or len(merged) < len(best):
            best = merged
    return best`,
      steps: [
        {
          title: "First ordering: alex → loves",
          body:
            "Try every ordering of the words, merge it left to right, and keep the shortest result. Merging is an overlap search: how many characters at the end of the current string can be reused as the start of the next word?\n\nStart with `merged = alex` and `w = loves`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alex", "loves", "leetcode"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "array", label: "merged", chars: true, values: ["a", "l", "e", "x"] },
            { kind: "vars", items: [{ name: "best", value: "None" }] },
          ],
        },
        {
          title: "Overlap(alex, loves) = 0",
          body:
            "Compare suffixes of `merged` with prefixes of `w`, longest first: `alex` vs `love` - no; `lex` vs `lov` - no; `ex` vs `lo` - no; `x` vs `l` - no.\n\nNo suffix is a prefix of the next word, so `k = 0`: nothing can be reused.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "merged", chars: true, values: ["a", "l", "e", "x"] },
            { kind: "array", label: "w", chars: true, values: ["l", "o", "v", "e", "s"], states: { 0: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "t = 4", value: "alex vs love → no" },
                { name: "t = 1", value: "x vs l → no" },
                { name: "k", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Merge with k = 0: alexloves",
          body:
            "`merged += w[0:]` - the whole word is appended: `alex` + `loves` = `alexloves`, 9 characters.\n\nNext word: `leetcode`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "merged",
              chars: true,
              values: ["a", "l", "e", "x", "l", "o", "v", "e", "s"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "len(merged)", value: "9" }] },
          ],
        },
        {
          title: "Overlap(alexloves, leetcode) = 0",
          body:
            "Now `merged` ends in `s` and `leetcode` starts with `l`. Check the longest suffix first (`lexloves` vs `leetcode`) and keep going down - every check fails, the last one is `s` vs `l`.\n\nSo `k = 0` again.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "merged",
              chars: true,
              values: ["a", "l", "e", "x", "l", "o", "v", "e", "s"],
              states: { 8: "compare" },
            },
            {
              kind: "array",
              label: "w",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "compare" },
            },
            { kind: "vars", items: [{ name: "k", value: "0", state: "found" }] },
          ],
        },
        {
          title: "First full candidate: length 17",
          body:
            "Append the whole word: `alexlovesleetcode`, 17 characters. `best` is still None, so it becomes the best: `best = alexlovesleetcode`.\n\nThe other 5 orderings must now be strictly shorter to replace it.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "merged",
              chars: true,
              values: ["a", "l", "e", "x", "l", "o", "v", "e", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              caption: "17 characters",
            },
            { kind: "vars", items: [{ name: "best", value: "alexlovesleetcode (17)", state: "new" }] },
          ],
        },
        {
          title: "Another ordering: alex → leetcode → loves",
          body:
            "Both merges have overlap 0 again, so this ordering is also 17 characters. Compute `17 < 17` - false, and `best` keeps the first string.\n\nOnly a strictly shorter merge may replace it.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "17", op: "<", right: "17", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "alexlovesleetcode (17)" }] },
          ],
        },
        {
          title: "All 6 orderings, same 17",
          body:
            "With no overlaps anywhere, every ordering has the same length - the sum of the word lengths never changes. After 3! = 6 orderings the answer is still the first one.\n\nThe factorial number of orderings is exactly what the next approaches attack.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return", value: "alexlovesleetcode", sub: "6 orderings tried · O(n! · n · L)" },
          ],
        },
      ],
    },
    {
      id: "subset-dp-strings",
      name: "Subset DP storing strings",
      tagline: "Build the best string for every subset once, reusing smaller subsets instead of re-ordering them.",
      time: "O(2^n · n · L)",
      space: "O(2^n · L)",
      pseudocode: [
        "dp[mask] = best string using exactly the words in mask",
        "merge(a, b) = a + the part of b past the longest overlap",
        "for mask in 1 .. 2^n - 1:",
        "    for last in mask:",
        "        cand = merge(dp[mask without last], words[last])",
        "        dp[mask] = shortest of all cand",
        "return dp[full]",
      ],
      code: `def merge(a, b):
    for k in range(min(len(a), len(b)), 0, -1):
        if a.endswith(b[:k]):
            return a + b[k:]
    return a + b

def shortest_superstring(words):
    n = len(words)
    dp = [None] * (1 << n)
    for mask in range(1, 1 << n):
        for last in range(n):
            if not (mask >> last) & 1:
                continue
            rest = mask ^ (1 << last)
            cand = words[last] if rest == 0 else merge(dp[rest], words[last])
            if dp[mask] is None or len(cand) < len(dp[mask]):
                dp[mask] = cand
    return dp[(1 << n) - 1]`,
      steps: [
        {
          title: "One word per mask: dp is seeded",
          body:
            "`dp[mask]` stores the shortest superstring that uses exactly the words in `mask`. To keep the table small, trace `words = [ab, bc, cd]` - the canonical example has no overlaps at all, so every ordering ties there and nothing gets decided.\n\nA mask with a single word is just that word: `dp[{ab}] = ab`.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "{ab}", value: "ab" },
                { key: "{bc}", value: "bc" },
                { key: "{cd}", value: "cd" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "masks", value: "2^3 = 8" }] },
          ],
        },
        {
          title: "mask {ab, bc}, last = ab: merge(bc, ab)",
          body:
            "Try ending the set `{ab, bc}` with `ab`: the rest is `{bc}` and `dp[{bc}] = bc`. Merge `bc` with `ab`: k = 2: `bc` vs `ab` - no; k = 1: `c` vs `a` - no.\n\nSo `k = 0` and the candidate is `bcab`, length 4.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "dp", entries: [{ key: "{bc}", value: "bc" }] },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "bcab" },
                { name: "length", value: "4" },
              ],
            },
          ],
        },
        {
          title: "mask {ab, bc}, last = bc: merge(ab, bc)",
          body:
            "Now end with `bc`: merge `dp[{ab}] = ab` with `bc`. Overlap check: k = 2: `ab` vs `bc` - no; k = 1: `b` vs `b` - yes, so `k = 1`.\n\nThe candidate is `ab` + `bc`[1:] = `abc`, length 3. Compare with the stored `bcab` (4): compute `3 < 4` - true, so `dp[{ab, bc}]` becomes `abc`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "dp", entries: [{ key: "{ab, bc}", value: "abc", state: "new" }] },
            { kind: "calc", left: "3", op: "<", right: "4", result: "True", verdict: "match", verdictText: "shorter → replace" },
          ],
        },
        {
          title: "mask {ab, cd}: a tie keeps the first",
          body:
            "last = `ab`: merge `cd` with `ab` gives `cdab` (4) - stored. last = `cd`: merge `ab` with `cd` gives `abcd` (4). Compute `4 < 4` - false, so the first candidate stays.\n\nTies are harmless: both strings are equally short.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "dp", entries: [{ key: "{ab, cd}", value: "cdab" }] },
            { kind: "calc", left: "4", op: "<", right: "4", result: "False" },
          ],
        },
        {
          title: "mask {bc, cd}: bcd wins",
          body:
            "last = `bc`: merge `cd` with `bc` - no overlap → `cdbc` (4). last = `cd`: merge `bc` with `cd` - overlap `c` → `bcd` (3).\n\nCompute `3 < 4` - true, so `dp[{bc, cd}] = bcd`.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "dp", entries: [{ key: "{bc, cd}", value: "bcd", state: "new" }] },
            { kind: "calc", left: "3", op: "<", right: "4", result: "True", verdict: "match", verdictText: "shorter → replace" },
          ],
        },
        {
          title: "mask {ab, bc, cd}: three candidates",
          body:
            "last = `ab`: merge `dp[{bc, cd}] = bcd` with `ab` - no overlap → `bcdab` (5). last = `bc`: merge `dp[{ab, cd}] = cdab` with `bc` - overlap `b` → `cdabc` (5). last = `cd`: merge `dp[{ab, bc}] = abc` with `cd` - overlap `c` → `abcd` (4).\n\nCompute `4 < 5` - true, so `dp[full] = abcd`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "candidates for the full mask",
              entries: [
                { key: "via ab", value: "bcdab · 5", state: "muted" },
                { key: "via bc", value: "cdabc · 5", state: "muted" },
                { key: "via cd", value: "abcd · 4", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "<", right: "5", result: "True", verdict: "match", verdictText: "shortest → keep abcd" },
          ],
        },
        {
          title: "Return dp[full] = abcd",
          body:
            "The entry for the full mask is `abcd` - it contains `ab`, `bc` and `cd`, and has length 4 = 2 + 2 + 2 − 2 reused characters.\n\nEvery mask was solved once, and each solution only looked at smaller masks.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "abcd", sub: "O(2^n · n · L) time · O(2^n · L) space" },
          ],
        },
      ],
    },
    {
      id: "tsp-bitmask",
      name: "Bitmask TSP over overlaps",
      tagline: "Treat the words as cities and the saved characters as distances: find the maximum-overlap tour with one DP.",
      time: "O(2^n · n²)",
      space: "O(2^n · n)",
      pseudocode: [
        "ov[i][j] = longest suffix of words[i] that is a prefix of words[j]",
        "dp[mask][last] = max characters saved ending with words[last]",
        "for mask in 1 .. 2^n - 1:",
        "    for last in mask:",
        "        for prev in mask without last:",
        "            cand = dp[mask - last][prev] + ov[prev][last]",
        "            dp[mask][last] = max(dp[mask][last], cand); remember prev",
        "last = argmax dp[full][last]",
        "walk parent pointers back to rebuild the order",
        "join words: first word + each next word minus its overlap",
      ],
      code: `def shortest_superstring(words):
    n = len(words)

    def overlap(a, b):
        for k in range(min(len(a), len(b)), 0, -1):
            if a.endswith(b[:k]):
                return k
        return 0

    ov = [[0 if i == j else overlap(words[i], words[j])
           for j in range(n)] for i in range(n)]
    dp = [[0] * n for _ in range(1 << n)]
    parent = [[-1] * n for _ in range(1 << n)]
    for mask in range(1, 1 << n):
        for last in range(n):
            if not (mask >> last) & 1:
                continue
            rest = mask ^ (1 << last)
            for prev in range(n):
                if (rest >> prev) & 1:
                    cand = dp[rest][prev] + ov[prev][last]
                    if cand >= dp[mask][last]:
                        dp[mask][last] = cand
                        parent[mask][last] = prev
    mask = (1 << n) - 1
    last = max(range(n), key=lambda i: dp[mask][i])
    order = []
    while last != -1:
        order.append(last)
        mask, last = mask ^ (1 << last), parent[mask][last]
    order.reverse()
    res = words[order[0]]
    for a, b in zip(order, order[1:]):
        res += words[b][ov[a][b]:]
    return res`,
      steps: [
        {
          title: "Overlap(ab, bc): reuse the b",
          body:
            "Before any DP, measure every ordered pair: `ov[i][j]` = the longest suffix of `words[i]` that is also a prefix of `words[j]` - the characters saved when `j` follows `i`.\n\nFor `ab → bc`: k = 2: `ab` vs `bc` - no; k = 1: `b` vs `b` - yes → `ov[ab][bc] = 1`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k = 2", value: "ab vs bc → no", state: "muted" },
                { name: "k = 1", value: "b vs b → yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The full overlap matrix",
          body:
            "Do this for all 9 ordered pairs (the diagonal stays 0). Rows are the word we come from, columns the word we append: `ov[ab][bc] = 1`, `ov[bc][cd] = 1`, every other pair shares nothing. A longer word can share more than one character - that is the whole reward.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "ov",
              rows: [
                [0, 1, 0],
                [0, 0, 1],
                [0, 0, 0],
              ],
              caption: "rows and columns: ab, bc, cd",
            },
          ],
        },
        {
          title: "dp[mask][last]: characters saved",
          body:
            "`dp[mask][last]` = the most characters that can be saved by ordering exactly the words in `mask` and ending with `words[last]`. One word alone saves nothing: `dp[{ab}][ab] = 0`.\n\nMasks are filled from small to large - every transition reads a smaller mask that is already final.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["set", "last ab", "last bc", "last cd"],
                ["{ab}", 0, "-", "-"],
                ["{bc}", "-", 0, "-"],
                ["{cd}", "-", "-", 0],
                ["{ab,bc}", "-", "-", "-"],
                ["{bc,cd}", "-", "-", "-"],
                ["{ab,cd}", "-", "-", "-"],
                ["{ab,bc,cd}", "-", "-", "-"],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "found" },
              caption: "columns = last word, rows = set of used words; a dash means last is not in that set",
            },
          ],
        },
        {
          title: "{ab,bc} ending bc: 0 + 1 = 1",
          body:
            "`last = ab` is processed first: its only prev is `bc`, and `dp[{bc}][bc] + ov[bc][ab] = 0 + 0 = 0` - no overlap, so 0 is stored.\n\nThen `last = bc`, prev = `ab`: compute `dp[{ab}][ab] + ov[ab][bc] = 0 + 1 = 1`. Since `1 ≥ 0`, store 1 and remember `parent = ab`.",
          pseudoLine: 6,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["set", "last ab", "last bc", "last cd"],
                ["{ab}", 0, "-", "-"],
                ["{bc}", "-", 0, "-"],
                ["{cd}", "-", "-", 0],
                ["{ab,bc}", 0, 1, "-"],
                ["{bc,cd}", "-", "-", "-"],
                ["{ab,cd}", "-", "-", "-"],
                ["{ab,bc,cd}", "-", "-", "-"],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "found", "4,1": "muted", "4,2": "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "{bc,cd} ending cd: 0 + 1 = 1",
          body:
            "`last = bc`: `dp[{cd}][cd] + ov[cd][bc] = 0 + 0 = 0`. Then `last = cd`, prev = `bc`: compute `0 + 1 = 1` ≥ 0 → store 1 with `parent = bc`.",
          pseudoLine: 6,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["set", "last ab", "last bc", "last cd"],
                ["{ab}", 0, "-", "-"],
                ["{bc}", "-", 0, "-"],
                ["{cd}", "-", "-", 0],
                ["{ab,bc}", 0, 1, "-"],
                ["{bc,cd}", "-", 0, 1],
                ["{ab,cd}", "-", "-", "-"],
                ["{ab,bc,cd}", "-", "-", "-"],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "found", "5,2": "muted", "5,3": "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "{ab,cd}: no overlap in either direction",
          body:
            "last = `ab`, prev = `cd`: `dp[{cd}][cd] + ov[cd][ab] = 0 + 0 = 0`. last = `cd`, prev = `ab`: `dp[{ab}][ab] + ov[ab][cd] = 0 + 0 = 0`. Both candidates are 0, so the table honestly records 0 - these words can never share characters.",
          pseudoLine: 6,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["set", "last ab", "last bc", "last cd"],
                ["{ab}", 0, "-", "-"],
                ["{bc}", "-", 0, "-"],
                ["{cd}", "-", "-", 0],
                ["{ab,bc}", 0, 1, "-"],
                ["{bc,cd}", "-", 0, 1],
                ["{ab,cd}", 0, "-", 0],
                ["{ab,bc,cd}", "-", "-", "-"],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "found", "6,1": "compare", "6,3": "compare" },
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
          ],
        },
        {
          title: "Full mask ending cd: 1 + 1 = 2",
          body:
            "For the full set ending with `cd`, rest = `{ab, bc}`: prev = `ab` gives `dp[{ab,bc}][ab] + ov[ab][cd] = 0 + 0 = 0`; prev = `bc` gives `dp[{ab,bc}][bc] + ov[bc][cd] = 1 + 1 = 2`. Compute the best: 2, stored with `parent = bc`.\n\nThe other endings reach 1, so `dp[full] = [1, 1, 2]`.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["set", "last ab", "last bc", "last cd"],
                ["{ab}", 0, "-", "-"],
                ["{bc}", "-", 0, "-"],
                ["{cd}", "-", "-", 0],
                ["{ab,bc}", 0, 1, "-"],
                ["{bc,cd}", "-", 0, 1],
                ["{ab,cd}", 0, "-", 0],
                ["{ab,bc,cd}", 1, 1, 2],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "found", "7,1": "muted", "7,2": "muted", "7,3": "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Best last: cd with 2 saved",
          body:
            "The maximum of `dp[full] = [1, 1, 2]` is 2 at `cd`. Walk the parents back: `parent[full][cd] = bc`, `parent[{ab,bc}][bc] = ab`, `parent[{ab}][ab] = -1` - stop.\n\nReversed, the order is `ab, bc, cd`.",
          pseudoLine: 8,
          codeLine: 26,
          visual: [
            { kind: "list", label: "order", nodes: ["ab", "bc", "cd"] },
            { kind: "vars", items: [{ name: "saved", value: "2" }, { name: "last", value: "cd" }] },
          ],
        },
        {
          title: "Join: ab + c + d = abcd",
          body:
            "Total length = 2 + 2 + 2 − 2 saved = 4. Start with `ab`, append `bc`[1:] = `c`, then `cd`[1:] = `d`.\n\nThe result `abcd` contains all three words.",
          pseudoLine: 10,
          codeLine: 34,
          visual: [
            { kind: "answer", label: "return", value: "abcd", sub: "O(2^n · n²) time · O(2^n · n) space" },
          ],
        },
      ],
    },
  ],
};
