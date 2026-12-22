import type { Lesson } from "../../lib/types";

export const longestStringChain: Lesson = {
  question: 1048,
  statement:
    "You are given an array of `words`. A word `a` is a predecessor of `b` if inserting exactly one letter anywhere in `a` gives `b`. A word chain is a sequence of words where each word is a predecessor of the next. Return the length of the longest possible chain - each word may be used at most once, and the input order does not matter.",
  example: {
    input: 'words = ["a","b","ba","bca","bda","bdca"]',
    output: "4",
    explanation: 'One longest chain: "a" → "ba" → "bda" → "bdca". Another: "b" → "ba" → "bca" → "bdca".',
  },
  tags: ["Array", "Hash Table", "String", "Dynamic Programming", "Sorting"],
  approaches: [
    {
      id: "dfs",
      name: "Recursive predecessor search",
      tagline: "Longest chain ending at w = 1 + the best chain ending at any word obtained by deleting one letter.",
      time: "O(n · l!) worst case",
      space: "O(l) recursion",
      pseudocode: [
        "word_set = set(words)",
        "def chain(w):",
        "    best = 1",
        "    for i in range(len(w)):",
        "        pred = w[:i] + w[i+1:]",
        "        if pred in word_set:",
        "            best = max(best, chain(pred) + 1)",
        "    return best",
        "return max(chain(w) for w in words)",
      ],
      code: `def longest_str_chain(words):
    word_set = set(words)
    def chain(w):
        best = 1
        for i in range(len(w)):
            pred = w[:i] + w[i+1:]
            if pred in word_set:
                best = max(best, chain(pred) + 1)
        return best
    return max(chain(w) for w in words)`,
      steps: [
        {
          title: "The set answers “is this a word?”",
          body:
            "A chain ends at some word `w`, and the word before it must be `w` with one letter deleted. To test deletion candidates quickly, put all words in a set.\n\n`chain(w)` returns the longest chain ending at `w`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "b", "ba", "bca", "bda", "bdca"],
            },
            {
              kind: "hash",
              label: "word_set",
              entries: [
                { key: "a", value: "✓" },
                { key: "b", value: "✓" },
                { key: "ba", value: "✓" },
                { key: "bca", value: "✓" },
                { key: "bda", value: "✓" },
                { key: "bdca", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "chain('a'): delete the only letter",
          body:
            "For `w = 'a'`, `i = 0` deletes its only letter: `w[:0] + w[1:]` = `''`.\n\nIs `''` in the set? That lookup is the next decision.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "b", "ba", "bca", "bda", "bdca"],
              states: { 0: "active" },
              pointers: [{ name: "w", index: 0 }],
            },
            { kind: "vars", items: [{ name: "w", value: "a" }, { name: "i", value: "0" }, { name: "pred", value: "''" }] },
          ],
        },
        {
          title: "'' is not a word → chain('a') = 1",
          body:
            "The lookup misses, so the `if` body never runs. `best` stays 1 - a single word is always a chain of length 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "'' in word_set", value: "False", state: "muted" },
                { name: "chain('a')", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "chain('ba'): pred 'a' → 2",
          body:
            "`w = 'ba'`, `i = 0` → `pred = 'a'`, which **is** in the set. So the chain ending at `'a'` extends by one: `chain('a') + 1 = 1 + 1 = 2`.\n\n`best = max(1, 2) = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "b", "ba", "bca", "bda", "bdca"],
              states: { 0: "visited", 2: "active" },
              pointers: [{ name: "w", index: 2 }],
            },
            { kind: "vars", items: [{ name: "pred", value: "a" }] },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "best = max(1, 2) = 2",
            },
          ],
        },
        {
          title: "chain('ba'): pred 'b' → still 2",
          body:
            "`i = 1` → `pred = 'b'`, also a word. Compute the candidate: `chain('b') + 1 = 1 + 1 = 2`.\n\n`best = max(2, 2) = 2`. Every predecessor is fully re-solved, even if another branch already solved it.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "chain('bca'): pred 'ba' → 3",
          body:
            "Deleting from `'bca'`: `'ca'` (miss), `'ba'` (hit - chain 2), `'bc'` (miss).\n\nCandidate: `2 + 1 = 3` → `best = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "b", "ba", "bca", "bda", "bdca"],
              states: { 0: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "w", index: 3 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "chain('bca') = 3" },
          ],
        },
        {
          title: "chain('bdca'): pred 'bca' → 4",
          body:
            "`'bdca'` deletes to `'dca'` (miss), `'bca'` (hit - already solved as 3), `'bda'` (hit), `'bdc'` (miss).\n\nFirst candidate: `chain('bca') + 1 = 3 + 1 = 4` → `best = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "b", "ba", "bca", "bda", "bdca"],
              states: { 3: "visited", 5: "active" },
              pointers: [{ name: "w", index: 5 }],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "chain('bdca') = 4" },
          ],
        },
        {
          title: "chain('bdca'): pred 'bda' → max(4, 4)",
          body:
            "Second candidate: `chain('bda') + 1`. And `'bda'` also contains `'ba'` - so `chain('ba')` is solved a second time, once under `'bca'` and once under `'bda'`.\n\n`chain('bda') = 3`, so `max(4, 3 + 1) = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Where the exponential blow-up comes from",
            text: "Every call re-explores all chains below it. With many nested predecessors the same word is solved over and over - memoising would fix it.",
          },
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return the best chain = 4",
          body:
            "`max(chain(w) for w in words)` never exceeds 4 - the chains `a → ba → bda → bdca` and `b → ba → bca → bdca` both reach it.\n\nCorrect, but without memoisation the same words are re-solved along every path.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "4", sub: '"a" → "ba" → "bda" → "bdca"' }],
        },
      ],
    },
    {
      id: "sort-pairs",
      name: "Sort + all-pairs DP",
      tagline: "Sort by length, then for every word try every shorter word as a predecessor by deleting one letter.",
      time: "O(n² · l²)",
      space: "O(n · l)",
      pseudocode: [
        "words.sort(key=len)",
        "dp = {w: 1 for w in words}",
        "for w in words:",
        "    for v in words:",
        "        if len(v) != len(w) - 1:",
        "            continue",
        "        if any(w[:i] + w[i+1:] == v for i in range(len(w))):",
        "            dp[w] = max(dp[w], dp[v] + 1)",
        "return max(dp.values())",
      ],
      code: `def longest_str_chain(words):
    words.sort(key=len)
    dp = {w: 1 for w in words}
    for w in words:
        for v in words:
            if len(v) != len(w) - 1:
                continue
            if any(w[:i] + w[i+1:] == v for i in range(len(w))):
                dp[w] = max(dp[w], dp[v] + 1)
    return max(dp.values())`,
      steps: [
        {
          title: "Sort so predecessors come first",
          body:
            "Process words from short to long: when `w` is handled, every possible predecessor - one letter shorter - already has its final `dp` value.\n\n`dp[w]` = longest chain ending at `w`, initialised to 1 (the word alone). Sorted: `['a', 'b', 'ba', 'bca', 'bda', 'bdca']`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["a", "b", "ba", "bca", "bda", "bdca"],
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "ba", value: "1" },
                { key: "bca", value: "1" },
                { key: "bda", value: "1" },
                { key: "bdca", value: "1" },
              ],
            },
          ],
        },
        {
          title: "w = 'ba': keep only v of length 1",
          body:
            "For every `v`, first the cheap length filter: `len(v) != len(w) - 1`. For `w = 'ba'`, `len(w) - 1 = 1`, so `'a'` and `'b'` pass while `'ba'` and `'bdca'` are skipped with `continue`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["a", "b", "ba", "bca", "bda", "bdca"],
              states: { 0: "compare", 2: "active", 5: "out" },
              pointers: [
                { name: "v", index: 0, tone: "mint" },
                { name: "w", index: 2 },
              ],
            },
            { kind: "vars", items: [{ name: "len(w) - 1", value: "1" }] },
          ],
        },
        {
          title: "Delete each letter of 'ba' and compare",
          body:
            "`v = 'a'`: try `i = 0` → `w[:0] + w[1:]` = `'a'` - equal! Deleting the `b` turns `'ba'` into `'a'`, so `'a'` is a predecessor. `any` stops at the first hit.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "w = 'ba'",
              chars: true,
              values: ["b", "a"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "deleted", value: "'a'" }, { name: "v", value: "'a'" }] },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "predecessor found" },
          ],
        },
        {
          title: "dp['ba'] = max(1, 1 + 1) = 2",
          body:
            "The match means `v` is a predecessor, so the chain through `v` has length `dp[v] + 1 = 2`.\n\n`dp['ba'] = max(1, 2) = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "a", value: "1", state: "active" },
                { key: "b", value: "1" },
                { key: "ba", value: "2", state: "new" },
                { key: "bca", value: "1" },
                { key: "bda", value: "1" },
                { key: "bdca", value: "1" },
              ],
            },
            { kind: "calc", label: "dp['ba'] = max(1, dp['a'] + 1)", left: "1", op: "+", right: "1", result: "2", verdict: "match" },
          ],
        },
        {
          title: "w = 'bca': 'ba' matches → 3",
          body:
            "`w = 'bca'`, `v = 'ba'` (length 2 = 3 - 1). Deleting `'c'` gives `'ba'` → match.\n\n`dp['bca'] = max(1, dp['ba'] + 1) = max(1, 3) = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["a", "b", "ba", "bca", "bda", "bdca"],
              states: { 2: "compare", 3: "active" },
              pointers: [
                { name: "v", index: 2, tone: "mint" },
                { name: "w", index: 3 },
              ],
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "ba", value: "2", state: "active" },
                { key: "bca", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "match" },
          ],
        },
        {
          title: "w = 'bda': 'ba' matches → 3",
          body: "Same story: `'bda'` deletes to `'ba'`, so `dp['bda'] = max(1, 2 + 1) = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "ba", value: "2", state: "active" },
                { key: "bda", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "match" },
          ],
        },
        {
          title: "w = 'bdca': 'bca' matches → 4",
          body:
            "Length 4, so only length-3 words are tested. `v = 'bca'`: deleting `'d'` from `'bdca'` gives `'bca'` → match.\n\n`dp['bdca'] = max(1, 3 + 1) = 4`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "bca", value: "3", state: "active" },
                { key: "bdca", value: "4", state: "new" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match" },
          ],
        },
        {
          title: "w = 'bdca': 'bda' also matches → still 4",
          body:
            "`v = 'bda'`: deleting `'c'` gives `'bda'` → match too.\n\n`max(4, 3 + 1) = 4` - no change, but both predecessors were tried. Every pair is compared once: O(n² · l²) time.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "dp['bdca']", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return max(dp.values()) = 4",
          body:
            "The longest chain is 4, stored at `'bdca'`. Sorting guarantees every `dp[v]` was final when it was used - that is the whole trick.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "dp (final)",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "ba", value: "2" },
                { key: "bca", value: "3" },
                { key: "bda", value: "3" },
                { key: "bdca", value: "4", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n² · l²) time · O(n · l) space" },
          ],
        },
      ],
    },
    {
      id: "pred-hash",
      name: "Sort + predecessor hash",
      tagline: "Build each predecessor directly by deleting one letter, then look it up in dp - no scanning of all words.",
      time: "O(n · l²)",
      space: "O(n · l)",
      pseudocode: [
        "dp = {}                              # word -> longest chain ending at it",
        "for w in sorted(words, key=len):",
        "    best = 1",
        "    for i in range(len(w)):",
        "        pred = w[:i] + w[i+1:]",
        "        if pred in dp:",
        "            best = max(best, dp[pred] + 1)",
        "    dp[w] = best",
        "return max(dp.values())",
      ],
      code: `def longest_str_chain(words):
    dp = {}
    for w in sorted(words, key=len):
        best = 1
        for i in range(len(w)):
            pred = w[:i] + w[i+1:]
            if pred in dp:
                best = max(best, dp[pred] + 1)
        dp[w] = best
    return max(dp.values())`,
      steps: [
        {
          title: "Empty dp, same bottom-up order",
          body:
            "Instead of scanning all words to find predecessors, build each predecessor directly by deleting one letter - then look it up in `dp`.\n\n`dp` starts empty; words arrive sorted by length.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["a", "b", "ba", "bca", "bda", "bdca"],
            },
            { kind: "hash", label: "dp", entries: [], emptyHint: "nothing processed yet" },
          ],
        },
        {
          title: "w = 'a': pred '' misses → dp['a'] = 1",
          body:
            "`i = 0` → `pred = ''`. The lookup `'' in dp` fails, so `best` stays 1 and `dp['a'] = 1`.\n\n`'b'` behaves identically: `dp['b'] = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["a", "b", "ba", "bca", "bda", "bdca"],
              states: { 0: "active" },
              pointers: [{ name: "w", index: 0 }],
            },
            { kind: "vars", items: [{ name: "pred", value: "''" }, { name: "'' in dp", value: "False", state: "muted" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "w = 'ba': pred 'a' → 1 + 1 = 2",
          body:
            "`i = 0` → `pred = 'a'`, and `dp['a'] = 1`. Candidate: `dp[pred] + 1 = 2`, so `best = max(1, 2) = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["a", "b", "ba", "bca", "bda", "bdca"],
              states: { 0: "visited", 2: "active" },
              pointers: [{ name: "w", index: 2 }],
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "a", value: "1", state: "active" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match" },
          ],
        },
        {
          title: "w = 'ba': pred 'b' → max(2, 2) = 2",
          body:
            "`i = 1` → `pred = 'b'`, `dp['b'] = 1`, candidate 2. `max(2, 2)` stays 2, then `dp['ba'] = best = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1", state: "active" },
                { key: "ba", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "w = 'bca': pred 'ba' → 3",
          body:
            "Deleting `'c'` gives `'ba'` with `dp = 2`: `best = max(1, 2 + 1) = 3`. The other deletions `'ca'` and `'bc'` are not words - just failed lookups.\n\n`dp['bca'] = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["a", "b", "ba", "bca", "bda", "bdca"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "w", index: 3 }],
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "ba", value: "2", state: "active" },
                { key: "bca", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "match" },
          ],
        },
        {
          title: "w = 'bda': pred 'ba' → 3",
          body:
            "`'da'` misses, `'ba'` hits with 2 → `best = 3`, `'bd'` misses.\n\n`dp['bda'] = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "ba", value: "2", state: "active" },
                { key: "bda", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "match" },
          ],
        },
        {
          title: "w = 'bdca': pred 'bca' → 4",
          body:
            "`'dca'` misses; `'bca'` hits with 3 → `best = max(1, 3 + 1) = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["a", "b", "ba", "bca", "bda", "bdca"],
              states: { 3: "visited", 5: "active" },
              pointers: [{ name: "w", index: 5 }],
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "bca", value: "3", state: "active" },
                { key: "bdca", value: "4", state: "new" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match" },
          ],
        },
        {
          title: "w = 'bdca': pred 'bda' → max(4, 4)",
          body:
            "`'bda'` hits too: `3 + 1 = 4`, no improvement. `'bdc'` misses.\n\n`dp['bdca'] = 4`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "bda", value: "3", state: "active" },
                { key: "bdca", value: "4", state: "found" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Return max = 4",
          body:
            "Every word is processed once and does O(l²) slicing work → O(n · l²) time, O(n · l) space for the map - the expected interview solution.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "dp (final)",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "ba", value: "2" },
                { key: "bca", value: "3" },
                { key: "bda", value: "3" },
                { key: "bdca", value: "4", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n · l²) time · O(n · l) space" },
          ],
        },
      ],
    },
  ],
};
