import type { Lesson } from "../../lib/types";

export const mapSumPairs: Lesson = {
  question: 677,
  statement:
    "Design a map that supports `insert(key, val)` - add a string key with an integer value, overwriting it if the key already exists - and `sum(prefix)`: the total of the values of every key that starts with `prefix`.",
  example: {
    input:
      'ops = ["MapSum", "insert", "sum", "insert", "sum"], args = [[], ["apple", 3], ["ap"], ["app", 2], ["ap"]]',
    output: "[null, null, 3, null, 5]",
    explanation:
      'After insert("apple", 3), sum("ap") is 3. After insert("app", 2), both keys start with "ap": 3 + 2 = 5.',
  },
  tags: ["Hash Table", "String", "Design", "Trie"],
  approaches: [
    {
      id: "map-and-scan",
      name: "Hash map + scan",
      tagline: "Store key → value and walk every key on each sum, testing the prefix.",
      time: "insert O(1) · sum O(n·L)",
      space: "O(n·L)",
      pseudocode: [
        "m = {}",
        "insert(key, val):",
        "    m[key] = val",
        "sum(prefix):",
        "    total = 0",
        "    for k, v in m.items():",
        "        if k.startswith(prefix):",
        "            total += v",
        "    return total",
      ],
      code: `class MapSum:
    def __init__(self):
        self.m = {}

    def insert(self, key, val):
        self.m[key] = val

    def sum(self, prefix):
        total = 0
        for k, v in self.m.items():
            if k.startswith(prefix):
                total += v
        return total`,
      steps: [
        {
          title: "One dictionary, scanned on every sum",
          body:
            "The most literal design: a single dict from key to value. `insert` is one assignment - nothing is precomputed.\n\n`sum` gets no shortcut: it must visit every stored key and test whether it starts with the prefix.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [{ kind: "hash", label: "m", entries: [], emptyHint: "no keys yet" }],
        },
        {
          title: "insert('apple', 3)",
          body: "One assignment: `m['apple'] = 3`. The dictionary now holds a single row.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "m", entries: [{ key: "apple", value: "3", state: "new" }] },
          ],
        },
        {
          title: "sum('ap'): total = 0, first key",
          body:
            "`sum` zeroes `total`, and the loop hands it the first key. Nothing has been added yet - the prefix has not even been compared.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "m", entries: [{ key: "apple", value: "3", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "'ap'" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare 'apple'[:2] with 'ap'",
          body:
            "`startswith` compares the prefix with the beginning of the key, character by character: `'apple'[:2] = 'ap'`, and both characters agree.\n\nOnly after this comparison do we know whether the value counts.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "'apple'",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "compare", 1: "compare", 2: "muted", 3: "muted", 4: "muted" },
              window: { from: 0, to: 1 },
              caption: "prefix 'ap' covers the first two characters",
            },
            {
              kind: "vars",
              items: [
                { name: "'apple'[:2]", value: "'ap'" },
                { name: "prefix", value: "'ap'" },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Match → total = 0 + 3",
          body:
            "The test was True, so the loop adds this value: `total = 0 + 3 = 3`.\n\nWith no other keys, the loop ends and `sum` returns 3.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "the only key matched",
            },
            { kind: "hash", label: "m", entries: [{ key: "apple", value: "3", state: "found" }] },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "insert('app', 2)",
          body:
            "A second assignment: `m['app'] = 2`. Both keys now share the prefix `'ap'` - but the map does not know that yet.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "m",
              entries: [
                { key: "apple", value: "3" },
                { key: "app", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "sum('ap') again: compare both keys",
          body:
            "The scan restarts from zero and tests both keys. `'apple'[:2] = 'ap'` matches, and `'app'[:2] = 'ap'` matches too.\n\nBoth comparisons happen before any addition.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "m",
              entries: [
                { key: "apple", value: "3", state: "active" },
                { key: "app", value: "2", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "'ap'" },
                { name: "'apple'[:2] == prefix", value: "True" },
                { name: "'app'[:2] == prefix", value: "True" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add both: 0 + 3 + 2 = 5",
          body:
            "First key: `0 + 3 = 3`. Second key: `3 + 2 = 5`.\n\nThe answer is 5 - but the whole map was scanned to get it, and a third key would mean a third comparison.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "match",
              verdictText: "both keys counted",
            },
            {
              kind: "answer",
              label: "output",
              value: "[null, null, 3, null, 5]",
              sub: "sum('ap') returned 3, then 5",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix-sum map",
      tagline: "Keep a running total for every prefix so sum becomes a single dictionary lookup.",
      time: "insert O(L²) · sum O(1)",
      space: "O(n·L)",
      pseudocode: [
        "m, totals = {}, {}",
        "insert(key, val):",
        "    delta = val - m.get(key, 0)",
        "    m[key] = val",
        "    for k in 1..len(key):",
        "        p = key[:k]",
        "        totals[p] = totals.get(p, 0) + delta",
        "sum(prefix):",
        "    return totals.get(prefix, 0)",
      ],
      code: `class MapSum:
    def __init__(self):
        self.m = {}
        self.totals = {}

    def insert(self, key, val):
        delta = val - self.m.get(key, 0)
        self.m[key] = val
        for k in range(1, len(key) + 1):
            p = key[:k]
            self.totals[p] = self.totals.get(p, 0) + delta

    def sum(self, prefix):
        return self.totals.get(prefix, 0)`,
      steps: [
        {
          title: "Two maps: exact values and prefix totals",
          body:
            "`m` stays as before, but now `totals[p]` keeps the running sum of every value whose key starts with `p`.\n\nIf `totals` is always correct, `sum(prefix)` is a single lookup - the scanning moves to `insert`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "m", entries: [], emptyHint: "no keys yet" },
            { kind: "hash", label: "totals", entries: [], emptyHint: "no prefixes yet" },
          ],
        },
        {
          title: "insert('apple', 3): delta = 3 − 0",
          body:
            "The update is a **delta**, not the raw value: `delta = val - m.get(key, 0)`. For a brand-new key the old value is 0, so `delta = 3 - 0 = 3`.\n\nThe delta is what every prefix total must grow by.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "m", entries: [], emptyHint: "m.get('apple', 0) → 0" },
            { kind: "calc", label: "delta = val − old", left: "3", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "Store the exact value",
          body:
            "`m['apple'] = 3` remembers the value so a later re-insert of the same key computes the correct delta.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "m", entries: [{ key: "apple", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Add 3 to all 5 prefixes of 'apple'",
          body:
            "The loop slices the key at every length: `a`, `ap`, `app`, `appl`, `apple`. Each one gets `+3` (from 0, since none existed).\n\nFive writes now buy O(1) queries later.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "'apple'",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: "every prefix ending at a character is updated",
            },
            {
              kind: "hash",
              label: "totals",
              entries: [
                { key: "a", value: "3", state: "new" },
                { key: "ap", value: "3", state: "new" },
                { key: "app", value: "3", state: "new" },
                { key: "appl", value: "3", state: "new" },
                { key: "apple", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "sum('ap') → one lookup: 3",
          body:
            "No loop, no comparisons: `totals.get('ap', 0) = 3` because `'ap'` is a key of `totals`.\n\nIf the prefix had never appeared, the default 0 would be returned.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "totals",
              entries: [
                { key: "a", value: "3" },
                { key: "ap", value: "3", state: "found" },
                { key: "app", value: "3" },
                { key: "appl", value: "3" },
                { key: "apple", value: "3" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "3", state: "found" }] },
          ],
        },
        {
          title: "insert('app', 2): delta = 2 − 0",
          body:
            "`'app'` is not an exact key of `m` yet - it only exists as a prefix - so `m.get('app', 0) = 0` and `delta = 2 - 0 = 2`.\n\nIf `'app'` had been inserted before with value 1, the delta would be `2 - 1 = 1` and the totals would grow by only 1.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "m", entries: [{ key: "apple", value: "3" }] },
            { kind: "vars", items: [{ name: "m.get('app', 0)", value: "0" }] },
            { kind: "calc", label: "delta = val − old", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Shared prefixes grow: 3 + 2 = 5",
          body:
            "`a`, `ap` and `app` already held 3, so they become `3 + 2 = 5`. `appl` and `apple` are not prefixes of `'app'` and stay 3.\n\nThis is exactly why `sum` can stay a lookup: every prefix total is kept up to date at insert time.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "match",
              verdictText: "for 'a', 'ap' and 'app'",
            },
            {
              kind: "hash",
              label: "totals",
              entries: [
                { key: "a", value: "5", state: "new" },
                { key: "ap", value: "5", state: "new" },
                { key: "app", value: "5", state: "new" },
                { key: "appl", value: "3" },
                { key: "apple", value: "3" },
              ],
            },
          ],
        },
        {
          title: "sum('ap') → 5",
          body:
            "The same single lookup now reads 5, because both keys contributed to `totals['ap']`.\n\nQueries are O(1); inserts pay L prefix writes - and each slice costs up to L characters, hence the O(L²) time.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "totals",
              entries: [
                { key: "a", value: "5" },
                { key: "ap", value: "5", state: "found" },
                { key: "app", value: "5" },
                { key: "appl", value: "3" },
                { key: "apple", value: "3" },
              ],
            },
            {
              kind: "answer",
              label: "output",
              value: "[null, null, 3, null, 5]",
              sub: "sum('ap') returned 3, then 5",
            },
          ],
        },
      ],
    },
    {
      id: "trie-prefix-sums",
      name: "Trie with prefix sums",
      tagline: "Share prefixes in a trie; each node stores the total of everything below it.",
      time: "insert O(L) · sum O(L)",
      space: "O(n·L)",
      pseudocode: [
        'root, values = {}, {}',
        "insert(key, val):",
        "    delta = val - values.get(key, 0)",
        "    values[key] = val",
        "    node = root",
        "    for ch in key:",
        '        node = node.setdefault(ch, {"#": 0})',
        '        node["#"] += delta',
        "sum(prefix):",
        "    node = root",
        "    for ch in prefix:",
        "        if ch not in node: return 0",
        "        node = node[ch]",
        '    return node.get("#", 0)',
      ],
      code: `class MapSum:
    def __init__(self):
        self.root = {}
        self.values = {}

    def insert(self, key, val):
        delta = val - self.values.get(key, 0)
        self.values[key] = val
        node = self.root
        for ch in key:
            node = node.setdefault(ch, {"#": 0})
            node["#"] += delta

    def sum(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node:
                return 0
            node = node[ch]
        return node.get("#", 0)`,
      steps: [
        {
          title: "Every node is a prefix",
          body:
            "A trie stores characters on edges: the node reached by `'ap'` represents the prefix `'ap'`, and its children are longer prefixes. Each node also carries `#`, the total of all values whose key passes through it.\n\n`root` is the empty prefix.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "trie nodes (path → #)", entries: [], emptyHint: "just the root" },
            { kind: "hash", label: "values", entries: [], emptyHint: "exact key values" },
          ],
        },
        {
          title: "insert('apple', 3): delta = 3 − 0",
          body:
            "The same delta idea as before: subtract the old exact value. `values` is empty, so `delta = 3 - 0 = 3`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "values", entries: [], emptyHint: "values.get('apple', 0) → 0" },
            { kind: "calc", label: "delta = val − old", left: "3", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "Remember the exact value",
          body:
            "`values['apple'] = 3`. The trie alone cannot tell whether `'apple'` was inserted itself or is only a prefix of a longer key - this map can.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "values", entries: [{ key: "apple", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Walk 'apple': +3 at every node",
          body:
            "Follow the characters, creating nodes as needed, and add the delta to each node's `#`: `a`, `ap`, `app`, `appl`, `apple` all become 3.\n\nAfter this, any prefix of `'apple'` already knows its total.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "'apple'",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
            {
              kind: "hash",
              label: "trie nodes (path → #)",
              entries: [
                { key: "a", value: "3", state: "new" },
                { key: "ap", value: "3", state: "new" },
                { key: "app", value: "3", state: "new" },
                { key: "appl", value: "3", state: "new" },
                { key: "apple", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "sum('ap'): walk two characters",
          body:
            "Start at the root and follow `'a'` then `'p'`. Both edges exist, so the walk lands on the `'ap'` node.\n\nIf any character were missing, the prefix would be unknown and the function would return 0.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "prefix",
              chars: true,
              values: ["a", "p"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "trie nodes (path → #)",
              entries: [
                { key: "a", value: "3" },
                { key: "ap", value: "3", state: "active" },
                { key: "app", value: "3" },
                { key: "appl", value: "3" },
                { key: "apple", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Read the node's # → 3",
          body:
            "The node's `#` is the sum of every value below it - only `'apple'` so far: 3.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "trie nodes (path → #)",
              entries: [
                { key: "a", value: "3" },
                { key: "ap", value: "3", state: "found" },
                { key: "app", value: "3" },
                { key: "appl", value: "3" },
                { key: "apple", value: "3" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "3", state: "found" }] },
          ],
        },
        {
          title: "insert('app', 2): delta = 2 − 0",
          body:
            "The node `'app'` already exists and holds 3 - but that 3 came from `'apple'`. The exact value stored for `'app'` is still 0, so `delta = 2 - 0 = 2`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "values", entries: [{ key: "apple", value: "3" }] },
            { kind: "vars", items: [{ name: "values.get('app', 0)", value: "0" }] },
            { kind: "calc", label: "delta = val − old", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Only 'a', 'ap', 'app' grow: 3 + 2 = 5",
          body:
            "The path of `'app'` is `a → ap → app`, so exactly those three nodes add 2: `3 + 2 = 5`. `appl` and `apple` are untouched and stay 3.\n\nA later re-insert of `'apple'` would compute a negative delta and shrink the shared nodes again - the totals always stay consistent.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "match",
              verdictText: "a, ap, app",
            },
            {
              kind: "hash",
              label: "trie nodes (path → #)",
              entries: [
                { key: "a", value: "5", state: "new" },
                { key: "ap", value: "5", state: "new" },
                { key: "app", value: "5", state: "new" },
                { key: "appl", value: "3" },
                { key: "apple", value: "3" },
              ],
            },
          ],
        },
        {
          title: "sum('ap') → 5",
          body:
            "The walk to `'ap'` is two steps, and its `#` already contains both values.\n\nInsert touches L nodes and sum touches L nodes - O(L) each, the optimal shape for this problem.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "trie nodes (path → #)",
              entries: [
                { key: "a", value: "5" },
                { key: "ap", value: "5", state: "found" },
                { key: "app", value: "5" },
                { key: "appl", value: "3" },
                { key: "apple", value: "3" },
              ],
            },
            {
              kind: "answer",
              label: "output",
              value: "[null, null, 3, null, 5]",
              sub: "sum('ap') returned 3, then 5",
            },
          ],
        },
      ],
    },
  ],
};
