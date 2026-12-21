import type { Lesson } from "../../lib/types";

export const uniqueWordAbbreviation: Lesson = {
  question: 288,
  statement:
    "Design a class `ValidWordAbbr` built from a `dictionary` of distinct words. `isUnique(word)` returns true only if no **other** dictionary word shares the abbreviation of `word`. A word's abbreviation is its first letter, the count of the letters in between, and its last letter - `deer` becomes `d2r` - while words of length 2 or less abbreviate to themselves.",
  example: {
    input: 'dictionary = ["deer", "door", "cake", "card"], queries = ["dear", "cart", "cane", "make"]',
    output: "false, true, false, true",
    explanation:
      "dear → d2r collides with deer and door; cane → c2e collides with cake. cart → c2t and make → m2e collide with nothing.",
  },
  tags: ["Hash Table", "String", "Design"],
  approaches: [
    {
      id: "scan-and-recompute",
      name: "Scan and recompute",
      tagline: "Keep the plain dictionary and, for each query, abbreviate every word again until a collision shows up.",
      time: "O(n·L) per query",
      space: "O(1) extra",
      pseudocode: [
        "abbreviate(w):",
        "    if len(w) <= 2: return w",
        "    return w[0] + str(len(w) - 2) + w[-1]",
        "is_unique(dictionary, word):",
        "    abbr = abbreviate(word)",
        "    for other in dictionary:",
        "        if other != word and abbreviate(other) == abbr:",
        "            return False",
        "    return True",
      ],
      code: `def abbreviate(w):
    if len(w) <= 2:
        return w
    return w[0] + str(len(w) - 2) + w[-1]

def is_unique(dictionary, word):
    abbr = abbreviate(word)
    for other in dictionary:
        if other != word and abbreviate(other) == abbr:
            return False
    return True`,
      steps: [
        {
          title: "The abbreviation rule",
          body:
            "A word of length `L` keeps its first and last letters and replaces everything between them with the count `L - 2`. For `deer`, `L = 4`, so `4 - 2 = 2` letters are hidden: `d` + `2` + `r` = `d2r`.\n\nWords of length 2 or less have nothing in between - they are their own abbreviation.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word = deer",
              chars: true,
              values: ["d", "e", "e", "r"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "active" },
              caption: "first and last are kept; the middle becomes a count",
            },
            { kind: "calc", label: "middle letters", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "word[0]", value: "'d'" },
                { name: "word[-1]", value: "'r'" },
                { name: "abbr", value: "'d' + '2' + 'r' = 'd2r'", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Abbreviate the query: dear",
          body:
            "`isUnique` abbreviates the query exactly the same way. `dear` is length 4 too, so again two middle letters collapse: `d2r`.\n\nThe scan that follows compares abbreviations, not whole words.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "query = dear",
              chars: true,
              values: ["d", "e", "a", "r"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "active" },
            },
            { kind: "array", label: "dictionary", values: ["deer", "door", "cake", "card"] },
            { kind: "calc", label: "middle letters", left: "4", op: "−", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "abbr", value: "'d2r'" }] },
          ],
        },
        {
          title: "Compare with deer: d2r vs d2r",
          body:
            "First dictionary word: `deer`. Its abbreviation is `d + 2 + r = d2r` - the same as the query's.\n\nThe words are different, but the condition cares about the abbreviation, so this is already a collision.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dictionary",
              values: ["deer", "door", "cake", "card"],
              states: { 0: "compare" },
              pointers: [{ name: "other", index: 0 }],
            },
            {
              kind: "calc",
              label: "abbreviations",
              left: "d2r (dear)",
              op: "==",
              right: "d2r (deer)",
              result: "True",
              verdict: "match",
              verdictText: "same abbreviation, different word",
            },
            {
              kind: "vars",
              items: [{ name: "other != word", value: "'deer' != 'dear' → True", state: "found" }],
            },
          ],
        },
        {
          title: "Collision → return False",
          body:
            "`other != word` is true and the abbreviations are equal, so the `if` fires and `isUnique` returns `False` immediately. `door` abbreviates to `d2r` as well, but the loop never reaches it.\n\nA word does not need to be in the dictionary to be non-unique - sharing an abbreviation is enough.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dictionary",
              values: ["deer", "door", "cake", "card"],
              states: { 0: "found", 1: "muted", 2: "out", 3: "out" },
              caption: "door would collide too - the scan stops at the first hit",
            },
            { kind: "answer", label: "isUnique('dear')", value: "False", sub: "d2r is shared with deer (and door)" },
          ],
        },
        {
          title: "Query cart: c2t",
          body:
            "Next query: `cart` → `c` + `2` + `t` = `c2t`. This time every word is scanned - `d2r`, `d2r`, `c2e`, `c2d` - and none matches.\n\nThe closest miss is `cake` → `c2e`: same first letter and same length, but the last letter differs, so the abbreviations differ.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "query = cart",
              chars: true,
              values: ["c", "a", "r", "t"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "active" },
            },
            {
              kind: "array",
              label: "dictionary check",
              values: ["deer", "door", "cake", "card"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
              indexLabels: ["d2r", "d2r", "c2e", "c2d"],
              caption: "the small label under each word is its abbreviation",
            },
            {
              kind: "calc",
              label: "closest miss",
              left: "c2t (cart)",
              op: "!=",
              right: "c2e (cake)",
              result: "True",
              verdictText: "same first letter and length - last letter differs",
            },
          ],
        },
        {
          title: "No collision → return True",
          body:
            "The loop ends without returning, so the final `return True` runs. `cart` is unique because no dictionary word abbreviates to `c2t`.\n\nCorrect - but every query re-abbreviates the whole dictionary.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dictionary",
              values: ["deer", "door", "cake", "card"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
              indexLabels: ["d2r", "d2r", "c2e", "c2d"],
            },
            { kind: "answer", label: "isUnique('cart')", value: "True", sub: "no dictionary word abbreviates to c2t" },
          ],
        },
      ],
    },
    {
      id: "precompute-and-scan",
      name: "Precompute, then scan",
      tagline: "Abbreviate the dictionary once in the constructor, then each query only compares cached strings.",
      time: "build O(n·L) · query O(n)",
      space: "O(n·L)",
      pseudocode: [
        "build: words = dictionary",
        "build: abbrs = [abbreviate(w) for w in words]",
        "is_unique(word):",
        "    abbr = abbreviate(word)",
        "    for other, other_abbr in zip(words, abbrs):",
        "        if other != word and other_abbr == abbr:",
        "            return False",
        "    return True",
      ],
      code: `def abbreviate(w):
    return w if len(w) <= 2 else w[0] + str(len(w) - 2) + w[-1]

class ValidWordAbbr:
    def __init__(self, dictionary):
        self.words = dictionary
        self.abbrs = [abbreviate(w) for w in dictionary]

    def isUnique(self, word):
        abbr = abbreviate(word)
        for other, other_abbr in zip(self.words, self.abbrs):
            if other != word and other_abbr == abbr:
                return False
        return True`,
      steps: [
        {
          title: "Abbreviate every word once",
          body:
            "The previous version recomputed `deer → d2r` on every query. The constructor pays that cost once: it stores the words and a parallel list of their abbreviations.\n\n`deer → d2r`, `door → d2r`, `cake → c2e`, `card → c2d` - index `k` of `abbrs` always describes index `k` of `words`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "array", label: "words", values: ["deer", "door", "cake", "card"] },
            {
              kind: "array",
              label: "abbrs",
              values: ["d2r", "d2r", "c2e", "c2d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "computed once, in the constructor",
            },
          ],
        },
        {
          title: "Query dear → d2r",
          body:
            "Each `isUnique` call still abbreviates the query - `dear` is length 4, `4 - 2 = 2`, so `d2r` - but the dictionary side is already done.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "query = dear",
              chars: true,
              values: ["d", "e", "a", "r"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "active" },
            },
            { kind: "calc", label: "middle letters", left: "4", op: "−", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "abbr", value: "'d2r'" }] },
          ],
        },
        {
          title: "Compare index 0: d2r == d2r",
          body:
            "`zip` pairs each word with its stored abbreviation. At index 0 that pair is `deer` / `d2r`. The abbreviations are equal and the words differ - the same collision as before, found without recomputing anything.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["deer", "door", "cake", "card"],
              states: { 0: "compare" },
              pointers: [{ name: "other", index: 0 }],
            },
            {
              kind: "array",
              label: "abbrs",
              values: ["d2r", "d2r", "c2e", "c2d"],
              states: { 0: "compare" },
              pointers: [{ name: "other_abbr", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "d2r",
              op: "==",
              right: "d2r",
              result: "True",
              verdict: "match",
              verdictText: "collision again",
            },
          ],
        },
        {
          title: "Return False",
          body: "The `if` fires, so `isUnique('dear')` is `False` - exactly the same answer as the brute-force scan.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["deer", "door", "cake", "card"],
              states: { 0: "found", 1: "out", 2: "out", 3: "out" },
            },
            { kind: "answer", label: "isUnique('dear')", value: "False", sub: "one matching abbreviation is enough" },
          ],
        },
        {
          title: "Query cart → c2t: scan all pairs",
          body:
            "For `cart`, no pair matches: `c2t` differs from `d2r`, `d2r`, `c2e` and `c2d`. The comparisons are identical to the brute-force version - only the abbreviation work was saved.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["deer", "door", "cake", "card"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
              indexLabels: ["d2r", "d2r", "c2e", "c2d"],
            },
            {
              kind: "calc",
              left: "c2t",
              op: "∉",
              right: "{d2r, d2r, c2e, c2d}",
              result: "True",
              verdict: "match",
              verdictText: "no cached abbreviation matches",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "All pairs were checked and none collided, so the final `return True` gives `isUnique('cart') = True`.\n\nCaching helped, but each query still walks the whole list.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["deer", "door", "cake", "card"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
              indexLabels: ["d2r", "d2r", "c2e", "c2d"],
            },
            { kind: "answer", label: "isUnique('cart')", value: "True", sub: "O(n) comparisons per query" },
          ],
        },
      ],
    },
    {
      id: "abbreviation-groups",
      name: "Abbreviation groups",
      tagline: "One hash map from abbreviation to the set of words behind it - each query becomes a lookup plus a subset test.",
      time: "build O(n·L) · query O(1) average",
      space: "O(n·L)",
      pseudocode: [
        "build: groups = {}                # abbr -> set of words",
        "for word in dictionary:",
        "    groups[abbr(word)].add(word)",
        "is_unique(word):",
        "    abbr = abbreviate(word)",
        "    group = groups.get(abbr, set())",
        "    return group <= {word}         # subset: nothing but word itself",
      ],
      code: `def abbreviate(w):
    return w if len(w) <= 2 else w[0] + str(len(w) - 2) + w[-1]

class ValidWordAbbr:
    def __init__(self, dictionary):
        self.groups = {}
        for word in dictionary:
            self.groups.setdefault(abbreviate(word), set()).add(word)

    def isUnique(self, word):
        abbr = abbreviate(word)
        group = self.groups.get(abbr, set())
        return group <= {word}`,
      steps: [
        {
          title: "Build: deer → d2r",
          body:
            "Instead of a list of pairs, group the words by abbreviation in a dictionary of sets. `deer` abbreviates to `d2r`, so the set under `d2r` starts as `{deer}`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dictionary",
              values: ["deer", "door", "cake", "card"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "groups", entries: [{ key: "d2r", value: "{deer}", state: "new" }] },
          ],
        },
        {
          title: "Build: door joins d2r",
          body:
            "`door` also abbreviates to `d2r`, so it is added to the same set: `{deer, door}`. That set is the whole collision problem for `d2r`, captured once at build time.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dictionary",
              values: ["deer", "door", "cake", "card"],
              states: { 0: "muted", 1: "active" },
            },
            { kind: "hash", label: "groups", entries: [{ key: "d2r", value: "{deer, door}", state: "active" }] },
          ],
        },
        {
          title: "Build: cake and card",
          body:
            "The remaining words get their own singleton sets: `cake → c2e`, `card → c2d`.\n\nFinal map: `d2r → {deer, door}`, `c2e → {cake}`, `c2d → {card}`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "d2r", value: "{deer, door}" },
                { key: "c2e", value: "{cake}", state: "new" },
                { key: "c2d", value: "{card}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Query dear: look up d2r",
          body:
            "`dear` abbreviates to `d2r`. Look it up with `groups.get(abbr, set())` - the default empty set covers abbreviations that never appeared.\n\nHere the group is `{deer, door}`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "query = dear",
              chars: true,
              values: ["d", "e", "a", "r"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "active" },
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "d2r", value: "{deer, door}", state: "found" },
                { key: "c2e", value: "{cake}" },
                { key: "c2d", value: "{card}" },
              ],
            },
            { kind: "vars", items: [{ name: "abbr", value: "'d2r'" }, { name: "group", value: "{deer, door}" }] },
          ],
        },
        {
          title: "Is {deer, door} ⊆ {dear}? No",
          body:
            "The subset test `group <= {word}` asks: does the group contain anything besides `word` itself? `{deer, door}` has two members that are not `dear`, so it is not a subset → `False`.\n\nNote the subtlety: if the dictionary contained only `dear` itself, the group `{dear}` would be a subset and the answer would be `True`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "{deer, door}",
              op: "≤",
              right: "{dear}",
              result: "False",
              verdictText: "extra members → not unique",
            },
            { kind: "vars", items: [{ name: "isUnique('dear')", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Query cart: c2t is missing",
          body:
            "There is no `c2t` entry, so `groups.get` returns the empty set `∅`. The empty set is a subset of everything - including `{cart}` - so `isUnique('cart') = True`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "groups", entries: [], emptyHint: "no entry for c2t → group = ∅" },
            {
              kind: "calc",
              left: "∅",
              op: "≤",
              right: "{cart}",
              result: "True",
              verdict: "match",
              verdictText: "vacuously a subset",
            },
          ],
        },
        {
          title: "Query cane: c2e → {cake}",
          body:
            "`cane` abbreviates to `c2e`, which maps to `{cake}`. `{cake} ≤ {cane}` is false - one collision, one `False`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "d2r", value: "{deer, door}" },
                { key: "c2e", value: "{cake}", state: "found" },
                { key: "c2d", value: "{card}" },
              ],
            },
            { kind: "calc", left: "{cake}", op: "≤", right: "{cane}", result: "False", verdictText: "collision with cake" },
          ],
        },
        {
          title: "Query make: m2e → True",
          body:
            "`make` abbreviates to `m2e`, absent from the map → `∅ ≤ {make}` is true.\n\nEvery query is one lookup plus one subset test: O(1) average, no scanning.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "d2r", value: "{deer, door}" },
                { key: "c2e", value: "{cake}" },
                { key: "c2d", value: "{card}" },
              ],
            },
            {
              kind: "answer",
              label: "isUnique for dear, cart, cane, make",
              value: "False · True · False · True",
              sub: "O(1) average per query",
            },
          ],
        },
      ],
    },
  ],
};
