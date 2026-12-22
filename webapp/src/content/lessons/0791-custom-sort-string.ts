import type { Lesson } from "../../lib/types";

export const customSortString: Lesson = {
  question: 791,
  statement:
    "You are given two strings `order` and `s`. Every character of `order` is unique and defines a custom sort order. Rearrange the characters of `s` so they follow that order: if `x` appears before `y` in `order`, then `x` must appear before `y` in the result. Characters of `s` that are not in `order` may go anywhere after the ordered ones.",
  example: {
    input: 'order = "cba", s = "abcd"',
    output: '"cbad"',
    explanation: 'Following c → b → a puts "cba" first; "d" is not in order, so it trails at the end.',
  },
  tags: ["Hash Table", "String", "Sorting"],
  approaches: [
    {
      id: "scan-and-collect",
      name: "Scan and collect",
      tagline: "For every character of order, walk all of s and copy the matches.",
      time: "O(m · n)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "for c in order:",
        "    for ch in s:",
        "        if ch == c:",
        "            result.append(ch)",
        "for ch in s:",
        "    if ch not in order:",
        "        result.append(ch)",
        'return "".join(result)',
      ],
      code: `def custom_sort_string(order, s):
    result = []
    for c in order:
        for ch in s:
            if ch == c:
                result.append(ch)
    for ch in s:
        if ch not in order:
            result.append(ch)
    return "".join(result)`,
      steps: [
        {
          title: "Two nested scans",
          body:
            "`order` is the priority list: 'c' must come first, then 'b', then 'a'. The most literal way to honour it: for each character of `order`, walk **all** of `s` and copy every character that matches.\n\n`result` starts empty and the first outer character is 'c'.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "order", chars: true, values: ["c", "b", "a"], states: { 0: "active" } },
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d"] },
            { kind: "vars", items: [{ name: "result", value: "empty" }] },
          ],
        },
        {
          title: "c = 'c': compare every ch",
          body:
            "The inner loop compares each cell of `s` with 'c': 'a' ≠ 'c', 'b' ≠ 'c', 'c' == 'c', 'd' ≠ 'c'.\n\nExactly one match - index 2, highlighted as found.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "order", chars: true, values: ["c", "b", "a"], states: { 0: "active" } },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted" },
              pointers: [{ name: "match", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "c", value: "'c'" }, { name: "matches", value: "index 2" }] },
          ],
        },
        {
          title: "Append the match: 'c'",
          body:
            "`result.append('c')` stores the hit, so `result = ['c']`.\n\nThe scan for 'c' is done; the outer loop moves to the next order character.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d"], states: { 2: "found" } },
            { kind: "array", label: "result", chars: true, values: ["c"], states: { 0: "found" } },
          ],
        },
        {
          title: "c = 'b': scan again",
          body:
            "Now `c = 'b'` and the inner loop restarts at index 0: 'a' ≠ 'b', 'b' == 'b', 'c' ≠ 'b', 'd' ≠ 'b'.\n\nOne match again - index 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "order", chars: true, values: ["c", "b", "a"], states: { 0: "visited", 1: "active" } },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted" },
              pointers: [{ name: "match", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "c", value: "'b'" }, { name: "matches", value: "index 1" }] },
          ],
        },
        {
          title: "Append the match: 'b'",
          body: "`result = ['c', 'b']` - the collected characters always appear in `order`'s sequence.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", chars: true, values: ["c", "b"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "c = 'a': one more scan",
          body:
            "'a' matches at index 0 and nowhere else. The scan still costs n comparisons, even though the match is right at the front.\n\nAfter this pass every character of `order` has been handled.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "order", chars: true, values: ["c", "b", "a"], states: { 0: "visited", 1: "visited", 2: "active" } },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "match", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "c", value: "'a'" }, { name: "matches", value: "index 0" }] },
          ],
        },
        {
          title: "Append the match: 'a'",
          body: "`result = ['c', 'b', 'a']` - all order characters, in order.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", chars: true, values: ["c", "b", "a"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Leftovers: which ch is not in order?",
          body:
            "A second loop handles characters of `s` that never appeared in `order`. Membership is checked per cell: 'a' ∈ order, 'b' ∈ order, 'c' ∈ order, 'd' ∉ order.\n\nOnly 'd' fails the check.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d"], states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" } },
            { kind: "array", label: "order", chars: true, values: ["c", "b", "a"] },
            { kind: "vars", items: [{ name: "ch", value: "'d'" }, { name: "in order?", value: "no" }] },
          ],
        },
        {
          title: "Append the leftover: 'd'",
          body: "`result = ['c', 'b', 'a', 'd']`. Every character of `s` has been placed exactly once.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "result", chars: true, values: ["c", "b", "a", "d"], states: { 0: "found", 1: "found", 2: "found", 3: "active" } },
          ],
        },
        {
          title: "Return 'cbad'",
          body:
            "Joining gives \"cbad\". Correct - but the double scan is O(m · n): for each of the m characters of `order` we walk the whole n-length string.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: '"cbad"', sub: "order characters first, leftovers after" }],
        },
      ],
    },
    {
      id: "sort-by-rank",
      name: "Sort with a rank key",
      tagline: "Give every character its position in order, then let Python's sort do the work.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "rank = {}",
        "for i, c in enumerate(order):",
        "    rank[c] = i",
        "key(c) = rank.get(c, len(order))",
        'return "".join(sorted(s, key=key))',
      ],
      code: `def custom_sort_string(order, s):
    rank = {}
    for i, c in enumerate(order):
        rank[c] = i
    def key(c):
        return rank.get(c, len(order))
    return "".join(sorted(s, key=key))`,
      steps: [
        {
          title: "rank = {}: start the map",
          body:
            "Sorting needs a number to compare, not a string: the position of each character in `order`. Start with an empty dictionary and fill it while enumerating `order`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "order", chars: true, values: ["c", "b", "a"], pointers: [{ name: "i", index: 0 }] },
            { kind: "hash", label: "rank", entries: [], emptyHint: "no ranks yet" },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "c", value: "'c'" }] },
          ],
        },
        {
          title: "rank['c'] = 0",
          body:
            "First iteration: `i = 0`, `c = 'c'`, so `rank['c'] = 0`. Smaller rank means earlier in the custom order.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "order", chars: true, values: ["c", "b", "a"], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "hash", label: "rank", entries: [{ key: "c", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Finish: b → 1, a → 2",
          body:
            "Two more iterations fill the map: `rank['b'] = 1` and `rank['a'] = 2`. A character that appears earlier in `order` now has a strictly smaller key.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "order", chars: true, values: ["c", "b", "a"], states: { 0: "visited", 1: "found", 2: "found" } },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "c", value: "0" },
                { key: "b", value: "1", state: "new" },
                { key: "a", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "key('d') falls back to 3",
          body:
            "The key of a character is its rank - but 'd' never appears in `order`. `rank.get(c, len(order))` returns the default `3`, so unknown characters sort after every known one.\n\n`key('c')` would return 0, `key('a')` returns 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "order", chars: true, values: ["c", "b", "a"], states: { 0: "visited", 1: "visited", 2: "visited" } },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "c", value: "0" },
                { key: "b", value: "1" },
                { key: "a", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "c", value: "'d'" }, { name: "lookup", value: "missing", state: "muted" }, { name: "key", value: "3 (fallback)", state: "active" }] },
          ],
        },
        {
          title: "Sort by key: c, b, a, d",
          body:
            "The computed keys are a → 2, b → 1, c → 0, d → 3. Sorting compares those numbers, not the letters: c(0) < b(1) < a(2) < d(3).\n\nThe small number under each cell is the key that placed it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted by key",
              chars: true,
              values: ["c", "b", "a", "d"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted" },
              caption: "key under each character",
            },
          ],
        },
        {
          title: "Return 'cbad'",
          body:
            "Joining gives \"cbad\". One sort is O(n log n) - faster than rescanning, but it still reorders characters instead of just counting them.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: '"cbad"', sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "count-and-emit",
      name: "Count, then emit in order",
      tagline: "Count every character once, then write each order character the right number of times.",
      time: "O(n + m)",
      space: "O(1)",
      pseudocode: [
        "count = {}",
        "for ch in s:",
        "    count[ch] = count.get(ch, 0) + 1",
        "result = []",
        "for c in order:",
        "    result.append(c * count.get(c, 0))",
        "for ch, k in count.items():",
        "    if ch not in order:",
        "        result.append(ch * k)",
        'return "".join(result)',
      ],
      code: `def custom_sort_string(order, s):
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1
    result = []
    for c in order:
        result.append(c * count.get(c, 0))
    for ch, k in count.items():
        if ch not in order:
            result.append(ch * k)
    return "".join(result)`,
      steps: [
        {
          title: "Count 'a': 0 + 1 = 1",
          body:
            "This version flips the loops: inspect `s` once and count how often each character appears. For `ch = 'a'`, `count.get('a', 0)` is 0 because nothing is stored yet, so `count['a'] = 0 + 1 = 1`.\n\nNo character of `s` is ever scanned twice.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d"], states: { 0: "active" }, pointers: [{ name: "ch", index: 0 }] },
            { kind: "hash", label: "count", entries: [{ key: "a", value: "1", state: "new" }] },
            { kind: "calc", label: "count['a']", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Counts complete: a1 b1 c1 d1",
          body:
            "The loop finishes with `count = {a: 1, b: 1, c: 1, d: 1}` - each character of `s` added exactly one increment.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" } },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
                { key: "d", value: "1" },
              ],
            },
          ],
        },
        {
          title: "count['c'] = 1: look before writing",
          body:
            "Now walk `order`. For `c = 'c'` the first thing the line does is the lookup: `count.get('c', 0) = 1`.\n\nNothing has been written yet - `result` is still empty.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "order", chars: true, values: ["c", "b", "a"], states: { 0: "active" } },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1", state: "found" },
                { key: "d", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "times", value: "1" }, { name: "result", value: "empty" }] },
          ],
        },
        {
          title: "'c' × 1 = 'c' → result ['c']",
          body:
            "Multiplying the character by its count gives 'c', appended once. A count of 3 would have produced 'ccc' in the same line.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "'c'", op: "×", right: "1", result: "'c'" },
            { kind: "array", label: "result", chars: true, values: ["c"], states: { 0: "found" } },
          ],
        },
        {
          title: "'b' × 1 and 'a' × 1",
          body:
            "Next order characters: `count['b'] = 1` writes 'b', then `count['a'] = 1` writes 'a'. `result = ['c', 'b', 'a']`.\n\nThe order string decided the sequence; the counts decided the repetition.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "order", chars: true, values: ["c", "b", "a"], states: { 0: "visited", 1: "visited", 2: "visited" } },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "b", value: "1", state: "found" },
                { key: "c", value: "1", state: "found" },
                { key: "d", value: "1" },
              ],
            },
            { kind: "array", label: "result", chars: true, values: ["c", "b", "a"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "'d' is not in order",
          body:
            "The leftover loop visits the count entries. Membership test: 'd' not in order, so it will be appended at the end. Entries a, b and c are in order and skipped - they were already written.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1", state: "muted" },
                { key: "b", value: "1", state: "muted" },
                { key: "c", value: "1", state: "muted" },
                { key: "d", value: "1", state: "active" },
              ],
            },
            { kind: "array", label: "order", chars: true, values: ["c", "b", "a"] },
            { kind: "vars", items: [{ name: "ch", value: "'d'" }, { name: "in order?", value: "no" }] },
          ],
        },
        {
          title: "Append 'd' × 1",
          body: "`result = ['c', 'b', 'a', 'd']` - the ordered block followed by the leftover.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "result", chars: true, values: ["c", "b", "a", "d"], states: { 0: "found", 1: "found", 2: "found", 3: "active" } },
          ],
        },
        {
          title: "Return 'cbad'",
          body:
            "One pass to count, one pass over `order`, one pass over the leftover counts: O(n + m) time. This is the reference solution.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: '"cbad"', sub: "O(n + m) time · O(1) extra space (26 letters)" }],
        },
      ],
    },
  ],
};
