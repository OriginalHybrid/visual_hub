import type { Lesson } from "../../lib/types";

export const implementMagicDictionary: Lesson = {
  question: 676,
  statement:
    "Design a `MagicDictionary`: `buildDict(words)` stores a dictionary and `search(word)` returns `true` when some stored word has the same length as `word` and differs from it in exactly one character.",
  example: {
    input: 'buildDict(["hello", "leetcode"]); search("hello"); search("hhllo"); search("hell"); search("leetcoded")',
    output: "false, true, false, false",
    explanation:
      '"hello" matches itself with 0 changes; "hhllo" differs from "hello" only at index 1; "hell" (4 letters) and "leetcoded" (9 letters) have no stored word of that length.',
  },
  tags: ["Hash Table", "String", "Design", "Trie"],
  approaches: [
    {
      id: "scan-mismatch",
      name: "Scan every word, count mismatches",
      tagline: "For each stored word of the right length, count differing positions and accept exactly 1.",
      time: "O(N · L) per search",
      space: "O(N · L)",
      pseudocode: [
        "buildDict(words):",
        "    self.words = words",
        "search(word):",
        "    for w in self.words:",
        "        if len(w) != len(word): continue",
        "        mismatches = 0",
        "        for a, b in zip(w, word):",
        "            if a != b: mismatches += 1",
        "            if mismatches > 1: break",
        "        if mismatches == 1: return True",
        "    return False",
      ],
      code: `class MagicDictionary:
    def __init__(self):
        self.words = []
    def buildDict(self, dictionary):
        self.words = dictionary
    def search(self, word):
        for w in self.words:
            if len(w) != len(word):
                continue
            mismatches = 0
            for a, b in zip(w, word):
                if a != b:
                    mismatches += 1
                if mismatches > 1:
                    break
            if mismatches == 1:
                return True
        return False`,
      steps: [
        {
          title: "buildDict just stores the words",
          body:
            "The literal design: remember the dictionary as-is and answer each search by rescanning it. Nothing is precomputed.\n\nHere `[\"hello\", \"leetcode\"]` is stored.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "words", values: ["hello", "leetcode"] },
            { kind: "vars", items: [{ name: "search", value: "not called yet", state: "muted" }] },
          ],
        },
        {
          title: "search('hello'): length filter first",
          body:
            "A word can only be one change away if it has the same length, so lengths are compared before any letter. `word = \"hello\"` has length 5; the first candidate `\"leetcode\"` has length 8.\n\n`8 != 5` → `continue`, no letter is examined.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              chars: false,
              values: ["hello", "leetcode"],
              states: { 1: "active" },
              pointers: [{ name: "w", index: 1 }],
            },
            { kind: "array", label: "word", chars: true, values: ["h", "e", "l", "l", "o"] },
            {
              kind: "vars",
              items: [
                { name: "len(w)", value: "8" },
                { name: "len(word)", value: "5" },
                { name: "verdict", value: "differ → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Compare with 'hello' letter by letter",
          body:
            "Next candidate: `\"hello\"`, length 5 - it passes the filter. `zip` pairs letters position by position and every equal pair leaves the counter alone: h=h, e=e, l=l, l=l, o=o.\n\nAfter the whole word, `mismatches = 0`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "w", chars: true, values: ["h", "e", "l", "l", "o"], states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare" } },
            { kind: "array", label: "word", chars: true, values: ["h", "e", "l", "l", "o"], states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare" } },
            { kind: "vars", items: [{ name: "mismatches", value: "0" }] },
          ],
        },
        {
          title: "0 mismatches is not 1 → reject",
          body:
            "The decision compares the count with 1: `0 == 1` is false, so this word is not the answer. The outer loop ends - no other word has length 5 - and `search` returns `False`.\n\nAn exact copy is *not* a magic match: exactly one character must change.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "mismatches == 1?", left: "0", op: "=", right: "1", result: "false", verdict: "too-small", verdictText: "0 changes: not enough" },
            { kind: "vars", items: [{ name: "return", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "search('hhllo'): position 1 differs",
          body:
            "Now `word = \"hhllo\"` again against `\"hello\"`. Position 0: h=h. Position 1: `'h'` against `'e'` - different, so the counter is incremented before anything else happens: `0 + 1 = 1`.\n\nPositions 2-4 (l, l, o) match and leave it at 1.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "w", chars: true, values: ["h", "e", "l", "l", "o"], states: { 0: "visited", 1: "compare", 2: "visited", 3: "visited", 4: "visited" } },
            { kind: "array", label: "word", chars: true, values: ["h", "h", "l", "l", "o"], states: { 0: "visited", 1: "compare", 2: "visited", 3: "visited", 4: "visited" } },
            { kind: "calc", label: "mismatch found", left: "mismatches", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "mismatches = 1 → return True",
          body:
            "The break check `1 > 1` is false, the remaining letters match, and the final check `1 == 1` succeeds → `return True`.\n\nThis word is one character away from `\"hhllo\"`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "vars", items: [{ name: "mismatches", value: "1", state: "found" }, { name: "return", value: "True", state: "found" }] },
            { kind: "array", label: "word", chars: true, values: ["h", "h", "l", "l", "o"], states: { 1: "found" } },
          ],
        },
        {
          title: "search('hell'): no word has length 4",
          body:
            "`\"hell\"` has length 4. `\"hello\"` is 5 and `\"leetcode\"` is 8, so both candidates are skipped by the length filter - the letter loops never run and the answer is `False`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "words", values: ["hello", "leetcode"], states: { 0: "muted", 1: "muted" } },
            { kind: "array", label: "word", chars: true, values: ["h", "e", "l", "l"] },
            { kind: "vars", items: [{ name: "4 vs 5, 8", value: "no match → False", state: "muted" }] },
          ],
        },
        {
          title: "search('leetcoded'): length 9",
          body:
            "Same story: length 9 matches neither stored word (5 and 8), so the scan finds nothing and returns `False`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "words", values: ["hello", "leetcode"], states: { 0: "muted", 1: "muted" } },
            { kind: "array", label: "word", chars: true, values: ["l", "e", "e", "t", "c", "o", "d", "e", "d"] },
            { kind: "vars", items: [{ name: "9 vs 5, 8", value: "no match → False", state: "muted" }] },
          ],
        },
        {
          title: "All four searches: false, true, false, false",
          body:
            "The design is correct but every search rescans the whole dictionary - `O(N · L)` per call, with `N` words of length `L`. The next approaches precompute to make search cheaper.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [{ kind: "answer", label: "returns", value: "false, true, false, false", sub: "search(hello), search(hhllo), search(hell), search(leetcoded)" }],
        },
      ],
    },
    {
      id: "wildcard-map",
      name: "Wildcard pattern map",
      tagline: "Store every one-character wildcard pattern of each word; a search is 5 lookups.",
      time: "O(N · L²) build, O(L²) per search",
      space: "O(N · L²)",
      pseudocode: [
        "buildDict(words):",
        "    for word in words:",
        "        for i in range(len(word)):",
        "            key = word with character i replaced by \"*\"",
        "            patterns[key].add(word)",
        "search(word):",
        "    for i in range(len(word)):",
        "        key = word with character i replaced by \"*\"",
        "        for w in patterns.get(key, []):",
        "            if w != word: return True",
        "    return False",
      ],
      code: `class MagicDictionary:
    def __init__(self):
        self.patterns = {}
    def buildDict(self, dictionary):
        for word in dictionary:
            for i in range(len(word)):
                key = word[:i] + "*" + word[i+1:]
                self.patterns.setdefault(key, set()).add(word)
    def search(self, word):
        for i in range(len(word)):
            key = word[:i] + "*" + word[i+1:]
            for w in self.patterns.get(key, ()):
                if w != word:
                    return True
        return False`,
      steps: [
        {
          title: "Build: five patterns for 'hello'",
          body:
            "Idea: two words that differ in exactly one position produce the *same* wildcard pattern. So for every word, every position is masked once with `*` and the word is filed under that pattern.\n\n`\"hello\"` → `*ello`, `h*llo`, `he*lo`, `hel*o`, `hell*`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["h", "e", "l", "l", "o"], pointers: [{ name: "i", index: 0 }] },
            {
              kind: "hash",
              label: "patterns",
              entries: [
                { key: "*ello", value: "{hello}", state: "new" },
                { key: "h*llo", value: "{hello}", state: "new" },
                { key: "he*lo", value: "{hello}", state: "new" },
                { key: "hel*o", value: "{hello}", state: "new" },
                { key: "hell*", value: "{hello}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add the eight patterns of 'leetcode'",
          body:
            "The same masking for `\"leetcode\"` (length 8) adds `*eetcode` … `leetcod*`. All 13 rows now live in one map.\n\nNote that no pattern of `\"hello\"` collides with one of `\"leetcode\"` - the lengths differ, so the sets under each key stay single-word here.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "patterns",
              entries: [
                { key: "*ello", value: "{hello}", state: "muted" },
                { key: "h*llo", value: "{hello}", state: "muted" },
                { key: "he*lo", value: "{hello}", state: "muted" },
                { key: "hel*o", value: "{hello}", state: "muted" },
                { key: "hell*", value: "{hello}", state: "muted" },
                { key: "*eetcode", value: "{leetcode}", state: "new" },
                { key: "l*etcode", value: "{leetcode}", state: "new" },
                { key: "le*tcode", value: "{leetcode}", state: "new" },
                { key: "lee*code", value: "{leetcode}", state: "new" },
                { key: "leet*ode", value: "{leetcode}", state: "new" },
                { key: "leetc*de", value: "{leetcode}", state: "new" },
                { key: "leetco*e", value: "{leetcode}", state: "new" },
                { key: "leetcod*", value: "{leetcode}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "search('hhllo'): i = 0 misses",
          body:
            "Search is the mirror image: mask the query once per position and look the pattern up. `i = 0` gives `*hllo` - not a key in the map.\n\nA miss costs one dictionary lookup and nothing else.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["h", "h", "l", "l", "o"], pointers: [{ name: "i", index: 0 }], states: { 0: "active" } },
            { kind: "hash", label: "*hllo", entries: [], emptyHint: "not in the map" },
          ],
        },
        {
          title: "i = 1 hits: h*llo",
          body:
            "`i = 1` masks position 1: `h*llo`. This key exists - `\"hello\"` was filed there during build.\n\nSo at least one stored word agrees with the query everywhere except possibly index 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["h", "h", "l", "l", "o"], pointers: [{ name: "i", index: 1 }], states: { 1: "active" } },
            {
              kind: "hash",
              label: "patterns",
              entries: [{ key: "h*llo", value: "{hello}", state: "found" }],
            },
          ],
        },
        {
          title: "Compare the words: hello ≠ hhllo → True",
          body:
            "Two different words under the same pattern can only differ at the masked position - every other character was checked by the key itself. `\"hello\" != \"hhllo\"`, so they differ at index 1: exactly one change.\n\nReturn `True` immediately.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "stored w", chars: true, values: ["h", "e", "l", "l", "o"], states: { 1: "compare" } },
            { kind: "array", label: "word", chars: true, values: ["h", "h", "l", "l", "o"], states: { 1: "compare" } },
            { kind: "vars", items: [{ name: "w != word", value: "true", state: "found" }, { name: "differences", value: "1 (index 1)", state: "found" }] },
          ],
        },
        {
          title: "search('hello'): same word, 0 changes",
          body:
            "For `\"hello\"`, the key `h*llo` hits again - but its only word *is* `\"hello\"`. `w != word` is false, so it is rejected: matching itself used zero changes.\n\nEvery other pattern either misses or holds only `\"hello\"` as well → `return False`. This `!=` check is the whole subtlety of the approach.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["h", "e", "l", "l", "o"], pointers: [{ name: "i", index: 1 }] },
            {
              kind: "hash",
              label: "patterns",
              entries: [{ key: "h*llo", value: "{hello}", state: "found" }],
            },
            { kind: "vars", items: [{ name: "w == word", value: "true → skip", state: "muted" }, { name: "return", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "search('hell'): no length-4 patterns",
          body:
            "`\"hell\"` produces `*ell`, `h*ll`, `he*l`, `hel*` - none of those keys exist, because all stored words have length 5 or 8.\n\n→ `False`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["h", "e", "l", "l"] },
            { kind: "hash", label: "patterns", entries: [], emptyHint: "no pattern of length 4" },
          ],
        },
        {
          title: "search('leetcoded'): no length-9 patterns",
          body:
            "Likewise the 9 masked keys of `\"leetcoded\"` are absent - the longest stored key has length 8. → `False`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["l", "e", "e", "t", "c", "o", "d", "e", "d"] },
            { kind: "hash", label: "patterns", entries: [], emptyHint: "no pattern of length 9" },
          ],
        },
        {
          title: "All four searches: false, true, false, false",
          body:
            "Build costs `O(N · L²)` because every word creates `L` keys of length `L`, and a search costs `O(L²)` for the same reason. Hashing makes each lookup O(1) on average.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [{ kind: "answer", label: "returns", value: "false, true, false, false", sub: "2 lookups per position instead of scanning N words" }],
        },
      ],
    },
    {
      id: "trie-one-mismatch",
      name: "Trie + one allowed mismatch",
      tagline: "Walk the trie carrying a flag 'change already used'; branch only while the flag is off.",
      time: "O(L · branching) per search worst case, ~O(L)",
      space: "O(N · L)",
      pseudocode: [
        "buildDict(words):",
        "    for word in words:",
        "        node = root",
        "        for ch in word:",
        "            node = node.children[ch]    # create if missing",
        "        node.is_end = True",
        "search(word):",
        "    find(node, i, changed):",
        "        if i == len(word): return changed and node.is_end",
        "        ch = word[i]",
        "        if ch in node.children and find(node.children[ch], i+1, changed):",
        "            return True",
        "        if not changed:",
        "            for c, child in node.children:",
        "                if c != ch and find(child, i+1, True):",
        "                    return True",
        "        return False",
        "    return find(root, 0, False)",
      ],
      code: `class MagicDictionary:
    def __init__(self):
        self.trie = {}
    def buildDict(self, dictionary):
        for word in dictionary:
            node = self.trie
            for ch in word:
                node = node.setdefault(ch, {})
            node["$"] = True
    def search(self, word):
        def find(node, i, changed):
            if i == len(word):
                return changed and "$" in node
            ch = word[i]
            if ch in node and find(node[ch], i + 1, changed):
                return True
            if not changed:
                return any(c != "$" and c != ch
                           and find(child, i + 1, True)
                           for c, child in node.items())
            return False
        return find(self.trie, 0, False)`,
      steps: [
        {
          title: "Insert 'hello' into the trie",
          body:
            "A trie shares prefixes: each node is a dict of children, and a word ends with a `$` marker. Insert `\"hello\"` by walking h → e → l → l → o, creating nodes on the way.\n\n`node = node.setdefault(ch, {})` both reads and creates.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["h", "e", "l", "l", "o"], pointers: [{ name: "ch", index: 4 }] },
            {
              kind: "hash",
              label: "trie: node → children",
              entries: [
                { key: "root", value: "h" },
                { key: "h", value: "e" },
                { key: "he", value: "l" },
                { key: "hel", value: "l" },
                { key: "hell", value: "o" },
                { key: "hello", value: "$ (end)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Insert 'leetcode'",
          body:
            "The second word starts at the root again. It shares nothing with `\"hello\"` beyond the root, so a brand-new l-branch of 8 nodes appears.\n\nOnly the rows on the current path are shown; `root` now has two children, h and l.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "trie: node → children",
              entries: [
                { key: "root", value: "h, l", state: "active" },
                { key: "h", value: "e", state: "muted" },
                { key: "hello", value: "$ (end)", state: "muted" },
                { key: "l", value: "e", state: "new" },
                { key: "le", value: "e", state: "new" },
                { key: "lee", value: "t", state: "new" },
                { key: "leet", value: "c", state: "new" },
                { key: "leetc", value: "o", state: "new" },
                { key: "leetco", value: "d", state: "new" },
                { key: "leetcod", value: "e", state: "new" },
                { key: "leetcode", value: "$ (end)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "search('hhllo'): root has 'h'",
          body:
            "`find(root, 0, False)`. At i = 0, `ch = 'h'` and the root has an `h` child → recurse with the same flag: `find(h, 1, False)`.\n\nThis is the exact-match branch, tried before any change is made.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["h", "h", "l", "l", "o"], pointers: [{ name: "i", index: 0 }] },
            { kind: "hash", label: "children of root", entries: [{ key: "h", value: "→ node h", state: "found" }, { key: "l", value: "→ node l" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "find(root, i=0, changed=False)", args: "word[0] = 'h'", state: "active" }],
            },
          ],
        },
        {
          title: "At node h: 'h' is missing → use the change",
          body:
            "`find(h, 1, False)`: `ch = 'h'`, but node h only has the child `e`. The exact branch fails.\n\nSince `changed` is still False, the loop may substitute: `c = 'e'` differs from `'h'` → `find(e, 2, True)`. The flag flips to True - the one allowed change is now spent.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["h", "h", "l", "l", "o"], pointers: [{ name: "i", index: 1 }], states: { 1: "compare" } },
            { kind: "hash", label: "children of node h", entries: [{ key: "e", value: "≠ 'h' → substitute", state: "active" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find(e, i=2, changed=True)", args: "used the change", state: "active" },
                { name: "find(h, i=1, changed=False)", args: "'h' missing", state: "waiting" },
                { name: "find(root, i=0, changed=False)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Follow l, l, o with changed = True",
          body:
            "From node e the rest matches exactly: `'l'` → child l, `'l'` → child l, `'o'` → child o. Every call keeps `changed = True` and adds one frame.\n\nNo further branching is allowed - the flag is already spent.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["h", "h", "l", "l", "o"], pointers: [{ name: "i", index: 4 }], states: { 0: "visited", 1: "found", 2: "visited", 3: "visited", 4: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find(o, i=5, changed=True)", args: "", state: "active" },
                { name: "find(l, i=4, changed=True)", args: "'o' matched", state: "waiting" },
                { name: "find(l, i=3, changed=True)", args: "'l' matched", state: "waiting" },
                { name: "find(e, i=2, changed=True)", args: "'l' matched", state: "waiting" },
                { name: "find(h, i=1, changed=False)", args: "substituted", state: "waiting" },
                { name: "find(root, i=0, changed=False)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 5 = len → changed and end marker",
          body:
            "The base case: `i == len(word)` → return `changed and \"$\" in node`. Here `changed` is True and node o holds `$` → `True`.\n\nEvery waiting frame returns True as well, so `search(\"hhllo\")` is `True`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "node o", entries: [{ key: "$", value: "end of 'hello'", state: "found" }] },
            { kind: "vars", items: [{ name: "changed", value: "True", state: "found" }, { name: "return", value: "True", state: "found" }] },
            {
              kind: "frames",
              label: "unwinding",
              frames: [
                { name: "find(o, i=5, changed=True)", args: "True", state: "returning" },
                { name: "find(l, i=4, changed=True)", args: "True", state: "done" },
                { name: "find(e, i=2, changed=True)", args: "True", state: "done" },
                { name: "find(root, i=0, changed=False)", args: "True", state: "done" },
              ],
            },
          ],
        },
        {
          title: "search('hello'): exact path, 0 changes",
          body:
            "h-e-l-l-o all match, so the recursion reaches `i = 5` with `changed = False`. The base case returns `False and ...` → `False`.\n\nBacktracking tries substitutions, but they all die the same way: e.g. taking root's `l` with the change spends it at i = 1, and at i = 2 node `le` only has `e` while the word needs `l` - no change left → False.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["h", "e", "l", "l", "o"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" } },
            { kind: "vars", items: [{ name: "changed", value: "False", state: "muted" }, { name: "return", value: "False", state: "muted" }] },
            { kind: "hash", label: "branch that dies", entries: [{ key: "node le", value: "children {e}", state: "muted" }, { key: "word needs", value: "'l'", state: "muted" }, { key: "changed", value: "already True", state: "muted" }] },
          ],
        },
        {
          title: "search('hell'): node hell is not an end",
          body:
            "The path h-e-l-l exists, and `i = 4 = len(\"hell\")` stops right there: `changed` is False → `False`.\n\nEven if a change were made, node `hell` has no `$` - it only continues to `o` - so no 4-letter word could end there.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["h", "e", "l", "l"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" } },
            { kind: "hash", label: "node hell", entries: [{ key: "children", value: "{o}" }, { key: "$", value: "missing", state: "muted" }] },
            { kind: "vars", items: [{ name: "changed", value: "False" }, { name: "return", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "search('leetcoded'): depth runs out",
          body:
            "Eight characters match the l-e-e-t-c-o-d-e branch, but at i = 8 (node `leetcode`, which has `$`) the word still has `'d'`. The node has no children, so both the exact branch and the substitution branch fail → `False`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["l", "e", "e", "t", "c", "o", "d", "e", "d"], states: { 8: "active" } },
            { kind: "hash", label: "node leetcode", entries: [{ key: "children", value: "none" }, { key: "$", value: "end marker only" }] },
            { kind: "vars", items: [{ name: "changed", value: "False" }, { name: "return", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "All four searches: false, true, false, false",
          body:
            "Search costs about `O(L)` on the exact path plus branches only while the change is unused - much less than rescanning N words, at the price of `O(N · L)` trie storage.",
          pseudoLine: 18,
          codeLine: 22,
          visual: [{ kind: "answer", label: "returns", value: "false, true, false, false", sub: "O(N · L) build · ~O(L) per search" }],
        },
      ],
    },
  ],
};
