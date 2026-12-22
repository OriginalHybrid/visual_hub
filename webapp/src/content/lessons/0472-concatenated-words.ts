import type { Lesson } from "../../lib/types";

export const concatenatedWords: Lesson = {
  question: 472,
  statement:
    "Given an array of distinct strings `words`, return every concatenated word in it: a string built entirely from at least two shorter words of the same array. A word that merely equals one dictionary entry does not count - it needs a real split.",
  example: {
    input: 'words = ["cat","cats","catsdogcats","dog","dogcatsdog","hippopotamuses","rat","ratcatdogcat"]',
    output: '["catsdogcats","dogcatsdog","ratcatdogcat"]',
    explanation: 'catsdogcats = cats + dog + cats, dogcatsdog = dog + cats + dog, ratcatdogcat = rat + cat + dog + cat.',
  },
  tags: ["Array", "String", "Trie", "Dynamic Programming"],
  approaches: [
    {
      id: "recursive-splits",
      name: "Recursive splits",
      tagline: "For each word, try every cut: left part must be a word, right part a word or itself splittable.",
      time: "Exponential",
      space: "O(l) call depth",
      pseudocode: [
        "lookup = set(words)",
        "def is_concat(w):",
        "    for k in 1..len(w)-1:",
        "        left, right = w[:k], w[k:]",
        "        if left in lookup and (right in lookup or is_concat(right)):",
        "            return True",
        "    return False",
        "return [w for w in words if is_concat(w)]",
      ],
      code: `def find_all(words):
    lookup = set(words)
    def is_concat(w):
        for k in range(1, len(w)):
            left, right = w[:k], w[k:]
            if left in lookup and (right in lookup or is_concat(right)):
                return True
        return False
    return [w for w in words if is_concat(w)]`,
      steps: [
        {
          title: "Check each word against the set",
          body:
            "Put every word in a set for O(1) lookups, then ask each word: can it be cut into a left piece that is a word, plus a right piece that is a word - or that can itself be cut? At least two pieces are required, so the cut must be strictly inside the word.\n\nStart with `cat`, the first word in the list.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t"],
              pointers: [{ name: "k", index: 1 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "cat", value: "✓" },
                { key: "cats", value: "✓" },
                { key: "catsdogcats", value: "✓" },
                { key: "dog", value: "✓" },
                { key: "dogcatsdog", value: "✓" },
                { key: "hippopotamuses", value: "✓" },
                { key: "rat", value: "✓" },
                { key: "ratcatdogcat", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "cat: neither cut works",
          body:
            "`k = 1`: left `\"c\"`, right `\"at\"` - `\"c\"` is not in the set. `k = 2`: left `\"ca\"`, right `\"t\"` - `\"ca\"` is not in the set either.\n\nNo cut has a left piece that is a word, so `cat` is **not** a concatenated word.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t"],
              states: { 0: "compare", 1: "compare", 2: "muted" },
              pointers: [{ name: "k", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k = 1", value: "c | at → 'c' not in lookup" },
                { name: "k = 2", value: "ca | t → 'ca' not in lookup" },
              ],
            },
          ],
        },
        {
          title: "cats: 'cat' + 's' - 's' is not a word",
          body:
            "`k = 1` and `k = 2` fail on the left piece again. At `k = 3` the left `\"cat\"` is a word, and the right `\"s\"` is not - so the recursion checks `is_concat(\"s\")`.\n\nWith no cut available inside `\"s\"` it returns False, and `cats` is rejected too - being a dictionary word is not enough.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "k", index: 3 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [{ key: "cat", value: "✓ found", state: "found" }, { key: "s", value: "missing", state: "muted" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'is_concat("s")', args: "no cut possible", state: "returning" },
                { name: 'is_concat("cats")', args: "k = 3 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "catsdogcats: 'cat' + 'sdogcats' → recurse",
          body:
            "Now a longer word. At `k = 3` the left `\"cat\"` is a word, but the right `\"sdogcats\"` is not - so the recursion takes over and must decide whether `\"sdogcats\"` can be split.\n\nThe cut is valid only if that recursive call succeeds.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "k", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'is_concat("sdogcats")', args: "trying every cut", state: "active" },
                { name: 'is_concat("catsdogcats")', args: "k = 3 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "sdogcats: no prefix is a word → False",
          body:
            "Inside `\"sdogcats\"` every cut is tried: left pieces `\"s\"`, `\"sd\"`, `\"sdo\"`, `\"sdog\"`, ... - none of them is in the set, so no cut ever reaches the recursive check.\n\nThe call returns False and the `k = 3` cut of `catsdogcats` dies with it.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited" },
              window: { from: 3, to: 10 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'is_concat("sdogcats")', args: "returns False", state: "returning" },
                { name: 'is_concat("catsdogcats")', args: "k = 3 failed", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Next cut: 'cats' + 'dogcats'",
          body:
            "`k` advances to 4: the left `\"cats\"` is a word. The right `\"dogcats\"` is not, so the recursion is asked about it - this time the suffix starts with a real word.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              window: { from: 4, to: 10 },
              pointers: [{ name: "k", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'is_concat("dogcats")', args: "trying every cut", state: "active" },
                { name: 'is_concat("catsdogcats")', args: "k = 4 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dogcats: 'dog' + 'cats' - both words → True",
          body:
            "Inside `\"dogcats\"`: `k = 1` gives `\"d\"` (not a word), `k = 2` gives `\"do\"` (not a word), `k = 3` gives left `\"dog\"` - a word - and right `\"cats\"` - also a word.\n\nBoth conditions hold, so `\"dogcats\"` returns True, and with it `catsdogcats` becomes a concatenated word: `cats + dog + cats`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found" },
              connectors: [
                { from: 0, to: 3, label: "cats", tone: "mint" },
                { from: 4, to: 6, label: "dog", tone: "mint" },
                { from: 7, to: 10, label: "cats", tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'is_concat("dogcats")', args: "dog + cats → True", state: "returning" },
                { name: 'is_concat("catsdogcats")', args: "k = 4 → True", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "Answer: three concatenated words",
          body:
            "The same check runs for every word. `dogcatsdog = dog + cats + dog` and `ratcatdogcat = rat + cat + dog + cat` pass; `cat`, `cats`, `dog`, `rat` and `hippopotamuses` fail.\n\nNotice how often `is_concat` is called on the same suffix - `cats`, `dog`, `catsdog` are re-examined for every word that contains them. That repeated work is what the next approach removes.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "Each recursive call re-explores the whole suffix. On a word that is many short words glued together the call tree explodes.",
          },
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "catsdogcats", value: "cats + dog + cats", state: "found" },
                { key: "dogcatsdog", value: "dog + cats + dog", state: "found" },
                { key: "ratcatdogcat", value: "rat + cat + dog + cat", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[catsdogcats, dogcatsdog, ratcatdogcat]" },
          ],
        },
      ],
    },
    {
      id: "word-break-dp",
      name: "Word break DP",
      tagline: "Mark every position that a word boundary can reach; a word is concatenated if the last position is reachable.",
      time: "O(n · l²)",
      space: "O(n · l)",
      pseudocode: [
        "lookup = set(words)",
        "result = []",
        "for word in words:",
        "    dp = [False] * (len(word) + 1)",
        "    dp[0] = True",
        "    for i in 0..len(word)-1:",
        "        if not dp[i]: continue",
        "        for j in i+1..len(word):",
        "            if j - i < len(word) and word[i:j] in lookup:",
        "                dp[j] = True",
        "        if dp[len(word)]:",
        "            result.append(word)",
        "            break",
        "return result",
      ],
      code: `def find_all(words):
    lookup = set(words)
    result = []
    for word in words:
        dp = [False] * (len(word) + 1)
        dp[0] = True
        for i in range(len(word)):
            if not dp[i]:
                continue
            for j in range(i + 1, len(word) + 1):
                if j - i < len(word) and word[i:j] in lookup:
                    dp[j] = True
            if dp[len(word)]:
                result.append(word)
                break
    return result`,
      steps: [
        {
          title: "dp[0] = True, everything else False",
          body:
            "`dp[p]` means: a sequence of dictionary words covers `word[0:p]`. Only position 0 is reachable for free - the empty prefix.\n\nNow grow the reachable set: from every reachable `i`, any word starting at `i` makes its end position reachable. Trace `catsdogcats` (11 characters).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
            },
            {
              kind: "array",
              label: "dp (reachable prefix ends)",
              values: ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "i = 0: 'cat' → dp[3], 'cats' → dp[4]",
          body:
            "From `i = 0` extend `j` one character at a time: `\"c\"` and `\"ca\"` are not words, but `\"cat\"` is - so `dp[3] = True` - and `\"cats\"` is - so `dp[4] = True`.\n\nAll longer prefixes up to 10 (`\"catsd\"`, `\"catsdo\"`, ...) are not in the set and change nothing.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              window: { from: 0, to: 4 },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 4, tone: "mint" }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "T", "T", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "i = 0: the whole word is blocked",
          body:
            "At `j = 11` the substring is the word itself: `\"catsdogcats\"` **is** in the set. If it were allowed, every word would trivially be its own concatenation.\n\nThe guard `j - i < len(word)` rejects it: `11 - 0 = 11` is not smaller than 11. `dp[11]` stays False from this step.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              window: { from: 0, to: 10 },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "j − i", op: "=", right: "len(word)", result: "11", verdict: "match", verdictText: "guard rejects the whole word" },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "T", "T", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 11: "muted" },
            },
          ],
        },
        {
          title: "i = 3: reachable, but nothing extends",
          body:
            "`dp[3]` is True, so position 3 is processed: every substring starting there is tried - `\"s\"`, `\"sd\"`, `\"sdo\"`, ... up to `\"sdogcats\"`. None of them is a word.\n\nA reachable position with no outgoing word is a dead end; the loop simply moves on to `i = 4`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              window: { from: 3, to: 10 },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "T", "T", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 3: "active" },
            },
          ],
        },
        {
          title: "i = 4: 'dog' → dp[7]",
          body:
            "`dp[4]` is reachable thanks to `cats`, so from `i = 4` the word `\"dog\"` (indices 4..6) makes `dp[7] = True`.\n\nThe path so far is `cats | dog`, ending at position 7.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              window: { from: 4, to: 6 },
              pointers: [{ name: "i", index: 4 }, { name: "j", index: 7, tone: "mint" }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "T", "T", "F", "F", "T", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 4: "active", 7: "found" },
            },
          ],
        },
        {
          title: "i = 7: 'cat' → dp[10], 'cats' → dp[11]",
          body:
            "`dp[7]` is reachable, and from 7 the substrings `\"cat\"` (7..9) and `\"cats\"` (7..10) are both words. So `dp[10] = True` and - the moment we waited for - `dp[11] = True`.\n\nThe last position is reachable: `catsdogcats = cats + dog + cats`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              window: { from: 7, to: 10 },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "T", "T", "F", "F", "T", "F", "F", "T", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 10: "found", 11: "found" },
            },
          ],
        },
        {
          title: "dp[11] = True → append the word",
          body:
            "As soon as the last position is reachable, the word is added to the result and the inner loop breaks - no need to process the remaining positions.\n\nWalking the reachable positions backwards gives one decomposition: `dp[7]` + `cats`, `dp[4]` + `dog`, `dp[0]` + `cats`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found" },
              connectors: [
                { from: 0, to: 3, label: "cats", tone: "mint" },
                { from: 4, to: 6, label: "dog", tone: "mint" },
                { from: 7, to: 10, label: "cats", tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[catsdogcats]" }] },
          ],
        },
        {
          title: "Answer after all words",
          body:
            "The same table is built for each word: `dogcatsdog` reaches its end via `dog | cats | dog`, `ratcatdogcat` via `rat | cat | dog | cat`, and the others never do.\n\nEach word costs O(l²) substring checks (l = its length), so the whole list is O(n · l²) - one pass per word, no repeated suffix exploration.",
          pseudoLine: 14,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "Why the guard is essential",
            text: "Without `j - i < len(word)` the word itself would always match at i = 0, and everything would look concatenated.",
          },
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "catsdogcats", value: "dp[11] = True", state: "found" },
                { key: "dogcatsdog", value: "dp[10] = True", state: "found" },
                { key: "ratcatdogcat", value: "dp[12] = True", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[catsdogcats, dogcatsdog, ratcatdogcat]", sub: "O(n · l²) time · O(n · l) space" },
          ],
        },
      ],
    },
    {
      id: "trie-dfs",
      name: "Trie + DFS",
      tagline: "Store the words in a trie, then walk each word through it - a terminal node is a word boundary, memoized by position.",
      time: "O(n · l²)",
      space: "O(n · l)",
      pseudocode: [
        "trie = {}",
        "for w in words:",
        "    node = trie",
        "    for ch in w:",
        "        node = node.setdefault(ch, {})",
        "    node[\"#\"] = True",
        "def is_concat(word):",
        "    memo = {}",
        "    def dfs(start):",
        "        if start in memo: return memo[start]",
        "        node, ok = trie, False",
        "        for end in start..len(word)-1:",
        "            node = node.get(word[end])",
        "            if node is None: break",
        "            if node.get(\"#\") and (end+1 == len(word) and start > 0 or dfs(end+1)):",
        "                ok = True; break",
        "        memo[start] = ok",
        "        return ok",
        "    return dfs(0)",
        "return [w for w in words if is_concat(w)]",
      ],
      code: `def find_all(words):
    trie = {}
    for w in words:
        node = trie
        for ch in w:
            node = node.setdefault(ch, {})
        node["#"] = True
    def is_concat(word):
        memo = {}
        def dfs(start):
            if start in memo:
                return memo[start]
            node, ok = trie, False
            for end in range(start, len(word)):
                node = node.get(word[end])
                if node is None:
                    break
                if node.get("#") and ((end + 1 == len(word) and start > 0) or dfs(end + 1)):
                    ok = True
                    break
            memo[start] = ok
            return ok
        return dfs(0)
    return [w for w in words if is_concat(w)]`,
      steps: [
        {
          title: "Build the trie once",
          body:
            "A trie stores words character by character, so shared prefixes exist only once: `c → a → t` is a single path, and `cat`, `cats` and `catsdogcats` all hang off it. A node is marked `#` when a word ends there.\n\nFrom the root the first letters are `c`, `d`, `h` and `r` - exactly the first letters of the eight words.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "trie (word paths)",
              entries: [
                { key: "cat", value: "✓ word · has 's' child" },
                { key: "cats", value: "✓ word · has 'd' child" },
                { key: "catsdogcats", value: "✓ word" },
                { key: "dog", value: "✓ word · has 'c' child" },
                { key: "dogcatsdog", value: "✓ word" },
                { key: "hippopotamuses", value: "✓ word" },
                { key: "rat", value: "✓ word · has 'c' child" },
                { key: "ratcatdogcat", value: "✓ word" },
              ],
            },
            { kind: "vars", items: [{ name: "root children", value: "c, d, h, r" }] },
          ],
        },
        {
          title: "dfs(0): walk 'cat' → terminal",
          body:
            "`dfs(start)` asks: can `word[start:]` be covered by trie words? Starting at 0, walk the trie character by character: `c`, `ca`, `cat`. The node `cat` is terminal, so position 3 is a legal word boundary.\n\nIt is not the end of the word yet, so the search recurses into `dfs(3)`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              window: { from: 0, to: 2 },
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "hash",
              label: "trie path",
              entries: [{ key: "c", value: "node" }, { key: "ca", value: "node" }, { key: "cat", value: "terminal ✓", state: "found" }],
            },
          ],
        },
        {
          title: "dfs(3) dies: no 's' edge from the root",
          body:
            "The suffix is `\"sdogcats\"`. The walk restarts at the trie root and the first character is `s` - but the root has no `s` child, so the walk breaks immediately.\n\n`dfs(3)` returns False and is memoized. The `cat` boundary was real, but nothing continues from it.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "start", index: 3 }],
            },
            {
              kind: "frames",
              label: "dfs stack",
              frames: [
                { name: "dfs(3)", args: "'s' has no edge → False", state: "returning" },
                { name: "dfs(0)", args: "waiting on dfs(3)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [{ key: "3", value: "False", state: "new" }] },
          ],
        },
        {
          title: "dfs(0): keep walking - 'cats' is terminal",
          body:
            "The walk at `dfs(0)` does not stop at `cat` - it keeps extending: `cats` is also a terminal node. Position 4 is another boundary, so `dfs(4)` is called.\n\nThis is the advantage of the trie: `cat` and `cats` share one walk, no substring is hashed twice.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              window: { from: 0, to: 3 },
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "frames",
              label: "dfs stack",
              frames: [
                { name: "dfs(4)", args: "after 'cats'", state: "active" },
                { name: "dfs(0)", args: "waiting on dfs(4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(4): 'dog' → terminal → dfs(7)",
          body:
            "Walking from position 4: `d`, `do`, `dog` - terminal at position 7. Recurse into `dfs(7)`.\n\nThe path is `cats | dog | ?`.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              window: { from: 4, to: 6 },
              states: { 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "start", index: 4 }],
            },
            {
              kind: "frames",
              label: "dfs stack",
              frames: [
                { name: "dfs(7)", args: "after 'dog'", state: "active" },
                { name: "dfs(4)", args: "waiting on dfs(7)", state: "waiting" },
                { name: "dfs(0)", args: "waiting on dfs(4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(7): 'cat' leads to dfs(10), which fails",
          body:
            "From position 7 the walk finds `cat` (terminal at 10) and calls `dfs(10)`. The remaining suffix is just `\"s\"`, and `s` is not a word on its own - the walk from the root dies immediately.\n\n`dfs(10)` returns False, so the `cat` boundary at 7 is a dead end.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              window: { from: 7, to: 9 },
              states: { 7: "visited", 8: "visited", 9: "visited", 10: "compare" },
              pointers: [{ name: "start", index: 7 }],
            },
            {
              kind: "frames",
              label: "dfs stack",
              frames: [
                { name: "dfs(10)", args: "'s' → False", state: "returning" },
                { name: "dfs(7)", args: "k = 'cat' failed", state: "active" },
                { name: "dfs(4)", args: "waiting", state: "waiting" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(7): 'cats' reaches the end → True",
          body:
            "The walk continues past `cat` to `cats`, terminal at position 11 - the end of the word. Since `start = 7 > 0`, at least one word came before, so this is a valid concatenation.\n\nTrue bubbles all the way up: `cats | dog | cats`.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "a", "t", "s", "d", "o", "g", "c", "a", "t", "s"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found" },
              connectors: [
                { from: 0, to: 3, label: "cats", tone: "mint" },
                { from: 4, to: 6, label: "dog", tone: "mint" },
                { from: 7, to: 10, label: "cats", tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "why the end is accepted",
              left: "start = 7",
              op: ">",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "at least one word came before",
            },
          ],
        },
        {
          title: "Answer: memo keeps it linear-ish",
          body:
            "The trie replaces substring hashing with a shared walk, and `memo[start]` makes each suffix position cost O(l) once: O(l²) per word, O(n · l²) overall - same order as the DP, smaller constants and no string slicing.\n\nThe result is unchanged: `[catsdogcats, dogcatsdog, ratcatdogcat]`.",
          pseudoLine: 20,
          codeLine: 24,
          note: {
            kind: "tip",
            title: "Trie or DP?",
            text: "The word-break DP is simpler to write; the trie shines when the dictionary is large and prefixes are shared, because it never creates or hashes a substring.",
          },
          visual: [
            { kind: "hash", label: "memo (sample)", entries: [{ key: "3", value: "False" }, { key: "10", value: "False" }, { key: "7", value: "True", state: "found" }] },
            { kind: "answer", label: "return", value: "[catsdogcats, dogcatsdog, ratcatdogcat]", sub: "O(n · l²) time · O(n · l) space" },
          ],
        },
      ],
    },
  ],
};
