import type { Lesson } from "../../lib/types";

export const longestSubsequenceRepeatedKTimes: Lesson = {
  question: 2014,
  statement:
    "Given a string `s` and an integer `k`, return the longest subsequence of `s` that can be written as `seq` repeated `k` times (`seq + seq + ... + seq`). If several answers have the same length, return the lexicographically largest one. Return `\"\"` if no such subsequence exists.",
  example: {
    input: 's = "letsleetcode", k = 2',
    output: '"let"',
    explanation:
      '"let" repeated twice is "letlet", a subsequence of "letsleetcode" (l e t at 0-2, l e t at 4-7). No longer repeated subsequence exists, so "let" is the answer.',
  },
  tags: ["String", "Backtracking", "Breadth-First Search", "Counting"],
  approaches: [
    {
      id: "enumerate-all",
      name: "Enumerate every candidate",
      tagline:
        "Maximum length is n / k, so just try every string up to that length and keep the best valid one.",
      time: "O(26^(n/k) · n)",
      space: "O(n)",
      pseudocode: [
        "allowed = {c in s : s.count(c) >= k}",
        'best = ""',
        "for length in 1 .. len(s) // k:",
        "    for cand in product(allowed, repeat=length):",
        "        if is_subsequence(cand * k, s):",
        "            best = longer(best, cand)   # length, then lexicographic",
        "return best",
      ],
      code: `from itertools import product

def longest_subsequence_repeated_k(s, k):
    allowed = sorted({c for c in s if s.count(c) >= k})

    def repeated(cand):
        it = iter(s)
        return all(c in it for c in cand * k)

    best = ""
    for length in range(1, len(s) // k + 1):
        for combo in product(allowed, repeat=length):
            cand = "".join(combo)
            if repeated(cand) and (len(cand), cand) > (len(best), best):
                best = cand
    return best`,
      steps: [
        {
          title: "Bound the answer: length ≤ 6",
          body:
            "If `seq` is repeated `k = 2` times inside a 12-character string, `seq` itself can be at most `12 // 2 = 6` characters long. And every character of `seq` must appear at least `k` times in `s` - here only `e` (4), `l` (2) and `t` (2) qualify.\n\nSo the search space is all strings over `{e, l, t}` with length 1 to 6 - small enough to enumerate literally.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "e", value: "4", state: "found" },
                { key: "l", value: "2", state: "found" },
                { key: "t", value: "2", state: "found" },
                { key: "s", value: "1", state: "muted" },
                { key: "c", value: "1", state: "muted" },
                { key: "o", value: "1", state: "muted" },
                { key: "d", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "max length", value: "6" },
                { name: "allowed", value: "{e, l, t}" },
              ],
            },
          ],
        },
        {
          title: "Length 1: \"t\" matches \"tt\"",
          body:
            "For `cand = \"t\"` the target is `\"tt\"`: scan `s` and take the first t (index 2), then the next t (index 7). Both were found, so \"t\" is repeated twice.\n\nAfter trying e, l and t, all three are valid and the lexicographically largest single letter is `t`, so `best = \"t\"`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s · target \"tt\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 2: "found", 7: "found" },
              caption: "first t at 2, second t at 7",
            },
            { kind: "vars", items: [{ name: "cand", value: '"t"' }, { name: "best", value: '"t"', state: "found" }] },
          ],
        },
        {
          title: "A length-2 rejection: \"tl\"",
          body:
            "Target `\"tltl\"`: match t at 2, l at 4, t at 7 - and then we need one more l, but no l exists after index 7.\n\nThe greedy scan is optimal for subsequence checks: always taking the earliest match leaves the most room for the rest. It failed, so \"tl\" is rejected.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s · target \"tltl\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 2: "found", 4: "found", 7: "found" },
              caption: "no l left after index 7 → reject",
            },
          ],
        },
        {
          title: "Length 2: \"te\" succeeds",
          body:
            "Target `\"tete\"`: t at 2, e at 5, t at 7, e at 11 - all four matched. So \"te\" is valid, and since it is the same length as the previous best \"lt\" but lexicographically larger, it becomes the new best.\n\n`best = \"te\"`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s · target \"tete\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 2: "found", 5: "found", 7: "found", 11: "found" },
            },
            { kind: "vars", items: [{ name: "cand", value: '"te"' }, { name: "best", value: '"te"', state: "found" }] },
          ],
        },
        {
          title: "Length 3: \"let\" succeeds",
          body:
            "Target `\"letlet\"`: l at 0, e at 1, t at 2, then l at 4, e at 5, t at 7. Six matches - \"let\" is repeated twice.\n\n`best` grows to `\"let\"`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s · target \"letlet\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 4: "found", 5: "found", 7: "found" },
            },
            { kind: "vars", items: [{ name: "cand", value: '"let"' }, { name: "best", value: '"let"', state: "found" }] },
          ],
        },
        {
          title: "Length 4+: nothing survives",
          body:
            "A length-4 candidate needs 8 characters in the target, and a letter can appear in it at most `count(letter) // k` times: e ≤ 2, l ≤ 1, t ≤ 1. That sums to exactly 4, so every length-4 candidate is a permutation of `\"eelt\"`: target `\"eelteelt\"` matches e at 1, e at 5, and then needs an l - none remains after index 5. Every permutation fails the same way, and lengths 5-6 are impossible, so the product loop just exhausts itself.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s · target \"eelteelt\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 1: "found", 5: "found" },
              caption: "two e's matched, no l after index 5 → reject",
            },
          ],
        },
        {
          title: "Return \"let\"",
          body:
            "Every candidate up to length 6 was tried and `\"let\"` is the longest valid one.\n\nThe enumeration is correct but wasteful: most candidates die because a short prefix is already impossible. The next approaches fix exactly that.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: '"let"', sub: "longest, then lexicographically largest" }],
        },
      ],
    },
    {
      id: "bfs-pruning",
      name: "BFS with prefix pruning",
      tagline:
        "Build candidates one letter at a time and only extend the ones that are already valid - invalid prefixes can never recover.",
      time: "O(n · (n/k)!)",
      space: "O((n/k)!)",
      pseudocode: [
        "letters = [c for c in counts if counts[c] >= k]",
        'best, level = "", [""]',
        "while level:",
        "    nxt = []",
        "    for prefix in level:",
        "        for c in letters:",
        "            cand = prefix + c",
        "            if cand * k is a subsequence of s:",
        "                nxt.append(cand)",
        "                best = max(best, cand)",
        "    level = nxt",
        "return best",
      ],
      code: `from collections import Counter

def longest_subsequence_repeated_k(s, k):
    cnt = Counter(s)
    letters = sorted(c for c in cnt if cnt[c] >= k)

    def repeated(cand):
        it = iter(s)
        return all(c in it for c in cand * k)

    best, level = "", [""]
    while level:
        nxt = []
        for prefix in level:
            for c in letters:
                cand = prefix + c
                if repeated(cand):
                    nxt.append(cand)
                    if (len(cand), cand) > (len(best), best):
                        best = cand
        level = nxt
    return best`,
      steps: [
        {
          title: "Level 0: just the empty prefix",
          body:
            "Instead of enumerating blindly, grow strings level by level: level `L` holds every **valid** candidate of length L, and level L+1 is built by appending one allowed letter.\n\nThe key invariant: if `cand` is not repeated k times, no extension of it can be either - `cand` is a prefix of every extension. So invalid prefixes are dropped forever. Start with `level = [\"\"]` and `best = \"\"`.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "letters with count ≥ 2",
              entries: [
                { key: "e", value: "4", state: "found" },
                { key: "l", value: "2", state: "found" },
                { key: "t", value: "2", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: '[""]' },
                { name: "best", value: '""' },
              ],
            },
          ],
        },
        {
          title: "Level 1: e, l, t all pass",
          body:
            "Append each letter to the empty prefix: `\"ee\"`, `\"ll\"` and `\"tt\"` are all subsequences of `s` (for example t at 2 and t at 7).\n\n`level = [e, l, t]` and the lexicographically largest, `best = \"t\"`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s · first repeats",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 4: "found", 5: "found", 7: "found" },
              caption: "ll at 0,4 · ee at 1,5 · tt at 2,7",
            },
            { kind: "vars", items: [{ name: "level", value: '["e", "l", "t"]' }, { name: "best", value: '"t"', state: "found" }] },
          ],
        },
        {
          title: "From \"e\": \"el\" dies",
          body:
            "Extend the first prefix: `\"el\"` needs target `\"elel\"`. Match e at 1, l at 4, e at 5 - then there is no l left.\n\nSo `\"el\"` never enters the next level. Its children are never even considered - that is the pruning.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s · target \"elel\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 1: "found", 4: "found", 5: "found" },
              caption: "no l after index 5 → drop \"el\"",
            },
          ],
        },
        {
          title: "From \"e\": \"ee\" and \"et\" survive",
          body:
            "`\"ee\"`: e at 1, e at 5 → valid. `\"et\"`: e at 1, t at 2, e at 5, t at 7 → valid.\n\nSo the next level starts as `[ee, et]`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s · target \"etet\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 1: "found", 2: "found", 5: "found", 7: "found" },
            },
            { kind: "vars", items: [{ name: "nxt so far", value: '["ee", "et"]' }] },
          ],
        },
        {
          title: "Level 2: five prefixes, best \"te\"",
          body:
            "Continuing through l and t: `\"le\"`, `\"lt\"` and `\"te\"` are valid, while `\"ll\"`, `\"tl\"` and `\"tt\"` die (not enough l's or t's).\n\n`level = [ee, et, le, lt, te]` and the largest is `\"te\"`.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "s · target \"tete\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 2: "found", 5: "found", 7: "found", 11: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: "[ee, et, le, lt, te]" },
                { name: "best", value: '"te"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Level 3: \"ete\" and \"let\" survive",
          body:
            "Extending level 2, only two children pass: `\"ete\"` from `\"et\"` (e t e e t e) and `\"let\"` from `\"le\"` (l e t l e t).\n\nBoth have length 3, and `\"let\"` is larger, so `best = \"let\"`.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "s · target \"letlet\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 4: "found", 5: "found", 7: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: "[ete, let]" },
                { name: "best", value: '"let"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Level 4: every extension dies",
          body:
            "Try to extend `\"ete\"` with e: target `\"eteeetee\"` matches e t e e at 1, 2, 5, 6 and e at 11 - then a t is needed and none remains. The other extensions fail the same way.\n\n`level` becomes empty, the `while` loop ends.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s · target \"eteeetee\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 1: "found", 2: "found", 5: "found", 6: "found", 11: "found" },
              caption: "no t after index 11 → drop the prefix",
            },
            { kind: "vars", items: [{ name: "level", value: "[]" }] },
          ],
        },
        {
          title: "Return \"let\"",
          body:
            "The last non-empty level gave the final answer. The search visited only valid prefixes, but it still explored all of them and kept a whole level in memory at once.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [{ kind: "answer", label: "return", value: '"let"', sub: "O(n · (n/k)!) time" }],
        },
      ],
    },
    {
      id: "dfs-backtracking",
      name: "Backtracking with counts",
      tagline:
        "Track how many of each letter remain, try letters from z to a, and the first deep valid string is the answer.",
      time: "O(n · (n/k)!)",
      space: "O(n/k)",
      pseudocode: [
        "cnt = Counter(s)",
        'best = ""',
        "def dfs(cur):",
        "    if cur * k is not a subsequence of s: return",
        "    if len(cur) > len(best): best = cur",
        "    for c from 'z' down to 'a':",
        "        if cnt[c] < k: continue",
        "        cnt[c] -= k",
        "        dfs(cur + c)",
        "        cnt[c] += k",
        'dfs("")',
        "return best",
      ],
      code: `from collections import Counter

def longest_subsequence_repeated_k(s, k):
    cnt = Counter(s)

    def repeated(cand):
        it = iter(s)
        return all(c in it for c in cand * k)

    best = ""
    def dfs(cur):
        nonlocal best
        if not repeated(cur):
            return
        if len(cur) > len(best):
            best = cur
        for c in sorted(cnt, reverse=True):
            if cnt[c] >= k:
                cnt[c] -= k
                dfs(cur + c)
                cnt[c] += k

    dfs("")
    return best`,
      steps: [
        {
          title: "Only letters with count ≥ k",
          body:
            "Backtracking builds one candidate at a time. Before extending with a letter, check that at least `k` copies are still unused - using a letter consumes `k` of its count, because the next copy of `seq` must repeat it.\n\nHere e: 4, l: 2, t: 2, so all three can be used; the maximum depth is 6.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "cnt (remaining)",
              entries: [
                { key: "e", value: "4", state: "found" },
                { key: "l", value: "2", state: "found" },
                { key: "t", value: "2", state: "found" },
                { key: "s", value: "1", state: "muted" },
                { key: "c", value: "1", state: "muted" },
                { key: "o", value: "1", state: "muted" },
                { key: "d", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "best", value: '""' },
              ],
            },
          ],
        },
        {
          title: "Try \"t\" first",
          body:
            "The loop goes from `z` down to `a`, so among the usable letters t comes first. `cnt[t] = 2 ≥ 2` → use it: `cnt[t]` drops to 0 and we recurse with `\"t\"`.\n\n`\"tt\"` is a subsequence (t at 2 and 7), so the call is valid and `best = \"t\"`.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'dfs("t")', args: "cnt[t] = 0", state: "active" },
                { name: 'dfs("")', args: "best = \"t\"", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "cnt (remaining)",
              entries: [
                { key: "e", value: "4" },
                { key: "l", value: "2" },
                { key: "t", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: '"t"', state: "found" }] },
          ],
        },
        {
          title: "From \"t\", try \"tl\"",
          body:
            "Inside `dfs(\"t\")` the loop restarts at t: `cnt[t] = 0 < 2`, skip. Next is l: `cnt[l] = 2`, so use it and check `\"tl\"`. Target `\"tltl\"` matches t at 2, l at 4, t at 7 - and then needs an l that does not exist.\n\nThe call returns immediately and `cnt[l]` is restored to 2.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s · target \"tltl\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 2: "found", 4: "found", 7: "found" },
              caption: "no l after index 7 → prune this branch",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'dfs("tl")', args: "invalid", state: "returning" },
                { name: 'dfs("t")', state: "active" },
                { name: 'dfs("")', state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "\"te\" works, best = \"te\"",
          body:
            "Back in `dfs(\"t\")`, next letter is e: `cnt[e] = 4 ≥ 2`, use it and recurse with `\"te\"`. Target `\"tete\"` matches t2, e5, t7, e11 → valid.\n\nLength 2 beats length 1, so `best = \"te\"`. This branch will be explored deeper before we return to it.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s · target \"tete\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 2: "found", 5: "found", 7: "found", 11: "found" },
            },
            { kind: "vars", items: [{ name: "cur", value: '"te"' }, { name: "best", value: '"te"', state: "found" }] },
          ],
        },
        {
          title: "\"tee\" fails → dead end",
          body:
            "Inside `dfs(\"te\")`: letter l gives `\"tel\"` (target `\"teltel\"` - no l after e5), and letter e gives `\"tee\"`. For `\"tee\"` the target is `\"teetee\"`: t2, e5, e6, t7, e11 - and the final e is missing.\n\nBoth children die, so the whole `\"te\"` subtree ends. Counts are restored on the way out.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s · target \"teetee\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 2: "found", 5: "found", 6: "found", 7: "found", 11: "found" },
              caption: "five of six matched → reject",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'dfs("tee")', args: "invalid", state: "returning" },
                { name: 'dfs("te")', state: "returning" },
                { name: 'dfs("")', state: "active" },
              ],
            },
          ],
        },
        {
          title: "Back to root: \"lt\" is valid",
          body:
            "The whole t-branch is done. Root tries l: `\"ll\"` is valid (l at 0 and 4), so `dfs(\"l\")` runs - but `best` stays `\"te\"`, because 1 is not longer than 2.\n\nFrom `\"l\"`, letter t comes first: `\"ltlt\"` matches l0, t2, l4, t7 → `\"lt\"` is valid too, still not longer than 2.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'dfs("lt")', state: "active" },
                { name: 'dfs("l")', state: "active" },
                { name: 'dfs("")', args: "best = \"te\"", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "cur", value: '"lt"' }, { name: "best", value: '"te"' }] },
          ],
        },
        {
          title: "\"let\" found → best = \"let\"",
          body:
            "From `\"lt\"` the next usable letter is e → `\"lte\"`, which fails (l t e, then no l for the second copy). Back in `dfs(\"l\")`, letter e is tried: `\"le\"` is valid, and from it t gives `\"let\"` → target `\"letlet\"` matches l0, e1, t2, l4, e5, t7.\n\nLength 3 beats 2: `best = \"let\"`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s · target \"letlet\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 4: "found", 5: "found", 7: "found" },
            },
            { kind: "vars", items: [{ name: "cur", value: '"let"' }, { name: "best", value: '"let"', state: "found" }] },
          ],
        },
        {
          title: "No length-4 extension survives",
          body:
            "Inside `dfs(\"let\")` only e has copies left (`cnt[e] = 2`): `\"lete\"` needs target `\"letelete\"` - l0, e1, t2, e5, then no l. It fails.\n\nOther branches (root e → et → ete, ...) find nothing longer, so the maximum stays 3. Since letters are tried from z down to a, the first valid string of a given length is the largest one.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s · target \"letelete\"",
              values: ["l", "e", "t", "s", "l", "e", "e", "t", "c", "o", "d", "e"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 5: "found" },
              caption: "no l after index 5 → reject",
            },
            { kind: "vars", items: [{ name: "best", value: '"let"' }] },
          ],
        },
        {
          title: "Return \"let\"",
          body:
            "The recursion is exhausted. `\"let\"` is the longest repeated subsequence and, being the first found at length 3, also the lexicographically largest.\n\nNo level lists are stored - only the current string and the counts - so space is O(n/k) instead of O((n/k)!).",
          pseudoLine: 12,
          codeLine: 24,
          visual: [{ kind: "answer", label: "return", value: '"let"', sub: "O(n · (n/k)!) time · O(n/k) space" }],
        },
      ],
    },
  ],
};
