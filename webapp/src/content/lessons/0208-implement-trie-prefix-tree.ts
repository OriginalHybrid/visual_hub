import type { Lesson } from "../../lib/types";

export const implementTrie: Lesson = {
  question: 208,
  statement:
    "Implement a trie (prefix tree) with `insert(word)`, `search(word)` - true only if the exact word was inserted - and `startsWith(prefix)` - true if any inserted word begins with `prefix`.",
  example: {
    input: 'insert("apple"), search("apple"), search("app"), startsWith("app")',
    output: "true, false, true",
    explanation:
      '"apple" is a stored word; "app" is only a prefix of it, so startsWith accepts it while search does not.',
  },
  tags: ["Hash Table", "String", "Design", "Trie"],
  approaches: [
    {
      id: "list-of-words",
      name: "List of words",
      tagline: "Keep every word in a plain list and rescan it on every query - nothing is shared.",
      time: "insert O(1) · queries O(n·L)",
      space: "O(n·L)",
      pseudocode: [
        "words = []",
        "insert(word): words.append(word)",
        "search(word): return word in words",
        "startsWith(prefix):",
        "    for w in words:",
        "        if w.startswith(prefix): return True",
        "    return False",
      ],
      code: `class Trie:
    def __init__(self):
        self.words = []

    def insert(self, word):
        self.words.append(word)

    def search(self, word):
        return word in self.words

    def startsWith(self, prefix):
        for w in self.words:
            if w.startswith(prefix):
                return True
        return False`,
      steps: [
        {
          title: "Append the word",
          body:
            "The most literal trie is a list of the words themselves. `insert` does no clever work - it appends.\n\nAfter this call `words = ['apple']`, and every later query scans that list from the start.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["apple"],
              states: { 0: "active" },
              caption: "one string per inserted word",
            },
            { kind: "vars", items: [{ name: "insert returns", value: "None" }] },
          ],
        },
        {
          title: "search('apple'): exact match",
          body:
            "`search` is an exact-match question: is the whole query equal to a stored word? Compare `'apple'` with `words[0] = 'apple'` character by character - all five agree.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["apple"],
              states: { 0: "compare" },
              pointers: [{ name: "scan", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "'apple'" },
                { name: "words[0]", value: "'apple'" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "search('app'): no exact match",
          body:
            "Now the query is `'app'`. Compare it with `'apple'`: the characters a-p-p agree, but `'app'` has length 3 and `'apple'` has more - they are not equal.\n\nNo other words are stored, so the membership test is `False`. A prefix of a stored word is **not** a stored word.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["apple"],
              states: { 0: "compare" },
              pointers: [{ name: "scan", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "'app'" },
                { name: "words[0]", value: "'apple'" },
                { name: "equal?", value: "no", state: "muted" },
                { name: "returns", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "startsWith('app'): prefix scan",
          body:
            "`startsWith` is looser: does any stored word begin with the prefix? Test `'apple'.startswith('app')` - the first three characters agree, so the test succeeds.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["apple"],
              states: { 0: "compare" },
              pointers: [{ name: "w", index: 0 }],
              caption: "'apple' starts with 'app'",
            },
            { kind: "vars", items: [{ name: "'apple' begins with 'app'?", value: "yes" }] },
          ],
        },
        {
          title: "Return True - and the cost",
          body:
            "The loop found a word starting with the prefix, so it returns `True` immediately.\n\nBut with `n` words of length `L`, a query may compare against all of them - O(n·L). The next approaches reuse the shared characters instead of rescanning whole strings.",
          pseudoLine: 6,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Nothing is shared",
            text: "The characters of 'apple' are compared again for every prefix query. A trie stores them once.",
          },
          visual: [
            { kind: "array", label: "words", values: ["apple"], states: { 0: "found" } },
            {
              kind: "answer",
              label: "returns",
              value: "true, false, true",
              sub: "search('apple'), search('app'), startsWith('app')",
            },
          ],
        },
      ],
    },
    {
      id: "word-and-prefix-sets",
      name: "Words + prefixes sets",
      tagline: "Pre-compute every prefix at insert time so startsWith becomes one set lookup.",
      time: "insert O(L²) · queries O(L)",
      space: "O(sum of L²)",
      pseudocode: [
        "words, prefixes = set(), set()",
        "insert(word):",
        "    words.add(word)",
        "    for k in 1..len(word): prefixes.add(word[:k])",
        "search(word): return word in words",
        "startsWith(prefix): return prefix in prefixes",
      ],
      code: `class Trie:
    def __init__(self):
        self.words = set()
        self.prefixes = set()

    def insert(self, word):
        self.words.add(word)
        for k in range(1, len(word) + 1):
            self.prefixes.add(word[:k])

    def search(self, word):
        return word in self.words

    def startsWith(self, prefix):
        return prefix in self.prefixes`,
      steps: [
        {
          title: "Remember the word",
          body:
            "Keep two sets: every complete word, and every prefix that has ever appeared. Insert first stores the word itself in `words`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "words", entries: [{ key: "apple", value: "✓", state: "new" }] },
            { kind: "hash", label: "prefixes", entries: [], emptyHint: "nothing yet" },
          ],
        },
        {
          title: "Slice every prefix",
          body:
            "Slice the word at every length: `a`, `ap`, `app`, `appl`, `apple`. Each slice joins `prefixes`, so a later `startsWith` is a single set lookup.\n\nThe full word is a prefix of itself - that is why `apple` appears in both sets.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "words", entries: [{ key: "apple", value: "✓" }] },
            {
              kind: "hash",
              label: "prefixes",
              entries: [
                { key: "a", value: "✓", state: "new" },
                { key: "ap", value: "✓", state: "new" },
                { key: "app", value: "✓", state: "new" },
                { key: "appl", value: "✓", state: "new" },
                { key: "apple", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "search('apple'): word hit",
          body:
            "A single membership test in `words`: `'apple'` is there, so return `True`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "words", entries: [{ key: "apple", value: "✓", state: "found" }] },
            { kind: "vars", items: [{ name: "returns", value: "True", state: "found" }] },
          ],
        },
        {
          title: "search('app'): prefix only",
          body:
            "Look up `'app'` in `words`: it is absent - only `apple` was ever inserted as a word - so return `False`.\n\n`prefixes` does contain `app`, but `search` must not consult it: a prefix is not a word.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "words", entries: [{ key: "apple", value: "✓" }] },
            {
              kind: "hash",
              label: "prefixes",
              entries: [
                { key: "a", value: "✓" },
                { key: "ap", value: "✓" },
                { key: "app", value: "✓", state: "active" },
                { key: "appl", value: "✓" },
                { key: "apple", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "'app' in words", value: "no", state: "muted" },
                { name: "returns", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "startsWith('app'): prefix hit",
          body:
            "`startsWith` only needs `'app'` to be a known prefix: it is in the set, so return `True`.\n\nThe trade-off: insert costs O(L²) because each of the `L` prefixes is a fresh string, and memory stores every prefix of every word.",
          pseudoLine: 6,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Two sets, two questions",
            text: "words answers 'is this a complete word?', prefixes answers 'could a word start like this?'. The trie answers both with one structure.",
          },
          visual: [
            {
              kind: "hash",
              label: "prefixes",
              entries: [
                { key: "a", value: "✓" },
                { key: "ap", value: "✓" },
                { key: "app", value: "✓", state: "found" },
                { key: "appl", value: "✓" },
                { key: "apple", value: "✓" },
              ],
            },
            {
              kind: "answer",
              label: "returns",
              value: "true, false, true",
              sub: "search('apple'), search('app'), startsWith('app')",
            },
          ],
        },
      ],
    },
    {
      id: "trie-nodes",
      name: "Trie of nested dicts",
      tagline: "One node per character, each a dict of children - the prefix path is shared and walked once.",
      time: "O(L) per operation",
      space: "O(total characters)",
      pseudocode: [
        "root = {}                    # node: children map",
        "insert(word):",
        "    node = root",
        "    for ch in word:",
        "        if ch not in node: node[ch] = {}",
        "        node = node[ch]",
        "    node['#'] = True         # end-of-word marker",
        "walk(prefix):",
        "    node = root",
        "    for ch in prefix:",
        "        if ch not in node: return None",
        "        node = node[ch]",
        "    return node",
        "search(word): return walk(word) has '#'",
        "startsWith(prefix): return walk(prefix) exists",
      ],
      code: `class Trie:
    def __init__(self):
        self.root = {}            # node = children dict

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["#"] = True          # this node ends a word

    def _walk(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node:
                return None
            node = node[ch]
        return node

    def search(self, word):
        node = self._walk(word)
        return node is not None and "#" in node

    def startsWith(self, prefix):
        return self._walk(prefix) is not None`,
      steps: [
        {
          title: "A node is a children map",
          body:
            "A trie stores characters along edges instead of whole words. Every node is a dictionary: key = next character, value = child node. The root starts empty, and a special key `'#'` will mark \"a word ends here\" - the reference solution's `is_string` flag.\n\nThe `trie` table lists each node by its path together with the children it has.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [],
              emptyHint: "root = {} - no children yet",
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: "''" },
                { name: "node", value: "root" },
              ],
            },
          ],
        },
        {
          title: "ch = 'a': miss, create",
          body:
            "Walk the word one character at a time. At the root, look up `'a'` among its children: the map is empty, so the lookup misses. A miss during insert means create a fresh node and descend into it.\n\nThe path to the current node is now `a`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ a }", state: "active" },
                { key: "a", value: "{}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup 'a'", value: "miss → create" }] },
          ],
        },
        {
          title: "ch = 'p': miss, create",
          body:
            "Move to node `a`. Its children map is `{}`, so `'p'` misses again - create the node and descend. Path: `ap`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "visited", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ a }" },
                { key: "a", value: "{ p }", state: "active" },
                { key: "ap", value: "{}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup 'p'", value: "miss → create" }] },
          ],
        },
        {
          title: "Second 'p': miss, create",
          body:
            "At node `ap` there is no `'p'` child yet, so create one more node. Path: `app`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ a }" },
                { key: "a", value: "{ p }" },
                { key: "ap", value: "{ p }", state: "active" },
                { key: "app", value: "{}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup 'p'", value: "miss → create" }] },
          ],
        },
        {
          title: "ch = 'l': miss, create",
          body:
            "Same story at node `app`: no `'l'` child, so create it and descend. Path: `appl`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "muted" },
              pointers: [{ name: "ch", index: 3 }],
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ a }" },
                { key: "a", value: "{ p }" },
                { key: "ap", value: "{ p }" },
                { key: "app", value: "{ l }", state: "active" },
                { key: "appl", value: "{}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup 'l'", value: "miss → create" }] },
          ],
        },
        {
          title: "ch = 'e': miss, create",
          body:
            "Last character: node `appl` has no `'e'` child, so create it. Path: `apple` - the walk is complete.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "ch", index: 4 }],
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ a }" },
                { key: "a", value: "{ p }" },
                { key: "ap", value: "{ p }" },
                { key: "app", value: "{ l }" },
                { key: "appl", value: "{ e }", state: "active" },
                { key: "apple", value: "{}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup 'e'", value: "miss → create" }] },
          ],
        },
        {
          title: "Mark the word end",
          body:
            "The loop ends with `node` pointing at the node for `apple`. Setting `node['#'] = True` records that a complete word ends here.\n\nThis marker is the difference between `search('apple')` (True) and `search('app')` (False): node `app` exists on the path, but it has no `'#'`.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why '#'",
            text: "A prefix is a node on the way to a word; '#' says 'stop here, this is a word'. A real trie often uses an is_word boolean instead - same idea.",
          },
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ a }" },
                { key: "a", value: "{ p }" },
                { key: "ap", value: "{ p }" },
                { key: "app", value: "{ l }" },
                { key: "appl", value: "{ e }" },
                { key: "apple", value: "{ # }", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "'#' in node", value: "yes → word ends", state: "found" }] },
          ],
        },
        {
          title: "search('apple'): walk hits",
          body:
            "`search` first walks the word like insert does, but it never creates anything. `a` → found, `p` → found, `p` → found, `l` → found, `e` → found. Every lookup hits, so `_walk` returns the node for `apple`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "query",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ a }", state: "found" },
                { key: "a", value: "{ p }", state: "found" },
                { key: "ap", value: "{ p }", state: "found" },
                { key: "app", value: "{ l }", state: "found" },
                { key: "appl", value: "{ e }", state: "found" },
                { key: "apple", value: "{ # }", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "_walk('apple')", value: "node found", state: "found" }] },
          ],
        },
        {
          title: "search('apple'): '#' found",
          body:
            "The walk succeeded - and the node's children contain `'#'`, so this exact word was inserted. Return `True`.\n\nIf the node existed but had no `'#'`, the answer would be False. That is exactly the next call.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ a }" },
                { key: "a", value: "{ p }" },
                { key: "ap", value: "{ p }" },
                { key: "app", value: "{ l }" },
                { key: "appl", value: "{ e }" },
                { key: "apple", value: "{ # }", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node is not None", value: "True" },
                { name: "'#' in node", value: "True", state: "found" },
                { name: "returns", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "search('app'): walk hits",
          body:
            "Walk `a` → `p` → `p`. All three nodes exist because they lie on the way to `apple`. `_walk('app')` returns the node labelled `app` - so far it looks like a hit.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "query",
              chars: true,
              values: ["a", "p", "p"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ a }", state: "found" },
                { key: "a", value: "{ p }", state: "found" },
                { key: "ap", value: "{ p }", state: "found" },
                { key: "app", value: "{ l }", state: "active" },
                { key: "appl", value: "{ e }", state: "muted" },
                { key: "apple", value: "{ # }", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "_walk('app')", value: "node found", state: "found" }] },
          ],
        },
        {
          title: "search('app'): no '#'",
          body:
            "Now the second half of the test: is `'#'` among the children of node `app`? Its children are `{ l }` only - the word continues to `apple` - so the answer is no.\n\n`app` is a prefix, not a word: return `False`.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ a }" },
                { key: "a", value: "{ p }" },
                { key: "ap", value: "{ p }" },
                { key: "app", value: "{ l }", state: "active" },
                { key: "appl", value: "{ e }", state: "muted" },
                { key: "apple", value: "{ # }", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "'#' in app", value: "no", state: "muted" },
                { name: "returns", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "startsWith('app'): True",
          body:
            "`startsWith` reuses the same walk but never checks `'#'`: any surviving node means some word begins with the prefix. `a` → `p` → `p` all exist, so return `True`.\n\nEach operation touched at most `L` nodes with O(1) dictionary work - O(L) per call, the optimal trie.",
          pseudoLine: 15,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "query",
              chars: true,
              values: ["a", "p", "p"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ a }" },
                { key: "a", value: "{ p }" },
                { key: "ap", value: "{ p }" },
                { key: "app", value: "{ l }", state: "found" },
                { key: "appl", value: "{ e }", state: "muted" },
                { key: "apple", value: "{ # }", state: "muted" },
              ],
            },
            {
              kind: "answer",
              label: "returns",
              value: "true, false, true",
              sub: "search('apple'), search('app'), startsWith('app')",
            },
          ],
        },
      ],
    },
  ],
};
