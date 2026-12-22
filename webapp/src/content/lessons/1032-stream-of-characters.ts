import type { Lesson } from "../../lib/types";

export const streamOfCharacters: Lesson = {
  question: 1032,
  statement:
    "Design a `StreamChecker` that receives lowercase letters one at a time. `query(letter)` must return true if some word from `words` is a suffix of all the letters received so far. Words are fixed up front, so the work is in making each query fast.",
  example: {
    input: 'words = ["cd","f","kl"], queries = ["a","b","c","d","e","f","g","h","i","j","k","l"]',
    output: "[false,false,false,true,false,true,false,false,false,false,false,true]",
    explanation:
      'The stream grows as "a", "ab", "abc", "abcd", ... - it ends with "cd" at d, with "f" at f and with "kl" at l.',
  },
  tags: ["String", "Trie", "Design", "Data Stream"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force: endswith on the whole stream",
      tagline: "Keep every letter ever received and test each word against the stream's end.",
      time: "O(q · p · L)",
      space: "O(q)",
      pseudocode: [
        'on init: words stored, stream = ""',
        "on query(letter):",
        "    stream += letter",
        "    for w in words:",
        "        if stream ends with w: return True",
        "    return False",
      ],
      code: `class StreamChecker:
    def __init__(self, words):
        self.words = words
        self.stream = ""

    def query(self, letter):
        self.stream += letter
        for w in self.words:
            if self.stream.endswith(w):
                return True
        return False`,
      steps: [
        {
          title: "Store the words, start empty",
          body:
            "The object keeps the word list and the stream seen so far. Every `query` appends one letter, then asks: does the stream end with any word?\n\n`q` queries, `p` words, `L` the longest word.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "words", values: ["cd", "f", "kl"] },
            {
              kind: "vars",
              items: [
                { name: "stream", value: '""' },
                { name: "p", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Queries a, b, c → False",
          body:
            "After `a`, `b`, `c` the stream is `abc`. Check all three words with `endswith`: `\"abc\".endswith(\"cd\")` is false, `\"abc\".endswith(\"f\")` is false, `\"abc\".endswith(\"kl\")` is false.\n\nNo word is a suffix yet, so all three queries return `False`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stream",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            {
              kind: "hash",
              label: 'checks for "abc"',
              entries: [
                { key: '"abc".endswith("cd")', value: "False" },
                { key: '"abc".endswith("f")', value: "False" },
                { key: '"abc".endswith("kl")', value: "False" },
              ],
            },
          ],
        },
        {
          title: "Query d → True",
          body:
            "The stream is now `abcd`. `endswith(\"cd\")` compares the last two characters of the stream with the word: `cd` vs `cd`.\n\nThey are equal, so the query returns `True` immediately - the remaining words are never checked.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stream",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "muted", 1: "muted", 2: "compare", 3: "found" },
            },
            {
              kind: "calc",
              left: '"cd"',
              op: "==",
              right: '"cd"',
              result: "True",
              verdict: "match",
              verdictText: 'stream ends with "cd"',
            },
          ],
        },
        {
          title: "Query e → False",
          body:
            "`abcde` ends with `e`, and no word ends with `e`. All three checks fail, so the loop finishes and the method returns `False`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "stream",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active" },
            },
            { kind: "vars", items: [{ name: "all endswith", value: "False" }, { name: "return", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Query f → True",
          body:
            "`abcdef` ends with `f`, and `f` is one of the words - a single match is enough to return `True`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stream",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "found" },
            },
            { kind: "calc", left: '"f"', op: "==", right: '"f"', result: "True", verdict: "match", verdictText: 'stream ends with "f"' },
          ],
        },
        {
          title: "Queries g..k → False",
          body:
            "After `k` the stream is `abcdefghijk`. None of the words ends at g, h, i, j or k: `kl` still needs its `l`, which has not arrived.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "stream",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted", 9: "muted", 10: "active" },
            },
            { kind: "vars", items: [{ name: "query k", value: "False" }] },
          ],
        },
        {
          title: "Query l → True",
          body:
            "The last letter completes `kl`: the stream ends with `kl`, so the check succeeds and the query returns `True`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stream",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted", 9: "muted", 10: "compare", 11: "found" },
            },
            { kind: "calc", left: '"kl"', op: "==", right: '"kl"', result: "True", verdict: "match", verdictText: "stream ends with the word" },
          ],
        },
        {
          title: "Every query starts from scratch",
          body:
            "Each query rescans all `p` words against the whole stream: `O(p · L)` per query. Worse, the stream is never trimmed, so memory grows with every letter.\n\nYet the answer only depends on the last `L` letters - and most of the comparisons are repeat work from the previous query.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "cost",
              items: [
                { name: "per query", value: "p × L = 3 × 2" },
                { name: "stream memory", value: "grows forever" },
                { name: "reused work", value: "none" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[false,false,false,true,false,true,false,false,false,false,false,true]",
              sub: "all 12 canonical queries",
            },
          ],
        },
      ],
    },
    {
      id: "suffix-set",
      name: "Suffix set, bounded buffer",
      tagline: "Keep only the last L letters and look up each suffix in a hash set.",
      time: "O(q · L²)",
      space: "O(total word length + L)",
      pseudocode: [
        'on init: words = set(words), max_len = longest word, recent = ""',
        "on query(letter):",
        "    recent = (recent + letter)[-max_len:]",
        "    for i in 0..len(recent)-1:",
        "        if recent[i:] in words: return True",
        "    return False",
      ],
      code: `class StreamChecker:
    def __init__(self, words):
        self.words = set(words)
        self.max_len = max(len(w) for w in words)
        self.recent = ""

    def query(self, letter):
        self.recent = (self.recent + letter)[-self.max_len:]
        for i in range(len(self.recent)):
            if self.recent[i:] in self.words:
                return True
        return False`,
      steps: [
        {
          title: "A set of words and a short buffer",
          body:
            "Two changes: the words live in a **set** for O(1) membership, and the stream is trimmed to the last `max_len = 2` letters - no longer suffix can ever match a word.\n\nThe buffer starts empty.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "words (set)",
              entries: [
                { key: "cd", value: "in set" },
                { key: "f", value: "in set" },
                { key: "kl", value: "in set" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "max_len", value: "2" },
                { name: "recent", value: '""' },
              ],
            },
          ],
        },
        {
          title: "Queries a, b → False",
          body:
            "After `ab` the buffer is `ab`. Test every suffix: `ab` is not a word, `b` is not a word - return `False`.\n\n(For `a` alone the only suffix is `a`, also a miss.)",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "recent", chars: true, values: ["a", "b"], states: { 0: "muted", 1: "active" } },
            {
              kind: "hash",
              label: "suffix lookups",
              entries: [
                { key: '"ab"', value: "miss" },
                { key: '"b"', value: "miss" },
              ],
            },
          ],
        },
        {
          title: "Query c: the oldest letter is dropped",
          body:
            "Appending `c` would make the buffer `abc`, but only the last `max_len = 2` letters survive: `recent = \"bc\"`. The suffixes `bc` and `c` are neither a word, so the query is `False`.\n\nIs dropping `a` safe? Yes - every word has length ≤ 2, so any match must end inside the last two letters.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "buffer",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "out", 1: "visited", 2: "active" },
              caption: "a is trimmed off, b and c stay",
            },
            { kind: "vars", items: [{ name: "recent after trim", value: '"bc"' }] },
          ],
        },
        {
          title: "Query d: suffix \"cd\" hits",
          body:
            "Recent becomes `cd`. Suffixes: `cd` - found in the set! Return `True` without checking anything else.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "recent", chars: true, values: ["c", "d"], states: { 0: "active", 1: "found" } },
            {
              kind: "hash",
              label: "suffix lookups",
              entries: [{ key: '"cd"', value: "found → True", state: "found" }],
            },
          ],
        },
        {
          title: "Query f: \"ef\" misses, \"f\" hits",
          body:
            "Recent is `ef`. The first suffix `ef` is not a word, but the next suffix `f` is - so the query is `True`.\n\nShort suffixes matter: that is why the loop tries every starting index.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "recent", chars: true, values: ["e", "f"], states: { 0: "muted", 1: "found" } },
            {
              kind: "hash",
              label: "suffix lookups",
              entries: [
                { key: '"ef"', value: "miss" },
                { key: '"f"', value: "found → True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Query k → False, query l → True",
          body:
            "At `k` the buffer is `jk`: neither `jk` nor `k` is a word. At `l` the buffer is `kl`, and `kl` is a word - `True`.\n\nThe set lookup fixed the memory, but each query still builds up to `L` suffix strings, each costing up to `L` characters to slice: `O(L²)`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "recent at l", chars: true, values: ["k", "l"], states: { 0: "active", 1: "found" } },
            {
              kind: "hash",
              label: "suffix lookups",
              entries: [
                { key: '"jk" / "k"', value: "miss", state: "muted" },
                { key: '"kl"', value: "found → True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Shared prefixes are still repeated",
          body:
            "The suffixes `cd`, `kl`... are rebuilt letter by letter on every query, and each set lookup rehashes the whole suffix.\n\nA trie can share those prefixes and walk them one character at a time - that is the next approach.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[false,false,false,true,false,true,false,false,false,false,false,true]",
              sub: "same answers, O(L²) per query instead of O(p · L)",
            },
          ],
        },
      ],
    },
    {
      id: "reversed-trie",
      name: "Reversed trie",
      tagline: "A suffix of the stream is a prefix of the reversed stream - walk a trie of reversed words.",
      time: "O(L) per query, O(total word length) to build",
      space: "O(total word length + L)",
      pseudocode: [
        "on init:",
        "    trie = {}",
        "    for w in words:",
        "        node = trie",
        "        for ch in reversed(w):",
        "            node = node.setdefault(ch, {})",
        '        node["#"] = True          # word ends here',
        "    max_len = longest word; recent = deque(maxlen=max_len)",
        "on query(letter):",
        "    recent.appendleft(letter)     # newest first",
        "    node = trie",
        "    for ch in recent:",
        "        if ch not in node: return False",
        "        node = node[ch]",
        '        if "#" in node: return True',
        "    return False",
      ],
      code: `from collections import deque

class StreamChecker:
    def __init__(self, words):
        self.trie = {}
        for w in words:
            node = self.trie
            for ch in reversed(w):
                node = node.setdefault(ch, {})
            node["#"] = True
        self.max_len = max(len(w) for w in words)
        self.recent = deque(maxlen=self.max_len)

    def query(self, letter):
        self.recent.appendleft(letter)
        node = self.trie
        for ch in self.recent:
            if ch not in node:
                return False
            node = node[ch]
            if "#" in node:
                return True
        return False`,
      steps: [
        {
          title: "Read the words backwards",
          body:
            "A word is a suffix of the stream exactly when its reverse is a **prefix** of the stream read newest-first. So reverse every word: `cd → dc`, `f → f`, `kl → lk`.\n\nThe `recent` buffer is scanned newest → oldest, which is exactly this reversed order.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: '"cd" reversed', chars: true, values: ["d", "c"], states: { 0: "visited", 1: "found" } },
            { kind: "array", label: '"kl" reversed', chars: true, values: ["l", "k"], states: { 0: "visited", 1: "found" } },
            { kind: "array", label: '"f" reversed', chars: true, values: ["f"], states: { 0: "found" } },
          ],
        },
        {
          title: "Insert dc: d → c, mark the end",
          body:
            "Walk the reversed word from the root, creating a child when it does not exist. After the last character, mark the node with `\"#\"` - a word ends there.\n\nSo `d` is a plain node, `c` is a terminal node.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "path for dc (root first)",
              nodes: [
                { label: "d", state: "visited" },
                { label: "c", parent: 0, state: "found", tag: "#" },
              ],
            },
            { kind: "vars", items: [{ name: "word", value: '"cd"' }, { name: "reversed", value: '"dc"' }] },
          ],
        },
        {
          title: "The trie after all insertions",
          body:
            "`f` adds one terminal child, `lk` adds `l → k`. Three branches leave the root: `d`, `f`, `l`.\n\nEach query starts at the root and follows the recent letters - a shared prefix like `k` is stored once, not rebuilt.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the trie of reversed words",
              nodes: [
                { label: "root" },
                { label: "d", parent: 0 },
                { label: "c", parent: 1, tag: "#" },
                { label: "f", parent: 0, tag: "#" },
                { label: "l", parent: 0 },
                { label: "k", parent: 4, tag: "#" },
              ],
              caption: "three branches from the root: d → c, f, l → k · # = a word ends here",
            },
            { kind: "vars", items: [{ name: "max_len", value: "2" }] },
          ],
        },
        {
          title: "Query a: no branch for \"a\"",
          body:
            "Append `a` to the buffer (newest first: `[a]`) and start at the root. The root has children `d`, `f`, `l` - no `a`.\n\nFirst character already missing → `False`. (Same for the next query `b`.)",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "array", label: "recent", chars: true, values: ["a"], states: { 0: "active" }, caption: "newest first" },
            { kind: "hash", label: "walk", entries: [{ key: "trie['a']", value: "missing → return False", state: "muted" }] },
          ],
        },
        {
          title: "Query d: d → c reaches END",
          body:
            "After `c` the buffer is `[c, b]` - root has no `c`, so query c is `False`.\n\nAfter `d` the buffer is `[d, c]`. Walk: `trie['d']` exists - is there a `\"#\"`? No. Then `d['c']` exists and holds `\"#\"` → return `True`.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            { kind: "array", label: "recent", chars: true, values: ["d", "c"], states: { 0: "active", 1: "found" }, caption: "newest first" },
            {
              kind: "hash",
              label: "walk",
              entries: [
                { key: "trie['d']", value: "node d (no END)", state: "active" },
                { key: "node d['c']", value: "END → return True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Query e: miss at the root",
          body:
            "After `e` the buffer is `[e, d]` and the root has no `e` child - `False`.\n\nNotice the trie does not even look at the older `d`: a suffix must start at the newest letter.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "array", label: "recent", chars: true, values: ["e", "d"], states: { 0: "active", 1: "muted" } },
            { kind: "hash", label: "walk", entries: [{ key: "trie['e']", value: "missing → return False", state: "muted" }] },
          ],
        },
        {
          title: "Query f: one hop to END",
          body:
            "Buffer `[f, e]`. `trie['f']` exists and is terminal, so the very first hop returns `True` - the `\"#\"` check happens after every step, not only at the end.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            { kind: "array", label: "recent", chars: true, values: ["f", "e"], states: { 0: "found", 1: "muted" } },
            { kind: "hash", label: "walk", entries: [{ key: "trie['f']", value: "END → return True", state: "found" }] },
          ],
        },
        {
          title: "Query k: the root starts with l, not k",
          body:
            "Buffer `[k, j]`. `kl` was stored as `l → k`, so the root has no `k` - from the newest letter the path would have to be `k → l`, which is the wrong direction.\n\n`False`, immediately.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "array", label: "recent", chars: true, values: ["k", "j"], states: { 0: "active", 1: "muted" } },
            { kind: "hash", label: "walk", entries: [{ key: "trie['k']", value: "missing → return False", state: "muted" }] },
          ],
        },
        {
          title: "Query l: l → k reaches END",
          body:
            "Buffer `[l, k]`: root → `l` (not terminal) → `k` (terminal) → `True`.\n\nOnly the last `max_len` letters are ever stored, and each query walks at most `max_len` trie nodes.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            { kind: "array", label: "recent", chars: true, values: ["l", "k"], states: { 0: "active", 1: "found" } },
            {
              kind: "hash",
              label: "walk",
              entries: [
                { key: "trie['l']", value: "node l (no END)" },
                { key: "node l['k']", value: "END → return True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: O(L) per query",
          body:
            "Each query walks at most `L = max_len` steps down the trie and stops at the first missing edge or terminal node.\n\nBuilding costs one pass over all words. The reference solution generalizes this to Aho-Corasick with failure links; here restarting at the root is already cheap because the walk is capped at L.",
          pseudoLine: 16,
          codeLine: 23,
          visual: [
            {
              kind: "vars",
              label: "cost",
              items: [
                { name: "build", value: "O(total word length)" },
                { name: "per query", value: "≤ max_len hops" },
                { name: "buffer", value: "max_len letters" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[false,false,false,true,false,true,false,false,false,false,false,true]",
              sub: "all 12 canonical queries",
            },
          ],
        },
      ],
    },
  ],
};
