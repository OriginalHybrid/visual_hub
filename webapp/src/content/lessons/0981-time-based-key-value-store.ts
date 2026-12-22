import type { Lesson } from "../../lib/types";

export const timeBasedKeyValueStore: Lesson = {
  question: 981,
  statement:
    "Design a key-value store that keeps several values per key at different timestamps. `set(key, value, timestamp)` stores a value; `get(key, timestamp)` returns the value with the largest timestamp at or before the requested one, or `\"\"` if there is none. Timestamps for the same key are strictly increasing.",
  example: {
    input:
      'set("foo","bar",1) · get("foo",1) · get("foo",3) · set("foo","bar2",4) · get("foo",4) · get("foo",5)',
    output: '"bar" · "bar" · "bar2" · "bar2"',
    explanation:
      'get("foo",3) has no entry exactly at 3 - it falls back to the newest timestamp at or before 3, which is 1.',
  },
  tags: ["Hash Table", "String", "Binary Search", "Design"],
  approaches: [
    {
      id: "list-linear-scan",
      name: "List per key + linear scan",
      tagline: "Append every (timestamp, value) pair and, on get, walk backwards to the first timestamp that fits.",
      time: "set O(1) · get O(n)",
      space: "O(n)",
      pseudocode: [
        "class TimeMap:",
        "    store = {}                    # key -> [(timestamp, value), ...]",
        "    set(key, value, timestamp):",
        "        store[key].append((timestamp, value))",
        "    get(key, timestamp):",
        "        for ts, val in store[key] from newest to oldest:",
        "            if ts <= timestamp:",
        "                return val",
        "        return \"\"",
      ],
      code: `class TimeMap:
    def __init__(self):
        self.store = {}

    def set(self, key, value, timestamp):
        self.store.setdefault(key, []).append((timestamp, value))

    def get(self, key, timestamp):
        for ts, val in reversed(self.store.get(key, [])):
            if ts <= timestamp:
                return val
        return ""`,
      steps: [
        {
          title: "Empty store",
          body:
            "`store` maps each key to its history: a list of `(timestamp, value)` pairs, oldest first.\n\nNothing is stored yet, so every `get` would return `\"\"`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "hash", label: "store", entries: [], emptyHint: "no keys yet" }],
        },
        {
          title: "set('foo', 'bar', 1)",
          body:
            "A `set` is just an append: `store['foo']` becomes `[(1, 'bar')]`.\n\nBecause timestamps for one key are strictly increasing, the list stays sorted for free.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "store", entries: [{ key: "foo", value: "(1, 'bar')", state: "new" }] },
            { kind: "vars", items: [{ name: "timestamp", value: "1" }, { name: "value", value: "'bar'" }] },
          ],
        },
        {
          title: "get('foo', 1): 1 ≤ 1 → 'bar'",
          body:
            "The scan starts at the newest entry - the last row - and asks: is its timestamp at most the requested one?\n\nCompute `1 <= 1` → true, so return `'bar'`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "store['foo']", entries: [{ key: "1", value: "'bar'", state: "found" }] },
            { kind: "calc", label: "newest entry", left: "1", op: "≤", right: "1", result: "true", verdict: "match", verdictText: "return 'bar'" },
          ],
        },
        {
          title: "get('foo', 3): 1 ≤ 3 → 'bar'",
          body:
            "There is no entry at timestamp 3, but that does not matter: the rule is *largest timestamp ≤ requested*.\n\n`1 <= 3` → true, so the same value `'bar'` is returned.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "store['foo']", entries: [{ key: "1", value: "'bar'", state: "found" }] },
            { kind: "calc", label: "newest entry", left: "1", op: "≤", right: "3", result: "true", verdict: "match", verdictText: "return 'bar'" },
          ],
        },
        {
          title: "set('foo', 'bar2', 4)",
          body:
            "Append again: `store['foo']` = `[(1, 'bar'), (4, 'bar2')]`. The history grows; nothing is overwritten.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "store",
              entries: [
                { key: "foo · 1", value: "'bar'" },
                { key: "foo · 4", value: "'bar2'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "get('foo', 4): 4 ≤ 4 → 'bar2'",
          body:
            "Scan from the newest: `4 <= 4` → true. Exact matches count, and the newest entry is examined first, so `'bar2'` wins immediately.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "store['foo'] (scanned newest → oldest)",
              entries: [
                { key: "foo · 1", value: "'bar'", state: "muted" },
                { key: "foo · 4", value: "'bar2'", state: "found" },
              ],
            },
            { kind: "calc", label: "newest entry", left: "4", op: "≤", right: "4", result: "true", verdict: "match", verdictText: "return 'bar2'" },
          ],
        },
        {
          title: "get('foo', 5): 4 ≤ 5 → 'bar2'",
          body:
            "`4 <= 5` → true on the first probe, so `'bar2'` is returned - the newest value at or before 5.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "store['foo']",
              entries: [
                { key: "foo · 1", value: "'bar'", state: "muted" },
                { key: "foo · 4", value: "'bar2'", state: "found" },
              ],
            },
            { kind: "calc", left: "4", op: "≤", right: "5", result: "true", verdict: "match", verdictText: "return 'bar2'" },
          ],
        },
        {
          title: "get('foo', 3): 4 ≤ 3 fails → keep scanning",
          body:
            "Now the fallback really matters. The newest entry is `4`: compute `4 <= 3` → false, skip it and move left.\n\nNext entry is `1`: `1 <= 3` → true → return `'bar'`. That is the value from before timestamp 4.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "probe 1", left: "4", op: "≤", right: "3", result: "false", verdict: "too-big", verdictText: "timestamp 4 is in the future → skip" },
            {
              kind: "hash",
              label: "store['foo']",
              entries: [
                { key: "foo · 1", value: "'bar'", state: "found" },
                { key: "foo · 4", value: "'bar2'", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "A miss: get('foo', 0) → \"\"",
          body:
            "If every timestamp is greater than the query - here `4 <= 0` and `1 <= 0` both fail - the loop ends without a match and `return \"\"` is reached.\n\nThe worst case walks the whole list, which is why the next approaches search instead.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "store['foo']",
              entries: [
                { key: "foo · 1", value: "'bar'", state: "muted" },
                { key: "foo · 4", value: "'bar2'", state: "muted" },
              ],
            },
            { kind: "answer", label: "get results", value: "'bar' · 'bar' · 'bar2' · 'bar2' · 'bar' · \"\"" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search by hand",
      tagline: "The list is sorted, so halve it: keep the best fitting value and move lo/hi like in any search.",
      time: "set O(1) · get O(log n)",
      space: "O(n)",
      pseudocode: [
        "store = {}                      # key -> [(timestamp, value), ...]",
        "set(key, value, timestamp):",
        "    store[key].append((timestamp, value))",
        "get(key, timestamp):",
        "    entries = store[key]        # sorted by timestamp",
        "    lo, hi, best = 0, len(entries) - 1, \"\"",
        "    while lo <= hi:",
        "        mid = (lo + hi) // 2",
        "        if entries[mid].timestamp <= timestamp:",
        "            best = entries[mid].value",
        "            lo = mid + 1        # maybe an answer further right",
        "        else:",
        "            hi = mid - 1        # too new, search left",
        "    return best",
      ],
      code: `class TimeMap:
    def __init__(self):
        self.store = {}

    def set(self, key, value, timestamp):
        self.store.setdefault(key, []).append((timestamp, value))

    def get(self, key, timestamp):
        entries = self.store.get(key, [])
        lo, hi, best = 0, len(entries) - 1, ""
        while lo <= hi:
            mid = (lo + hi) // 2
            if entries[mid][0] <= timestamp:
                best = entries[mid][1]
                lo = mid + 1
            else:
                hi = mid - 1
        return best`,
      steps: [
        {
          title: "Search in store['foo'] = [(1,'bar'), (4,'bar2')]",
          body:
            "We trace `get('foo', 3)`. `entries` has two sorted pairs, so the search window is the whole list: `lo = 0`, `hi = 1`, and `best = \"\"` remembers the last timestamp that fit.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "timestamps",
              values: [1, 4],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "array", label: "values", values: ["bar", "bar2"] },
            { kind: "vars", items: [{ name: "best", value: "\"\"" }, { name: "target", value: "3" }] },
          ],
        },
        {
          title: "mid = (0 + 1) // 2 = 0",
          body:
            "First compute the middle index - no decision yet: `(0 + 1) // 2 = 0`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "timestamps",
              values: [1, 4],
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0, tone: "accent" },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "0 + 1", op: "//", right: "2", result: "0" },
          ],
        },
        {
          title: "Compare 1 ≤ 3 → true",
          body:
            "`entries[0]` is `(1, 'bar')`. Compute `1 <= 3` → true: this entry is usable, and since timestamps grow to the right, an even better one may exist there.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "timestamps",
              values: [1, 4],
              states: { 0: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0, tone: "accent" },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "≤", right: "3", result: "true", verdict: "too-small", verdictText: "fits · maybe a later one fits too" },
          ],
        },
        {
          title: "Keep it: best = 'bar', lo = 1",
          body:
            "Record the candidate and move right: `best = 'bar'`, `lo = mid + 1 = 1`.\n\nNow `lo` and `hi` both point at index 1 - one entry left to test.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "timestamps",
              values: [1, 4],
              states: { 0: "found" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "'bar'", state: "found" }, { name: "lo", value: "1" }] },
          ],
        },
        {
          title: "mid = (1 + 1) // 2 = 1",
          body: "Second iteration: compute the new middle `(1 + 1) // 2 = 1`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "timestamps",
              values: [1, 4],
              pointers: [
                { name: "lo", index: 1 },
                { name: "mid", index: 1, tone: "accent" },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "1 + 1", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "Compare 4 ≤ 3 → false",
          body:
            "`entries[1]` is `(4, 'bar2')`. Compute `4 <= 3` → false - timestamp 4 is in the future for this query, so this entry and everything right of it is useless.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "timestamps",
              values: [1, 4],
              states: { 1: "compare" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "mid", index: 1, tone: "accent" },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "≤", right: "3", result: "false", verdict: "too-big", verdictText: "too new · discard" },
          ],
        },
        {
          title: "hi = 0 → the window is empty",
          body:
            "`hi = mid - 1 = 0`. The loop condition `lo <= hi` becomes `1 <= 0` → false, so the search stops.\n\n`best` still holds `'bar'` - the last value that fit.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "timestamps",
              values: [1, 4],
              states: { 0: "found", 1: "out" },
              pointers: [
                { name: "hi", index: 0 },
                { name: "lo", index: 1, tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "lo", value: "1" }, { name: "hi", value: "0" }, { name: "lo <= hi", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "Return best = 'bar'",
          body:
            "Two probes instead of two scans - and the list had only two entries. With a thousand timestamps it would be about ten probes instead of a thousand.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "array", label: "values", values: ["bar", "bar2"], states: { 0: "found", 1: "out" } },
            { kind: "answer", label: "get('foo', 3)", value: "'bar'", sub: "O(log n) probes" },
          ],
        },
      ],
    },
    {
      id: "bisect",
      name: "Sorted timestamps + bisect",
      tagline: "Keep parallel times/values lists and let bisect_right find the split point in one call.",
      time: "set O(1) · get O(log n)",
      space: "O(n)",
      pseudocode: [
        "store = {}                          # key -> (times, values)",
        "set(key, value, timestamp):",
        "    times, values = store.setdefault(key, ([], []))",
        "    times.append(timestamp); values.append(value)",
        "get(key, timestamp):",
        "    if key not in store: return \"\"",
        "    times, values = store[key]",
        "    i = bisect_right(times, timestamp)    # number of times <= timestamp",
        "    return values[i - 1] if i > 0 else \"\"",
      ],
      code: `import bisect

class TimeMap:
    def __init__(self):
        self.store = {}

    def set(self, key, value, timestamp):
        times, values = self.store.setdefault(key, ([], []))
        times.append(timestamp)
        values.append(value)

    def get(self, key, timestamp):
        if key not in self.store:
            return ""
        times, values = self.store[key]
        i = bisect.bisect_right(times, timestamp)
        return values[i - 1] if i > 0 else ""`,
      steps: [
        {
          title: "set('foo', 'bar', 1): times [1], values ['bar']",
          body:
            "Two parallel lists per key: `times` stays sorted because timestamps arrive increasing, and `values[k]` is the value stored at `times[k]`.\n\nThe first set appends to both: `times = [1]`, `values = ['bar']`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "times['foo']", values: [1], states: { 0: "active" } },
            { kind: "array", label: "values['foo']", values: ["bar"], states: { 0: "active" } },
          ],
        },
        {
          title: "get('foo', 1): bisect_right([1], 1)",
          body:
            "`bisect_right` counts how many timestamps are `<= 1`: it compares `times[0] = 1 <= 1` → true, so it moves past index 0 and returns `i = 1`.\n\n`i` is the number of usable entries - the answer is the one just before it.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "times['foo']",
              values: [1],
              states: { 0: "found" },
              caption: "1 ≤ 1 → included",
            },
            { kind: "calc", label: "probe", left: "1", op: "≤", right: "1", result: "true", verdict: "match", verdictText: "i moves past index 0" },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "i = 1 → values[0] = 'bar'",
          body:
            "Compute the index: `i - 1 = 0`. Then `values[0]` is `'bar'`.\n\nThe `if i > 0` guard is what protects against an empty prefix.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "index", left: "1", op: "−", right: "1", result: "0" },
            { kind: "array", label: "values['foo']", values: ["bar"], states: { 0: "found" } },
          ],
        },
        {
          title: "set('foo', 'bar2', 4) → times [1, 4]",
          body:
            "The second set appends `4` to `times` and `'bar2'` to `values`. Index `k` still lines up across both lists: `times[1] = 4` ↔ `values[1] = 'bar2'`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "times['foo']", values: [1, 4], states: { 1: "active" } },
            { kind: "array", label: "values['foo']", values: ["bar", "bar2"], states: { 1: "active" } },
          ],
        },
        {
          title: "get('foo', 3): 1 ≤ 3 yes, 4 ≤ 3 no → i = 1",
          body:
            "`bisect_right` probes the sorted times: `1 <= 3` → keep going, `4 <= 3` → stop. Everything from index 1 on is too new, so `i = 1`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "times['foo']",
              values: [1, 4],
              states: { 0: "found", 1: "compare" },
              caption: "found = included · compare = first too-new value",
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "times[0] = 1 ≤ 3", value: "yes", state: "found" }, { name: "times[1] = 4 ≤ 3", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "i = 1 → values[0] = 'bar'",
          body:
            "The split point says one entry is usable; the last of them is `values[i - 1] = values[0] = 'bar'`.\n\nThis single call replaced the whole scan loop.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "index", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "array",
              label: "values['foo']",
              values: ["bar", "bar2"],
              states: { 0: "found", 1: "out" },
            },
          ],
        },
        {
          title: "get('foo', 4): both ≤ 4 → i = 2 → 'bar2'",
          body:
            "`1 <= 4` and `4 <= 4` are both true, so `bisect_right` returns `i = 2` - one past the end. Then `values[2 - 1] = values[1] = 'bar2'`.\n\n`get('foo', 5)` gives the same `i = 2`: timestamp 4 is still the newest ≤ 5.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "times['foo']",
              values: [1, 4],
              states: { 0: "found", 1: "found" },
              caption: "all timestamps ≤ 4 → i = 2",
            },
            { kind: "array", label: "values['foo']", values: ["bar", "bar2"], states: { 0: "out", 1: "found" } },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "return", value: "'bar2'", state: "found" }] },
          ],
        },
        {
          title: "get('foo', 0): i = 0 → \"\"",
          body:
            "No timestamp is `<= 0`, so `i = 0`. The guard `if i > 0` is false and `\"\"` is returned - the only branch that produces an empty answer. A key that was never set returns `\"\"` even earlier, from the `key not in store` check.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "times['foo']",
              values: [1, 4],
              states: { 0: "out", 1: "out" },
            },
            { kind: "vars", items: [{ name: "i", value: "0", state: "muted" }, { name: "i > 0", value: "false", state: "muted" }] },
            {
              kind: "answer",
              label: "get results",
              value: "'bar' · 'bar' · 'bar2' · 'bar2' · 'bar' · \"\"",
              sub: "O(1) set · O(log n) get",
            },
          ],
        },
      ],
    },
  ],
};
