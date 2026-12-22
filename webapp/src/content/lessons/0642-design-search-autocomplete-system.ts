import type { Lesson } from "../../lib/types";

export const designSearchAutocompleteSystem: Lesson = {
  question: 642,
  statement:
    "Design a search autocomplete system for a search engine. You are given historical sentences and how many times each was typed. Each call `input(c)` feeds one character and returns the top 3 hot sentences that start with everything typed so far - hottest first, ties broken by ASCII order. Typing `'#'` ends the sentence, records it, and resets the query.",
  example: {
    input:
      'sentences = ["i love you","island","iroman","i love leetcode"], times = [5,3,2,2]; then input("i"), input(" "), input("a"), input("#")',
    output:
      '[["i love you","island","i love leetcode"], ["i love you","i love leetcode"], [], []]',
    explanation:
      'After "i" all four sentences match - the top 3 are ranked by count, then ASCII. "i " drops island. "i a" matches nothing. "#" stores "i a" with count 1 and resets the query.',
  },
  tags: ["Design", "Trie", "String", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "scan-and-sort",
      name: "Scan + sort",
      tagline: "Keep counts in a dict; every keystroke filters all sentences and sorts the matches.",
      time: "O(N log N) per keystroke",
      space: "O(N)",
      pseudocode: [
        "counts = {s: t for s, t in zip(sentences, times)}",
        "typed = ''",
        "input(c):",
        "    if c == '#':",
        "        counts[typed] += 1; typed = ''; return []",
        "    typed += c",
        "    matches = [s for s in counts if s.startswith(typed)]",
        "    matches.sort(key=lambda s: (-counts[s], s))",
        "    return matches[:3]",
      ],
      code: `class AutocompleteSystem:
    def __init__(self, sentences, times):
        self.counts = dict(zip(sentences, times))
        self.typed = ""

    def input(self, c):
        if c == "#":
            self.counts[self.typed] = self.counts.get(self.typed, 0) + 1
            self.typed = ""
            return []
        self.typed += c
        matches = [s for s in self.counts if s.startswith(self.typed)]
        matches.sort(key=lambda s: (-self.counts[s], s))
        return matches[:3]`,
      steps: [
        {
          title: "Load the history",
          body:
            "The system starts with a plain dictionary: sentence → how many times it was typed. Nothing is indexed by prefix yet - every query will rescan this whole table.\n\nThe example history has four sentences.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "i love you", value: "5" },
                { key: "island", value: "3" },
                { key: "iroman", value: "2" },
                { key: "i love leetcode", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "typed", value: "''" }] },
          ],
        },
        {
          title: "input('i'): typed = 'i'",
          body:
            "Each call appends one character to `typed`. The first keystroke is `'i'`, so the prefix to match is just `i`.\n\nNothing else happens yet - the filter runs on the next line.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "input stream",
              chars: true,
              values: ["i", " ", "a", "#"],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "vars", items: [{ name: "typed", value: "'i'" }] },
          ],
        },
        {
          title: "Filter: all four start with 'i'",
          body:
            "The list comprehension asks `s.startswith('i')` for every stored sentence. All four begin with `i`, so all four survive.\n\nOrder is still plain dictionary order - nothing is ranked yet.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "matches",
              entries: [
                { key: "i love you", value: "5", state: "active" },
                { key: "island", value: "3", state: "active" },
                { key: "iroman", value: "2", state: "active" },
                { key: "i love leetcode", value: "2", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "matches", value: "4" }] },
          ],
        },
        {
          title: "Sort by (−count, sentence)",
          body:
            "The key `(-counts[s], s)` puts big counts first - the minus flips the order - and breaks ties with the sentence itself in ASCII order.\n\n`i love you` (5) and `island` (3) are clear. The two 2s compare character by character: after `i`, a space (32) is smaller than `r` (114), so `i love leetcode` precedes `iroman`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "sorted matches",
              entries: [
                { key: "i love you", value: "5" },
                { key: "island", value: "3" },
                { key: "i love leetcode", value: "2" },
                { key: "iroman", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "' ' vs 'r'", value: "32 < 114" },
                { name: "tie at count 2", value: "i love leetcode first" },
              ],
            },
          ],
        },
        {
          title: "Keep the first 3",
          body:
            "Only three results are allowed, so the sorted list is sliced. `iroman` - equal count but the worse tie-break - is cut.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "returned",
              entries: [
                { key: "i love you", value: "5", state: "found" },
                { key: "island", value: "3", state: "found" },
                { key: "i love leetcode", value: "2", state: "found" },
                { key: "iroman", value: "2", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                {
                  name: "result",
                  value: '["i love you", "island", "i love leetcode"]',
                  state: "found",
                },
              ],
            },
          ],
        },
        {
          title: "input(' '): prefix 'i '",
          body:
            "The next character is a space, so `typed = 'i '`. Filtering again: `island` fails - its second character is `s`, not a space - while the two `i love ...` sentences survive.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "input stream",
              chars: true,
              values: ["i", " ", "a", "#"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "hash",
              label: "matches",
              entries: [
                { key: "i love you", value: "5", state: "found" },
                { key: "i love leetcode", value: "2", state: "found" },
                { key: "island", value: "no 'i '", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "typed", value: "'i '" }] },
          ],
        },
        {
          title: "Sort the two survivors",
          body:
            "`5` beats `2`, so the order is `i love you`, then `i love leetcode`. The slice returns both - fewer than 3 matches means fewer than 3 results.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "sorted matches",
              entries: [
                { key: "i love you", value: "5" },
                { key: "i love leetcode", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: '["i love you", "i love leetcode"]', state: "found" },
              ],
            },
          ],
        },
        {
          title: "input('a'): prefix 'i a' → []",
          body:
            "No stored sentence starts with `i a`, so the filtered list is empty and the sorted slice is empty too - return `[]`.\n\nThe characters are still remembered in `typed`: they matter at `'#'`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "input stream",
              chars: true,
              values: ["i", " ", "a", "#"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "c", index: 2 }],
            },
            {
              kind: "hash",
              label: "matches",
              entries: [],
              emptyHint: "no sentence starts with 'i a'",
            },
            { kind: "vars", items: [{ name: "result", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "input('#'): record 'i a'",
          body:
            "`'#'` is not a search character - it ends the sentence. The current `typed` string `i a` gets count `0 + 1 = 1` (it was never seen), and `typed` resets to empty.\n\nThe call returns `[]`; the next character starts a brand-new query.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "i love you", value: "5" },
                { key: "island", value: "3" },
                { key: "iroman", value: "2" },
                { key: "i love leetcode", value: "2" },
                { key: "i a", value: "1", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "input stream",
              chars: true,
              values: ["i", " ", "a", "#"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "answer", label: "returns", value: "[]", sub: "history now has 5 sentences" },
          ],
        },
      ],
    },
    {
      id: "trie-heap",
      name: "Trie + heap",
      tagline: "Store every sentence under each of its prefixes, then heap-select the best 3.",
      time: "O(p + m log 3) per keystroke",
      space: "O(Σ|s|) sentence references",
      pseudocode: [
        "add(s):",
        "    node = root",
        "    for ch in s:",
        "        node = node.setdefault(ch, {words: set()})",
        "        node.words.add(s)",
        "input(c):",
        "    if c == '#': count[typed] += 1; add(typed); reset; return []",
        "    typed += c; node = node.get(c)",
        "    if node is None: return []",
        "    return nsmallest(3, (-count[s], s) for s in node.words)",
      ],
      code: `import heapq

class AutocompleteSystem:
    def __init__(self, sentences, times):
        self.root, self.count = {"words": set()}, dict(zip(sentences, times))
        for s in sentences:
            self.add(s)
        self.typed, self.node = "", self.root

    def add(self, s):
        node = self.root
        for ch in s:
            node = node.setdefault(ch, {"words": set()})
            node["words"].add(s)

    def input(self, c):
        if c == "#":
            self.count[self.typed] = self.count.get(self.typed, 0) + 1
            self.add(self.typed)
            self.typed, self.node = "", self.root
            return []
        self.typed += c
        self.node = self.node.get(c) if self.node is not None else None
        if self.node is None:
            return []
        top = heapq.nsmallest(3, [(-self.count[s], s) for s in self.node["words"]])
        return [s for _, s in top]`,
      steps: [
        {
          title: "Insert: share every prefix",
          body:
            "A trie stores one node per character, so all four sentences share the path `i`. On the way down, the sentence is added to each node's `words` set - node `i` ends up holding every sentence that starts with `i`.\n\nThat is the whole index: prefix → matching sentences.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "node → words (excerpt)",
              entries: [
                { key: "root", value: "{ i }" },
                { key: "i", value: "{ 4 sentences }", state: "active" },
                { key: "i ", value: "{ 2 sentences }" },
                { key: "is", value: "{ island }" },
                { key: "ir", value: "{ iroman }" },
              ],
            },
            { kind: "vars", items: [{ name: "sentences inserted", value: "4" }] },
          ],
        },
        {
          title: "input('i'): walk to node 'i'",
          body:
            "Descend one character: `node = root.get('i')`. The node exists because the trie was built for it, and `typed` is now `i`.\n\nNo sentence was compared - one dictionary hop.",
          pseudoLine: 8,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "input stream",
              chars: true,
              values: ["i", " ", "a", "#"],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "hash",
              label: "node → words (excerpt)",
              entries: [
                { key: "i", value: "{ 4 sentences }", state: "active" },
                { key: "i ", value: "{ 2 sentences }", state: "muted" },
                { key: "is", value: "{ island }", state: "muted" },
                { key: "ir", value: "{ iroman }", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "typed", value: "'i'" }] },
          ],
        },
        {
          title: "node.words: 4 candidates",
          body:
            "The node's set already answers *which sentences start with i?* - all four. The counts are looked up only for ranking.",
          pseudoLine: 10,
          codeLine: 26,
          visual: [
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "i love you", value: "5" },
                { key: "island", value: "3" },
                { key: "iroman", value: "2" },
                { key: "i love leetcode", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "candidates", value: "4" }] },
          ],
        },
        {
          title: "Heap-select: nsmallest of (−count, sentence)",
          body:
            "Turn each candidate into the key `(-count, sentence)`. The three smallest keys are the top three: `-5` and `-3` lead, and of the two `-2` keys the tuple compares the sentence - `'i love leetcode' < 'iroman'`.\n\n`nsmallest` keeps a heap of size 3, so it costs O(m log 3) instead of sorting all m candidates.",
          pseudoLine: 10,
          codeLine: 26,
          visual: [
            {
              kind: "hash",
              label: "heap keys",
              entries: [
                { key: "-5", value: "i love you", state: "found" },
                { key: "-3", value: "island", state: "found" },
                { key: "-2", value: "i love leetcode", state: "found" },
                { key: "-2", value: "iroman", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                {
                  name: "result",
                  value: '["i love you", "island", "i love leetcode"]',
                  state: "found",
                },
              ],
            },
          ],
        },
        {
          title: "input(' '): node 'i '",
          body:
            "The next keystroke moves to the child for a space. Node `i ` holds only the two sentences that begin with `i ` - `island` lives under `is` and is already excluded.\n\nAgain, no scan of the history: the trie narrowed the field by walking.",
          pseudoLine: 8,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "input stream",
              chars: true,
              values: ["i", " ", "a", "#"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "hash",
              label: "node → words (excerpt)",
              entries: [
                { key: "i ", value: "{ 2 sentences }", state: "active" },
                { key: "i", value: "{ 4 sentences }", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "typed", value: "'i '" }] },
          ],
        },
        {
          title: "Heap-select from 2 candidates",
          body:
            "Keys `(-5, i love you)` and `(-2, i love leetcode)` - both fit under the limit of 3, sorted by count. Return them.",
          pseudoLine: 10,
          codeLine: 26,
          visual: [
            {
              kind: "hash",
              label: "heap keys",
              entries: [
                { key: "-5", value: "i love you", state: "found" },
                { key: "-2", value: "i love leetcode", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: '["i love you", "i love leetcode"]', state: "found" },
              ],
            },
          ],
        },
        {
          title: "input('a'): no child → []",
          body:
            "`node.get('a')` from node `i ` returns None - no sentence continues with `i a`. The early return skips the heap entirely.",
          pseudoLine: 9,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "input stream",
              chars: true,
              values: ["i", " ", "a", "#"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "c", index: 2 }],
            },
            {
              kind: "hash",
              label: "node → words",
              entries: [{ key: "i a", value: "missing", state: "muted" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "input('#'): record 'i a' and reset",
          body:
            "The count of `i a` becomes 1, and `add('i a')` inserts the new path into the trie so future queries can find it: node `i` now holds 5 sentences, node `i ` holds 3.\n\n`typed` and `node` reset to the root, and the call returns `[]`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "i love you", value: "5" },
                { key: "island", value: "3" },
                { key: "iroman", value: "2" },
                { key: "i love leetcode", value: "2" },
                { key: "i a", value: "1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "node → words",
              entries: [
                { key: "i", value: "{ 5 sentences }" },
                { key: "i ", value: "{ 3 sentences }" },
                { key: "i a", value: "{ i a }", state: "new" },
              ],
            },
            { kind: "answer", label: "returns", value: "[]", sub: "history grew to 5 sentences" },
          ],
        },
      ],
    },
    {
      id: "trie-cached-top3",
      name: "Trie with cached top 3",
      tagline: "Each node keeps its best 3 already sorted - a keystroke becomes one dictionary hop.",
      time: "O(p) per keystroke",
      space: "O(nodes · 3)",
      pseudocode: [
        "root = {top: []}; typed = ''",
        "add(s): node = root",
        "    for ch in s:",
        "        node = node.setdefault(ch, {top: []})",
        "        node.top = best 3 of node.top ∪ {s}",
        "input(c):",
        "    if c == '#': count[typed] += 1; add(typed); reset; return []",
        "    typed += c; node = node.get(c)",
        "    return node.top if node else []",
      ],
      code: `class AutocompleteSystem:
    def __init__(self, sentences, times):
        self.root, self.count = {"top": []}, dict(zip(sentences, times))
        for s in sentences:
            self.add(s)
        self.typed, self.node = "", self.root

    def add(self, s):
        node = self.root
        for ch in s:
            node = node.setdefault(ch, {"top": []})
            best = set(node["top"]) | {s}
            node["top"] = sorted(best, key=lambda w: (-self.count[w], w))[:3]

    def input(self, c):
        if c == "#":
            self.count[self.typed] = self.count.get(self.typed, 0) + 1
            self.add(self.typed)
            self.typed, self.node = "", self.root
            return []
        self.typed += c
        self.node = self.node.get(c) if self.node is not None else None
        return list(self.node["top"]) if self.node else []`,
      steps: [
        {
          title: "Insert 'i love you' (5)",
          body:
            "Same trie shape - but each node no longer stores every sentence. It stores only its best 3, already sorted by `(-count, sentence)`.\n\nInserting `i love you` visits every node on its path and sets the list to `[i love you]`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "node → top 3",
              entries: [
                { key: "i", value: "[i love you]", state: "new" },
                { key: "i ", value: "[i love you]", state: "new" },
                { key: "i l", value: "[i love you]", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "insert", value: "'i love you'" },
                { name: "count", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Insert 'island' (3)",
          body:
            "Node `i` now has two candidates: `i love you` (5) and `island` (3). Sorted by count, the 5 stays first. Two entries - no cut yet.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "node → top 3",
              entries: [
                { key: "i", value: "[i love you (5), island (3)]", state: "active" },
                { key: "i ", value: "[i love you (5)]" },
                { key: "is", value: "[island (3)]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Insert 'iroman' (2)",
          body:
            "`iroman` joins node `i`: `[i love you 5, island 3, iroman 2]`. Exactly 3 entries - the slice still keeps everything.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "node → top 3",
              entries: [
                { key: "i", value: "[i love you (5), island (3), iroman (2)]", state: "active" },
                { key: "ir", value: "[iroman (2)]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Insert 'i love leetcode' (2): merge, sort, cut",
          body:
            "A fourth candidate reaches node `i`. Merge it with the cached three and sort by `(-count, sentence)`: 5, 3, then the two 2s - and the tie goes to `i love leetcode`, since `' '` sorts before `'r'`. Slicing `[:3]` drops `iroman`.\n\nThe heavy work happened at insert time; queries will be free.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "merged candidates",
              entries: [
                { key: "i love you", value: "5" },
                { key: "island", value: "3" },
                { key: "i love leetcode", value: "2", state: "new" },
                { key: "iroman", value: "2", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "node i → cached top 3",
              entries: [
                { key: "1", value: "i love you (5)", state: "found" },
                { key: "2", value: "island (3)", state: "found" },
                { key: "3", value: "i love leetcode (2)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "input('i') → cached top 3",
          body:
            "A keystroke only walks: `node = root.get('i')`, then read the node's list. The answer is already there - no heap, no sort, no scan.\n\nReturn `[\"i love you\", \"island\", \"i love leetcode\"]`.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "input stream",
              chars: true,
              values: ["i", " ", "a", "#"],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "hash",
              label: "node i → top 3",
              entries: [
                { key: "i", value: "[i love you, island, i love leetcode]", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                {
                  name: "result",
                  value: '["i love you", "island", "i love leetcode"]',
                  state: "found",
                },
              ],
            },
          ],
        },
        {
          title: "input(' ') → cached top 2",
          body:
            "Descend to node `i `. Its list holds `i love you` (5) and `i love leetcode` (2) - return both.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "input stream",
              chars: true,
              values: ["i", " ", "a", "#"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "hash",
              label: "node 'i ' → top 3",
              entries: [
                { key: "i ", value: "[i love you (5), i love leetcode (2)]", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: '["i love you", "i love leetcode"]', state: "found" },
              ],
            },
          ],
        },
        {
          title: "input('a') → no node → []",
          body:
            "Node `i ` has no `a` child, so the walk yields None and the answer is `[]`. No cached list is consulted.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "input stream",
              chars: true,
              values: ["i", " ", "a", "#"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "c", index: 2 }],
            },
            {
              kind: "hash",
              label: "node → top 3",
              entries: [{ key: "i a", value: "missing", state: "muted" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "input('#') records 'i a'",
          body:
            "The sentence `i a` gets count 1. Re-inserting it refreshes the lists along its path: node `i ` becomes `[i love you 5, i love leetcode 2, i a 1]`, and a new node `i a` appears with `[i a]`.\n\nThen `typed` and `node` reset.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "i love you", value: "5" },
                { key: "island", value: "3" },
                { key: "iroman", value: "2" },
                { key: "i love leetcode", value: "2" },
                { key: "i a", value: "1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "node 'i ' → top 3",
              entries: [
                { key: "1", value: "i love you (5)" },
                { key: "2", value: "i love leetcode (2)" },
                { key: "3", value: "i a (1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Next query starts at the root",
          body:
            "`typed = ''` and `node = root`, so the next character begins a fresh prefix. Every keystroke costs O(p) - one hop per typed character - the best of the three approaches.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "answer",
              label: "returns",
              value: "[]",
              sub: "input('#') · history now has 5 sentences",
            },
          ],
        },
      ],
    },
  ],
};
