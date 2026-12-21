import type { Lesson } from "../../lib/types";

export const wordBreak: Lesson = {
  question: 139,
  statement:
    "Given a string `s` and a dictionary `wordDict`, return `true` if `s` can be segmented into a sequence of one or more dictionary words. Words may be reused any number of times, and the whole string must be covered in order.",
  example: {
    input: 's = "leetcode", wordDict = ["leet", "code"]',
    output: "true",
    explanation: '"leetcode" = "leet" + "code".',
  },
  tags: ["String", "Dynamic Programming", "Hash Table", "Memoization"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try every prefix that is a word and recurse on the rest - no memory, no pruning.",
      time: "O(2ⁿ) worst case",
      space: "O(n) call stack",
      pseudocode: [
        "def can(start):",
        "    if start == len(s): return True",
        "    for end in start+1 .. len(s):",
        "        if s[start:end] in wordDict and can(end):",
        "            return True",
        "    return False",
        "return can(0)",
      ],
      code: `def word_break(s, words):
    def can(start):
        if start == len(s):
            return True
        for end in range(start + 1, len(s) + 1):
            if s[start:end] in words and can(end):
                return True
        return False
    return can(0)`,
      steps: [
        {
          title: "can(0): where can we cut?",
          body:
            "`can(start)` answers: can `s[start:]` be split into words? From `start`, every possible next word is tried by growing `end` - each `end` proposes the chunk `s[start:end]`.\n\nAt `start = 0` the first candidate is just `'l'` - the window highlights it.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "can(0)", args: "start = 0", state: "active" }],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "hash",
              label: "wordDict",
              entries: [
                { key: "leet", value: "✓" },
                { key: "code", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "'l' is not a word → extend",
          body:
            "Check `'l'` against the dictionary: not a word. So no cut after one character; `end` grows and tries `'le'`, `'lee'` the same way.\n\nOnly a real word may open a recursive call.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "compare" },
              pointers: [{ name: "end", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "hash",
              label: "wordDict",
              entries: [
                { key: "leet", value: "✓", state: "muted" },
                { key: "code", value: "✓", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[0:1]", value: "'l'" },
                { name: "in wordDict", value: "False" },
              ],
            },
          ],
        },
        {
          title: "'leet' matches → recurse at 4",
          body:
            "At `end = 4`, `s[0:4] = 'leet'` is in the dictionary. The `and` short-circuits: the first half is true, so `can(4)` is called to break `'code'`.\n\nA new frame is pushed on top of the stack.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "end", index: 3 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "wordDict",
              entries: [
                { key: "leet", value: "✓", state: "found" },
                { key: "code", value: "✓", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can(4)", args: "start = 4", state: "active" },
                { name: "can(0)", args: "start = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "can(4): 'code' matches → can(8)",
          body:
            "From 4: `'c'`, `'co'`, `'cod'` all miss, then at `end = 8` the chunk `'code'` is a word. Recurse once more.\n\nThe stack now holds the whole chain of decisions that got us here.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 4: "visited", 5: "visited", 6: "visited", 7: "found" },
              pointers: [{ name: "end", index: 7 }],
              window: { from: 4, to: 7 },
            },
            {
              kind: "hash",
              label: "wordDict",
              entries: [
                { key: "leet", value: "✓", state: "muted" },
                { key: "code", value: "✓", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can(8)", args: "start = 8", state: "active" },
                { name: "can(4)", args: "start = 4", state: "waiting" },
                { name: "can(0)", args: "start = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: start == len(s)",
          body:
            "`start = 8` equals `len(s)`: nothing is left to cover, and an empty remainder is trivially breakable. Return `True` - this is the base case that stops the recursion.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can(8)", args: "start = 8", state: "returning" },
                { name: "can(4)", args: "start = 4", state: "waiting" },
                { name: "can(0)", args: "start = 0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "8" },
                { name: "len(s)", value: "8" },
                { name: "remaining", value: "''", state: "found" },
              ],
            },
          ],
        },
        {
          title: "True bubbles all the way up",
          body:
            "`can(8)` returned True, so the `if` in `can(4)` succeeds and it returns True - and `can(0)` does the same. The first successful chain wins immediately.\n\nOn adversarial input - say `'aaaa…ab'` with `['a', 'aa']` - the same suffixes are re-solved exponentially many times. That is what the next approach fixes.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [
                { name: "can(0)", state: "returning" },
                { name: "can(4)", state: "returning" },
                { name: "can(8)", state: "done" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: '"leet" + "code"' },
          ],
        },
      ],
    },
    {
      id: "memoized",
      name: "Memoized recursion",
      tagline: "Same recursion, but remember every start index that already failed so no suffix is solved twice.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "memo = {}",
        "def can(start):",
        "    if start == len(s): return True",
        "    if start in memo: return memo[start]",
        "    for end in start+1 .. len(s):",
        "        if s[start:end] in wordDict and can(end):",
        "            memo[start] = True",
        "            return True",
        "    memo[start] = False",
        "    return False",
        "return can(0)",
      ],
      code: `def word_break(s, words):
    memo = {}
    def can(start):
        if start == len(s):
            return True
        if start in memo:
            return memo[start]
        for end in range(start + 1, len(s) + 1):
            if s[start:end] in words and can(end):
                memo[start] = True
                return True
        memo[start] = False
        return False
    return can(0)`,
      steps: [
        {
          title: "can(0): 'cat' matches → can(3)",
          body:
            "Same recursion plus a `memo` dictionary. Trace `s = 'catsandog'` with `['cats', 'dog', 'sand', 'and', 'cat']`.\n\nFrom 0 the first word found is `'cat'` (end = 3), so recurse on the remainder `'sandog'`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can(3)", args: "start = 3", state: "active" },
                { name: "can(0)", args: "start = 0", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "o", "g"],
              states: { 0: "visited", 1: "visited", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
          ],
        },
        {
          title: "can(3): 'sand' matches → can(7)",
          body:
            "From 3: `'s'`, `'sa'`, `'san'` miss, `'sand'` hits at end = 7. Recurse on `'og'`.\n\nThree frames deep - nothing has been cached yet.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can(7)", args: "start = 7", state: "active" },
                { name: "can(3)", args: "start = 3", state: "waiting" },
                { name: "can(0)", args: "start = 0", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "o", "g"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "found" },
              window: { from: 3, to: 6 },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
          ],
        },
        {
          title: "can(7): 'og' fails → memo[7] = False",
          body:
            "From 7: `'o'` and `'og'` are both non-words. The loop ends, so `memo[7] = False` is written before returning.\n\nThat cached False is the whole point: this suffix is now solved forever.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can(7)", args: "start = 7", state: "returning" },
                { name: "can(3)", args: "start = 3", state: "waiting" },
                { name: "can(0)", args: "start = 0", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "o", "g"],
              states: { 7: "compare", 8: "compare" },
              window: { from: 7, to: 8 },
            },
            { kind: "hash", label: "memo", entries: [{ key: "7", value: "False", state: "new" }] },
          ],
        },
        {
          title: "can(3) exhausts → memo[3] = False",
          body:
            "Back in `can(3)`: `'sando'` and `'sandog'` fail too, so `memo[3] = False`. Only then does `can(0)` continue with its next candidate.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can(3)", args: "start = 3", state: "returning" },
                { name: "can(0)", args: "start = 0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "7", value: "False" },
                { key: "3", value: "False", state: "new" },
              ],
            },
          ],
        },
        {
          title: "can(0): next candidate 'cats' → can(4)",
          body:
            "`can(0)` was not done: after `'cat'` failed it keeps extending. `'cats'` is a word at end = 4, so recurse on `'andog'`.\n\nThis opens the second branch that will revisit index 7.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can(4)", args: "start = 4", state: "active" },
                { name: "can(0)", args: "start = 0", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "o", "g"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "7", value: "False" },
                { key: "3", value: "False" },
              ],
            },
          ],
        },
        {
          title: "can(4): 'and' → can(7) is cached",
          body:
            "From 4: `'and'` is a word at end = 7. But before looping, `can(7)` checks `7 in memo` - it is, with value False - and returns instantly.\n\nWithout the memo the suffix `'og'` would be explored again from scratch.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can(7)", args: "memo hit", state: "returning" },
                { name: "can(4)", args: "start = 4", state: "waiting" },
                { name: "can(0)", args: "start = 0", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "o", "g"],
              states: { 4: "visited", 5: "visited", 6: "found" },
              window: { from: 4, to: 6 },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "7", value: "False", state: "found" },
                { key: "3", value: "False" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "memo[7]", value: "False - hit", state: "found" }],
            },
          ],
        },
        {
          title: "All branches die → False",
          body:
            "`can(4)` caches False after `'ando'` and `'andog'` fail, and `can(0)` runs out of candidates and caches False too. `return can(0)` gives False.\n\nEach start index is now solved once, so the work drops from exponential to O(n²) substring checks.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "0", value: "False" },
                { key: "3", value: "False" },
                { key: "4", value: "False" },
                { key: "7", value: "False" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "can(0)", args: "returning False", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "False", sub: "no segmentation of 'catsandog'" },
          ],
        },
      ],
    },
    {
      id: "dp",
      name: "Bottom-up DP",
      tagline: "dp[i] = the prefix of length i is breakable. Fill it left to right, bounded by the longest word.",
      time: "O(n · max_len)",
      space: "O(n)",
      pseudocode: [
        "n = len(s)",
        "max_len = longest word",
        "dp = [False] * (n + 1)",
        "dp[0] = True",
        "for i in 1 .. n:",
        "    for l in 1 .. min(i, max_len):",
        "        if dp[i - l] and s[i - l:i] in wordDict:",
        "            dp[i] = True",
        "            break",
        "return dp[n]",
      ],
      code: `def word_break(s, words):
    n = len(s)
    max_len = max(len(w) for w in words)
    dp = [False] * (n + 1)
    dp[0] = True
    for i in range(1, n + 1):
        for l in range(1, min(i, max_len) + 1):
            if dp[i - l] and s[i - l:i] in words:
                dp[i] = True
                break
    return dp[n]`,
      steps: [
        {
          title: "dp[i] = can s[:i] be broken?",
          body:
            "Bottom-up instead of recursion: `dp[i]` means the prefix of length `i` can be segmented. `dp[0] = True` because the empty prefix needs no words.\n\nThe array has `n + 1` cells - one per cut position - and `max_len = 4` bounds the inner loop.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "found" },
              caption: "dp[i] covers s[:i] · dp[0] is the empty prefix",
            },
            {
              kind: "hash",
              label: "wordDict",
              entries: [
                { key: "leet", value: "✓" },
                { key: "code", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "max_len", value: "4" }] },
          ],
        },
        {
          title: "i = 1: 'l' is not a word",
          body:
            "For each `i`, try word lengths `l = 1 … min(i, max_len)`. The guard `dp[i - l]` asks whether a breakable prefix ends right before the chunk.\n\n`i = 1, l = 1`: `dp[0]` is True, so check `s[0:1] = 'l'` - not in the dictionary, so `dp[1]` stays False.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "compare" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "l", value: "1" },
                { name: "chunk", value: "'l'" },
                { name: "dp[i - l]", value: "dp[0] = True" },
                { name: "in dict", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2, 3: 'le', 'lee' still miss",
          body:
            "`i = 2`: only `l = 2` passes the guard (`dp[0]`), chunk `'le'` - miss. `i = 3`: `l = 3`, chunk `'lee'` - miss. The other lengths are skipped because `dp[i - l]` is False.\n\nNo prefix of length 1-3 can be built, so `dp[1..3]` stay False.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "compare", 2: "compare" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "visited", 1: "out", 2: "out", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i = 2 · 'le'", value: "miss" },
                { name: "i = 3 · 'lee'", value: "miss" },
              ],
            },
          ],
        },
        {
          title: "i = 4: chunk 'leet' is a word",
          body:
            "`i = 4, l = 4`: the guard `dp[0]` is True and the chunk `s[0:4] = 'leet'` is in the dictionary - both conditions hold.\n\nThe check comes first; marking comes next.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "wordDict",
              entries: [
                { key: "leet", value: "✓", state: "found" },
                { key: "code", value: "✓", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "'leet'",
              op: "in",
              right: "wordDict",
              result: "True",
              verdict: "match",
              verdictText: "dp[0] is True and 'leet' is a word",
            },
          ],
        },
        {
          title: "Mark dp[4] = True and break",
          body:
            "`dp[4] = True`: `'leetcode'[:4]` can be broken as `'leet'`. `break` stops the inner loop - longer `l` values cannot help this `i` anymore.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "T", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "visited", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "dp[4]", value: "True", state: "found" },
                { name: "break", value: "stop the l loop" },
              ],
            },
          ],
        },
        {
          title: "i = 5..7: 'c', 'co', 'cod' miss",
          body:
            "Each later `i` retries from the newest True cell, `dp[4]`: `i = 5` checks `'c'`, `i = 6` checks `'co'`, `i = 7` checks `'cod'`. All miss.\n\nIt is the word `'code'` failing one character short, three times.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 4: "compare", 5: "compare", 6: "compare" },
              window: { from: 4, to: 6 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "T", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 4: "visited", 5: "out", 6: "out", 7: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i = 5 · 'c'", value: "miss" },
                { name: "i = 6 · 'co'", value: "miss" },
                { name: "i = 7 · 'cod'", value: "miss" },
              ],
            },
          ],
        },
        {
          title: "i = 8: chunk 'code' is a word",
          body:
            "`i = 8, l = 4`: `dp[4]` is True and `s[4:8] = 'code'` is a dictionary word. The same pattern as `'leet'` - a breakable prefix plus one word covers the string.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 4: "visited", 5: "visited", 6: "visited", 7: "compare" },
              window: { from: 4, to: 7 },
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "T", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 4: "visited", 8: "active" },
              pointers: [{ name: "i", index: 8 }],
            },
            {
              kind: "hash",
              label: "wordDict",
              entries: [
                { key: "leet", value: "✓", state: "muted" },
                { key: "code", value: "✓", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "'code'",
              op: "in",
              right: "wordDict",
              result: "True",
              verdict: "match",
              verdictText: "dp[4] is True and 'code' is a word",
            },
          ],
        },
        {
          title: "Mark dp[8] = True",
          body:
            "Set `dp[8] = True` and break. The inner loop stops, and the outer loop has no more `i` to visit.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "T", "F", "F", "F", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "found", 4: "found", 8: "found" },
              pointers: [{ name: "i", index: 8 }],
            },
            {
              kind: "vars",
              items: [{ name: "dp[8]", value: "True", state: "found" }],
            },
          ],
        },
        {
          title: "Return dp[n] = True",
          body:
            "Return `dp[8] = True`: `'leetcode'` can be segmented. Time is O(n · max_len) with O(1) set lookups, space O(n).\n\nThe DP never re-solves a prefix - each cell is filled once.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: ["T", "F", "F", "F", "T", "F", "F", "F", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "found", 4: "found", 8: "found" },
              caption: "True exactly at the cut positions 0, 4 and 8",
            },
            { kind: "answer", label: "return", value: "True", sub: '"leet" + "code" · O(n · max_len)' },
          ],
        },
      ],
    },
  ],
};
