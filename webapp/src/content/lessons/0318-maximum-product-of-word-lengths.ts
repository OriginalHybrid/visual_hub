import type { Lesson } from "../../lib/types";

export const maximumProductOfWordLengths: Lesson = {
  question: 318,
  statement:
    "Given a string array `words`, return the maximum value of `length(word[i]) * length(word[j])` where the two words share no common letter. If no such pair exists, return 0.",
  example: {
    input: 'words = ["abcw","baz","foo","bar","xtfn","abcdef"]',
    output: "16",
    explanation: '"abcw" and "xtfn" share no letters, and 4 × 4 = 16 is the best valid product.',
  },
  tags: ["Array", "String", "Bit Manipulation"],
  approaches: [
    {
      id: "brute-force-sets",
      name: "Brute force (sets)",
      tagline: "Try every pair, intersect their letter sets, keep the best product.",
      time: "O(n² · L)",
      space: "O(L)",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        if set(words[i]) & set(words[j]) is empty:",
        "            best = max(best, len(words[i]) * len(words[j]))",
        "return best",
      ],
      code: `def max_product(words):
    best = 0
    for i in range(len(words)):
        for j in range(i + 1, len(words)):
            if not (set(words[i]) & set(words[j])):
                best = max(best, len(words[i]) * len(words[j]))
    return best`,
      steps: [
        {
          title: "Pin i = 0, start j = 1",
          body:
            "The outer loop fixes `i` and the inner loop walks `j` over every index after it, so each unordered pair is visited exactly once - 15 pairs for 6 words.\n\n`best` starts at 0 and only grows. The two outlined cells are the pair under inspection.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }, { name: "n", value: "6" }] },
          ],
        },
        {
          title: "abcw vs baz: shared letters",
          body:
            "Before any decision, compute the intersection of the two letter sets: {a,b,c,w} ∩ {b,a,z}. Both words contain a and b, so the result is {a, b} - not empty.\n\nA pair that shares even one letter is invalid, so it is skipped. No multiplication happens for this pair.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "letter sets",
              left: "{a,b,c,w}",
              op: "∩",
              right: "{b,a,z}",
              result: "{a, b}",
              verdictText: "not empty → skip this pair",
            },
          ],
        },
        {
          title: "abcw vs xtfn: disjoint",
          body:
            "Move `j` to 4: {a,b,c,w} ∩ {x,t,f,n}. None of the letters appears in both words, so the intersection is empty.\n\nThis pair is valid. The code now multiplies the two lengths - 4 and 4 - before comparing with `best`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 0: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 4, label: "no shared letter", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "letter sets",
              left: "{a,b,c,w}",
              op: "∩",
              right: "{x,t,f,n}",
              result: "∅",
              verdict: "match",
              verdictText: "empty → valid pair",
            },
          ],
        },
        {
          title: "4 × 4 = 16 → best = 16",
          body:
            "The candidate product is `4 × 4 = 16`. Comparing with the stored best: 16 > 0, so `max` returns 16 and `best` is updated.\n\nFrom now on only a valid pair scoring above 16 can change the answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 0: "found", 4: "found" },
              connectors: [{ from: 0, to: 4, label: "4 × 4", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "4",
              result: "16",
              verdict: "match",
              verdictText: "16 > best 0 → update",
            },
            { kind: "vars", items: [{ name: "best", value: "16", state: "found" }] },
          ],
        },
        {
          title: "foo vs bar: also disjoint",
          body:
            "The pair (2, 3) is next: {f,o} ∩ {b,a,r} is empty too, so these two words are compatible as well.\n\nLengths are 3 and 3 - the product is computed in the next step.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "letter sets",
              left: "{f,o}",
              op: "∩",
              right: "{b,a,r}",
              result: "∅",
              verdict: "match",
              verdictText: "empty → valid pair",
            },
          ],
        },
        {
          title: "3 × 3 = 9 < 16",
          body:
            "The product is `3 × 3 = 9`. The pair is valid, but `max(16, 9)` keeps 16 - validity alone is not enough.\n\n`best` does not move.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 2: "active", 3: "compare" },
            },
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "3",
              result: "9",
              verdict: "too-small",
              verdictText: "9 < best 16 → keep 16",
            },
            { kind: "vars", items: [{ name: "best", value: "16" }] },
          ],
        },
        {
          title: "xtfn vs abcdef: share f",
          body:
            "This pair would score the huge product `4 × 6 = 24`, but first the intersection: {x,t,f,n} ∩ {a,b,c,d,e,f} = {f}. One shared letter disqualifies it.\n\nThe biggest product is not necessarily valid - that is the trap of this problem.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 4: "active", 5: "compare" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "letter sets",
              left: "{x,t,f,n}",
              op: "∩",
              right: "{a,b,c,d,e,f}",
              result: "{f}",
              verdictText: "shared f → skip, 24 is never computed",
            },
          ],
        },
        {
          title: "Return best = 16",
          body:
            'All 15 pairs have been checked. The best valid product is 16, from "abcw" and "xtfn".\n\nReturn it.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "found", 5: "muted" },
            },
            { kind: "answer", label: "return", value: "16", sub: "4 × 4 from abcw and xtfn" },
          ],
        },
      ],
    },
    {
      id: "bitmask",
      name: "Bitmask",
      tagline: "Encode each word's letters as bits of one integer - disjoint words AND to zero.",
      time: "O(n² + total chars)",
      space: "O(n)",
      pseudocode: [
        "masks = []",
        "for word in words:",
        "    mask = 0",
        "    for ch in word:",
        "        mask |= 1 << (ord(ch) - ord('a'))",
        "    masks.append(mask)",
        "best = 0",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        if masks[i] & masks[j] == 0:",
        "            best = max(best, len(words[i]) * len(words[j]))",
        "return best",
      ],
      code: `def max_product(words):
    masks = []
    for word in words:
        mask = 0
        for ch in word:
            mask |= 1 << (ord(ch) - ord('a'))
        masks.append(mask)
    best = 0
    for i in range(len(words)):
        for j in range(i + 1, len(words)):
            if masks[i] & masks[j] == 0:
                best = max(best, len(words[i]) * len(words[j]))
    return best`,
      steps: [
        {
          title: "mask starts at 0",
          body:
            "Instead of sets, encode each word as one integer: letter `a` is bit 0, `b` bit 1, ... `z` bit 25. A bit is 1 exactly when the word contains that letter.\n\nFor \"abcw\" the mask starts at 0; each character will OR in its bit.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "bits of abcw", entries: [], emptyHint: "mask = 0" },
            { kind: "vars", items: [{ name: "mask", value: "0" }] },
          ],
        },
        {
          title: "abcw → mask = 0x400007",
          body:
            "OR the four bits together: a = 2⁰ = 1, b = 2¹ = 2, c = 2² = 4, w = 2²² = 4194304. The total is 4194311, written 0x400007 in hex.\n\nOne integer now holds the whole letter set of the word.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "bits of abcw",
              entries: [
                { key: "a", value: "bit 0 · 1" },
                { key: "b", value: "bit 1 · 2" },
                { key: "c", value: "bit 2 · 4" },
                { key: "w", value: "bit 22 · 4194304", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "mask", value: "0x400007", state: "found" }] },
          ],
        },
        {
          title: "Every word gets a mask",
          body:
            "The same loop runs for all six words - O(total characters) work. The masks are now ready for the pair scan.\n\nCompare with the set version: one AND replaces building and intersecting two sets.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "masks",
              entries: [
                { key: "abcw", value: "0x400007" },
                { key: "baz", value: "0x2000003" },
                { key: "foo", value: "0x4020" },
                { key: "bar", value: "0x20003" },
                { key: "xtfn", value: "0x882020" },
                { key: "abcdef", value: "0x3F", state: "new" },
              ],
            },
          ],
        },
        {
          title: "abcw & baz = 0x3",
          body:
            "For each pair, one AND answers the question. Bits 0 and 1 (a and b) are set in both masks: 0x400007 & 0x2000003 = 0x3.\n\nNon-zero means shared letters → the pair is skipped.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "masks",
              entries: [
                { key: "abcw", value: "0x400007", state: "active" },
                { key: "baz", value: "0x2000003", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "mask AND",
              left: "0x400007",
              op: "&",
              right: "0x2000003",
              result: "0x3",
              verdictText: "non-zero → share a, b → skip",
            },
          ],
        },
        {
          title: "abcw & xtfn = 0x0",
          body:
            "abcw sets bits 0, 1, 2, 22; xtfn sets bits 23, 19, 13, 5. No bit appears in both lists, so the AND is exactly 0.\n\nZero → no shared letters → a candidate pair.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 0: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "mask AND",
              left: "0x400007",
              op: "&",
              right: "0x882020",
              result: "0x0",
              verdict: "match",
              verdictText: "zero → disjoint",
            },
          ],
        },
        {
          title: "4 × 4 = 16 → best = 16",
          body:
            "The masks said yes; the lengths decide the score: `4 × 4 = 16`, and 16 beats the current best of 0.\n\n`best` becomes 16.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 0: "found", 4: "found" },
              connectors: [{ from: 0, to: 4, label: "4 × 4", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "4",
              result: "16",
              verdict: "match",
              verdictText: "16 > best 0 → update",
            },
            { kind: "vars", items: [{ name: "best", value: "16", state: "found" }] },
          ],
        },
        {
          title: "xtfn & abcdef = 0x20",
          body:
            '"abcdef" and "xtfn" both contain f, which is bit 5 = 0x20. The AND is non-zero, so the tempting `4 × 6 = 24` never happens.\n\nThe bit trick rejects it in a single instruction.',
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"],
              states: { 4: "active", 5: "compare" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "mask AND",
              left: "0x882020",
              op: "&",
              right: "0x3F",
              result: "0x20",
              verdictText: "non-zero → f shared → skip",
            },
          ],
        },
        {
          title: "Return best = 16",
          body:
            "After all 15 ANDs the best valid product is 16. The pair loop is still O(n²), but each check is one bitwise instruction - the standard interview solution.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "16", sub: "O(n²) mask checks · O(n) masks" },
          ],
        },
      ],
    },
    {
      id: "sort-prune",
      name: "Sort + prune",
      tagline: "Check longest words first and stop as soon as no pair can beat the best found.",
      time: "O(n²) worst case, much less with pruning",
      space: "O(n)",
      pseudocode: [
        "sort words by length, longest first",
        "masks = bitmask of each word",
        "best = 0",
        "for i in range(n - 1):",
        "    if len[i]² <= best: break",
        "    for j in range(i + 1, n):",
        "        if len[i] * len[j] <= best: break",
        "        if masks[i] & masks[j] == 0:",
        "            best = len[i] * len[j]",
        "return best",
      ],
      code: `def max_product(words):
    words.sort(key=len, reverse=True)
    masks = []
    for word in words:
        mask = 0
        for ch in word:
            mask |= 1 << (ord(ch) - ord('a'))
        masks.append(mask)
    best = 0
    for i in range(len(words) - 1):
        if len(words[i]) ** 2 <= best:
            break
        for j in range(i + 1, len(words)):
            if len(words[i]) * len(words[j]) <= best:
                break
            if masks[i] & masks[j] == 0:
                best = len(words[i]) * len(words[j])
    return best`,
      steps: [
        {
          title: "Sort longest first",
          body:
            "The outer word is the shorter one of a pair, so if even `len[i] * len[i]` cannot beat `best`, no partner of i can - and after sorting, no later word can either.\n\nOne comparison can therefore cut off the whole rest of the search.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["abcdef", "abcw", "xtfn", "baz", "foo", "bar"],
              indexLabels: [6, 4, 4, 3, 3, 3],
              caption: "the small number under each word is its length",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Masks follow the new order",
          body:
            'Masks are built exactly as before, but in sorted order - index 0 is now "abcdef", not "abcw". Keep words and masks aligned.',
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "masks",
              entries: [
                { key: "abcdef", value: "0x3F" },
                { key: "abcw", value: "0x400007" },
                { key: "xtfn", value: "0x882020" },
                { key: "baz", value: "0x2000003" },
                { key: "foo", value: "0x4020" },
                { key: "bar", value: "0x20003" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 1: 6 × 4 = 24",
          body:
            'First pair: "abcdef" (6) and "abcw" (4). Before any mask work, the length guard computes `6 × 4 = 24 > 0`, so it does not prune.',
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["abcdef", "abcw", "xtfn", "baz", "foo", "bar"],
              indexLabels: [6, 4, 4, 3, 3, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "×",
              right: "4",
              result: "24",
              verdictText: "24 > best 0 → not pruned",
            },
          ],
        },
        {
          title: "…but masks share a, b, c",
          body:
            "Now the AND: 0x3F & 0x400007 = 0x7. Three common bits, so the pair is invalid - the 24 is discarded.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["abcdef", "abcw", "xtfn", "baz", "foo", "bar"],
              indexLabels: [6, 4, 4, 3, 3, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "mask AND",
              left: "0x3F",
              op: "&",
              right: "0x400007",
              result: "0x7",
              verdictText: "non-zero → skip",
            },
          ],
        },
        {
          title: "j = 2: xtfn shares f",
          body:
            'Next partner: "xtfn". The length guard passes again (`6 × 4 = 24 > 0`) and again the AND rejects: 0x3F & 0x882020 = 0x20.',
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["abcdef", "abcw", "xtfn", "baz", "foo", "bar"],
              indexLabels: [6, 4, 4, 3, 3, 3],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "mask AND",
              left: "0x3F",
              op: "&",
              right: "0x882020",
              result: "0x20",
              verdictText: "f shared → skip",
            },
          ],
        },
        {
          title: "i = 1: 4 × 4 = 16 > 0",
          body:
            'The j loop for "abcdef" finished without finding a valid pair. Move to i = 1 ("abcw", length 4). The ceiling check: `4 × 4 = 16 > 0`, so no pruning yet.',
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["abcdef", "abcw", "xtfn", "baz", "foo", "bar"],
              indexLabels: [6, 4, 4, 3, 3, 3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "4",
              result: "16",
              verdictText: "16 > best 0 → keep scanning",
            },
          ],
        },
        {
          title: "j = 2: 4 × 4 = 16 > 0",
          body:
            'Partner "xtfn" also has length 4. The length product `16 > 0` passes, so the mask check runs.',
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["abcdef", "abcw", "xtfn", "baz", "foo", "bar"],
              indexLabels: [6, 4, 4, 3, 3, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "4",
              result: "16",
              verdictText: "16 > best 0 → not pruned",
            },
          ],
        },
        {
          title: "abcw & xtfn = 0 → disjoint",
          body:
            "0x400007 & 0x882020 = 0x0 - no common bits, so the words share no letter. First valid pair of the sorted scan.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["abcdef", "abcw", "xtfn", "baz", "foo", "bar"],
              indexLabels: [6, 4, 4, 3, 3, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "mask AND",
              left: "0x400007",
              op: "&",
              right: "0x882020",
              result: "0x0",
              verdict: "match",
              verdictText: "zero → valid pair",
            },
          ],
        },
        {
          title: "best = 16",
          body:
            "The valid pair scores `4 × 4 = 16`, so `best` becomes 16. Every later pair must now beat 16 to matter.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["abcdef", "abcw", "xtfn", "baz", "foo", "bar"],
              indexLabels: [6, 4, 4, 3, 3, 3],
              states: { 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "4",
              result: "16",
              verdict: "match",
              verdictText: "16 > best 0 → update",
            },
            { kind: "vars", items: [{ name: "best", value: "16", state: "found" }] },
          ],
        },
        {
          title: "j = 3: 4 × 3 = 12 ≤ 16 → break",
          body:
            'Next partner "baz" has length 3: `12 ≤ 16` - even a disjoint mask could not beat the best. The inner loop breaks immediately, without any AND.',
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["abcdef", "abcw", "xtfn", "baz", "foo", "bar"],
              indexLabels: [6, 4, 4, 3, 3, 3],
              states: { 1: "active", 3: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "3",
              result: "12",
              verdict: "too-small",
              verdictText: "12 ≤ best 16 → break",
            },
          ],
        },
        {
          title: "i = 2: 4 × 4 = 16 ≤ 16 → break",
          body:
            'The next outer word "xtfn" has length 4: its best possible product is `16 ≤ 16`, a tie at most. The outer loop breaks and the search is over.',
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["abcdef", "abcw", "xtfn", "baz", "foo", "bar"],
              indexLabels: [6, 4, 4, 3, 3, 3],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "4",
              result: "16",
              verdict: "too-small",
              verdictText: "16 ≤ best 16 → break outer",
            },
          ],
        },
        {
          title: "Return best = 16",
          body:
            'Pruning skipped the whole tail of the list, yet the answer is unchanged: 16, from "abcw" and "xtfn".',
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "16", sub: "pruned search · O(n²) worst case" },
          ],
        },
      ],
    },
  ],
};
