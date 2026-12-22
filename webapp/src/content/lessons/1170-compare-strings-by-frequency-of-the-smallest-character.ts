import type { Lesson } from "../../lib/types";

export const compareStringsByFrequency: Lesson = {
  question: 1170,
  statement:
    "Let `f(s)` be the number of times the smallest character of `s` appears in `s`. For every query string, count how many words have a strictly larger `f` value, and return those counts.",
  example: {
    input: 'queries = ["bbb","cc"], words = ["a","aa","aaa","aaaa"]',
    output: "[1, 2]",
    explanation:
      'f("bbb") = 3, and only "aaaa" has a larger f (4). f("cc") = 2, and both "aaa" (3) and "aaaa" (4) are larger.',
  },
  tags: ["Array", "Hash Table", "String", "Sorting", "Binary Search"],
  approaches: [
    {
      id: "brute-force-pairs",
      name: "Brute force pairs",
      tagline: "For every query-word pair, recompute both frequencies and compare them.",
      time: "O(m · n · L)",
      space: "O(1)",
      pseudocode: [
        "f(s) = s.count(min(s))",
        "result = []",
        "for q in queries:",
        "    fq = f(q)",
        "    count = 0",
        "    for w in words:",
        "        fw = f(w)",
        "        if fw > fq: count += 1",
        "    result.append(count)",
        "return result",
      ],
      code: `def num_smaller_by_frequency(queries, words):
    def f(s):
        smallest = min(s)
        return s.count(smallest)

    result = []
    for q in queries:
        fq = f(q)
        count = 0
        for w in words:
            fw = f(w)
            if fw > fq:
                count += 1
        result.append(count)
    return result`,
      steps: [
        {
          title: "What f(s) means",
          body:
            "`f` finds the smallest character and counts it: for 'bbb', `min` is 'b' and it occurs 3 times, so f = 3.\n\nThis tiny helper runs for every query-word pair - that is the cost of the brute force.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "b", "b"] },
            { kind: "hash", label: "counts", entries: [{ key: "b", value: "3", state: "new" }] },
            { kind: "vars", items: [{ name: "smallest", value: "b" }, { name: "f", value: "3" }] },
          ],
        },
        {
          title: "q = bbb: fq = 3",
          body:
            "Compute the query's frequency once: `fq = f('bbb') = 3`. The counter for this query starts at 0.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["bbb", "cc"],
              states: { 0: "active" },
              pointers: [{ name: "q", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "fq", value: "3" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "w = a: fw = 1",
          body:
            "For the first word, 'a' has smallest character 'a' occurring once: `fw = 1`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "aa", "aaa", "aaaa"],
              states: { 0: "active" },
              pointers: [{ name: "w", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "1", state: "new" }] },
          ],
        },
        {
          title: "1 > 3? No",
          body:
            "Compare the two frequencies: `1 > 3` is False, so this word does not add to the count.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "not larger → count stays 0",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "w = aa: 2 > 3? No",
          body:
            "Compute first: smallest 'a', count 2, so `fw = 2`. Then compare: `2 > 3` is False.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "2", state: "new" }] },
            { kind: "calc", left: "2", op: ">", right: "3", result: "False", verdict: "too-small" },
          ],
        },
        {
          title: "w = aaa: 3 > 3? No",
          body:
            "`fw = 3` (three a's). Compare `3 > 3`: False - the comparison is strict, equal does not count.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "3", state: "new" }] },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "strict: equal is not greater",
            },
          ],
        },
        {
          title: "w = aaaa: 4 > 3? Yes",
          body:
            "`fw = 4`. Now `4 > 3` is True, so the counter increments: `count = 0 + 1 = 1`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "4", state: "found" }] },
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "larger → count += 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Finish query bbb: result = [1]",
          body: "The word loop is done, so append the count. `result = [1]`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["bbb", "cc"],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[1]", state: "found" }] },
          ],
        },
        {
          title: "q = cc: fq = 2",
          body:
            "Next query: smallest 'c', occurring twice → `fq = 2` - and `count` resets to 0.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["bbb", "cc"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "q", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "fq", value: "2" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "All four words compared",
          body:
            "Compute each word's frequency, then compare it with 2: a → `1 > 2` False, aa → `2 > 2` False, aaa → `3 > 2` True, aaaa → `4 > 2` True.\n\nTwo words are strictly larger, so `count = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "aa", "aaa", "aaaa"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "a · 1 > 2", value: "False" },
                { name: "aa · 2 > 2", value: "False" },
                { name: "aaa · 3 > 2", value: "True", state: "found" },
                { name: "aaaa · 4 > 2", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "Both queries are done: one count per query, in the original order. Every pair was checked, so every frequency was recomputed many times.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "[1, 2]", sub: "brute force · f recomputed for every pair" }],
        },
      ],
    },
    {
      id: "sort-and-bisect",
      name: "Sort + binary search",
      tagline: "Compute each word's frequency once, sort them, then binary-search the boundary for every query.",
      time: "O((m + n) log n)",
      space: "O(n)",
      pseudocode: [
        "f(s) = s.count(min(s))",
        "word_freq = sorted(f(w) for w in words)",
        "result = []",
        "for q in queries:",
        "    fq = f(q)",
        "    pos = bisect_right(word_freq, fq)",
        "    result.append(len(word_freq) - pos)",
        "return result",
      ],
      code: `import bisect

def f(s):
    return s.count(min(s))

def num_smaller_by_frequency(queries, words):
    word_freq = sorted(f(w) for w in words)
    result = []
    for q in queries:
        fq = f(q)
        pos = bisect.bisect_right(word_freq, fq)
        result.append(len(word_freq) - pos)
    return result`,
      steps: [
        {
          title: "f(s): smallest character, counted",
          body:
            "Same helper as before: `f('aaaa') = 4` because 'a' is smallest and appears four times.\n\nThe difference is what we do with the values.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "a", "a"] },
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Frequencies of all words, sorted",
          body:
            "Compute f once per word - 1, 2, 3, 4 - and sort them: `[1, 2, 3, 4]`. This sorted list is the only structure the queries will search.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "aa", "aaa", "aaaa"],
              indexLabels: ["f = 1", "f = 2", "f = 3", "f = 4"],
            },
            {
              kind: "array",
              label: "word_freq",
              values: [1, 2, 3, 4],
              indexLabels: [0, 1, 2, 3],
              caption: "sorted - the index is the rank, not the word",
            },
          ],
        },
        {
          title: "q = bbb: fq = 3",
          body:
            "Compute the query frequency first: `f('bbb') = 3`. Nothing is decided until this number is known.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["bbb", "cc"],
              states: { 0: "active" },
              pointers: [{ name: "q", index: 0 }],
            },
            {
              kind: "array",
              label: "word_freq",
              values: [1, 2, 3, 4],
            },
            { kind: "vars", items: [{ name: "fq", value: "3" }] },
          ],
        },
        {
          title: "bisect_right for 3",
          body:
            "`bisect_right` finds the first position whose value is strictly greater than 3. Probe index 2 (the middle): 3 ≤ 3 → go right. Probe index 3: 4 > 3 → stop.\n\n`pos = 3`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "word_freq",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "active" },
              pointers: [{ name: "pos", index: 3, tone: "mint" }],
              caption: "first value > 3 sits at index 3",
            },
            {
              kind: "vars",
              items: [
                { name: "probe index 2", value: "3 ≤ 3 → right" },
                { name: "probe index 3", value: "4 > 3 → stop", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Count = 4 − 3 = 1",
          body:
            "Everything from `pos` onward is strictly greater than fq, so the count is simply `len - pos`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "word_freq",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found" },
              window: { from: 3, to: 3 },
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "3",
              result: "1",
              verdict: "match",
              verdictText: "one word is larger",
            },
          ],
        },
        {
          title: "q = cc: fq = 2",
          body: "`f('cc') = 2` - smallest 'c', twice.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["bbb", "cc"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "q", index: 1 }],
            },
            { kind: "vars", items: [{ name: "fq", value: "2" }] },
          ],
        },
        {
          title: "bisect_right for 2",
          body:
            "Probe index 2 (the middle): 3 > 2 → go left. Probe index 1: 2 ≤ 2 → go right. `pos = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "word_freq",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "visited", 2: "active" },
              pointers: [{ name: "pos", index: 2, tone: "mint" }],
              caption: "first value > 2 sits at index 2",
            },
            {
              kind: "vars",
              items: [
                { name: "probe index 2", value: "3 > 2 → left" },
                { name: "probe index 1", value: "2 ≤ 2 → right", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Count = 4 − 2 = 2",
          body: "Two sorted frequencies (3 and 4) are larger than 2.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "word_freq",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "two words are larger",
            },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "One binary search per query after a single sort: O((m + n) log n) overall.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "[1, 2]", sub: "sort + bisect" }],
        },
      ],
    },
    {
      id: "counting-buckets",
      name: "Counting buckets",
      tagline: "Frequencies are tiny - count them in an array, then a suffix pass makes every query O(1).",
      time: "O(m + n + L)",
      space: "O(L)",
      pseudocode: [
        "f(s) = s.count(min(s))",
        "limit = max length of any string",
        "counts = [0] * (limit + 2)",
        "for w in words: counts[f(w)] += 1",
        "for v from limit down to 0: counts[v] += counts[v + 1]",
        "result = []",
        "for q in queries:",
        "    fq = f(q)",
        "    result.append(counts[fq + 1])",
        "return result",
      ],
      code: `def f(s):
    return s.count(min(s))

def num_smaller_by_frequency(queries, words):
    limit = max(len(s) for s in queries + words)
    counts = [0] * (limit + 2)
    for w in words:
        counts[f(w)] += 1
    for v in range(limit, -1, -1):
        counts[v] += counts[v + 1]
    result = []
    for q in queries:
        fq = f(q)
        result.append(counts[fq + 1])
    return result`,
      steps: [
        {
          title: "Bound the frequency values",
          body:
            "The longest string - 'aaaa' - has length 4, so no f value can exceed 4. `limit = 4` lets us use a plain array instead of sorting.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["bbb", "cc"],
              indexLabels: ["len 3", "len 2"],
            },
            {
              kind: "array",
              label: "words",
              values: ["a", "aa", "aaa", "aaaa"],
              indexLabels: ["len 1", "len 2", "len 3", "len 4"],
            },
            { kind: "vars", items: [{ name: "limit", value: "4", state: "found" }] },
          ],
        },
        {
          title: "counts = six zeros",
          body:
            "`limit + 2` slots: `counts[v]` counts words with f = v, and one spare slot keeps the suffix pass in bounds.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "index = f value",
            },
          ],
        },
        {
          title: "Tally the words",
          body:
            "Each word drops one token into its frequency bucket: a→1, aa→2, aaa→3, aaaa→4. `counts = [0, 1, 1, 1, 1, 0]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "aa", "aaa", "aaaa"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              indexLabels: ["f = 1", "f = 2", "f = 3", "f = 4"],
            },
            {
              kind: "array",
              label: "counts",
              values: [0, 1, 1, 1, 1, 0],
              states: { 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "one word in each bucket 1..4",
            },
          ],
        },
        {
          title: "Suffix pass: v = 4",
          body:
            "Walk v downward and add the neighbour above: `counts[4] = 1 + counts[5] = 1 + 0 = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "0", result: "1", verdictText: "counts[4] += counts[5]" },
            {
              kind: "array",
              label: "counts",
              values: [0, 1, 1, 1, 1, 0],
              states: { 4: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
          ],
        },
        {
          title: "Suffix pass: v = 2",
          body:
            "By the time v = 2 is processed, `counts[3]` is already 2: `counts[2] = 1 + 2 = 3`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdictText: "counts[2] += counts[3]" },
            {
              kind: "array",
              label: "counts",
              values: [0, 1, 3, 2, 1, 0],
              states: { 2: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "midway through the downward pass",
            },
          ],
        },
        {
          title: "counts[x] = words with f ≥ x",
          body:
            "After the full pass: `[4, 4, 3, 2, 1, 0]`. Read it as: 4 words have f ≥ 1, 3 have f ≥ 2, 2 have f ≥ 3, 1 has f ≥ 4, 0 have f ≥ 5.\n\nSo for a query frequency fq, the answer is one lookup: `counts[fq + 1]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "counts (final)",
              values: [4, 4, 3, 2, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "counts[x] = number of words with f >= x",
            },
          ],
        },
        {
          title: "q = bbb: fq = 3",
          body: "Compute the query frequency before looking anything up: `f('bbb') = 3`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["bbb", "cc"],
              states: { 0: "active" },
              pointers: [{ name: "q", index: 0 }],
            },
            { kind: "vars", items: [{ name: "fq", value: "3" }] },
          ],
        },
        {
          title: "Look up counts[fq + 1] = counts[4]",
          body:
            "Words strictly greater than 3 are exactly those with f ≥ 4: `counts[4] = 1`. One lookup, no search.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [4, 4, 3, 2, 1, 0],
              states: { 4: "found" },
              pointers: [{ name: "fq + 1", index: 4, tone: "mint" }],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "vars", items: [{ name: "count for bbb", value: "1", state: "found" }] },
          ],
        },
        {
          title: "q = cc: fq = 2",
          body: "`f('cc') = 2` - smallest 'c', twice.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["bbb", "cc"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "q", index: 1 }],
            },
            { kind: "vars", items: [{ name: "fq", value: "2" }] },
          ],
        },
        {
          title: "counts[3] = 2",
          body: "Words with f ≥ 3 are aaa and aaaa → 2.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [4, 4, 3, 2, 1, 0],
              states: { 3: "found" },
              pointers: [{ name: "fq + 1", index: 3, tone: "mint" }],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "vars", items: [{ name: "count for cc", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "Every query costs O(1) after the O(n + limit) preprocessing - no sort and no search at query time.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "[1, 2]", sub: "O(m + n + L) time · O(L) space" }],
        },
      ],
    },
  ],
};
