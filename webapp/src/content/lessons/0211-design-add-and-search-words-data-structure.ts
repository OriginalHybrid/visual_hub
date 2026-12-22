import type { Lesson } from "../../lib/types";

export const designAddAndSearchWords: Lesson = {
  question: 211,
  statement:
    "Design a data structure that stores words and answers wildcard queries. `addWord(word)` inserts a word, and `search(word)` returns `true` if any stored word matches - where `.` in the query matches any single letter.",
  example: {
    input:
      'addWord("bad"), addWord("dad"), addWord("mad"), search("pad"), search("bad"), search(".ad"), search("b..")',
    output: "false, true, true, true",
    explanation:
      '"pad" is not stored; "bad" is; ".ad" matches "bad", "dad" or "mad"; "b.." matches "bad".',
  },
  tags: ["String", "Trie", "Depth-First Search", "Design"],
  approaches: [
    {
      id: "list-of-words",
      name: "List of words",
      tagline: "Keep every word in a plain list and rescan it on every query, matching character by character.",
      time: "add O(1) · search O(n·L)",
      space: "O(n·L)",
      pseudocode: [
        "words = []",
        "def add_word(word):",
        "    words.append(word)",
        "def search(word):",
        "    for candidate in words:",
        "        if matches(candidate, word):",
        "            return True",
        "    return False",
        "def matches(candidate, pattern):",
        "    if len(candidate) != len(pattern):",
        "        return False",
        "    for i in range(len(pattern)):",
        "        if pattern[i] != '.' and pattern[i] != candidate[i]:",
        "            return False",
        "    return True",
      ],
      code: `class WordDictionary:
    def __init__(self):
        self.words = []

    def addWord(self, word):
        self.words.append(word)

    def search(self, word):
        for candidate in self.words:
            if self._matches(candidate, word):
                return True
        return False

    def _matches(self, candidate, pattern):
        if len(candidate) != len(pattern):
            return False
        for i, ch in enumerate(pattern):
            if ch != '.' and ch != candidate[i]:
                return False
        return True`,
      steps: [
        {
          title: "addWord('bad'): append",
          body:
            "`addWord` does the simplest possible thing: append the word to a list. No structure, no sharing.\n\nAfter this call `words = ['bad']`, and every future search will scan that list from the start.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "words", values: ["bad"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "words stored", value: "1" }] },
          ],
        },
        {
          title: "addWord('dad'): append",
          body:
            "The second word joins the list unchanged. `dad` shares no storage with `bad` - even the `a` and `d` are written twice.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "words", values: ["bad", "dad"], states: { 1: "active" } },
            { kind: "vars", items: [{ name: "words stored", value: "2" }] },
          ],
        },
        {
          title: "addWord('mad'): append",
          body:
            "And the third. The list now holds `['bad', 'dad', 'mad']` - three independent strings.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "words", values: ["bad", "dad", "mad"], states: { 2: "active" } },
            { kind: "vars", items: [{ name: "words stored", value: "3" }] },
          ],
        },
        {
          title: "search('pad'): compare 'bad'",
          body:
            "A search must test the pattern against every stored word. Start with `bad`: compare index by index. At index 0, `'p'` faces `'b'`.\n\nThe characters differ and `'p'` is not a dot, so this candidate dies immediately.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "array", label: "words", values: ["bad", "dad", "mad"], states: { 0: "compare" } },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["b", "a", "d"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["p", "a", "d"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "'p'", op: "==", right: "'b'", result: "False" },
          ],
        },
        {
          title: "No candidate matches → False",
          body:
            "`dad` fails the same way at index 0 (`'d'` vs `'p'`), and so does `mad` (`'m'` vs `'p'`). The loop ends without a match.\n\n`search('pad')` returns `False`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "words", values: ["bad", "dad", "mad"], states: { 0: "out", 1: "out", 2: "out" } },
            {
              kind: "vars",
              items: [
                { name: "candidates checked", value: "3" },
                { name: "matches", value: "0", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "False", sub: "search('pad')" },
          ],
        },
        {
          title: "search('bad'): exact match",
          body:
            "Now the query is a stored word. Compare `bad` with `bad`: `'b' == 'b'`, `'a' == 'a'`, `'d' == 'd'` - every position agrees.\n\nThe first candidate matches, so `search` returns `True` right away.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "words", values: ["bad", "dad", "mad"], states: { 0: "found" } },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["b", "a", "d"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["b", "a", "d"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "'bad'", op: "==", right: "'bad'", result: "True", verdict: "match", verdictText: "all 3 characters agree" },
            { kind: "answer", label: "return", value: "True", sub: "search('bad')" },
          ],
        },
        {
          title: "search('.ad'): dot is a joker",
          body:
            "The query starts with a dot. At index 0 the code skips the equality test entirely: `'.'` accepts whatever the candidate has - here `'b'`.\n\nThe remaining characters `a` and `d` must still match exactly, and they do, so `bad` satisfies `.ad`.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "array", label: "words", values: ["bad", "dad", "mad"], states: { 0: "compare" } },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["b", "a", "d"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: [".", "a", "d"],
              states: { 0: "active", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "'.'", op: "matches", right: "'b'", result: "True", verdict: "match", verdictText: "a dot accepts any letter" },
          ],
        },
        {
          title: "search('b..'): both dots wild",
          body:
            "`'b'` matches `'b'`, then the first dot accepts `'a'` and the second accepts `'d'`. Every position of `bad` fits.\n\nSo `search('b..')` is `True`. The full tally is `false, true, true, true`.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "array", label: "words", values: ["bad", "dad", "mad"], states: { 0: "found" } },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["b", "a", "d"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["b", ".", "."],
              states: { 0: "found", 1: "active", 2: "active" },
            },
            { kind: "answer", label: "return", value: "True", sub: "search('b..') · pattern 'b..' matches 'bad'" },
          ],
        },
      ],
    },
    {
      id: "pattern-masks",
      name: "Precomputed wildcard patterns",
      tagline: "At insert time store all 2^L wildcard versions of a word. Then search is a single set lookup.",
      time: "add O(2^L) · search O(L)",
      space: "O(n · 2^L)",
      pseudocode: [
        "patterns = set()",
        "def add_word(word):",
        "    for mask in 0 .. 2^len(word) - 1:",
        "        pattern = word with '.' where mask has a 1 bit",
        "        patterns.add(pattern)",
        "def search(word):",
        "    return word in patterns",
      ],
      code: `class WordDictionary:
    def __init__(self):
        self.patterns = set()

    def addWord(self, word):
        for mask in range(1 << len(word)):
            pattern = ''.join(
                '.' if mask >> i & 1 else ch
                for i, ch in enumerate(word)
            )
            self.patterns.add(pattern)

    def search(self, word):
        return word in self.patterns`,
      steps: [
        {
          title: "addWord('bad'): all 8 wildcard forms",
          body:
            "A word of length `L` has `2^L` wildcard versions - each position is either the letter or a dot. For `bad`, `2^3 = 8` patterns: `bad`, `.ad`, `b.d`, `ba.`, `..d`, `.a.`, `b..`, `...`.\n\nStore every one in a set. A query then becomes a single membership test, no scanning.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["b", "a", "d"] },
            {
              kind: "hash",
              label: "patterns",
              entries: [
                { key: "bad", value: "✓", state: "new" },
                { key: ".ad", value: "✓", state: "new" },
                { key: "b.d", value: "✓", state: "new" },
                { key: "ba.", value: "✓", state: "new" },
                { key: "..d", value: "✓", state: "new" },
                { key: ".a.", value: "✓", state: "new" },
                { key: "b..", value: "✓", state: "new" },
                { key: "...", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", label: "wildcard versions", left: "2", op: "^", right: "3", result: "8" },
          ],
        },
        {
          title: "mask 5 = 101₂ → '.a.'",
          body:
            "Each mask decides which positions become dots. `5` is `101` in binary, so positions 0 and 2 are dotted and position 1 keeps its letter: `.a.`.\n\nOne mask, one pattern - the loop repeats this for all 8 masks.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["b", "a", "d"],
              states: { 0: "active", 1: "muted", 2: "active" },
            },
            { kind: "hash", label: "patterns", entries: [{ key: ".a.", value: "✓", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "5" },
                { name: "mask in binary", value: "101" },
              ],
            },
          ],
        },
        {
          title: "addWord('dad'): 4 duplicates",
          body:
            "Eight patterns come from `dad`, but four of them - `.ad`, `..d`, `.a.`, `...` - already exist from `bad`. A set keeps one copy of each.\n\nSo the set grows by only 4, to 12 entries.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "patterns from 'dad'",
              entries: [
                { key: "dad", value: "✓", state: "new" },
                { key: ".ad", value: "already there", state: "found" },
                { key: "d.d", value: "✓", state: "new" },
                { key: "da.", value: "✓", state: "new" },
                { key: "..d", value: "already there", state: "found" },
                { key: ".a.", value: "already there", state: "found" },
                { key: "d..", value: "✓", state: "new" },
                { key: "...", value: "already there", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "patterns stored", value: "12" }] },
          ],
        },
        {
          title: "addWord('mad'): 16 patterns total",
          body:
            "`mad` contributes one more branch: 4 new patterns again (the same 4 shared shapes repeat), so the set reaches `16`.\n\nAfter this, every canonical query is just a lookup.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "patterns from 'mad'",
              entries: [
                { key: "mad", value: "✓", state: "new" },
                { key: ".ad", value: "already there", state: "found" },
                { key: "m.d", value: "✓", state: "new" },
                { key: "ma.", value: "✓", state: "new" },
                { key: "..d", value: "already there", state: "found" },
                { key: ".a.", value: "already there", state: "found" },
                { key: "m..", value: "✓", state: "new" },
                { key: "...", value: "already there", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "patterns stored", value: "16" }] },
          ],
        },
        {
          title: "search('pad'): one set lookup",
          body:
            "`pad` was never generated: no stored word has `p` at position 0 with `a` and `d` after it. The lookup misses, so return `False`.\n\nTwo operations, zero loops - that is the payoff of precomputation.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "array", label: "query", chars: true, values: ["p", "a", "d"] },
            { kind: "vars", items: [{ name: "'pad' in patterns", value: "False", state: "muted" }] },
            { kind: "answer", label: "return", value: "False", sub: "search('pad')" },
          ],
        },
        {
          title: "search('bad'): exact pattern exists",
          body:
            "`bad` is in the set - the mask with every bit 0 produced it. One lookup, return `True`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "patterns", entries: [{ key: "bad", value: "✓ from 'bad'", state: "found" }] },
            { kind: "answer", label: "return", value: "True", sub: "search('bad')" },
          ],
        },
        {
          title: "search('.ad'): generated by all three",
          body:
            "`.ad` was produced by `bad`, `dad` and `mad` alike - every word with `a` in the middle and `d` last. The set holds it once.\n\nLookup hits, return `True`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "patterns", entries: [{ key: ".ad", value: "✓ from bad, dad, mad", state: "found" }] },
            { kind: "answer", label: "return", value: "True", sub: "search('.ad')" },
          ],
        },
        {
          title: "search('b..'): generated by 'bad'",
          body:
            "`b..` is exactly the mask `011` applied to `bad`. Lookup hits, return `True`.\n\nThe trade-off is space: a 10-letter word would add `2^10 = 1024` patterns. That is why the trie comes next.",
          pseudoLine: 7,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Exponential in the word length",
            text: "2^L patterns per word is fine for L = 3, hopeless for L = 25. The trie shares prefixes instead of enumerating them.",
          },
          visual: [
            { kind: "hash", label: "patterns", entries: [{ key: "b..", value: "✓ from 'bad'", state: "found" }] },
            { kind: "answer", label: "return", value: "True", sub: "search('b..')" },
          ],
        },
      ],
    },
    {
      id: "trie-dfs",
      name: "Trie + DFS for dots",
      tagline: "Share prefixes in a trie; a dot simply branches into every child in the DFS.",
      time: "add O(L) · search O(L) typical, O(26^dots · L) worst",
      space: "O(total characters)",
      pseudocode: [
        "root = {}                  # node: char -> node; '#' marks a word end",
        "def add_word(word):",
        "    node = root",
        "    for ch in word:",
        "        node = node.setdefault(ch, {})",
        "    node['#'] = True",
        "def search(word):",
        "    def dfs(node, i):",
        "        if i == len(word):",
        "            return '#' in node",
        "        ch = word[i]",
        "        if ch != '.':",
        "            if ch not in node:",
        "                return False",
        "            return dfs(node[ch], i + 1)",
        "        return any(dfs(node[c], i + 1) for c in node if c != '#')",
        "    return dfs(root, 0)",
      ],
      code: `class WordDictionary:
    def __init__(self):
        self.root = {}

    def addWord(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node['#'] = True

    def search(self, word):
        def dfs(node, i):
            if i == len(word):
                return '#' in node
            ch = word[i]
            if ch != '.':
                if ch not in node:
                    return False
                return dfs(node[ch], i + 1)
            return any(dfs(node[c], i + 1) for c in node if c != '#')
        return dfs(self.root, 0)`,
      steps: [
        {
          title: "addWord('bad'): create the path",
          body:
            "A trie is a tree of characters: each node is a dict from the next character to a child node. Insert walks `bad`, creating `b`, then `a`, then `d`.\n\n`setdefault` is the whole trick - return the child if it exists, otherwise create it.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["b", "a", "d"] },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ b }", state: "active" },
                { key: "b", value: "{ a }", state: "new" },
                { key: "ba", value: "{ d }", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Mark the word end with '#'",
          body:
            "After the loop `node` sits on the `d` node. Setting `node['#'] = True` records that a complete word ends here.\n\nThe marker matters: node `ba` exists too, but only nodes with `'#'` are words.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ b }" },
                { key: "b", value: "{ a }" },
                { key: "ba", value: "{ d }" },
                { key: "bad", value: "{ # }", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "'#' in bad", value: "yes → word ends", state: "found" }] },
          ],
        },
        {
          title: "addWord('dad'), addWord('mad')",
          body:
            "Both new words start with a character the root does not have yet, so two fresh branches grow. The shared suffix `ad` is written once per branch - a trie shares prefixes, not suffixes.\n\nNow the root has three children: `b`, `d`, `m`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ b, d, m }", state: "active" },
                { key: "d", value: "{ a }", state: "new" },
                { key: "da", value: "{ d }", state: "new" },
                { key: "dad", value: "{ # }", state: "new" },
                { key: "m", value: "{ a }", state: "new" },
                { key: "ma", value: "{ d }", state: "new" },
                { key: "mad", value: "{ # }", state: "new" },
              ],
            },
          ],
        },
        {
          title: "search('bad'): walk the letters",
          body:
            "Search follows the same path without creating anything: `b` is in root, `a` is in node `b`, `d` is in node `ba`. Three lookups, three hits.\n\nAfter the last character, `i = 3 = len(word)`.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            { kind: "array", label: "query", chars: true, values: ["b", "a", "d"], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ b, d, m }", state: "found" },
                { key: "b", value: "{ a }", state: "found" },
                { key: "ba", value: "{ d }", state: "found" },
                { key: "bad", value: "{ # }", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "3" }] },
          ],
        },
        {
          title: "search('bad'): end marker found",
          body:
            "The base case asks the last question: is `'#'` among the children of the final node? It is - `bad` was inserted as a word.\n\nReturn `True`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ b, d, m }" },
                { key: "b", value: "{ a }" },
                { key: "ba", value: "{ d }" },
                { key: "bad", value: "{ # }", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "search('bad')" },
          ],
        },
        {
          title: "search('pad'): root misses 'p'",
          body:
            "Now the query starts with `p`. Look it up among the root's children `{ b, d, m }` - it is not there.\n\nNo node to descend into, so the walk stops after a single lookup.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "array", label: "query", chars: true, values: ["p", "a", "d"], states: { 0: "active", 1: "muted", 2: "muted" } },
            { kind: "hash", label: "root", entries: [{ key: "children", value: "{ b, d, m }", state: "active" }] },
            { kind: "calc", left: "'p'", op: "in", right: "{ b, d, m }", result: "False" },
          ],
        },
        {
          title: "search('pad'): return False",
          body:
            "The membership test failed, so the code returns `False` immediately. It never touches `a` or `d` - a trie rejects bad prefixes early.\n\nThat is the whole advantage over the list approach.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "hash", label: "root", entries: [{ key: "children", value: "{ b, d, m }", state: "muted" }] },
            { kind: "answer", label: "return", value: "False", sub: "search('pad')" },
          ],
        },
        {
          title: "search('.ad'): dot branches",
          body:
            "A dot cannot be looked up. Instead, try **every** child of the current node: `b`, `d` and `m` each get a recursive call with `i + 1`.\n\nThis is where DFS enters - the dot turns one path into a fan of paths.",
          pseudoLine: 16,
          codeLine: 20,
          visual: [
            { kind: "array", label: "query", chars: true, values: [".", "a", "d"], states: { 0: "active", 1: "muted", 2: "muted" } },
            {
              kind: "hash",
              label: "root children to try",
              entries: [
                { key: "b", value: "dfs(node b, 1)", state: "active" },
                { key: "d", value: "dfs(node d, 1)", state: "new" },
                { key: "m", value: "dfs(node m, 1)", state: "new" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(root, 0)", args: "'.' → try b, d, m", state: "active" }] },
          ],
        },
        {
          title: "First branch wins → True",
          body:
            "The `b` branch: `'a'` matches node `b`'s only child, `'d'` matches node `ba`'s only child, and node `bad` contains `'#'`. The recursive call returns `True`.\n\n`any` stops at the first success - `d` and `m` are never explored. Return `True`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "query", chars: true, values: [".", "a", "d"], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "b", value: "{ a }", state: "found" },
                { key: "ba", value: "{ d }", state: "found" },
                { key: "bad", value: "{ # }", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [
                { name: "dfs(node bad, 3)", args: "i == len → '#' in node → True", state: "returning" },
                { name: "dfs(node ba, 2)", args: "'d' == 'd'", state: "returning" },
                { name: "dfs(node b, 1)", args: "'a' == 'a'", state: "returning" },
                { name: "dfs(root, 0)", args: "'.' → first branch succeeded", state: "returning" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "search('.ad')" },
          ],
        },
        {
          title: "search('b..'): 'b' is a literal",
          body:
            "`'b'` is not a dot, so there is exactly one child to follow: node `b`. One lookup instead of three.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            { kind: "array", label: "query", chars: true, values: ["b", ".", "."], states: { 0: "found", 1: "active", 2: "muted" } },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ b, d, m }", state: "found" },
                { key: "b", value: "{ a }", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Both dots have one child → True",
          body:
            "First dot at node `b`: the only child is `a`. Second dot at node `ba`: the only child is `d`. Then `'#'` is present at node `bad`.\n\nReturn `True`. In the worst case a query of all dots visits the whole trie, but shared prefixes keep that far below 26^L.",
          pseudoLine: 16,
          codeLine: 20,
          note: {
            kind: "tip",
            title: "Why the trie wins",
            text: "Insert is O(L) and a dot-free search is O(L) - only dots fan out. Prefix sharing also keeps the memory proportional to the characters actually stored.",
          },
          visual: [
            { kind: "array", label: "query", chars: true, values: ["b", ".", "."], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "b", value: "{ a }", state: "found" },
                { key: "ba", value: "{ d }", state: "found" },
                { key: "bad", value: "{ # }", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [
                { name: "dfs(node bad, 3)", args: "i == len → '#' in node → True", state: "returning" },
                { name: "dfs(node ba, 2)", args: "'.' → only child d", state: "returning" },
                { name: "dfs(node b, 1)", args: "'.' → only child a", state: "returning" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "search('b..') · optimal" },
          ],
        },
      ],
    },
  ],
};
