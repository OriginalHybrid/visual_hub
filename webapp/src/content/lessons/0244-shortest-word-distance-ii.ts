import type { Lesson } from "../../lib/types";

export const shortestWordDistanceII: Lesson = {
  question: 244,
  statement:
    "Design a class `WordDistance` that is initialized with an array of strings `wordsDict` and supports `shortest(word1, word2)`: return the shortest distance between the two words. `shortest` may be called many times with different pairs, so work done once in the constructor can be reused by every query.",
  example: {
    input:
      'WordDistance(["practice", "makes", "perfect", "coding", "makes"]); shortest("coding", "practice")',
    output: "3",
    explanation: '"coding" is at index 3 and "practice" at index 0, so the distance is |3 - 0| = 3.',
  },
  tags: ["Array", "String", "Hash Table", "Design", "Two Pointers"],
  approaches: [
    {
      id: "rescan-per-query",
      name: "Rescan on every query",
      tagline: "Store the words and redo the #243 scan for each call - no memory between queries.",
      time: "init O(1) · query O(n)",
      space: "O(1) extra",
      pseudocode: [
        "__init__(words):",
        "    self.words = words",
        "shortest(word1, word2):",
        "    best = inf; index1 = index2 = None",
        "    for i, w in enumerate(self.words):",
        "        if w == word1: index1 = i",
        "        elif w == word2: index2 = i",
        "        if index1 is not None and index2 is not None:",
        "            best = min(best, |index1 - index2|)",
        "    return best",
      ],
      code: `class WordDistance:
    def __init__(self, words):
        self.words = words

    def shortest(self, word1, word2):
        best = float("inf")
        index1 = index2 = None
        for i, w in enumerate(self.words):
            if w == word1:
                index1 = i
            elif w == word2:
                index2 = i
            if index1 is not None and index2 is not None:
                best = min(best, abs(index1 - index2))
        return best`,
      steps: [
        {
          title: "Store the words, preprocess nothing",
          body:
            "The simplest design: the constructor keeps the array, and every `shortest` call redoes the #243 one-pass scan from index 0.\n\nWith `k` queries that is `k · n` work - acceptable for one call, wasteful when the same array is queried hundreds of times.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "self.words",
              values: ["practice", "makes", "perfect", "coding", "makes"],
            },
            {
              kind: "vars",
              items: [
                { name: "word1", value: "coding" },
                { name: "word2", value: "practice" },
                { name: "preprocessing", value: "none", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 'practice' → index2 = 0",
          body:
            'The scan remembers the last index of each word. At index 0 we meet `"practice" = word2`, so `index2 = 0`.\n\n`index1` is still `None`, so no distance can be computed yet.',
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "self.words",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index1", value: "–", state: "muted" },
                { name: "index2", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 'coding' → index1 = 3",
          body:
            'The only `"coding"` sits at index 3, so `index1 = 3`. Both remembered indices now exist.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "self.words",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index1", value: "3", state: "new" },
                { name: "index2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compute |3 − 0| = 3",
          body:
            "Both indices are set, so compute the gap: `|3 - 0| = 3`.\n\nAs always, the arithmetic comes before the update.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "self.words",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "compare", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "|3 − 0|", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "best = min(∞, 3) = 3",
          body:
            'Update `best` to 3. The rest of the scan finds nothing closer - `"makes"` is neither word.',
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best (before)", value: "∞", state: "muted" },
                { name: "best (after)", value: "3", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "self.words",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "found", 3: "found", 1: "muted", 2: "muted", 4: "muted" },
            },
          ],
        },
        {
          title: "Return 3 - then start over",
          body:
            "The query answers 3. But nothing was remembered: a second call with different words re-scans all five entries from scratch.\n\nThat is exactly the waste the design in the next approaches removes.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "self.words",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "found", 3: "found", 1: "out", 2: "out", 4: "out" },
            },
            { kind: "answer", label: "shortest", value: "3", sub: "O(n) per query" },
          ],
        },
      ],
    },
    {
      id: "preindex-all-pairs",
      name: "Pre-index + all pairs",
      tagline: "Index every word once, then compare every position of word1 with every position of word2.",
      time: "init O(n) · query O(a·b)",
      space: "O(n)",
      pseudocode: [
        "__init__(words):",
        "    pos = defaultdict(list)",
        "    for i, w in enumerate(words): pos[w].append(i)",
        "shortest(word1, word2):",
        "    best = inf",
        "    for i in pos[word1]:",
        "        for j in pos[word2]:",
        "            best = min(best, |i - j|)",
        "    return best",
      ],
      code: `from collections import defaultdict

class WordDistance:
    def __init__(self, words):
        self.pos = defaultdict(list)
        for i, w in enumerate(words):
            self.pos[w].append(i)

    def shortest(self, word1, word2):
        best = float("inf")
        for i in self.pos[word1]:
            for j in self.pos[word2]:
                best = min(best, abs(i - j))
        return best`,
      steps: [
        {
          title: "Index every word once",
          body:
            "The constructor pays for one scan and stores, for each distinct word, the sorted list of its indices: `pos[w]`.\n\npractice → [0], makes → [1, 4], perfect → [2], coding → [3].",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "self.pos",
              entries: [
                { key: "practice", value: "[0]" },
                { key: "makes", value: "[1, 4]" },
                { key: "perfect", value: "[2]" },
                { key: "coding", value: "[3]" },
              ],
            },
          ],
        },
        {
          title: "A query is two lookups",
          body:
            '`shortest("coding", "practice")` no longer scans the array: it reads `pos["coding"] = [3]` and `pos["practice"] = [0]` straight from the map.',
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "self.pos",
              entries: [
                { key: "practice", value: "[0]", state: "found" },
                { key: "makes", value: "[1, 4]", state: "muted" },
                { key: "perfect", value: "[2]", state: "muted" },
                { key: "coding", value: "[3]", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "word1", value: "coding" },
                { name: "word2", value: "practice" },
              ],
            },
          ],
        },
        {
          title: "i = 3 from the first list",
          body:
            "The outer loop walks the positions of `word1`; the inner loop pairs each of them with every position of `word2`.\n\nFirst position: `i = 3`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "pos[coding]",
              values: [3],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "pos[practice]",
              values: [0],
            },
          ],
        },
        {
          title: "j = 0 → compute |3 − 0| = 3",
          body:
            "The inner loop picks `j = 0`, so the pair is (3, 0) and the gap is `|3 - 0| = 3`.\n\n`best` is ∞, so this will become the new best.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "pos[coding]",
              values: [3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "pos[practice]",
              values: [0],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "0",
              result: "3",
              verdict: "match",
              verdictText: "3 < ∞ → new best",
            },
          ],
        },
        {
          title: "best = 3",
          body:
            "Store it: `best = 3`. The loops finish because each list has only one element here.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best (before)", value: "∞", state: "muted" },
                { name: "best (after)", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3 - but a·b compares",
          body:
            "The query answered 3 without touching the array. The cost, though, is `a · b` comparisons per query: if both words appear thousands of times, that product explodes.\n\nThe lists are sorted - the next approach stops wasting pairs.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "self.pos",
              entries: [
                { key: "coding", value: "[3]" },
                { key: "practice", value: "[0]" },
              ],
            },
            { kind: "answer", label: "shortest", value: "3", sub: "O(a·b) per query" },
          ],
        },
      ],
    },
    {
      id: "preindex-merge",
      name: "Pre-index + merge",
      tagline: "Two sorted index lists can be merged with two pointers - every step discards one index forever.",
      time: "init O(n) · query O(a + b)",
      space: "O(n)",
      pseudocode: [
        "__init__: pos[w].append(i) for every i",
        "shortest(word1, word2):",
        "    a, b = pos[word1], pos[word2]",
        "    i = j = 0; best = inf",
        "    while i < len(a) and j < len(b):",
        "        best = min(best, |a[i] - b[j]|)",
        "        if a[i] < b[j]: i += 1",
        "        else: j += 1",
        "    return best",
      ],
      code: `from collections import defaultdict

class WordDistance:
    def __init__(self, words):
        self.pos = defaultdict(list)
        for i, w in enumerate(words):
            self.pos[w].append(i)

    def shortest(self, word1, word2):
        a, b = self.pos[word1], self.pos[word2]
        i = j = 0
        best = float("inf")
        while i < len(a) and j < len(b):
            best = min(best, abs(a[i] - b[j]))
            if a[i] < b[j]:
                i += 1
            else:
                j += 1
        return best`,
      steps: [
        {
          title: "The constructor is the same index",
          body:
            "One pass in the constructor builds `pos`. Each list is already sorted because we scan left to right - that is what makes the merge possible.\n\npractice → [0], makes → [1, 4], perfect → [2], coding → [3].",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "self.pos",
              entries: [
                { key: "practice", value: "[0]" },
                { key: "makes", value: "[1, 4]" },
                { key: "perfect", value: "[2]" },
                { key: "coding", value: "[3]" },
              ],
            },
          ],
        },
        {
          title: "Query: a = [3], b = [0]",
          body:
            "Two lookups give the sorted index lists. Set `i = j = 0` and `best = ∞` - the merge compares only the current front of each list.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "a = pos[coding]",
              values: [3],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "b = pos[practice]",
              values: [0],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Compute the gap: |3 − 0| = 3",
          body:
            "As always, compute before deciding: the candidate distance is `|3 - 0| = 3`, and `best` is still ∞.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "a = pos[coding]",
              values: [3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "b = pos[practice]",
              values: [0],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3", verdict: "match", verdictText: "3 < ∞ → new best" },
          ],
        },
        {
          title: "best = 3",
          body:
            "Keep the smaller value: `best = 3`. Later pairs must be strictly closer than 3 to change anything.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best (before)", value: "∞", state: "muted" },
                { name: "best (after)", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "0 < 3 → advance j",
          body:
            "The merge decision: `b[j] = 0` is smaller than `a[i] = 3`, so advance `j`.\n\nEvery later element of `a` is at least 3, so pairing it with 0 can only give a gap of 3 or more - index 0 has already met its best possible partner and can be discarded.",
          pseudoLine: 8,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Same merge, second query",
            text: 'shortest("makes", "coding") uses a = [1, 4], b = [3]: |1−3| = 2 → advance i; |4−3| = 1 → advance j; best = 1.',
          },
          visual: [
            {
              kind: "array",
              label: "a = pos[coding]",
              values: [3],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "b = pos[practice]",
              values: [0],
              states: { 0: "out" },
              pointers: [{ name: "j", index: 0, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "0 → 1", state: "active" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "b is exhausted → stop",
          body:
            "The `while` loop needs a current element in both lists. `j = 1` equals `len(b) = 1`, so it exits.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "b = pos[practice]",
              values: [0],
              states: { 0: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "1 (end)", state: "muted" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The answer is 3. Each merge step advances one pointer by one, so a query costs at most a + b moves - far better than a·b pairs when both words are common.\n\n(When one word is rare and the other very common, binary-searching the rare positions inside the long list is an alternative; the merge wins when both lists are long.)",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "self.pos",
              entries: [
                { key: "coding", value: "[3]" },
                { key: "practice", value: "[0]" },
              ],
            },
            { kind: "answer", label: "shortest", value: "3", sub: "O(a + b) per query" },
          ],
        },
      ],
    },
  ],
};
