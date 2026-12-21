import type { Lesson } from "../../lib/types";

export const wordBreakII: Lesson = {
  question: 140,
  statement:
    "Given a string `s` and a dictionary `wordDict`, return every sentence that can be built by splitting `s` into dictionary words joined by single spaces. Dictionary words may be reused any number of times, and the answer may be returned in any order.",
  example: {
    input: 's = "catsanddog", wordDict = ["cat", "cats", "and", "sand", "dog"]',
    output: '["cats and dog", "cat sand dog"]',
    explanation: 'Exactly two segmentations exist: "cats" + "and" + "dog" and "cat" + "sand" + "dog".',
  },
  tags: ["Hash Table", "String", "Dynamic Programming", "Backtracking", "Memoization"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try every prefix that is a word, recurse on the rest, and collect complete sentences.",
      time: "O(n · 2ⁿ) worst case",
      space: "O(n) recursion depth",
      pseudocode: [
        "def dfs(start, path):",
        "    if start == len(s):",
        '        result.append(" ".join(path)); return',
        "    for end in range(start, len(s)):",
        "        word = s[start:end + 1]",
        "        if word in wordDict:",
        "            dfs(end + 1, path + [word])",
        "return dfs(0, [])",
      ],
      code: `def word_break_ii(s, wordDict):
    words = set(wordDict)
    result = []

    def dfs(start, path):
        if start == len(s):
            result.append(" ".join(path))
            return
        for end in range(start, len(s)):
            word = s[start:end + 1]
            if word in words:
                dfs(end + 1, path + [word])

    dfs(0, [])
    return result`,
      steps: [
        {
          title: "Every prefix is a candidate",
          body:
            "A sentence is built word by word. At position `start`, try every prefix `s[start:end+1]`: if it is a dictionary word, recurse on what remains with that word appended to `path`.\n\nThe dictionary is a set, so each membership test is fast. Nothing is remembered between branches - each call re-derives everything.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "hash",
              label: "wordDict (set)",
              entries: [
                { key: "cat", value: "✓" },
                { key: "cats", value: "✓" },
                { key: "and", value: "✓" },
                { key: "sand", value: "✓" },
                { key: "dog", value: "✓" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", args: "path = []", state: "active" }] },
            { kind: "vars", items: [{ name: "path", value: "[]" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Grow the prefix to 'cat'",
          body:
            "`end` walks right from `start`: `'c'` is not a word and `'ca'` is not a word. At `end = 2` the substring is `'cat'`.\n\nCompute the substring first, then test it: `'cat'` is in the dictionary, so this branch is worth recursing into.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "start", index: 0 }, { name: "end", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "wordDict (set)",
              entries: [
                { key: "cat", value: "✓", state: "found" },
                { key: "cats", value: "✓" },
                { key: "and", value: "✓" },
                { key: "sand", value: "✓" },
                { key: "dog", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "word", value: "cat" }, { name: "in dict?", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "'cat' matches → recurse on 'sanddog'",
          body:
            "Because `'cat'` is a word, commit it to `path` and call `dfs(3, [\"cat\"])` - index 3 is where the remaining suffix `'sanddog'` begins.\n\nThe caller frame pauses until the child returns.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "start", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: 'path = ["cat"]', state: "active" },
                { name: "dfs(0)", args: "path = []", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "path", value: '["cat"]' }] },
          ],
        },
        {
          title: "At 3: 'san' misses, 'sand' matches",
          body:
            "The child scans its own prefixes: `'s'`, `'sa'` and `'san'` all miss the dictionary. At `end = 6` the substring is `'sand'` - and `'sand'` is a word.\n\nAgain the substring is computed before it is looked up.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "start", index: 3 }, { name: "end", index: 6, tone: "mint" }],
              window: { from: 3, to: 6 },
            },
            {
              kind: "hash",
              label: "wordDict (set)",
              entries: [
                { key: "cat", value: "✓" },
                { key: "cats", value: "✓" },
                { key: "and", value: "✓" },
                { key: "sand", value: "✓", state: "found" },
                { key: "dog", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "word", value: "sand" }, { name: "in dict?", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "'sand' matches → recurse on 'dog'",
          body:
            "`dfs(7, [\"cat\", \"sand\"])`. Only `'dog'` remains, and the stack is now three frames deep.\n\nEach paused frame remembers exactly where it stopped in its `for` loop.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "active" },
              pointers: [{ name: "start", index: 7 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", args: 'path = ["cat", "sand"]', state: "active" },
                { name: "dfs(3)", args: 'path = ["cat"]', state: "waiting" },
                { name: "dfs(0)", args: "path = []", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "path", value: '["cat", "sand"]' }] },
          ],
        },
        {
          title: "start == 10 → record the sentence",
          body:
            "Inside `dfs(7)`, `end` reaches 9 with `word = 'dog'`, so the child `dfs(10)` runs. There `start == len(s) = 10`: the path is complete - join it with spaces and append `'cat sand dog'` to `result`.\n\nThat frame returns, and every parent resumes where it paused.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(10)", args: 'path = ["cat", "sand", "dog"]', state: "returning" },
                { name: "dfs(7)", args: "", state: "waiting" },
                { name: "dfs(3)", args: "", state: "waiting" },
                { name: "dfs(0)", args: "", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '["cat sand dog"]', state: "found" }] },
          ],
        },
        {
          title: "Backtrack: try 'cats' instead",
          body:
            "Unwinding to `start = 0`, the loop continues to `end = 3`: `'cats'` is also a word. The new branch runs `'cats'` → `'and'` → `'dog'` and records `'cats and dog'`.\n\nNotice `'dog'` was explored twice - the second branch learned nothing from the first.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              connectors: [
                { from: 0, to: 3, label: "cats", tone: "mint" },
                { from: 4, to: 6, label: "and", tone: "mint" },
                { from: 7, to: 9, label: "dog", tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(10)", args: 'path = ["cats", "and", "dog"]', state: "returning" },
                { name: "dfs(0)", args: "", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '["cat sand dog", "cats and dog"]', state: "found" }] },
          ],
        },
        {
          title: "Both sentences found - at what cost?",
          body:
            "The search is correct, but it can blow up: with `s = 'aaaaaaaa'` and `wordDict = ['a', 'aa']` almost every split is valid, so branches multiply exponentially.\n\nThe same suffixes get re-solved in different branches - the next approach fixes exactly that.",
          pseudoLine: 8,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "Exponential worst case",
            text: "Without memory, the number of visited paths is proportional to the number of partial sentences, which can be ~2ⁿ.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["cat sand dog", "cats and dog"]',
              sub: "DFS order · any order accepted",
            },
          ],
        },
      ],
    },
    {
      id: "memoized-dfs",
      name: "Memoized DFS",
      tagline: "Cache the sentences for every start index so repeated suffixes are solved once.",
      time: "O(n² + n·R)",
      space: "O(n·R)",
      pseudocode: [
        "memo = {}                      # start -> sentence tails",
        "def dfs(start):",
        "    if start in memo: return memo[start]",
        '    if start == len(s): return [""]',
        "    sentences = []",
        "    for end in range(start, len(s)):",
        "        word = s[start:end + 1]",
        "        if word in wordDict:",
        "            for tail in dfs(end + 1):",
        '                sentences.append((word + " " + tail).strip())',
        "    memo[start] = sentences",
        "    return sentences",
        "return dfs(0)",
      ],
      code: `def word_break_ii(s, wordDict):
    words = set(wordDict)
    memo = {}

    def dfs(start):
        if start in memo:
            return memo[start]
        if start == len(s):
            return [""]
        sentences = []
        for end in range(start, len(s)):
            word = s[start:end + 1]
            if word in words:
                for tail in dfs(end + 1):
                    sentences.append((word + " " + tail).strip())
        memo[start] = sentences
        return sentences

    return dfs(0)`,
      steps: [
        {
          title: "Cache answers per start index",
          body:
            "`dfs(start)` always returns the same thing: every sentence tail that can be built from `s[start:]`. So store it in `memo` the first time and replay it later.\n\nThis turns repeated subproblems into one lookup - the same recursion as before, plus memory.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", state: "active" }] },
          ],
        },
        {
          title: "start = 0: 'cat' matches",
          body:
            "`end` grows until `s[0:3] = 'cat'`, which is a dictionary word.\n\nThe substring is computed before the lookup, exactly as in the plain recursion.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "start", index: 0 }, { name: "end", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "wordDict (set)",
              entries: [
                { key: "cat", value: "✓", state: "found" },
                { key: "cats", value: "✓" },
                { key: "and", value: "✓" },
                { key: "sand", value: "✓" },
                { key: "dog", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "word", value: "cat" }] },
          ],
        },
        {
          title: "Ask the child: dfs(3)",
          body:
            "For each tail the child returns, the code builds `word + ' ' + tail`. But the child has not run yet - the frame is pushed and `dfs(0)` waits.\n\nSame call tree as approach 1, with one extra ingredient: `memo`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "start", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: 'path word "cat"', state: "active" },
                { name: "dfs(0)", args: "waiting for tails", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "start = 3: 'sand' matches → dfs(7)",
          body:
            "At `start = 3` the first dictionary prefix is `s[3:7] = 'sand'`, so the next frame is `dfs(7)`.\n\n`'san'` was tested and rejected first - only exact words recurse.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "start", index: 3 }, { name: "end", index: 6, tone: "mint" }],
              window: { from: 3, to: 6 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", args: 'word "sand"', state: "active" },
                { name: "dfs(3)", args: "", state: "waiting" },
                { name: "dfs(0)", args: "", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "wordDict (set)",
              entries: [
                { key: "cat", value: "✓" },
                { key: "cats", value: "✓" },
                { key: "and", value: "✓" },
                { key: "sand", value: "✓", state: "found" },
                { key: "dog", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "start = 7: 'dog' hits the base case",
          body:
            "`'dog'` matches `s[7:10]`, so `dfs(10)` is called. There `start == len(s)`, and it returns `['']` - one empty tail meaning \"nothing left to add\".\n\nThat empty string is the seed that lets the caller build the final word.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "start", index: 7 }, { name: "end", index: 9, tone: "mint" }],
              window: { from: 7, to: 9 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(10)", args: "returns ['']", state: "returning" },
                { name: "dfs(7)", args: "", state: "waiting" },
                { name: "dfs(3)", args: "", state: "waiting" },
                { name: "dfs(0)", args: "", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "tail", value: "''", state: "active" }] },
          ],
        },
        {
          title: "Build 'dog' and cache it",
          body:
            "Back in `dfs(7)`: `'dog' + ' ' + ''` strips to `'dog'`. No other word starts at 7, so the list is `['dog']` - store `memo[7] = ['dog']` and return it.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "7", value: '["dog"]', state: "new" }] },
            { kind: "vars", items: [{ name: "sentence", value: "dog", state: "found" }] },
          ],
        },
        {
          title: "Cache 'sand dog' at 3",
          body:
            "`dfs(7)` returned `['dog']`, so `dfs(3)` records `'sand dog'` and stores `memo[3] = ['sand dog']`.\n\nEvery finished suffix is now reusable.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "3", value: '["sand dog"]', state: "new" },
                { key: "7", value: '["dog"]' },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "returns ['sand dog']", state: "returning" },
                { name: "dfs(0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Second branch: memo hit at dfs(7)",
          body:
            "At `start = 0` the first sentence `'cat sand dog'` is completed. Then `end = 3` gives `'cats'` → `dfs(4)` → `'and'` → `dfs(7)`.\n\nBut `7` is already in `memo`: `dfs(7)` returns `['dog']` immediately instead of re-exploring the tail. One lookup replaces a whole subtree.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "7", value: '["dog"]', state: "found" },
                { key: "4", value: '["and dog"]' },
                { key: "3", value: '["sand dog"]' },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", args: "memo hit! returns ['dog']", state: "active" },
                { name: "dfs(4)", args: "", state: "waiting" },
                { name: "dfs(0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Two sentences, each suffix solved once",
          body:
            "`memo[0]` holds both sentences. Each start index is computed at most once, so the work scales with the number of cached tails instead of the number of paths.\n\nIn the complexity, `R` is the number of sentences produced - the output itself is part of the cost.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "0", value: '["cat sand dog", "cats and dog"]', state: "found" },
                { key: "3", value: '["sand dog"]' },
                { key: "4", value: '["and dog"]' },
                { key: "7", value: '["dog"]' },
              ],
            },
            { kind: "answer", label: "return", value: '["cat sand dog", "cats and dog"]', sub: "any order accepted" },
          ],
        },
      ],
    },
    {
      id: "dp-valid-segments",
      name: "DP reachability + DFS",
      tagline: "Precompute which segments can end a sentence, then only walk edges that can finish.",
      time: "O(n·l² + n·R)",
      space: "O(n²)",
      pseudocode: [
        "can_break = [False] * (n + 1); can_break[0] = True",
        "for i in 1..n:",
        "    for l in 1..min(i, max_len):",
        "        if can_break[i - l] and s[i - l:i] in wordDict:",
        "            valid[i - l][i - 1] = True",
        "            can_break[i] = True",
        "dfs(start, path):",
        '    if start == n: result.append(" ".join(path)); return',
        "    for end in start..n-1:",
        "        if valid[start][end]:",
        "            dfs(end + 1, path + [s[start:end + 1]])",
        "return dfs(0, [])",
      ],
      code: `def word_break_ii(s, wordDict):
    words = set(wordDict)
    n, max_len = len(s), max(len(w) for w in words)
    can_break = [False] * (n + 1)
    can_break[0] = True
    valid = [[False] * n for _ in range(n)]
    for i in range(1, n + 1):
        for l in range(1, min(i, max_len) + 1):
            if can_break[i - l] and s[i - l:i] in words:
                valid[i - l][i - 1] = True
                can_break[i] = True

    result = []

    def dfs(start, path):
        if start == n:
            result.append(" ".join(path))
            return
        for end in range(start, n):
            if valid[start][end]:
                path.append(s[start:end + 1])
                dfs(end + 1, path)
                path.pop()

    dfs(0, [])
    return result`,
      steps: [
        {
          title: "First: which prefixes are breakable?",
          body:
            "Before building sentences, a cheap DP answers *can* `s[:i]` be split at all? `can_break[0] = True` for the empty prefix; `can_break[i]` becomes true when some word `s[i-l:i]` ends at `i` and `can_break[i-l]` was already true.\n\n`valid` remembers exactly which segments were confirmed.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
            },
            {
              kind: "array",
              label: "can_break",
              values: ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found" },
            },
            { kind: "hash", label: "valid segments", entries: [], emptyHint: "none confirmed yet" },
          ],
        },
        {
          title: "i = 3: 'cat' from 0",
          body:
            "At `i = 3`, `l = 3` gives the candidate `s[0:3] = 'cat'`. Check both conditions: `can_break[0]` is True **and** `'cat'` is a word - both hold.\n\nSo write `valid[0][2] = True` and `can_break[3] = True`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 0: "active", 1: "visited", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "can_break",
              values: ["T", "F", "F", "T", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 3: "active" },
            },
            { kind: "hash", label: "valid segments", entries: [{ key: "0→2", value: "cat", state: "new" }] },
            { kind: "vars", items: [{ name: "i", value: "3" }, { name: "l", value: "3" }] },
          ],
        },
        {
          title: "i = 4: 'cats' also reaches 0",
          body:
            "`s[0:4] = 'cats'` is a word and `can_break[0]` is True, so index 4 is reachable too: `valid[0][3] = True`.\n\nTwo ways to split the prefix exist now - ending at 3 and at 4.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "active" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "array",
              label: "can_break",
              values: ["T", "F", "F", "T", "T", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 3: "found", 4: "active" },
            },
            {
              kind: "hash",
              label: "valid segments",
              entries: [
                { key: "0→2", value: "cat" },
                { key: "0→3", value: "cats", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 7: two words end here",
          body:
            "Two lookbacks succeed at `i = 7`: `l = 3` gives `s[4:7] = 'and'` with `can_break[4]` True, and `l = 4` gives `s[3:7] = 'sand'` with `can_break[3]` True.\n\nBoth segments are recorded and `can_break[7]` becomes True.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 3: "compare", 4: "compare", 6: "active" },
              connectors: [
                { from: 3, to: 6, label: "sand", tone: "amber" },
                { from: 4, to: 6, label: "and", tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "can_break",
              values: ["T", "F", "F", "T", "T", "F", "F", "T", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 3: "found", 4: "found", 7: "active" },
            },
            {
              kind: "hash",
              label: "valid segments",
              entries: [
                { key: "0→2", value: "cat" },
                { key: "0→3", value: "cats" },
                { key: "4→6", value: "and", state: "new" },
                { key: "3→6", value: "sand", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 10: 'dog' closes the string",
          body:
            "`s[7:10] = 'dog'` is a word and `can_break[7]` is True, so `can_break[10] = True` - the whole string can be split.\n\nIf this cell had stayed False we could stop immediately: no sentence exists.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 7: "visited", 8: "visited", 9: "active" },
              window: { from: 7, to: 9 },
            },
            {
              kind: "array",
              label: "can_break",
              values: ["T", "F", "F", "T", "T", "F", "F", "T", "F", "F", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 3: "found", 4: "found", 7: "found", 10: "found" },
            },
            {
              kind: "hash",
              label: "valid segments",
              entries: [
                { key: "0→2", value: "cat" },
                { key: "0→3", value: "cats" },
                { key: "4→6", value: "and" },
                { key: "3→6", value: "sand" },
                { key: "7→9", value: "dog", state: "new" },
              ],
            },
          ],
        },
        {
          title: "DFS follows only valid edges",
          body:
            "The second phase reuses `valid` as a map of allowed jumps. From 0 the true entries are 2 and 3; taking 2 (`'cat'`) leads to 3, where `valid[3][6]` is true (`'sand'`), then 7 → 9 (`'dog'`).\n\nUnlike approach 1, no branch is ever tried that cannot finish.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "visited", 4: "visited", 5: "visited", 6: "found", 7: "visited", 8: "visited", 9: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", args: 'path = ["cat", "sand"]', state: "active" },
                { name: "dfs(3)", args: 'path = ["cat"]', state: "waiting" },
                { name: "dfs(0)", args: "path = []", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: ["cat", "sand", "dog"] },
          ],
        },
        {
          title: "start = 10 → record 'cat sand dog'",
          body:
            "After `'dog'` the call is `dfs(10)`: `start == n`, so the path `['cat', 'sand', 'dog']` is joined and appended to `result`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["cat", "sand", "dog"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(10)", args: "records the sentence", state: "returning" },
                { name: "dfs(7)", args: "", state: "waiting" },
                { name: "dfs(3)", args: "", state: "waiting" },
                { name: "dfs(0)", args: "", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '["cat sand dog"]', state: "found" }] },
          ],
        },
        {
          title: "Backtrack: 'cats' → 'and' → 'dog'",
          body:
            "Unwinding, the loop at 0 moves to `end = 3` (`'cats'`), then 4 → 6 (`'and'`), then 7 → 9 (`'dog'`), recording `'cats and dog'`.\n\nEvery segment was already validated by the DP, so the DFS only assembles sentences.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["cats", "and", "dog"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "a", "t", "s", "a", "n", "d", "d", "o", "g"],
              connectors: [
                { from: 0, to: 3, label: "cats", tone: "mint" },
                { from: 4, to: 6, label: "and", tone: "mint" },
                { from: 7, to: 9, label: "dog", tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '["cat sand dog", "cats and dog"]', state: "found" }] },
          ],
        },
        {
          title: "Return all sentences",
          body:
            "The answer is both segmentations. Time is dominated by the DP (`n · max_len` substring checks) plus the size of the output - every recorded sentence is built once.\n\nSpace is `O(n²)` for the `valid` table, which is the price for never exploring a dead branch.",
          pseudoLine: 12,
          codeLine: 26,
          visual: [
            {
              kind: "hash",
              label: "valid segments (final)",
              entries: [
                { key: "0→2", value: "cat" },
                { key: "0→3", value: "cats" },
                { key: "3→6", value: "sand" },
                { key: "4→6", value: "and" },
                { key: "7→9", value: "dog" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '["cat sand dog", "cats and dog"]',
              sub: "any order accepted",
            },
          ],
        },
      ],
    },
  ],
};
