import type { Lesson } from "../../lib/types";

export const shortEncodingOfWords: Lesson = {
  question: 820,
  statement:
    "A valid encoding of `words` is a string `S` plus an array of indices, such that each word sits at its index in `S` and is followed by `#`. A longer word covers any shorter word that is its suffix (`time#` contains `me`), so return the length of the shortest valid encoding.",
  example: {
    input: 'words = ["time", "me", "bell"]',
    output: "10",
    explanation:
      '"time#bell#" has length 10: "me" is already inside "time#", so it needs no separate entry.',
  },
  tags: ["String", "Trie", "Hash Table", "Sorting"],
  approaches: [
    {
      id: "check-every-pair",
      name: "Brute force: check every pair",
      tagline: "For each word, look at all the others and drop it if any longer word ends with it.",
      time: "O(n² · L)",
      space: "O(n)",
      pseudocode: [
        "unique = set(words)",
        "total = 0",
        "for w in unique:",
        "    covered = False",
        "    for other in unique:",
        "        if other != w and other.endswith(w):",
        "            covered = True",
        "            break",
        "    if not covered:",
        "        total += len(w) + 1",
        "return total",
      ],
      code: `def minimum_length_encoding(words):
    unique = set(words)
    total = 0
    for w in unique:
        covered = False
        for other in unique:
            if other != w and other.endswith(w):
                covered = True
                break
        if not covered:
            total += len(w) + 1
    return total`,
      steps: [
        {
          title: "Deduplicate first",
          body:
            "Two identical words need one entry, not two, so `set(words)` collapses them: 3 distinct words here.\n\nA set has no order - for the story we examine `me` first, then `time`, then `bell`. The final total does not depend on that order.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "unique (displayed as a list)", values: ["time", "me", "bell"] },
            {
              kind: "vars",
              items: [
                { name: "len(unique)", value: "3" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Check 'me' against 'time'",
          body:
            "For `w = 'me'`, the inner loop asks each other word: does it end with `w`? Concretely, compare the last two characters of `time` with `me`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "'time'", chars: true, values: ["t", "i", "m", "e"], states: { 2: "compare", 3: "compare" } },
            { kind: "array", label: "'me'", chars: true, values: ["m", "e"], states: { 0: "compare", 1: "compare" } },
            { kind: "calc", left: '"me"', op: "==", right: '"me"', result: "True", verdict: "match", verdictText: "'time' ends with 'me'" },
          ],
        },
        {
          title: "Covered → skip me",
          body:
            "The suffix check matched, so `covered = True` and the inner loop breaks. `len('me') + 1 = 3` is never added - `time#` already contains `me`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "w", value: '"me"' },
                { name: "covered", value: "True", state: "found" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Check 'time': nothing longer ends with it",
          body:
            "Now `w = 'time'`. Against `me`: `'me'.endswith('time')` is false - a shorter word can never end with a longer one. Against `bell`: false too.\n\nSo `covered` stays false.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "'time'", chars: true, values: ["t", "i", "m", "e"], states: { 0: "active", 1: "active", 2: "active", 3: "active" } },
            {
              kind: "vars",
              items: [
                { name: "'me'.endswith('time')", value: "False" },
                { name: "'bell'.endswith('time')", value: "False" },
                { name: "covered", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Keep time: total = 0 + 5",
          body:
            "Not covered means `time#` must appear in the encoding. Add `len('time') + 1 = 5`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "1", result: "5", verdictText: "len('time') + 1" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Keep bell too: total = 5 + 5",
          body:
            "`bell` is nobody's suffix either, so it needs its own entry: `5 + 5 = 10`.\n\nEvery word has now been kept or covered exactly once.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "5", op: "+", right: "5", result: "10", verdictText: "another len + 1" },
            { kind: "array", label: "kept", values: ["time", "bell"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Return 10",
          body:
            "The shortest encoding is `time#bell#` - `me` rides along inside `time#`.\n\nThe pairwise check works, but it compares every word with every other word.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "10", sub: '"time#bell#"' }],
        },
      ],
    },
    {
      id: "suffix-set",
      name: "Suffix set, longest first",
      tagline: "Process words from longest to shortest and remember every suffix you have already paid for.",
      time: "O(n · L²)",
      space: "O(n · L)",
      pseudocode: [
        "good = set()",
        "total = 0",
        "for w in sorted(set(words), key=len, reverse=True):",
        "    if w in good:",
        "        continue",
        "    total += len(w) + 1",
        "    for i in range(len(w)):",
        "        good.add(w[i:])",
        "return total",
      ],
      code: `def minimum_length_encoding(words):
    good = set()
    total = 0
    for w in sorted(set(words), key=len, reverse=True):
        if w in good:
            continue
        total += len(w) + 1
        for i in range(len(w)):
            good.add(w[i:])
    return total`,
      steps: [
        {
          title: "Sort longest first",
          body:
            "If a word is a suffix of another, the shorter one must be seen after the longer one. Sorting by length descending guarantees exactly that.\n\nTies (`bell` and `me`, both length 3) are arbitrary but harmless.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [{ kind: "array", label: "order", values: ["time", "bell", "me"], caption: "longest first" }],
        },
        {
          title: "time: is it already covered?",
          body:
            "`good` holds every suffix we have already paid for. It starts empty, so the lookup for `time` misses.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "good", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "'time' in good", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Keep time: total = 4 + 1 = 5",
          body:
            "Not covered, so its `#`-terminated form must be in the encoding: add `len('time') + 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "1", result: "5", verdictText: "len + 1" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Record every suffix of time",
          body:
            "`time[i:]` for i = 0..3 gives `time`, `ime`, `me`, `e` - all four are now covered by `time#`.\n\nThis is the key bookkeeping: `me` is remembered before we ever examine it.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "'time'", chars: true, values: ["t", "i", "m", "e"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" } },
            {
              kind: "hash",
              label: "good",
              entries: [
                { key: "time", value: "added", state: "new" },
                { key: "ime", value: "added", state: "new" },
                { key: "me", value: "added", state: "new" },
                { key: "e", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "bell: lookup misses",
          body:
            "Next longest word `bell`. Is it in `good`? None of `time`, `ime`, `me`, `e` equals `bell` - miss.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "good",
              entries: [
                { key: "time", value: "✓" },
                { key: "ime", value: "✓" },
                { key: "me", value: "✓" },
                { key: "e", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "'bell' in good", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Keep bell: total = 5 + 5 = 10",
          body: "Same as before: add `len('bell') + 1 = 5`, bringing the total to 10.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "5", op: "+", right: "5", result: "10", verdictText: "5 + (4 + 1)" },
            { kind: "vars", items: [{ name: "total", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Record every suffix of bell",
          body:
            "`bell`, `ell`, `ll`, `l` join `good`. Eight suffixes are stored now.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "good",
              entries: [
                { key: "time", value: "✓" },
                { key: "ime", value: "✓" },
                { key: "me", value: "✓" },
                { key: "e", value: "✓" },
                { key: "bell", value: "added", state: "new" },
                { key: "ell", value: "added", state: "new" },
                { key: "ll", value: "added", state: "new" },
                { key: "l", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "me: lookup hits → skip",
          body:
            "Finally `me`. The lookup finds it - it was added as a suffix of `time` - so `continue` fires and nothing is added.\n\nHad we examined `me` before `time`, we would have paid 3 for it. Longest first prevents that.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "good",
              entries: [
                { key: "me", value: "found → skip", state: "found" },
                { key: "time", value: "✓" },
                { key: "bell", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "added for me", value: "0" }, { name: "total", value: "10" }] },
          ],
        },
        {
          title: "Return 10",
          body: "Every word was either kept once or found as a suffix. The minimum length is 10.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "10", sub: '"time#bell#"' }],
        },
      ],
    },
    {
      id: "reversed-trie",
      name: "Reversed trie",
      tagline: "Reverse the words so shared suffixes become shared prefixes, insert into a trie, and keep only the words whose node is a leaf.",
      time: "O(n · L)",
      space: "O(n · L)",
      pseudocode: [
        "trie = {}",
        "nodes = []",
        "for w in set(words):",
        "    node = trie",
        "    for ch in reversed(w):",
        "        node = node.setdefault(ch, {})",
        "    nodes.append((w, node))",
        "total = 0",
        "for w, node in nodes:",
        "    if not node:",
        "        total += len(w) + 1",
        "return total",
      ],
      code: `def minimum_length_encoding(words):
    trie = {}
    nodes = []
    for w in set(words):
        node = trie
        for ch in reversed(w):
            node = node.setdefault(ch, {})
        nodes.append((w, node))
    total = 0
    for w, node in nodes:
        if not node:
            total += len(w) + 1
    return total`,
      steps: [
        {
          title: "Reverse every word",
          body:
            "`me` is a suffix of `time`; after reversing it is a prefix of `emit`. Prefixes are exactly what a trie shares, so reversal is what makes the trie useful.\n\n`time → emit`, `me → em`, `bell → lleb`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "'time'", chars: true, values: ["t", "i", "m", "e"], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" } },
            { kind: "array", label: "reversed", chars: true, values: ["e", "m", "i", "t"], states: { 0: "active", 1: "active", 2: "active", 3: "active" } },
            { kind: "array", label: "'me' reversed", chars: true, values: ["e", "m"], states: { 0: "active", 1: "active" } },
          ],
        },
        {
          title: "Insert emit: e → m → i → t",
          body:
            "Walk the reversed word character by character, creating a child when it does not exist yet. The terminal node is the node reached after `t`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "trie path for 'time' (root first)",
              nodes: ["e", "m", "i", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "terminal", index: 3 }],
            },
            { kind: "vars", items: [{ name: "nodes created", value: "4" }] },
          ],
        },
        {
          title: "Insert em: both nodes exist",
          body:
            "`me` reversed is `e`, `m`. Both nodes were already created by `time`, so `setdefault` returns them and creates nothing.\n\nThe terminal node for `me` is the `m` node - and it already has a child `i` from `time`. Remember that for the leaf check.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "trie path for 'me' (root first)",
              nodes: ["e", "m"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "terminal", index: 1 }],
            },
            { kind: "vars", items: [{ name: "nodes created", value: "0" }, { name: "children of terminal", value: "i" }] },
          ],
        },
        {
          title: "Insert lleb: l → l → e → b",
          body:
            "`bell` reversed shares nothing with the other two, so its whole path is new. After all insertions the trie holds 8 nodes.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "trie path for 'bell' (root first)",
              nodes: ["l", "l", "e", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "terminal", index: 3 }],
            },
          ],
        },
        {
          title: "What does each terminal node hold?",
          body:
            "`nodes` stores every word together with the node where it ended. A node with children means some longer word passes through it - so this word is a suffix of that longer word.\n\nThis is the computation the next steps act on.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "terminal node of each word",
              entries: [
                { key: "time", value: "node t · children: none", state: "found" },
                { key: "me", value: "node m · children: i", state: "active" },
                { key: "bell", value: "node b · children: none", state: "found" },
              ],
            },
          ],
        },
        {
          title: "time: no children → 4 + 1 = 5",
          body:
            "`if not node:` is true for `time` - its node is a leaf - so nothing longer covers it. Add `len('time') + 1`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "node for time", entries: [{ key: "t", value: "children: none", state: "found" }] },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5", verdictText: "leaf → keep" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "new" }] },
          ],
        },
        {
          title: "me: has child i → skip",
          body:
            "The terminal node of `me` has one child, `i` - the rest of `time`. So `if not node:` is false and nothing is added: `me` is already inside `time#`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "node for me", entries: [{ key: "m", value: "children: i", state: "found" }] },
            { kind: "vars", items: [{ name: "node is empty", value: "False", state: "muted" }, { name: "added", value: "0" }] },
          ],
        },
        {
          title: "bell: no children → 5 + 5 = 10",
          body: "The `b` node is a leaf, so `bell#` must be in the encoding: `5 + 5 = 10`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "node for bell", entries: [{ key: "b", value: "children: none", state: "found" }] },
            { kind: "calc", left: "5", op: "+", right: "5", result: "10", verdictText: "leaf → keep" },
            { kind: "vars", items: [{ name: "total", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Return 10",
          body:
            "Each character of each word is inserted once and each terminal node is checked once - linear in the total input length, the best possible.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "10", sub: "O(n · L) time · reversed trie" }],
        },
      ],
    },
  ],
};
