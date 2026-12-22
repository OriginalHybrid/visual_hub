import type { Lesson } from "../../lib/types";

/** Canonical LeetCode example - abbreviations collide in two groups. */
const words = ["like", "god", "internal", "me", "internet", "interval", "intension", "face", "intrusion"];

export const wordAbbreviation: Lesson = {
  question: 527,
  statement:
    "Given an array of distinct strings `words`, return the minimal abbreviation of each word. An abbreviation is the first letter, the number of letters strictly between the first and last, and the last letter (`internal` → `i6l`). A two-letter word is its own abbreviation, and an abbreviation is never allowed to be longer than the word it replaces.",
  example: {
    input: 'words = ["like","god","internal","me","internet","interval","intension","face","intrusion"]',
    output: '["l2e","god","internal","me","i6t","interval","inte4n","f2e","intr4n"]',
    explanation:
      "internal and interval both start as i6l, so their prefix is extended - but interna0l would be longer than internal, so both words stay whole. intension and intrusion collide at i7n and resolve to inte4n and intr4n.",
  },
  tags: ["Array", "String", "Greedy", "Trie"],
  approaches: [
    {
      id: "extend-until-unique",
      name: "Extend until unique",
      tagline: "Abbreviate with prefix 1, then lengthen the prefix until no other word produces the same abbreviation.",
      time: "O(n² · l²)",
      space: "O(n · l)",
      pseudocode: [
        "def abbr(word, p):",
        "    if p >= len(word) - 1: return word",
        "    cand = word[:p] + str(len(word)-p-1) + word[-1]",
        "    return cand if len(cand) < len(word) else word",
        "for word in words:",
        "    p = 1",
        "    while True:",
        "        cand = abbr(word, p)",
        "        if all(abbr(w, p) != cand for w in words if w != word):",
        "            break",
        "        p += 1",
        "    result.append(cand)",
        "return result",
      ],
      code: `def words_abbreviation(words):
    def abbr(word, p):
        if p >= len(word) - 1:
            return word
        cand = word[:p] + str(len(word) - p - 1) + word[-1]
        return cand if len(cand) < len(word) else word
    result = []
    for word in words:
        p = 1
        while True:
            cand = abbr(word, p)
            if all(abbr(w, p) != cand for w in words if w != word):
                break
            p += 1
        result.append(cand)
    return result`,
      steps: [
        {
          title: "Every word starts at p = 1",
          body:
            "The first candidate uses a one-letter prefix: `p = 1`, `cand = first letter + middle count + last letter`. `like` → `l2e`, `internal` → `i6l`, `intension` → `i7n`.\n\nLaying all candidates side by side exposes the clashes: `internal` / `interval` share `i6l`, `intension` / `intrusion` share `i7n`. Short words are special: `god` abbreviates to `g1d`, which is not shorter, and `me` has only two letters - both stay whole.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "words", values: words },
            {
              kind: "hash",
              label: "candidates at p = 1",
              entries: [
                { key: "l2e", value: "like" },
                { key: "god", value: "god" },
                { key: "i6l", value: "internal, interval", state: "active" },
                { key: "me", value: "me" },
                { key: "i6t", value: "internet" },
                { key: "i7n", value: "intension, intrusion", state: "active" },
                { key: "f2e", value: "face" },
              ],
            },
            { kind: "vars", items: [{ name: "p", value: "1" }] },
          ],
        },
        {
          title: "like: l2e is unique",
          body:
            "For `like`, `cand = l2e`. The check asks whether any *other* word produces the same candidate at the same `p` - none does (`face` gives `f2e`).\n\nThe loop breaks and `l2e` is appended to the result.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "words",
              values: words,
              states: { 0: "found" },
              pointers: [{ name: "word", index: 0, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "candidates at p = 1",
              entries: [
                { key: "l2e", value: "like", state: "found" },
                { key: "f2e", value: "face" },
                { key: "i6l", value: "internal, interval", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "1" },
                { name: "cand", value: "l2e" },
              ],
            },
          ],
        },
        {
          title: "internal: i6l clashes with interval",
          body:
            "`abbr(internal, 1) = i6l` and `abbr(interval, 1) = i6l` - identical, so `p` grows to 2: `in5l` for both. They share `intern`, so every prefix up to 6 letters still clashes: `int4l`, `inte3l`, `inter2l`, `intern1l`.\n\nOnly at `p = 7` do the prefixes split into `interna` and `interva`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "words",
              values: words,
              states: { 2: "active", 5: "active" },
            },
            {
              kind: "hash",
              label: "candidates at p = 6",
              entries: [{ key: "intern1l", value: "internal, interval", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "6" },
                { name: "cand", value: "intern1l" },
              ],
            },
          ],
        },
        {
          title: "p = 7: interna0l is too long",
          body:
            "At `p = 7` the prefixes differ, so `interna0l` is unique - but it has 9 characters while the word has 8.\n\nThe rule `cand if len(cand) < len(word) else word` keeps `internal` whole. `interval` ends the same way: `interva0l` is also longer than 8, so it stays `interval`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: words,
              states: { 2: "found", 5: "found" },
            },
            {
              kind: "calc",
              left: "9",
              op: ">",
              right: "8",
              result: "True",
              verdict: "too-big",
              verdictText: "interna0l is longer than internal → keep the word",
            },
          ],
        },
        {
          title: "intension / intrusion: split at p = 4",
          body:
            "Both are 9 letters ending in `n`: `i7n`, `in6n`, `int5n` all clash. At `p = 4` the prefixes `inte` and `intr` differ.\n\n`inte4n` and `intr4n` are 6 characters each - shorter than 9 - so both are accepted.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "words",
              values: words,
              states: { 6: "found", 8: "found" },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdictText: "3 shared letters → prefix of length 4",
            },
            {
              kind: "hash",
              label: "accepted",
              entries: [
                { key: "inte4n", value: "intension", state: "new" },
                { key: "intr4n", value: "intrusion", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the result",
          body:
            "Every word now has its abbreviation, in the original order.\n\nWorst case each word tries up to `l` prefixes and each check scans `n` words of length `l`: `O(n² · l²)` time. That is the price of the literal approach.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["l2e", "god", "internal", "me", "i6t", "interval", "inte4n", "f2e", "intr4n"],
              indexLabels: words,
              caption: "the small label under each cell is the original word",
            },
            {
              kind: "answer",
              label: "return",
              value: '["l2e","god","internal","me","i6t","interval","inte4n","f2e","intr4n"]',
              sub: "same order as the input",
            },
          ],
        },
      ],
    },
    {
      id: "longest-common-prefix",
      name: "Longest shared prefix",
      tagline: "Only words of the same length and last letter can collide - a prefix just past the longest common one is unique.",
      time: "O(n² · l)",
      space: "O(n · l)",
      pseudocode: [
        "for word in words:",
        "    need = 1",
        "    for other in words:",
        "        if other == word or len(other) != len(word) or other[-1] != word[-1]:",
        "            continue                  # can never collide",
        "        lcp = length of the common prefix of word and other",
        "        need = max(need, lcp + 1)",
        "    cand = word[:need] + str(len(word) - need - 1) + word[-1]",
        "    result.append(cand if len(cand) < len(word) else word)",
        "return result",
      ],
      code: `def words_abbreviation(words):
    result = []
    for word in words:
        need = 1
        for other in words:
            if other == word or len(other) != len(word) or other[-1] != word[-1]:
                continue
            lcp = 0
            while lcp < len(word) and word[lcp] == other[lcp]:
                lcp += 1
            need = max(need, lcp + 1)
        cand = word[:need] + str(len(word) - need - 1) + word[-1]
        result.append(cand if len(cand) < len(word) else word)
    return result`,
      steps: [
        {
          title: "Only same shape can collide",
          body:
            "An abbreviation carries the first letter, the last letter and the length (through the count). Two words with a different length or a different last letter can never produce the same abbreviation.\n\nSo the inner loop skips everything that is not the same length ending in the same letter. A different first letter needs no test - the shared prefix is simply empty.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "words grouped by (length, last letter)",
              entries: [
                { key: "(8, l)", value: "internal, interval", state: "active" },
                { key: "(9, n)", value: "intension, intrusion", state: "active" },
                { key: "(4, e)", value: "like, face" },
                { key: "(8, t)", value: "internet" },
                { key: "(3, d)", value: "god" },
                { key: "(2, e)", value: "me" },
              ],
            },
          ],
        },
        {
          title: "internal: shared prefix is inter",
          body:
            "Compare `internal` with `interval`: both are 8 letters ending in `l`, and they agree on `inter` - five letters - differing at index 5 (`n` vs `v`).\n\nAny prefix of length 5 or less names both words, so `need = max(1, 5 + 1) = 6`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "internal",
              chars: true,
              values: ["i", "n", "t", "e", "r", "n", "a", "l"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "compare" },
            },
            {
              kind: "array",
              label: "interval",
              chars: true,
              values: ["i", "n", "t", "e", "r", "v", "a", "l"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "compare" },
            },
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "1",
              result: "6",
              verdictText: "shared prefix + 1 → need",
            },
          ],
        },
        {
          title: "intern1l is not shorter than internal",
          body:
            "`word[:6] = intern`, the gap is 8 − 6 − 1 = 1, so `cand = intern1l`.\n\nEight characters for an eight-letter word - no gain, so the append keeps `internal`. `interval` ends the same way with `interv1l`, so it stays `interval` too.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "need", value: "6" },
                { name: "cand", value: "intern1l", state: "active" },
              ],
            },
            {
              kind: "calc",
              left: "8",
              op: "=",
              right: "8",
              result: "True",
              verdictText: "not shorter → keep internal",
            },
          ],
        },
        {
          title: "intension: need = 4 gives inte4n",
          body:
            "`intension` and `intrusion` share only `int` - three letters - and split at index 3 (`e` vs `r`), so `need = 4`.\n\n`inte4n` is 6 characters, shorter than 9, so it is accepted.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "intension",
              chars: true,
              values: ["i", "n", "t", "e", "n", "s", "i", "o", "n"],
              states: { 0: "found", 1: "found", 2: "found", 3: "compare" },
            },
            {
              kind: "array",
              label: "intrusion",
              chars: true,
              values: ["i", "n", "t", "r", "u", "s", "i", "o", "n"],
              states: { 0: "found", 1: "found", 2: "found", 3: "compare" },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdictText: "need = 4 → inte4n",
            },
          ],
        },
        {
          title: "like: no shared prefix → l2e",
          body:
            "`face` has the same length (4) and last letter (`e`), but it starts with `f`, so the shared prefix is empty: `lcp = 0` and `need` stays 1.\n\n`l2e` has 3 characters against 4 - shorter, so it is used.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "like",
              chars: true,
              values: ["l", "i", "k", "e"],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: "face",
              chars: true,
              values: ["f", "a", "c", "e"],
              states: { 0: "compare" },
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "l2e is shorter than like",
            },
          ],
        },
        {
          title: "Return the result",
          body:
            "The list is complete: `l2e, god, internal, me, i6t, interval, inte4n, f2e, intr4n`.\n\nStill `O(n² · l)` because every word compares itself with every other word - but each comparison only walks the shared prefix.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["l2e", "god", "internal", "me", "i6t", "interval", "inte4n", "f2e", "intr4n"],
              indexLabels: words,
            },
            {
              kind: "answer",
              label: "return",
              value: '["l2e","god","internal","me","i6t","interval","inte4n","f2e","intr4n"]',
              sub: "O(n² · l) time",
            },
          ],
        },
      ],
    },
    {
      id: "collision-groups",
      name: "Group by abbreviation",
      tagline: "Hash each initial abbreviation to its words, then extend the prefix only inside groups that actually collide.",
      time: "O(n · l)",
      space: "O(n · l)",
      pseudocode: [
        "def make(word, p): abbreviation at prefix p, or word if not shorter",
        "by_abbr = {}",
        "for word in words:",
        "    by_abbr[make(word, 1)].append(word)",
        "for abbr, group in by_abbr.items():",
        "    if len(group) == 1: result[group[0]] = abbr; continue",
        "    for word in group:",
        "        for p in range(2, len(word)):",
        "            if exactly one word in group starts with word[:p]:",
        "                result[word] = make(word, p); break",
        "return [result[w] for w in words]",
      ],
      code: `def words_abbreviation(words):
    def unique(prefix, group):
        return sum(w.startswith(prefix) for w in group) == 1
    def make(word, p):
        abbr = word[:p] + str(len(word) - 1 - p) + word[-1]
        return abbr if len(abbr) < len(word) else word
    by_abbr = {}
    for word in words:
        by_abbr.setdefault(make(word, 1), []).append(word)
    result = {}
    for abbr, group in by_abbr.items():
        if len(group) == 1:
            result[group[0]] = abbr
            continue
        for word in group:
            for p in range(2, len(word)):
                if unique(word[:p], group):
                    result[word] = make(word, p)
                    break
    return [result[w] for w in words]`,
      steps: [
        {
          title: "Bucket words by their first abbreviation",
          body:
            "Compute the `p = 1` abbreviation once per word and append the word to the bucket with that key.\n\nSeven buckets appear; only `i6l` and `i7n` hold more than one word - those are the only places where work remains.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "words", values: words },
            {
              kind: "hash",
              label: "by_abbr",
              entries: [
                { key: "l2e", value: "like" },
                { key: "god", value: "god" },
                { key: "i6l", value: "internal, interval", state: "active" },
                { key: "me", value: "me" },
                { key: "i6t", value: "internet" },
                { key: "i7n", value: "intension, intrusion", state: "active" },
                { key: "f2e", value: "face" },
              ],
            },
          ],
        },
        {
          title: "Single-word buckets are finished",
          body:
            "If a bucket holds one word, nothing can clash with it - write the bucket key straight into the result: `like → l2e`, `god → god`, `me → me`, `internet → i6t`, `face → f2e`.\n\nOnly the two multi-word buckets need the prefix loop.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "by_abbr",
              entries: [
                { key: "l2e", value: "like", state: "found" },
                { key: "god", value: "god", state: "found" },
                { key: "i6l", value: "internal, interval", state: "active" },
                { key: "me", value: "me", state: "found" },
                { key: "i6t", value: "internet", state: "found" },
                { key: "i7n", value: "intension, intrusion", state: "active" },
                { key: "f2e", value: "face", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i6l bucket: internal vs interval",
          body:
            "Inside the `i6l` bucket, extend the prefix. `in`, `int`, `inte`, `inter`, `intern` all belong to both words; at `p = 7` they split into `interna` and `interva`.\n\n`unique` counts the bucket words that start with the prefix - it reaches 1 only at `p = 7`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "words",
              values: words,
              states: { 2: "active", 5: "active" },
            },
            {
              kind: "hash",
              label: "i6l bucket",
              entries: [
                { key: "interna", value: "internal", state: "active" },
                { key: "interva", value: "interval", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "7" },
                { name: "unique(interna)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "interna0l is too long → keep the words",
          body:
            "`make(internal, 7) = interna0l`: nine characters, not shorter than the word, so `internal` is stored as itself. `interval` gets `interva0l`, also too long, so it stays `interval` too.\n\nThe bucket was worth processing, but the answer for both is their own name.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              left: "9",
              op: ">",
              right: "8",
              result: "True",
              verdict: "too-big",
              verdictText: "interna0l is longer than internal",
            },
            {
              kind: "hash",
              label: "result so far",
              entries: [
                { key: "internal", value: "internal", state: "new" },
                { key: "interval", value: "interval", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i7n bucket: intension and intrusion split",
          body:
            "These two share `int`, so `p = 2` and `p = 3` still clash; at `p = 4`, `inte` and `intr` are unique.\n\n`inte4n` and `intr4n` are 6 characters, shorter than 9 - accepted.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "words",
              values: words,
              states: { 6: "found", 8: "found" },
            },
            {
              kind: "hash",
              label: "i7n bucket resolved",
              entries: [
                { key: "inte4n", value: "intension", state: "new" },
                { key: "intr4n", value: "intrusion", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the result",
          body:
            "Look every original word up in `result` and keep the input order.\n\nEach word is hashed once and only colliding groups are extended, so the expected cost is `O(n · l)` - much better than comparing every pair.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["l2e", "god", "internal", "me", "i6t", "interval", "inte4n", "f2e", "intr4n"],
              indexLabels: words,
            },
            {
              kind: "answer",
              label: "return",
              value: '["l2e","god","internal","me","i6t","interval","inte4n","f2e","intr4n"]',
              sub: "O(n · l) expected time",
            },
          ],
        },
      ],
    },
  ],
};
