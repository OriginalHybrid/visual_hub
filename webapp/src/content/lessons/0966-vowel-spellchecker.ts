import type { Lesson } from "../../lib/types";

export const vowelSpellchecker: Lesson = {
  question: 966,
  statement:
    "Given a `wordlist` and a list of `queries`, spell-check every query with three rules in priority order: an exact (case-sensitive) match wins; otherwise the first word matching ignoring case; otherwise the first word matching ignoring case and vowels (`a e i o u`); otherwise return an empty string.",
  example: {
    input:
      'wordlist = ["KiTe","kite","hare","Hare"], queries = ["kite","Kite","KiTe","Hare","HARE","Hear","hear","keti","keet","KETI"]',
    output: '["kite","KiTe","KiTe","Hare","hare","","","KiTe","","KiTe"]',
    explanation:
      '"KETI" differs from "KiTe" only in case and vowels, and "KiTe" is the first such word, so it returns "KiTe" - same as "keti".',
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "three-scans",
      name: "Three scans per query",
      tagline: "The literal rules: for each query walk the wordlist once per rule until something matches.",
      time: "O(q · w · L)",
      space: "O(L)",
      pseudocode: [
        "for q in queries:",
        "    hit = first w with w == q                   # exact",
        "    if not hit: hit = first w with w.lower() == q.lower()",
        "    if not hit: hit = first w with devowel(w) == devowel(q)",
        '    answers.append(hit)                        # "" when nothing matched',
        "return answers",
      ],
      code: `def spellchecker(wordlist, queries):
    def devowel(w):
        return "".join("*" if c in "aeiou" else c for c in w.lower())
    answers = []
    for q in queries:
        hit = ""
        for w in wordlist:
            if w == q:
                hit = w
        if not hit:
            for w in wordlist:
                if w.lower() == q.lower():
                    hit = w
                    break
        if not hit:
            for w in wordlist:
                if devowel(w) == devowel(q):
                    hit = w
                    break
        answers.append(hit)
    return answers`,
      steps: [
        {
          title: 'q = "kite": exact match',
          body:
            'The first rule is the strictest: the query must equal a word exactly, character for character, including case.\n\nScanning `wordlist` left to right, `"kite"` equals index 1 immediately - so this query is answered before the case or vowel rules are even considered.',
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["kite", "Kite", "KiTe", "Hare", "HARE", "Hear", "hear", "keti", "keet", "KETI"],
              states: { 0: "active" },
              pointers: [{ name: "q", index: 0 }],
            },
            {
              kind: "array",
              label: "wordlist",
              values: ["KiTe", "kite", "hare", "Hare"],
              states: { 0: "compare", 1: "found", 2: "out", 3: "out" },
            },
            {
              kind: "calc",
              label: "exact comparison",
              left: '"kite"',
              op: "==",
              right: '"kite"',
              result: "True",
              verdict: "match",
              verdictText: "wordlist[1] matches exactly",
            },
          ],
        },
        {
          title: 'q = "Kite": fold to lowercase',
          body:
            'No word is exactly `"Kite"` - `KiTe` differs in case. So compute the folded form: `"Kite".lower()` is `"kite"`, and fold every word the same way.\n\n`KiTe` and `kite` both fold to `kite`. The first folded match is index 0, and its original spelling `KiTe` is returned.',
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: '"Kite"' },
                { name: "q.lower()", value: '"kite"', state: "new" },
              ],
            },
            {
              kind: "array",
              label: "wordlist",
              values: ["KiTe", "kite", "hare", "Hare"],
              states: { 0: "found", 1: "muted", 2: "out", 3: "out" },
            },
            {
              kind: "array",
              label: "w.lower()",
              values: ["kite", "kite", "hare", "hare"],
              states: { 0: "found", 1: "muted", 2: "out", 3: "out" },
              caption: "index 0 wins - the first word with this key",
            },
          ],
        },
        {
          title: 'q = "HARE": first folded match wins',
          body:
            'Exact fails again, so fold: `"HARE".lower()` is `"hare"`. Indexes 2 and 3 both fold to `hare`.\n\nThe rule takes the first such word, so index 2 `hare` is returned - `Hare` at index 3 never wins even though it folds identically.',
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: '"HARE"' },
                { name: "q.lower()", value: '"hare"', state: "new" },
              ],
            },
            {
              kind: "array",
              label: "wordlist",
              values: ["KiTe", "kite", "hare", "Hare"],
              states: { 0: "out", 1: "out", 2: "found", 3: "muted" },
            },
            {
              kind: "array",
              label: "w.lower()",
              values: ["kite", "kite", "hare", "hare"],
              states: { 0: "out", 1: "out", 2: "found", 3: "muted" },
            },
          ],
        },
        {
          title: 'q = "Hear": no case match either',
          body:
            'Fold: `"hear"` - no word lowercases to it, so the case rule is exhausted too.\n\nNow the vowel rule: keep the lowercased query and replace every vowel with `*`. `h e a r` has `e` and `a` as vowels, so the pattern is `h**r`. Compute the pattern before comparing it.',
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: '"Hear"' },
                { name: "q.lower()", value: '"hear"', state: "muted" },
                { name: "devowel(q)", value: '"h**r"', state: "new" },
              ],
            },
            {
              kind: "array",
              label: "w.lower()",
              values: ["kite", "kite", "hare", "hare"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
              caption: "no cell equals hear",
            },
          ],
        },
        {
          title: "h**r vs the word patterns: no match",
          body:
            'Devowel each word: `KiTe → k*t*`, `kite → k*t*`, `hare → h*r*`, `Hare → h*r*`. None equals `h**r` - `hare` has a real `r` where the query has `*`.\n\nNo rule matched, so `Hear` appends the empty string.',
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "devowel(w)",
              values: ["k*t*", "k*t*", "h*r*", "h*r*"],
              states: { 0: "out", 1: "out", 2: "compare", 3: "compare" },
            },
            {
              kind: "calc",
              label: "vowel comparison",
              left: '"h**r"',
              op: "==",
              right: '"h*r*"',
              result: "False",
              verdictText: "no word has this pattern",
            },
          ],
        },
        {
          title: 'q = "KETI": k*t* finally matches',
          body:
            'Exact fails, and `keti` is not a folded word. Pattern: `k e t i` has `e` and `i` as vowels, so it is `k*t*`.\n\nIndex 0 `KiTe` devowels to `k*t*` as well - a match. The returned word shares neither the case nor the vowel letters of the query, only the consonant skeleton.',
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: '"KETI"' },
                { name: "q.lower()", value: '"keti"', state: "muted" },
                { name: "devowel(q)", value: '"k*t*"', state: "new" },
              ],
            },
            {
              kind: "array",
              label: "devowel(w)",
              values: ["k*t*", "k*t*", "h*r*", "h*r*"],
              states: { 0: "found", 1: "muted", 2: "out", 3: "out" },
            },
            {
              kind: "calc",
              label: "vowel comparison",
              left: '"k*t*"',
              op: "==",
              right: '"k*t*"',
              result: "True",
              verdict: "match",
              verdictText: "KiTe matches first",
            },
          ],
        },
        {
          title: "All ten queries resolved",
          body:
            'Seven queries hit a rule; `Hear`, `hear` and `keet` match nothing and become `""`.\n\nNotice `HARE → hare` (the first spelling, not `Hare`) while `KETI → KiTe` (the first vowel-pattern match). Each query cost up to three full scans of the wordlist.',
          pseudoLine: 6,
          codeLine: 21,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["kite","KiTe","KiTe","Hare","hare","","","KiTe","","KiTe"]',
              sub: "exact → case → vowels, in that order",
            },
          ],
        },
      ],
    },
    {
      id: "exact-set-case-map",
      name: "Exact set + case map",
      tagline: "Index the wordlist once so the first two rules become O(1) lookups; the vowel rule still scans.",
      time: "O(w · L) build + O(w · L) per vowel fallback",
      space: "O(w · L)",
      pseudocode: [
        "exact = set(wordlist)",
        "caps = {}",
        "for w in wordlist:",
        "    caps.setdefault(w.lower(), w)        # first spelling wins",
        "for q in queries:",
        "    if q in exact: answer q",
        "    elif q.lower() in caps: answer caps[q.lower()]",
        "    else: answer first w with devowel(w) == devowel(q)",
        "return answers",
      ],
      code: `def spellchecker(wordlist, queries):
    def devowel(w):
        return "".join("*" if c in "aeiou" else c for c in w.lower())
    exact = set(wordlist)
    caps = {}
    for w in wordlist:
        caps.setdefault(w.lower(), w)
    answers = []
    for q in queries:
        if q in exact:
            answers.append(q)
        elif q.lower() in caps:
            answers.append(caps[q.lower()])
        else:
            hit = ""
            for w in wordlist:
                if devowel(w) == devowel(q):
                    hit = w
                    break
            answers.append(hit)
    return answers`,
      steps: [
        {
          title: "exact = set(wordlist)",
          body:
            "Instead of scanning the wordlist for an exact match, store it once as a set. The first rule becomes a single membership test.\n\nMembership in a set is O(1) on average - the same four words, just indexed.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "exact",
              entries: [
                { key: "KiTe", value: "in set" },
                { key: "kite", value: "in set" },
                { key: "hare", value: "in set" },
                { key: "Hare", value: "in set" },
              ],
            },
            { kind: "vars", items: [{ name: "len(exact)", value: "4" }] },
          ],
        },
        {
          title: 'Key for "KiTe": kite',
          body:
            "Walk the wordlist once and index every word by its folded form. Compute the key first: `KiTe.lower()` is `kite`.\n\n`setdefault` inserts only when the key is new, so this first spelling becomes the stored value.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "wordlist",
              values: ["KiTe", "kite", "hare", "Hare"],
              states: { 0: "active" },
              pointers: [{ name: "w", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "w", value: '"KiTe"' },
                { name: "w.lower()", value: '"kite"', state: "new" },
              ],
            },
            { kind: "hash", label: "caps", entries: [{ key: "kite", value: "KiTe", state: "new" }] },
          ],
        },
        {
          title: 'Key "kite" already taken',
          body:
            "Next word `kite` folds to the same key `kite`. The key already exists, so `setdefault` does nothing - `KiTe` from index 0 stays.\n\nThat is exactly the first-occurrence rule, implemented for free.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "wordlist",
              values: ["KiTe", "kite", "hare", "Hare"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "w", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "w", value: '"kite"' },
                { name: "w.lower()", value: '"kite"', state: "found" },
              ],
            },
            { kind: "hash", label: "caps", entries: [{ key: "kite", value: "KiTe", state: "found" }] },
          ],
        },
        {
          title: "hare and Hare collide too",
          body:
            "`hare` inserts `hare → hare`. Then `Hare` folds to `hare`, which already exists → ignored.\n\nFinal case map: `kite → KiTe` and `hare → hare` - two keys for four words.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "wordlist",
              values: ["KiTe", "kite", "hare", "Hare"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "w", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "w", value: '"Hare"' },
                { name: "w.lower()", value: '"hare"', state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "caps",
              entries: [
                { key: "kite", value: "KiTe" },
                { key: "hare", value: "hare", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Query "HARE": exact miss, key hare',
          body:
            "`HARE` is not in `exact` - case matters there. Compute the folded query: `\"HARE\".lower()` is `hare`.\n\nThe key is ready; the next step looks it up.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: '"HARE"' },
                { name: "q.lower()", value: '"hare"', state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "exact",
              entries: [
                { key: "KiTe", value: "in set", state: "muted" },
                { key: "kite", value: "in set", state: "muted" },
                { key: "hare", value: "in set", state: "muted" },
                { key: "Hare", value: "in set", state: "muted" },
              ],
              emptyHint: "HARE is not in exact",
            },
          ],
        },
        {
          title: "hare is in caps → hare",
          body:
            "Look up `hare` in the case map: found, value `hare`. The query is answered without touching the wordlist.\n\nIt returns `hare` from index 2, not `Hare` from index 3 - the map kept the first spelling.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "caps",
              entries: [
                { key: "kite", value: "KiTe", state: "muted" },
                { key: "hare", value: "hare", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: '"HARE"' },
                { name: "answer", value: '"hare"', state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "case-insensitive check",
              left: '"hare"',
              op: "in",
              right: "caps",
              result: "True",
              verdict: "match",
              verdictText: "return caps[hare]",
            },
          ],
        },
        {
          title: 'Query "Hear": both maps miss',
          body:
            "`hear` is in neither map: no exact match and no word folds to `hear`. Only the vowel rule is left, and it still scans the whole wordlist.\n\nPattern: `h**r` against `k*t*, k*t*, h*r*, h*r*` - no match, so `Hear` becomes `\"\"`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: '"Hear"' },
                { name: "q.lower()", value: '"hear"', state: "muted" },
                { name: "devowel(q)", value: '"h**r"', state: "new" },
              ],
            },
            {
              kind: "array",
              label: "devowel(w)",
              values: ["k*t*", "k*t*", "h*r*", "h*r*"],
              states: { 0: "muted", 1: "muted", 2: "compare", 3: "compare" },
            },
            {
              kind: "hash",
              label: "caps",
              entries: [
                { key: "kite", value: "KiTe", state: "muted" },
                { key: "hare", value: "hare", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Query "KETI": vowel scan hits',
          body:
            "Case misses (`keti`), so pattern `k*t*` is compared word by word until index 0 `KiTe` matches.\n\nThe scan stops there - but it is still a scan over the wordlist. Removing it is the job of the next approach.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: '"KETI"' },
                { name: "devowel(q)", value: '"k*t*"', state: "new" },
              ],
            },
            {
              kind: "array",
              label: "devowel(w)",
              values: ["k*t*", "k*t*", "h*r*", "h*r*"],
              states: { 0: "found", 1: "muted", 2: "out", 3: "out" },
            },
            {
              kind: "calc",
              label: "vowel comparison",
              left: '"k*t*"',
              op: "==",
              right: '"k*t*"',
              result: "True",
              verdict: "match",
              verdictText: "KiTe matches first",
            },
          ],
        },
        {
          title: "Return the answers",
          body:
            'Same output as the brute force: `["kite","KiTe","KiTe","Hare","hare","","","KiTe","","KiTe"]`.\n\nThe two cheap rules now cost one lookup each. The expensive rule still re-scans the wordlist for every miss.',
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["kite","KiTe","KiTe","Hare","hare","","","KiTe","","KiTe"]',
              sub: "vowel fallback still O(w · L) per query",
            },
          ],
        },
      ],
    },
    {
      id: "three-key-maps",
      name: "Three key maps",
      tagline: "Precompute the exact set, the case map and the vowel-pattern map - every query becomes three O(1) probes.",
      time: "O((w + q) · L)",
      space: "O(w · L)",
      pseudocode: [
        "exact = set(wordlist)",
        "caps, vows = {}, {}",
        "for w in wordlist:",
        "    caps.setdefault(w.lower(), w)",
        "    vows.setdefault(devowel(w), w)",
        "for q in queries:",
        "    if q in exact: answer q",
        "    elif q.lower() in caps: answer caps[q.lower()]",
        "    elif devowel(q) in vows: answer vows[devowel(q)]",
        '    else: answer ""',
        "return answers",
      ],
      code: `def spellchecker(wordlist, queries):
    def devowel(w):
        return "".join("*" if c in "aeiou" else c for c in w.lower())
    exact = set(wordlist)
    caps, vows = {}, {}
    for w in wordlist:
        caps.setdefault(w.lower(), w)
        vows.setdefault(devowel(w), w)
    answers = []
    for q in queries:
        if q in exact:
            answers.append(q)
        elif q.lower() in caps:
            answers.append(caps[q.lower()])
        elif devowel(q) in vows:
            answers.append(vows[devowel(q)])
        else:
            answers.append("")
    return answers`,
      steps: [
        {
          title: "Index the exact spellings",
          body:
            "Rule 1 keeps case, so it needs the raw words: `exact = set(wordlist)`.\n\nFrom here on a query is first tested against this set - one O(1) probe instead of a scan.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "exact",
              entries: [
                { key: "KiTe", value: "in set" },
                { key: "kite", value: "in set" },
                { key: "hare", value: "in set" },
                { key: "Hare", value: "in set" },
              ],
            },
          ],
        },
        {
          title: 'Fold "KiTe" → insert',
          body:
            "Now build the case map. Compute the key first: `KiTe.lower()` is `kite`.\n\nThe key is new, so `caps[kite] = KiTe`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "wordlist",
              values: ["KiTe", "kite", "hare", "Hare"],
              states: { 0: "active" },
              pointers: [{ name: "w", index: 0 }],
            },
            { kind: "vars", items: [{ name: "w.lower()", value: '"kite"', state: "new" }] },
            { kind: "hash", label: "caps", entries: [{ key: "kite", value: "KiTe", state: "new" }] },
          ],
        },
        {
          title: 'Fold "kite" → already there',
          body:
            "The next word folds to the same `kite`. `setdefault` sees the key and keeps the existing value `KiTe`.\n\nFirst spelling wins without any extra code.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "wordlist",
              values: ["KiTe", "kite", "hare", "Hare"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "w", index: 1 }],
            },
            { kind: "vars", items: [{ name: "w.lower()", value: '"kite"', state: "found" }] },
            { kind: "hash", label: "caps", entries: [{ key: "kite", value: "KiTe", state: "found" }] },
          ],
        },
        {
          title: "Devowel KiTe → k*t*",
          body:
            "For the vowel map, lowercase and replace `a e i o u` with `*`. `K i T e` keeps its consonants and loses both vowels: `k*t*`.\n\nNew key → insert `vows[k*t*] = KiTe`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "KiTe",
              chars: true,
              values: ["K", "i", "T", "e"],
              states: { 0: "found", 1: "compare", 2: "found", 3: "compare" },
              caption: "vowels (i, e) are replaced by *",
            },
            { kind: "vars", items: [{ name: "devowel(w)", value: '"k*t*"', state: "new" }] },
            { kind: "hash", label: "vows", entries: [{ key: "k*t*", value: "KiTe", state: "new" }] },
          ],
        },
        {
          title: "Hare folds onto hare",
          body:
            "`hare` devowels to `h*r*` and inserts. `Hare` computes the same `h*r*` → ignored.\n\nBoth maps are complete: `kite → KiTe`, `hare → hare` and `k*t* → KiTe`, `h*r* → hare`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "wordlist",
              values: ["KiTe", "kite", "hare", "Hare"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "w", index: 3 }],
            },
            {
              kind: "hash",
              label: "caps",
              entries: [
                { key: "kite", value: "KiTe" },
                { key: "hare", value: "hare", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "vows",
              entries: [
                { key: "k*t*", value: "KiTe" },
                { key: "h*r*", value: "hare", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Query "KETI": exact and case miss',
          body:
            "`KETI` is not in `exact`, and its folded form is `keti` - also absent from `caps`.\n\nTwo rules are out, so compute the vowel pattern: `k e t i` → `k*t*`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q.lower()", value: '"keti"', state: "muted" },
                { name: "devowel(q)", value: '"k*t*"', state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "caps",
              entries: [
                { key: "kite", value: "KiTe", state: "muted" },
                { key: "hare", value: "hare", state: "muted" },
              ],
              emptyHint: "keti is not a key",
            },
          ],
        },
        {
          title: "k*t* is in vows → KiTe",
          body:
            "Look the pattern up: `vows[k*t*]` is `KiTe`. One dictionary probe replaces the whole scan.\n\nThe returned word is the original spelling stored when the key was first inserted.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "vows",
              entries: [
                { key: "k*t*", value: "KiTe", state: "found" },
                { key: "h*r*", value: "hare", state: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "vowel lookup",
              left: '"k*t*"',
              op: "in",
              right: "vows",
              result: "True",
              verdict: "match",
              verdictText: "answer KiTe",
            },
          ],
        },
        {
          title: 'Query "Hear": h**r misses',
          body:
            "`hear` is not in `caps`, and the pattern `h**r` is not in `vows` - `hare` stores `h*r*`, which differs at the third letter.\n\nAll three lookups failed, so the answer is the empty string.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q.lower()", value: '"hear"', state: "muted" },
                { name: "devowel(q)", value: '"h**r"', state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "vows",
              entries: [
                { key: "k*t*", value: "KiTe", state: "muted" },
                { key: "h*r*", value: "hare", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "answer", value: '""', state: "muted" }] },
          ],
        },
        {
          title: "Return all ten answers",
          body:
            'Every query now costs at most three dictionary probes, and every word was processed once - O((w + q) · L) overall, the best possible since each character must be read.\n\n`["kite","KiTe","KiTe","Hare","hare","","","KiTe","","KiTe"]` matches the brute force exactly.',
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "final maps",
              entries: [
                { key: "exact", value: "KiTe, kite, hare, Hare" },
                { key: "caps", value: "kite → KiTe · hare → hare" },
                { key: "vows", value: "k*t* → KiTe · h*r* → hare" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '["kite","KiTe","KiTe","Hare","hare","","","KiTe","","KiTe"]',
              sub: "O((w + q) · L) time · O(w · L) space",
            },
          ],
        },
      ],
    },
  ],
};
