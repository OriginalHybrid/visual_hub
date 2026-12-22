import type { Lesson } from "../../lib/types";

export const prefixAndSuffixSearch: Lesson = {
  question: 745,
  statement:
    "Design a `WordFilter` class: it is initialized with an array of words and answers queries `f(prefix, suffix)`. Return the index of a word that starts with `prefix` and ends with `suffix`, `-1` if no word matches, and the largest index when several words match.",
  example: {
    input: 'WordFilter(["apple"]); f("a", "e"); f("b", "")',
    output: "[null, 0, -1]",
    explanation:
      '"apple" starts with "a" and ends with "e" → 0. No word starts with "b" → -1; note the empty suffix alone matches every word, so the prefix is what fails.',
  },
  tags: ["Design", "String", "Hash Table", "Trie"],
  approaches: [
    {
      id: "brute-scan",
      name: "Brute force scan",
      tagline: "Keep the words untouched and rescan the whole list for every query.",
      time: "O(w · l) per query",
      space: "O(w · l)",
      pseudocode: [
        "class WordFilter:",
        "    def __init__(self, words):",
        "        self.words = words",
        "    def f(self, prefix, suffix):",
        "        for i from len(words)-1 down to 0:",
        "            w = words[i]",
        "            if w starts with prefix and w ends with suffix:",
        "                return i",
        "        return -1",
      ],
      code: `class WordFilter:
    def __init__(self, words):
        self.words = words

    def f(self, prefix, suffix):
        for i in range(len(self.words) - 1, -1, -1):
            w = self.words[i]
            if w.startswith(prefix) and w.endswith(suffix):
                return i
        return -1`,
      steps: [
        {
          title: "Init: keep the words as-is",
          body:
            "The most literal design - no index, no trie: the constructor just stores the list.\n\nEvery query will rescan it from scratch. Here `words = [\"apple\"]` has a single entry, but the same loop handles thousands.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "array", label: "self.words", values: ["apple"] },
            {
              kind: "vars",
              items: [{ name: "queries to answer", value: 'f("a", "e"), f("b", "")', state: "muted" }],
            },
          ],
        },
        {
          title: 'f("a", "e"): start at the last word',
          body:
            "Several words may match and the problem wants the **largest** index, so the scan runs backwards - the first hit is automatically the biggest.\n\n`i = len(words) - 1 = 0`, pointing at `\"apple\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "self.words",
              values: ["apple"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: '"a"' },
                { name: "suffix", value: '"e"' },
              ],
            },
          ],
        },
        {
          title: "Prefix check: 'apple' starts with 'a'",
          body:
            "`startswith` lines the prefix up with the beginning of the word: `'a' == 'a'` → `True`.\n\nThat is only the left half of the `and` - the suffix still has to agree.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "w",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "compare" },
            },
            {
              kind: "calc",
              label: "w.startswith(prefix)",
              left: "'apple'",
              op: "starts with",
              right: "'a'",
              result: "True",
              verdict: "match",
              verdictText: "first letter agrees",
            },
          ],
        },
        {
          title: "Suffix check: 'apple' ends with 'e'",
          body:
            "`endswith` compares the tail of the word with the suffix: `'e' == 'e'` → `True`.\n\nBoth halves are true, so the whole condition on line 8 holds.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "w",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "visited", 4: "compare" },
            },
            {
              kind: "calc",
              label: "w.endswith(suffix)",
              left: "'apple'",
              op: "ends with",
              right: "'e'",
              result: "True",
              verdict: "match",
              verdictText: "last letter agrees",
            },
          ],
        },
        {
          title: "Both checks pass → return i = 0",
          body:
            "`True and True` is `True`, so index 0 is a valid answer and the function returns at once - the backward scan guarantees nothing larger is left.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "self.words",
              values: ["apple"],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: 'f("a", "e")', value: "0", state: "found" }] },
          ],
        },
        {
          title: 'f("b", ""): prefix misses, short-circuit',
          body:
            "New query, same backward scan: `i = 0` again. This time `'apple'.startswith('b')` is `False`.\n\nPython evaluates `and` left to right and stops at the first `False`, so `endswith(\"\")` - which would be true for every word - is never even called.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "self.words",
              values: ["apple"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "w.startswith(prefix)",
              left: "'apple'",
              op: "starts with",
              right: "'b'",
              result: "False",
              verdictText: "and short-circuits here",
            },
          ],
        },
        {
          title: "No word left → return -1",
          body:
            "`i` drops to -1 and the loop ends without a hit. The function returns `-1`, the \"not found\" marker the problem defines.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "self.words", values: ["apple"], states: { 0: "out" } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "-1", state: "muted" },
                { name: 'f("b", "")', value: "-1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Both queries answered",
          body:
            "`f(\"a\", \"e\")` → 0 and `f(\"b\", \"\")` → -1, exactly as expected.\n\nCorrect, but each query costs `O(w · l)` - the whole word list is re-read. The next approaches precompute so a query gets cheaper.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "returns",
              value: "[null, 0, -1]",
              sub: 'WordFilter(["apple"]), f("a", "e"), f("b", "")',
            },
          ],
        },
      ],
    },
    {
      id: "prefix-suffix-maps",
      name: "Prefix + suffix index maps",
      tagline: "Index every word under all of its prefixes and all of its suffixes, then intersect the two index lists.",
      time: "O(w · l) build · O(p + s + max(m, n)) per query",
      space: "O(w · l²) characters",
      pseudocode: [
        "class WordFilter:",
        "    def __init__(self, words):",
        "        pre, suf = {}, {}",
        "        for i, w in enumerate(words):",
        "            for k in 0..len(w):",
        "                pre[w[:k]].append(i)",
        "                suf[w[::-1][:k]].append(i)",
        "    def f(self, prefix, suffix):",
        "        a = pre.get(prefix, [])",
        "        b = suf.get(suffix[::-1], [])",
        "        i, j = len(a)-1, len(b)-1",
        "        while i >= 0 and j >= 0:",
        "            if a[i] == b[j]: return a[i]",
        "            if a[i] > b[j]: i -= 1",
        "            else: j -= 1",
        "        return -1",
      ],
      code: `class WordFilter:
    def __init__(self, words):
        self.pre, self.suf = {}, {}
        for i, w in enumerate(words):
            for k in range(len(w) + 1):
                self.pre.setdefault(w[:k], []).append(i)
                self.suf.setdefault(w[::-1][:k], []).append(i)

    def f(self, prefix, suffix):
        a = self.pre.get(prefix, [])
        b = self.suf.get(suffix[::-1], [])
        i, j = len(a) - 1, len(b) - 1
        while i >= 0 and j >= 0:
            if a[i] == b[j]:
                return a[i]
            if a[i] > b[j]:
                i -= 1
            else:
                j -= 1
        return -1`,
      steps: [
        {
          title: "Build: every prefix of every word",
          body:
            "For a word at index `i`, file `i` under **every prefix** of the word - including the empty prefix. A query can then fetch all words starting with `prefix` in one lookup.\n\n`\"apple\"` produces 6 keys, each holding the index list `[0]`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "w",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "hash",
              label: "pre (prefix → indices)",
              entries: [
                { key: '""', value: "[0]", state: "new" },
                { key: "a", value: "[0]", state: "new" },
                { key: "ap", value: "[0]", state: "new" },
                { key: "app", value: "[0]", state: "new" },
                { key: "appl", value: "[0]", state: "new" },
                { key: "apple", value: "[0]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Build: every suffix, via the reversed word",
          body:
            "A suffix of `w` is a prefix of `w[::-1]`, so the very same loop runs on `\"elppa\"`. `suf[\"e\"]` holds the words ending in \"e\", `suf[\"el\"]` those ending in \"le\", and so on.\n\nQueries reverse the suffix before looking it up.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "w[::-1]",
              chars: true,
              values: ["e", "l", "p", "p", "a"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "hash",
              label: "suf (reversed suffix → indices)",
              entries: [
                { key: '""', value: "[0]", state: "new" },
                { key: "e", value: "[0]", state: "new" },
                { key: "el", value: "[0]", state: "new" },
                { key: "elp", value: "[0]", state: "new" },
                { key: "elpp", value: "[0]", state: "new" },
                { key: "elppa", value: "[0]", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Lookup a = pre["a"] → [0]',
          body:
            "First half of the query: which words start with `\"a\"`? Read the list stored under that key: `[0]` - only `\"apple\"`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "pre",
              entries: [
                { key: "a", value: "[0]", state: "found" },
                { key: "ap", value: "[0]", state: "muted" },
                { key: "app", value: "[0]", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "a", value: "[0]", state: "found" }] },
          ],
        },
        {
          title: 'Lookup b = suf["e"] → [0]',
          body:
            "Second half: which words end with `\"e\"`? Reverse the suffix to `\"e\"` and look it up in `suf`: `[0]`.\n\nBoth lists are sorted ascending because words were inserted in index order - that ordering is what makes the next step cheap.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "suf",
              entries: [
                { key: "e", value: "[0]", state: "found" },
                { key: "el", value: "[0]", state: "muted" },
                { key: "elppa", value: "[0]", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "b", value: "[0]", state: "found" }] },
          ],
        },
        {
          title: "Compare from the largest index: 0 == 0",
          body:
            "`i` and `j` start at the **ends** of both lists - the largest indices - so the first common index found is the largest one. Here `a[0]` and `b[0]` are both 0: `0 == 0` → equal.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [0],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "b",
              values: [0],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "a[0]",
              op: "==",
              right: "b[0]",
              result: "True",
              verdict: "match",
              verdictText: "0 == 0",
            },
          ],
        },
        {
          title: "Match → return a[i] = 0",
          body:
            "The index appears in both lists, so word 0 satisfies both halves of the query. Return it.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "both matches",
              entries: [
                { key: "pre(a)", value: "[0]", state: "found" },
                { key: "suf(e)", value: "[0]", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: 'f("a", "e")', value: "0", state: "found" }] },
          ],
        },
        {
          title: 'f("b", ""): a = pre["b"] → miss',
          body:
            "No word starts with `\"b\"`, so the key is absent and `.get(prefix, [])` returns the default empty list: `a = []`.\n\nThe intersection can never succeed now.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "pre", entries: [], emptyHint: 'no key "b" → default []' },
            { kind: "vars", items: [{ name: "a", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: 'b = suf[""] → [0], j = 0',
          body:
            "Every word ends with the empty suffix, so `suf[\"\"]` contains every index - here `[0]`. With `a = []`, `i = len(a) - 1 = -1` while `j = 0`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "suf", entries: [{ key: '""', value: "[0]", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "b", value: "[0]" },
                { name: "i", value: "-1", state: "muted" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Guard fails: i = -1 → exit loop",
          body:
            "The `while` condition is checked before the body: `i >= 0` is `-1 >= 0` → `False`. Nothing inside the loop runs.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "-1 >= 0",
              op: "and",
              right: "0 >= 0",
              result: "False",
              verdictText: "first operand already fails",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "-1", state: "muted" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return -1",
          body: "The loop ended without a common index, so the fallback `return -1` runs.",
          pseudoLine: 16,
          codeLine: 20,
          visual: [{ kind: "vars", items: [{ name: 'f("b", "")', value: "-1", state: "muted" }] }],
        },
        {
          title: "Indexed queries: [null, 0, -1]",
          body:
            "Construction stores every prefix and suffix once; each query is two lookups plus a linear intersection - `O(p + s + max(m, n))`.\n\nThe combined-key approach next turns the whole query into a single dictionary hit.",
          pseudoLine: 16,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "returns",
              value: "[null, 0, -1]",
              sub: "same answers, cheaper queries",
            },
          ],
        },
      ],
    },
    {
      id: "combined-key-map",
      name: "Combined key map",
      tagline: "Precompute every prefix#suffix pair of every word into one dictionary - a query becomes a single lookup.",
      time: "O(w · l²) build · O(p + s) per query",
      space: "O(w · l²) keys",
      pseudocode: [
        "class WordFilter:",
        "    def __init__(self, words):",
        "        key = {}",
        "        for i, w in enumerate(words):",
        "            for p in 0..len(w):",
        "                for s in 0..len(w):",
        "                    key[w[:p] + '#' + w[s:]] = i",
        "    def f(self, prefix, suffix):",
        "        q = prefix + '#' + suffix",
        "        return key.get(q, -1)",
      ],
      code: `class WordFilter:
    def __init__(self, words):
        self.key = {}
        for i, w in enumerate(words):
            for p in range(len(w) + 1):
                for s in range(len(w) + 1):
                    self.key[w[:p] + '#' + w[s:]] = i

    def f(self, prefix, suffix):
        q = prefix + '#' + suffix
        return self.key.get(q, -1)`,
      steps: [
        {
          title: "One key per prefix/suffix pair",
          body:
            "A query is just the pair `(prefix, suffix)`, so what if the map were keyed by exactly that pair? While building, every prefix of every word is combined with every suffix, joined by a `#` separator.\n\nExample for `\"apple\"`: `p = 2` gives the prefix `\"ap\"`, `s = 3` gives the suffix `\"le\"` → key `\"ap#le\"`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "w",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "active", 1: "active", 2: "muted", 3: "found", 4: "found" },
              caption: "prefix ap (active) and suffix le (found) meet in one key",
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "2" },
                { name: "s", value: "3" },
                { name: "key", value: '"ap#le"' },
              ],
            },
            {
              kind: "hash",
              label: "key",
              entries: [{ key: "ap#le", value: "0", state: "new" }],
            },
          ],
        },
        {
          title: "All 36 pairs of 'apple'",
          body:
            "Both loops run over `0..len(w)`, so a word of length 5 contributes `(5 + 1)² = 36` keys - from `\"#\"` (empty prefix, empty suffix) up to `\"apple#apple\"`.\n\nThe `#` can never appear inside a word, so `\"a\" + \"pple\"` and `\"ap\" + \"ple\"` cannot collide.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "key (a few of the 36 rows)",
              entries: [
                { key: "#", value: "0", state: "new" },
                { key: "a#e", value: "0", state: "new" },
                { key: "a#", value: "0", state: "new" },
                { key: "ap#le", value: "0", state: "new" },
                { key: "app#e", value: "0", state: "new" },
                { key: "apple#apple", value: "0", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "keys for 1 word", value: "(5 + 1)² = 36" }],
            },
          ],
        },
        {
          title: 'f("a", "e"): build the query key',
          body:
            "A query concatenates its two arguments the same way the keys were built: `\"a\" + \"#\" + \"e\"` → `\"a#e\"`.\n\nNow the prefix and the suffix together name exactly one dictionary slot.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "prefix", value: '"a"' }, { name: "suffix", value: '"e"' }] },
            {
              kind: "calc",
              label: "q = prefix + '#' + suffix",
              left: '"a"',
              op: "+ '#' +",
              right: '"e"',
              result: '"a#e"',
            },
          ],
        },
        {
          title: "Look it up → 0",
          body:
            "`key[\"a#e\"]` was created while processing word 0, so the lookup returns `0`.\n\nOne hash probe replaces two index lists and an intersection.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "key",
              entries: [
                { key: "#", value: "0", state: "muted" },
                { key: "a#e", value: "0", state: "found" },
                { key: "ap#le", value: "0", state: "muted" },
                { key: "apple#apple", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "return", value: "0", state: "found" }] },
          ],
        },
        {
          title: 'f("b", ""): query key "b#"',
          body:
            "The second query builds `\"b\" + \"#\" + \"\"` → `\"b#\"`.\n\nThe empty suffix is not a special case - it is just the empty string on the right of the `#`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "prefix", value: '"b"' }, { name: "suffix", value: '""' }] },
            {
              kind: "calc",
              label: "q = prefix + '#' + suffix",
              left: '"b"',
              op: "+ '#' +",
              right: '""',
              result: '"b#"',
            },
          ],
        },
        {
          title: "Miss → return -1",
          body:
            "No word ever produced `\"b#\"`, so `.get` falls back to the default `-1`.\n\nThat is the entire query: build the key, probe the map.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "key", entries: [], emptyHint: 'no key "b#" → default -1' },
            { kind: "vars", items: [{ name: 'f("b", "")', value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "Answer: [null, 0, -1]",
          body:
            "If two words produce the same key, the later index overwrites the earlier one - words are processed left to right, so the map keeps the **largest** index for free, exactly what the problem asks.\n\nBuild is `O(w · l²)` keys, each query is `O(p + s)` hashing.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "returns",
              value: "[null, 0, -1]",
              sub: "one dictionary lookup per query",
            },
          ],
        },
      ],
    },
  ],
};
