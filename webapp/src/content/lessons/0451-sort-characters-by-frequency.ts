import type { Lesson } from "../../lib/types";

export const sortCharactersByFrequency: Lesson = {
  question: 451,
  statement:
    "Given a string `s`, sort it in decreasing order of character frequency and return the result. A character appearing more often must come before one appearing less often; characters with equal counts may be in any order.",
  example: {
    input: 's = "tree"',
    output: '"eetr"',
    explanation:
      "'e' appears twice while 't' and 'r' appear once each, so both 'e's come first. \"eert\" is equally valid.",
  },
  tags: ["Hash Table", "String", "Sorting", "Counting Sort"],
  approaches: [
    {
      id: "rescan-and-sort",
      name: "Sort by recounting",
      tagline:
        "Sort the characters, recounting each one by rescanning s - the most literal reading of the problem.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "count(ch) = scan all of s and tally ch",
        "ranked = stable sort of s by count(ch), descending",
        'return "".join(ranked)',
      ],
      code: `def frequency_sort(s):
    def count(ch):
        return sum(1 for other in s if other == ch)
    ranked = sorted(s, key=count, reverse=True)
    return "".join(ranked)`,
      steps: [
        {
          title: "Recount 't' by scanning s",
          body:
            "The most literal plan: the sort key of a character is its frequency, written out by hand as `s.count`.\n\nFor `'t'` the whole string is rescanned: only `s[0]` is a `'t'`, so `count('t') = 1`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "r", "e", "e"],
              states: { 0: "active" },
              pointers: [{ name: "scan", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "t", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Recount 'r'",
          body:
            "Same scan for `'r'`: exactly one match, at index 1, so `count('r') = 1`.\n\nEach key is computed independently - the previous counts are not reused.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "r", "e", "e"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "scan", index: 1 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "t", value: "1" },
                { key: "r", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Recount 'e' - twice",
          body:
            "`'e'` matches at indexes 2 and 3, so `count('e') = 2`. Both cells are highlighted: a count is a tally over the entire string, not a lookup.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "r", "e", "e"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active" },
              connectors: [{ from: 2, to: 3, label: "two e's", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "t", value: "1" },
                { key: "r", value: "1" },
                { key: "e", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort by the counts",
          body:
            "Now the sort actually runs: every character is ranked by its counted value, descending.\n\nTies keep their original order - `'t'` came before `'r'`, so it stays first among the two - giving `e, e, t, r`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "ranked",
              chars: true,
              values: ["e", "e", "t", "r"],
              states: { 0: "found", 1: "found" },
              caption: "counts: 2, 2, 1, 1",
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "t", value: "1" },
                { key: "r", value: "1" },
                { key: "e", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Join and return",
          body:
            "`\"\".join([\"e\", \"e\", \"t\", \"r\"])` is `\"eetr\"`. Correct - but the recounting made the sort O(n²): every key evaluation scans the whole string.",
          pseudoLine: 3,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "The hidden cost",
            text: "n characters, each key costing O(n) to compute → O(n²) overall. The comparison sort itself is only O(n log n).",
          },
          visual: [{ kind: "answer", label: "return", value: '"eetr"', sub: "O(n²) time · O(n) space" }],
        },
      ],
    },
    {
      id: "count-then-sort",
      name: "Count, then sort",
      tagline: "One pass to count, then sort only the distinct characters - each frequency is computed once.",
      time: "O(n + k log k)",
      space: "O(k)",
      pseudocode: [
        "freq = {}",
        "for c in s:",
        "    freq[c] = freq[c] + 1",
        "ordered = sort keys of freq by count, descending",
        'return "".join(c * freq[c] for c in ordered)',
      ],
      code: `def frequency_sort(s):
    freq = {}
    for c in s:
        freq[c] = freq.get(c, 0) + 1
    ordered = sorted(freq, key=freq.get, reverse=True)
    return "".join(c * freq[c] for c in ordered)`,
      steps: [
        {
          title: "Count first, in one pass",
          body:
            "Better: walk `s` once and increment a dictionary, so each frequency costs O(1) instead of a rescan.\n\n`freq` starts empty - the array below is the input we are about to sweep.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["t", "r", "e", "e"] },
            { kind: "hash", label: "freq", entries: [], emptyHint: "empty - nothing counted yet" },
          ],
        },
        {
          title: "c = 't' → freq['t'] = 0 + 1",
          body:
            "`freq.get(c, 0)` is 0 for a character never seen, so the increment computes `0 + 1 = 1`.\n\nAfter the update `freq = {t: 1}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "r", "e", "e"],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "calc", label: "freq['t']", left: "0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "freq", entries: [{ key: "t", value: "1", state: "new" }] },
          ],
        },
        {
          title: "c = 'r' → 1",
          body:
            "`'r'` is new too: `0 + 1 = 1`. Two distinct characters counted so far, each in a single O(1) update.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "r", "e", "e"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "t", value: "1" },
                { key: "r", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "c = 'e' → 1",
          body:
            "First `'e'`: unseen as well, so it enters the map with count 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "r", "e", "e"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "c", index: 2 }],
            },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "t", value: "1" },
                { key: "r", value: "1" },
                { key: "e", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second 'e' → 1 + 1 = 2",
          body:
            "Now `'e'` already exists, so `freq.get('e', 0)` returns 1 and the increment computes `1 + 1 = 2`.\n\nThis is the count that will push `'e'` to the front.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "r", "e", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "c", index: 3 }],
            },
            { kind: "calc", label: "freq['e']", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "t", value: "1" },
                { key: "r", value: "1" },
                { key: "e", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sort only the distinct keys",
          body:
            "Sort the keys of `freq` by their value, descending: `e (2), t (1), r (1)`.\n\nOnly k = 3 items are compared instead of all n = 4 characters - on a huge string k log k is far below n log n.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ordered keys",
              chars: true,
              values: ["e", "t", "r"],
              states: { 0: "found" },
              caption: "counts: 2, 1, 1",
            },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "t", value: "1" },
                { key: "r", value: "1" },
                { key: "e", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Expand and join",
          body:
            "For each key append it `freq[c]` times: `'e' * 2 = \"ee\"`, then `\"t\"`, then `\"r\"`.\n\nThe result is `\"eetr\"` - the same string with far less work.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "out",
              chars: true,
              values: ["e", "e", "t", "r"],
              states: { 0: "found", 1: "found", 2: "active", 3: "active" },
            },
            { kind: "answer", label: "return", value: '"eetr"', sub: "O(n + k log k) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "counting-sort",
      name: "Bucket by count",
      tagline: "Counts range from 1 to n, so index buckets by count and read them back from the top.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "freq = count of each character",
        "buckets = len(s) + 1 empty lists",
        "for c, count in freq:",
        "    buckets[count].append(c)",
        'out = ""',
        "for count from len(s) down to 1:",
        "    for c in buckets[count]:",
        "        out += c * count",
        "return out",
      ],
      code: `def frequency_sort(s):
    freq = {}
    for c in s:
        freq[c] = freq.get(c, 0) + 1
    buckets = [[] for _ in range(len(s) + 1)]
    for c, count in freq.items():
        buckets[count].append(c)
    out = []
    for count in range(len(s), 0, -1):
        for c in buckets[count]:
            out.append(c * count)
    return "".join(out)`,
      steps: [
        {
          title: "Count, then think about the range",
          body:
            "The same one-pass count gives `{t: 1, r: 1, e: 2}`. The key observation: a count can only be between 1 and n - just 4 possible values here.\n\nSo instead of sorting, we can index directly by count.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "r", "e", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "t", value: "1" },
                { key: "r", value: "1" },
                { key: "e", value: "2" },
              ],
            },
          ],
        },
        {
          title: "One bucket per possible count",
          body:
            "`buckets[i]` is the list of characters appearing exactly `i` times. With `len(s) = 4` there are 5 slots: 0 through 4.\n\nSlot 0 is never used - every character appears at least once.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "buckets",
              values: ["", "", "", "", ""],
              indexLabels: [0, 1, 2, 3, 4],
              caption: "index = frequency",
            },
          ],
        },
        {
          title: "Drop each character into its bucket",
          body:
            "`'t'` has count 1 → bucket 1. `'r'` has count 1 → bucket 1 too. `'e'` has count 2 → bucket 2.\n\nNo comparisons happened - each character was placed by direct indexing.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "buckets",
              values: ["", "t r", "e", "", ""],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 2: "active" },
              caption: "index = frequency",
            },
          ],
        },
        {
          title: "Read buckets from the top",
          body:
            "Highest count first: bucket 4 is empty, bucket 3 is empty, bucket 2 holds `'e'`.\n\nThe pointer only stops on non-empty buckets - each empty one costs a single check.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "buckets",
              values: ["", "t r", "e", "", ""],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "compare" },
              pointers: [{ name: "count", index: 2 }],
            },
            { kind: "vars", items: [{ name: "out", value: '""' }] },
          ],
        },
        {
          title: "count = 2 → append 'e' twice",
          body:
            "For every character in bucket 2, append it `count` times: `'e' * 2 = \"ee\"`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "buckets",
              values: ["", "t r", "e", "", ""],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "found" },
              pointers: [{ name: "count", index: 2 }],
            },
            { kind: "calc", label: "append", left: "e", op: "×", right: "2", result: '"ee"' },
            { kind: "vars", items: [{ name: "out", value: '"ee"', state: "new" }] },
          ],
        },
        {
          title: "count = 1 → 't' then 'r'",
          body:
            "Bucket 1 contains two characters, so both are expanded in turn: `\"ee\"` + `\"t\"` + `\"r\"`.\n\nThat is the whole pass - each bucket is read exactly once.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "buckets",
              values: ["", "t r", "e", "", ""],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "count", index: 1 }],
            },
            {
              kind: "array",
              label: "out",
              chars: true,
              values: ["e", "e", "t", "r"],
              states: { 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "Return eetr",
          body:
            "Counting is O(n), placing is O(k), and reading visits at most n + k slots → O(n) overall. That is optimal: every character must at least be read once.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: '"eetr"', sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
