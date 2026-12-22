import type { Lesson } from "../../lib/types";

export const sentenceSimilarity: Lesson = {
  question: 734,
  statement:
    "Two sentences are arrays of words. They are similar when they have the same length and, at every position, the two words are equal or one of the pairs in `similarPairs` lists them as similar. The pair relation is symmetric (if a ~ b then b ~ a) but not transitive.",
  example: {
    input:
      'sentence1 = ["great","acting","skills"], sentence2 = ["fine","drama","talent"], similarPairs = [["great","fine"],["drama","acting"],["skills","talent"]]',
    output: "true",
    explanation:
      "Every position is covered: great ~ fine, acting ~ drama (the pair is stored in reverse), skills ~ talent.",
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "scan-every-pair",
      name: "Scan the pair list",
      tagline: "For each position, walk similarPairs and check both orientations. No preprocessing at all.",
      time: "O(n · p)",
      space: "O(1) extra",
      pseudocode: [
        "if len(sentence1) != len(sentence2): return False",
        "for i in range(len(sentence1)):",
        "    a, b = sentence1[i], sentence2[i]",
        "    if a == b: continue",
        "    found = false",
        "    for (x, y) in similarPairs:",
        "        if (x, y) == (a, b) or (x, y) == (b, a): found = true",
        "    if not found: return False",
        "return True",
      ],
      code: `def are_sentences_similar(s1, s2, pairs):
    if len(s1) != len(s2):
        return False
    for i in range(len(s1)):
        a, b = s1[i], s2[i]
        if a == b:
            continue
        found = any((x, y) == (a, b) or (x, y) == (b, a) for x, y in pairs)
        if not found:
            return False
    return True`,
      steps: [
        {
          title: "Lengths must match",
          body:
            "A sentence is just an array of words, and positions are compared one to one. If the arrays have different lengths, no alignment could ever work, so return False immediately.\n\nHere both have 3 words - continue.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "sentence1", values: ["great", "acting", "skills"] },
            { kind: "array", label: "sentence2", values: ["fine", "drama", "talent"] },
            {
              kind: "vars",
              items: [
                { name: "len(sentence1)", value: "3" },
                { name: "len(sentence2)", value: "3" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 0: great vs fine",
          body:
            "Compare the words at position 0: `a = great`, `b = fine`. They are different, so the `continue` shortcut is not taken - the pair list has to be searched for these two words, in either order.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "great" },
                { name: "b", value: "fine" },
                { name: "a == b?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Scan pairs: (great, fine) found",
          body:
            "Walk `similarPairs` looking for `(great, fine)` or `(fine, great)`. The very first pair is exactly `[\"great\", \"fine\"]`, so position 0 is similar and the scan stops.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "similarPairs",
              entries: [
                { key: "(great, fine)", value: "matches (great, fine)", state: "found" },
                { key: "(drama, acting)", value: "not checked yet" },
                { key: "(skills, talent)", value: "not checked yet" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "(great, fine) or (fine, great)" },
                { name: "found", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: acting vs drama",
          body:
            "Position 1 compares `acting` with `drama` - different again. This time the search needs `(acting, drama)` or `(drama, acting)`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "acting" },
                { name: "b", value: "drama" },
                { name: "need", value: "(acting, drama) or (drama, acting)" },
              ],
            },
          ],
        },
        {
          title: "Pair (drama, acting) matches reversed",
          body:
            "The first pair does not contain these words. The second pair is `[\"drama\", \"acting\"]` - the same two words, stored in the opposite order. Since similarity is symmetric, that counts: position 1 is similar.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "similarPairs",
              entries: [
                { key: "(great, fine)", value: "no", state: "muted" },
                { key: "(drama, acting)", value: "matches (acting, drama) reversed", state: "found" },
                { key: "(skills, talent)", value: "not checked yet" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "(acting, drama) or (drama, acting)" },
                { name: "found", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: skills vs talent",
          body:
            "Last position: `skills` against `talent`. Different words, so once more the pairs must be searched - for `(skills, talent)` or `(talent, skills)`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "muted", 1: "muted", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "skills" },
                { name: "b", value: "talent" },
                { name: "a == b?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Pair (skills, talent) matches",
          body:
            "The third pair is exactly `[\"skills\", \"talent\"]`. Every position has now been covered, so the loop never triggers `return False`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "similarPairs",
              entries: [
                { key: "(great, fine)", value: "used at i = 0", state: "muted" },
                { key: "(drama, acting)", value: "used at i = 1", state: "muted" },
                { key: "(skills, talent)", value: "matches (skills, talent)", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "(skills, talent) or (talent, skills)" },
                { name: "found", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The loop finishes without returning False, so the sentences are similar: `true`.\n\nThe cost: for each of n positions we may scan all p pairs - O(n · p) time and no extra memory.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "sentence1", values: ["great", "acting", "skills"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "sentence2", values: ["fine", "drama", "talent"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "True", sub: "3 positions · each covered by a pair" },
          ],
        },
      ],
    },
    {
      id: "adjacency-map",
      name: "Adjacency map",
      tagline: "Preprocess the pairs into word → set of similar words, stored both ways. Then each position is one lookup.",
      time: "O(n + p)",
      space: "O(p)",
      pseudocode: [
        "if len(sentence1) != len(sentence2): return False",
        "similar = {}",
        "for (a, b) in similarPairs:",
        "    similar[a].add(b); similar[b].add(a)",
        "for i in range(len(sentence1)):",
        "    if sentence1[i] != sentence2[i] and sentence2[i] not in similar.get(sentence1[i], set()): return False",
        "return True",
      ],
      code: `def are_sentences_similar(s1, s2, pairs):
    if len(s1) != len(s2):
        return False
    similar = {}
    for a, b in pairs:
        similar.setdefault(a, set()).add(b)
        similar.setdefault(b, set()).add(a)
    for w1, w2 in zip(s1, s2):
        if w1 != w2 and w2 not in similar.get(w1, set()):
            return False
    return True`,
      steps: [
        {
          title: "Lengths must match",
          body:
            "Same guard as before: different lengths can never align, so check that first. Both sentences have 3 words.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "sentence1", values: ["great", "acting", "skills"] },
            { kind: "array", label: "sentence2", values: ["fine", "drama", "talent"] },
            {
              kind: "vars",
              items: [
                { name: "len(sentence1)", value: "3" },
                { name: "len(sentence2)", value: "3" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Store the first pair both ways",
          body:
            "Instead of scanning the list at every position, preprocess it into a dictionary: word → set of similar words. The pair `(great, fine)` adds `fine` under `great` **and** `great` under `fine`.\n\nStoring both directions once means a lookup never has to try the reverse order.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "similar",
              entries: [
                { key: "great", value: "{fine}", state: "new" },
                { key: "fine", value: "{great}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add drama ↔ acting",
          body:
            "The second pair is added the same way: `drama → {acting}` and `acting → {drama}`. The map now has four keys.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "similar",
              entries: [
                { key: "great", value: "{fine}" },
                { key: "fine", value: "{great}" },
                { key: "drama", value: "{acting}", state: "new" },
                { key: "acting", value: "{drama}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add skills ↔ talent - map ready",
          body:
            "The third pair completes the map: `skills → {talent}` and `talent → {skills}`. Six keys, two per pair, built in O(p) total.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "similar",
              entries: [
                { key: "great", value: "{fine}" },
                { key: "fine", value: "{great}" },
                { key: "drama", value: "{acting}" },
                { key: "acting", value: "{drama}" },
                { key: "skills", value: "{talent}", state: "new" },
                { key: "talent", value: "{skills}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0: fine ∈ similar[great]",
          body:
            "Now compare position 0: `great` vs `fine`, not equal. Look up `similar[\"great\"] = {fine}` - and `fine` is in that set. Similar.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "similar",
              entries: [{ key: "great", value: "{fine}", state: "found" }],
            },
          ],
        },
        {
          title: "i = 1: drama ∈ similar[acting]",
          body:
            "Position 1: `acting` vs `drama`, not equal. Look up `similar[\"acting\"] = {drama}` - present. This works without reversing anything because `drama → acting` was stored in both directions while building.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "similar",
              entries: [{ key: "acting", value: "{drama}", state: "found" }],
            },
          ],
        },
        {
          title: "i = 2: talent ∈ similar[skills]",
          body:
            "Position 2: `skills` vs `talent`. `similar[\"skills\"] = {talent}` contains it - similar. No position failed.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "muted", 1: "muted", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "similar",
              entries: [{ key: "skills", value: "{talent}", state: "found" }],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The zip loop ends and no early `return False` happened, so the answer is `true`.\n\nBuilding the map costs O(p), the comparisons cost O(n) - linear instead of the brute force's O(n · p).",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "sentence1", values: ["great", "acting", "skills"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "sentence2", values: ["fine", "drama", "talent"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "True", sub: "O(n + p) time · O(p) space" },
          ],
        },
      ],
    },
    {
      id: "pair-set",
      name: "Set of pairs",
      tagline: "Keep the pairs as given in one set, then test (a, b) and (b, a) in a single membership check.",
      time: "O(n + p)",
      space: "O(p)",
      pseudocode: [
        "if len(sentence1) != len(sentence2): return False",
        "lookup = set of (x, y) for (x, y) in similarPairs",
        "for i in range(len(sentence1)):",
        "    a, b = sentence1[i], sentence2[i]",
        "    if a == b: continue",
        "    if (a, b) in lookup or (b, a) in lookup: continue",
        "    return False",
        "return True",
      ],
      code: `def are_sentences_similar(s1, s2, pairs):
    if len(s1) != len(s2):
        return False
    lookup = set(map(tuple, pairs))
    for w1, w2 in zip(s1, s2):
        if w1 == w2:
            continue
        if (w1, w2) in lookup or (w2, w1) in lookup:
            continue
        return False
    return True`,
      steps: [
        {
          title: "Lengths must match",
          body:
            "The same length guard comes first: 3 vs 3 here, so keep going.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "sentence1", values: ["great", "acting", "skills"] },
            { kind: "array", label: "sentence2", values: ["fine", "drama", "talent"] },
            {
              kind: "vars",
              items: [
                { name: "len(sentence1)", value: "3" },
                { name: "len(sentence2)", value: "3" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Build one set of ordered pairs",
          body:
            "`set(map(tuple, pairs))` turns each `[x, y]` list into a hashable tuple and collects them in a set. Membership is now O(1) on average.\n\nNote the order is kept exactly as given - `(drama, acting)` is stored, not `(acting, drama)`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "lookup (a set)",
              entries: [
                { key: "(great, fine)", value: "stored", state: "new" },
                { key: "(drama, acting)", value: "stored", state: "new" },
                { key: "(skills, talent)", value: "stored", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0: (great, fine) is in the set",
          body:
            "Position 0: `great` vs `fine`, not equal. Test `(\"great\", \"fine\") in lookup` - it is there, so continue to the next position. The reverse check is never needed here.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [{ key: "(great, fine)", value: "hit", state: "found" }],
            },
          ],
        },
        {
          title: "i = 1: try (acting, drama), then reversed",
          body:
            "Position 1: `acting` vs `drama`. The direct tuple `(\"acting\", \"drama\")` is **not** in the set, so Python evaluates the second half of the `or`: `(\"drama\", \"acting\")` - and that one is stored. Similar.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "lookup checks",
              entries: [
                { key: "(acting, drama)", value: "miss", state: "muted" },
                { key: "(drama, acting)", value: "hit", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: (skills, talent) is in the set",
          body:
            "Position 2: `skills` vs `talent`. The direct tuple `(\"skills\", \"talent\")` is stored, so once again the check passes on the first try.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "muted", 1: "muted", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [{ key: "(skills, talent)", value: "hit", state: "found" }],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Every position passed, so the answer is `true`. If any position had missed both orders, line 10 would have returned False instead.\n\nOne set of p tuples, n constant-time checks: O(n + p) time, O(p) space - the same bounds as the adjacency map but with half the stored entries.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "sentence1", values: ["great", "acting", "skills"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "sentence2", values: ["fine", "drama", "talent"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "True", sub: "O(n + p) time · O(p) space" },
          ],
        },
      ],
    },
  ],
};
