import type { Lesson } from "../../lib/types";

export const implementTrieII: Lesson = {
  question: 1804,
  statement:
    "Design a trie that stores a multiset of lowercase words. `insert(word)` adds one copy, `countWordsEqualTo(word)` returns how many stored copies equal `word`, `countWordsStartingWith(prefix)` returns how many stored words start with `prefix`, and `erase(word)` removes one copy if one exists.",
  example: {
    input:
      '["Trie","insert","insert","countWordsEqualTo","countWordsStartingWith","erase","countWordsEqualTo","countWordsStartingWith","erase","countWordsStartingWith"] with args [[],["apple"],["apple"],["apple"],["app"],["apple"],["apple"],["app"],["apple"],["app"]]',
    output: "[null, null, null, 2, 2, null, 1, 1, null, 0]",
    explanation:
      "Two copies of 'apple' are inserted, so both count queries return 2. Each erase removes one copy - the counts fall to 1 and then to 0.",
  },
  tags: ["Hash Table", "String", "Design", "Trie"],
  approaches: [
    {
      id: "word-list",
      name: "Word list",
      tagline: "Store every inserted copy in a list and scan it for every query.",
      time: "O(n · L) per query and erase, O(1) insert",
      space: "O(n · L)",
      pseudocode: [
        "words = []                     # every inserted copy",
        "insert(word):",
        "    words.append(word)",
        "countWordsEqualTo(word):",
        "    return words.count(word)",
        "countWordsStartingWith(prefix):",
        "    return sum(w.startswith(prefix) for w in words)",
        "erase(word):",
        "    if word in words: words.remove(word)",
      ],
      code: `class Trie:
    def __init__(self):
        self.words = []
    def insert(self, word):
        self.words.append(word)
    def countWordsEqualTo(self, word):
        return self.words.count(word)
    def countWordsStartingWith(self, prefix):
        return sum(w.startswith(prefix) for w in self.words)
    def erase(self, word):
        if word in self.words:
            self.words.remove(word)`,
      steps: [
        {
          title: "insert('apple'): one copy",
          body:
            "The constructor only creates an empty list. `insert` appends a copy of the word - no tree, no nodes, just a bucket of strings.\n\nAfter one insert, `words = ['apple']`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "words", entries: [{ key: "words[0]", value: "'apple'", state: "new" }] },
            { kind: "vars", items: [{ name: "copies stored", value: "1" }] },
          ],
        },
        {
          title: "insert('apple') again: two copies",
          body:
            "The same word is appended a second time. A list happily stores duplicates - and that duplicate is exactly what makes the next count equal 2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: "words[0]", value: "'apple'" },
                { key: "words[1]", value: "'apple'", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "copies stored", value: "2" }] },
          ],
        },
        {
          title: "countWordsEqualTo('apple') → 2",
          body:
            "The query scans the whole list and counts exact matches: both entries equal `apple`, so the answer is 2.\n\nThat scan is the cost of this simple design - the longer the list, the more comparisons per query.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: "words[0]", value: "'apple'", state: "found" },
                { key: "words[1]", value: "'apple'", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "query", value: "'apple'" }, { name: "matches", value: "2", state: "found" }] },
          ],
        },
        {
          title: "countWordsStartingWith('app') → 2",
          body:
            "A prefix match only compares the beginning: `'apple'.startswith('app')` is true for both entries.\n\nThe `sum(...)` adds one True per matching word, which Python counts as 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "query prefix vs 'apple'",
              values: ["a", "p", "p", "l", "e"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
              window: { from: 0, to: 2 },
              caption: "the first 3 letters match 'app' - the rest is irrelevant",
            },
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: "words[0]", value: "'apple'", state: "found" },
                { key: "words[1]", value: "'apple'", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "matches", value: "2", state: "found" }] },
          ],
        },
        {
          title: "erase('apple'): remove one copy",
          body:
            "The membership check `word in words` is true, so `remove` deletes the first matching copy.\n\nOne `apple` remains - erase never empties the list unless it was the last copy.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "words",
              entries: [{ key: "words[0]", value: "'apple'", state: "active" }],
            },
            { kind: "vars", items: [{ name: "copies before", value: "2", state: "muted" }, { name: "copies after", value: "1", state: "new" }] },
          ],
        },
        {
          title: "countWordsEqualTo('apple') → 1",
          body: "Only one copy is left, so the same scan now returns 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "words", entries: [{ key: "words[0]", value: "'apple'", state: "found" }] },
            { kind: "vars", items: [{ name: "matches", value: "1", state: "found" }] },
          ],
        },
        {
          title: "countWordsStartingWith('app') → 1",
          body: "Same prefix, one stored word - the prefix scan also returns 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "query prefix vs 'apple'",
              values: ["a", "p", "p", "l", "e"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "matches", value: "1", state: "found" }] },
          ],
        },
        {
          title: "erase('apple') again: empty",
          body:
            "The check passes once more and the last copy is removed: `words = []`.\n\nEvery query from now on scans an empty list.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "words", entries: [], emptyHint: "no words stored" },
            { kind: "vars", items: [{ name: "copies stored", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "countWordsStartingWith('app') → 0",
          body:
            "Nothing is left to match, so the prefix query returns 0.\n\nThe design is correct for every operation - it is just slow: each query and each erase is a full scan.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "words", entries: [], emptyHint: "0 words start with 'app'" },
            { kind: "vars", items: [{ name: "matches", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Result of the whole run",
          body:
            "The constructor, `insert` and `erase` return nothing (`null`); the two count methods return the numbers they computed.\n\nCollecting every return value gives the expected output.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null, null, null, 2, 2, null, 1, 1, null, 0]",
              sub: "O(n) per query · O(n · L) space",
            },
          ],
        },
      ],
    },
    {
      id: "sorted-bisect",
      name: "Sorted list + binary search",
      tagline: "Keep the words sorted so equal words and prefixes become two binary searches.",
      time: "O(log n) per query, O(n) per insert/erase",
      space: "O(n · L)",
      pseudocode: [
        "words = []                               # kept sorted",
        "insert(word): bisect.insort(words, word)",
        "countWordsEqualTo(word):",
        "    lo = first index where words[i] >= word",
        "    hi = first index where words[i] > word",
        "    return hi - lo",
        "countWordsStartingWith(prefix):",
        "    lo = first index where words[i] >= prefix",
        "    hi = first index where words[i] >= prefix + '{'",
        "    return hi - lo",
        "erase(word):",
        "    i = first index where words[i] >= word",
        "    if words[i] == word: words.pop(i)",
      ],
      code: `import bisect

class Trie:
    def __init__(self):
        self.words = []
    def insert(self, word):
        bisect.insort(self.words, word)
    def countWordsEqualTo(self, word):
        lo = bisect.bisect_left(self.words, word)
        hi = bisect.bisect_right(self.words, word)
        return hi - lo
    def countWordsStartingWith(self, prefix):
        lo = bisect.bisect_left(self.words, prefix)
        hi = bisect.bisect_left(self.words, prefix + "{")
        return hi - lo
    def erase(self, word):
        i = bisect.bisect_left(self.words, word)
        if i < len(self.words) and self.words[i] == word:
            self.words.pop(i)`,
      steps: [
        {
          title: "insert('apple'): insort keeps order",
          body:
            "`bisect.insort` finds the right position with a binary search and shifts the rest - the list stays sorted at all times.\n\nSorted order is the whole point: equal words and prefixes will sit in one contiguous block.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "array", label: "words (sorted)", values: ["apple"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "sorted", value: "['apple']" }] },
          ],
        },
        {
          title: "insert('apple') again",
          body:
            "The second copy lands next to the first: `['apple', 'apple']`. Duplicates are adjacent by construction.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [{ kind: "array", label: "words (sorted)", values: ["apple", "apple"] }],
        },
        {
          title: "countWordsEqualTo: lo = 0",
          body:
            "`bisect_left` returns the first index whose word is **not smaller** than `apple` - the left edge of the block of apples.\n\nThe pointer `lo` marks index 0.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["apple", "apple"],
              pointers: [{ name: "lo", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "lo", value: "0", state: "active" }] },
          ],
        },
        {
          title: "hi = 2 → return 2 - 0 = 2",
          body:
            "`bisect_right` returns the first index strictly **greater** than `apple` - the right edge of the block. Here that is 2, just past the end.\n\nThe block length `hi - lo` is the number of copies.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "words (sorted)", values: ["apple", "apple"], pointers: [{ name: "lo", index: 0 }], states: { 0: "found", 1: "found" } },
            { kind: "calc", label: "copies", left: "2", op: "−", right: "0", result: "2", verdict: "match", verdictText: "hi − lo" },
          ],
        },
        {
          title: "prefix: lo = 0",
          body:
            "For a prefix, `lo` is the first word `>= 'app'`. Every `apple` is greater, so `lo` stays at 0.\n\nNo letter-by-letter walk - the comparison is just string order.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "words (sorted)", values: ["apple", "apple"], pointers: [{ name: "lo", index: 0 }], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "lo", value: "0" }] },
          ],
        },
        {
          title: "hi = 2 → return 2 - 0 = 2",
          body:
            "The upper bound is `bisect_left('app{')`. The `{` is the character right after `z`, so every word starting with `app` is smaller than `app{`, and every word that does not start with `app` is not.\n\n`hi - lo = 2 - 0 = 2` words start with `app`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "array", label: "words (sorted)", values: ["apple", "apple"], states: { 0: "found", 1: "found" } },
            { kind: "calc", label: "words with prefix", left: "2", op: "−", right: "0", result: "2", verdict: "match", verdictText: "hi − lo" },
          ],
        },
        {
          title: "erase('apple'): pop index 0",
          body:
            "Find the left edge (0), check that `words[0] == 'apple'`, then pop it. Removing shifts one element left, which is the O(n) part.\n\nOne apple is left.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["apple", "apple"],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
              caption: "after pop: ['apple']",
            },
            { kind: "vars", items: [{ name: "words[i]", value: "'apple'", state: "found" }, { name: "after pop", value: "1 copy", state: "new" }] },
          ],
        },
        {
          title: "countWordsEqualTo again → 1",
          body: "Now `lo = 0` and `hi = 1`, so `hi - lo = 1`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "words (sorted)", values: ["apple"], states: { 0: "found" } },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdict: "match", verdictText: "one copy left" },
          ],
        },
        {
          title: "prefix again → 1",
          body: "Same boundaries for the prefix: `lo = 0`, `hi = 1`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "array", label: "words (sorted)", values: ["apple"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "hi − lo", value: "1 − 0 = 1", state: "found" }] },
          ],
        },
        {
          title: "erase the last copy",
          body: "Index 0 still holds `apple`, so it is popped again: `words = []`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "array", label: "words (sorted)", values: ["apple"], states: { 0: "out" }, caption: "popped - the list is now empty" },
          ],
        },
        {
          title: "prefix → 0 and final result",
          body:
            "With an empty list both boundaries are 0, so the prefix count is 0.\n\nBinary search made the queries fast, but insert and erase still shift the list.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "array", label: "words (sorted)", values: [] },
            {
              kind: "answer",
              label: "output",
              value: "[null, null, null, 2, 2, null, 1, 1, null, 0]",
              sub: "O(log n) queries · O(n) insert/erase",
            },
          ],
        },
      ],
    },
    {
      id: "trie-with-counts",
      name: "Trie with counts",
      tagline: "One node per prefix, each remembering how many words end here and pass through.",
      time: "O(L) per operation",
      space: "O(total characters inserted)",
      pseudocode: [
        "Node: children = {}, ends = 0, passes = 0",
        "insert(word):",
        "    node = root",
        "    for c in word:",
        "        node.passes += 1",
        "        node = node.children.get-or-create(c)",
        "    node.passes += 1",
        "    node.ends += 1",
        "walk(word):            # follow the letters, None if missing",
        "    node = root",
        "    for c in word: node = node.children.get(c)",
        "    return node",
        "countWordsEqualTo(word):",
        "    return walk(word).ends or 0",
        "countWordsStartingWith(prefix):",
        "    return walk(prefix).passes or 0",
        "erase(word):",
        "    if countWordsEqualTo(word) == 0: return",
        "    node = root",
        "    for c in word:",
        "        node.passes -= 1",
        "        node = node.children[c]",
        "    node.passes -= 1",
        "    node.ends -= 1",
      ],
      code: `class Node:
    def __init__(self):
        self.children = {}
        self.ends = 0      # copies of words ending here
        self.passes = 0    # words whose path crosses here
class Trie:
    def __init__(self):
        self.root = Node()
    def insert(self, word):
        node = self.root
        for c in word:
            node.passes += 1
            node = node.children.setdefault(c, Node())
        node.passes += 1
        node.ends += 1
    def _walk(self, word):
        node = self.root
        for c in word:
            node = node.children.get(c)
            if node is None: return None
        return node
    def countWordsEqualTo(self, word):
        node = self._walk(word)
        return node.ends if node else 0
    def countWordsStartingWith(self, prefix):
        node = self._walk(prefix)
        return node.passes if node else 0
    def erase(self, word):
        if not self.countWordsEqualTo(word): return
        node = self.root
        for c in word:
            node.passes -= 1
            node = node.children[c]
        node.passes -= 1
        node.ends -= 1`,
      steps: [
        {
          title: "insert('apple'): build the path",
          body:
            "Start at the root. For every letter, first bump `passes` on the current node - one more word is about to travel through it - then step into the child, creating it if missing (`setdefault`).\n\nAfter the loop the final node gets one more `passes` and one `ends`: a word ends exactly here.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "trie nodes (prefix → counts)",
              entries: [
                { key: "root", value: "passes=1" },
                { key: "a", value: "passes=1" },
                { key: "ap", value: "passes=1" },
                { key: "app", value: "passes=1" },
                { key: "appl", value: "passes=1" },
                { key: "apple", value: "passes=1 · ends=1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "depth", value: "5 nodes created" }, { name: "ends at 'apple'", value: "1", state: "new" }] },
          ],
        },
        {
          title: "insert('apple') again: counts become 2",
          body:
            "The path already exists, so `setdefault` returns the existing children - no new nodes. Every `passes` on the path increments, and the last node's `ends` becomes 2.\n\nFrom now on `ends` answers exact-word queries and `passes` answers prefix queries.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "trie nodes (prefix → counts)",
              entries: [
                { key: "root", value: "passes=2" },
                { key: "a", value: "passes=2" },
                { key: "ap", value: "passes=2" },
                { key: "app", value: "passes=2" },
                { key: "appl", value: "passes=2" },
                { key: "apple", value: "passes=2 · ends=2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "countWordsEqualTo('apple'): walk, then read ends",
          body:
            "`_walk` follows a → ap → app → appl → apple, checking that each child exists. The path is complete, so we land on the `apple` node.\n\nRead its `ends`: 2 stored copies equal `apple` exactly.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "walked path",
              values: ["a", "p", "p", "l", "e"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "every letter found as a child",
            },
            {
              kind: "hash",
              label: "trie nodes",
              entries: [
                { key: "root", value: "passes=2", state: "muted" },
                { key: "a", value: "passes=2", state: "muted" },
                { key: "ap", value: "passes=2", state: "muted" },
                { key: "app", value: "passes=2", state: "muted" },
                { key: "appl", value: "passes=2", state: "muted" },
                { key: "apple", value: "passes=2 · ends=2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "'apple'" }, { name: "return ends", value: "2", state: "found" }] },
          ],
        },
        {
          title: "countWordsStartingWith('app'): stop early, read passes",
          body:
            "The same walk, but it may stop at `app` - what comes after the prefix does not matter. `passes` at that node counts every word whose path crosses it: 2.\n\nThat is the trick of `passes`: a prefix query is answered without visiting the subtree.",
          pseudoLine: 16,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "prefix 'app' inside 'apple'",
              values: ["a", "p", "p", "l", "e"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "trie nodes",
              entries: [
                { key: "root", value: "passes=2", state: "muted" },
                { key: "a", value: "passes=2", state: "muted" },
                { key: "ap", value: "passes=2", state: "muted" },
                { key: "app", value: "passes=2", state: "found" },
                { key: "appl", value: "passes=2", state: "muted" },
                { key: "apple", value: "passes=2 · ends=2", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "prefix", value: "'app'" }, { name: "return passes", value: "2", state: "found" }] },
          ],
        },
        {
          title: "erase('apple'): one copy leaves",
          body:
            "The guard checks `countWordsEqualTo('apple') == 2`, so there is something to erase. Walk the path again and subtract 1 from `passes` at every node, then 1 from `ends` at the last one.\n\nEvery count drops from 2 to 1 - the nodes stay, because one copy still uses them.",
          pseudoLine: 21,
          codeLine: 32,
          visual: [
            {
              kind: "hash",
              label: "trie nodes after erase",
              entries: [
                { key: "root", value: "passes=1", state: "active" },
                { key: "a", value: "passes=1", state: "active" },
                { key: "ap", value: "passes=1", state: "active" },
                { key: "app", value: "passes=1", state: "active" },
                { key: "appl", value: "passes=1", state: "active" },
                { key: "apple", value: "passes=1 · ends=1", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "ends before", value: "2", state: "muted" }, { name: "ends after", value: "1", state: "new" }] },
          ],
        },
        {
          title: "countWordsEqualTo('apple') → 1",
          body: "The walk is unchanged, but `ends` is now 1: one copy remains.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "trie nodes",
              entries: [{ key: "apple", value: "passes=1 · ends=1", state: "found" }],
            },
            { kind: "vars", items: [{ name: "return", value: "1", state: "found" }] },
          ],
        },
        {
          title: "countWordsStartingWith('app') → 1",
          body: "`passes` at `app` is 1 - one word still starts with the prefix.",
          pseudoLine: 16,
          codeLine: 27,
          visual: [
            {
              kind: "hash",
              label: "trie nodes",
              entries: [{ key: "app", value: "passes=1", state: "found" }],
            },
            { kind: "vars", items: [{ name: "return", value: "1", state: "found" }] },
          ],
        },
        {
          title: "erase('apple') again: counts reach 0",
          body:
            "One copy exists, so the decrement runs once more: every `passes` becomes 0 and `ends` becomes 0. The nodes are now dead - `walk` still reaches them, but every query returns 0.",
          pseudoLine: 21,
          codeLine: 32,
          note: {
            kind: "tip",
            title: "Optional pruning",
            text: "The reference implementation also deletes a node when its passes would hit 0, which frees the memory. We keep the nodes for readability - it changes space, never the answers.",
          },
          visual: [
            {
              kind: "hash",
              label: "trie nodes after erase",
              entries: [
                { key: "root", value: "passes=0", state: "muted" },
                { key: "a", value: "passes=0", state: "muted" },
                { key: "ap", value: "passes=0", state: "muted" },
                { key: "app", value: "passes=0", state: "muted" },
                { key: "appl", value: "passes=0", state: "muted" },
                { key: "apple", value: "passes=0 · ends=0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "countWordsStartingWith('app') → 0",
          body:
            "The walk still finds `app`, but `passes` is 0 → return 0.\n\nAll four operations are now O(L), where L is the word or prefix length - the trie never scans unrelated words.",
          pseudoLine: 16,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "prefix 'app'",
              values: ["a", "p", "p"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "hash",
              label: "trie nodes",
              entries: [{ key: "app", value: "passes=0", state: "muted" }],
            },
            { kind: "vars", items: [{ name: "return", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Result of the whole run",
          body:
            "Each stored word contributed to `passes` on every node of its path and to `ends` on one node. Both counters are all the trie needs to answer exact, prefix and erase operations in one walk.",
          pseudoLine: 16,
          codeLine: 27,
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null, null, null, 2, 2, null, 1, 1, null, 0]",
              sub: "O(L) per operation · O(total characters) space",
            },
          ],
        },
      ],
    },
  ],
};
