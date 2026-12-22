import type { Lesson } from "../../lib/types";

export const designLogStorageSystem: Lesson = {
  question: 635,
  statement:
    "Design a `LogSystem` that stores logs as `(id, timestamp)` pairs, where a timestamp is the fixed-width string `Year:Month:Day:Hour:Minute:Second` (for example `2017:01:01:23:59:59`). `put(id, timestamp)` stores a log. `retrieve(start, end, granularity)` returns the ids of every log whose timestamp, truncated to the given granularity, lies between `start` and `end` inclusive - lower-order fields are ignored. The ids may be returned in any order.",
  example: {
    input:
      'ops = ["put", "put", "put", "retrieve", "retrieve"], args = [[1, "2017:01:01:23:59:59"], [2, "2017:01:01:22:59:59"], [3, "2016:01:01:00:00:00"], ["2016:01:01:01:01:01", "2017:01:01:23:00:00", "Year"], ["2016:01:01:01:01:01", "2017:01:01:23:00:00", "Hour"]]',
    output: "[1, 2, 3] then [1, 2]",
    explanation:
      "Year keeps only 2016/2017, so all three logs match. Hour keeps 13 characters: log 3 (2016:01:01:00) is before the start 2016:01:01:01, so only logs 1 and 2 remain. No particular order is required.",
  },
  tags: ["Design", "String", "Ordered Set"],
  approaches: [
    {
      id: "store-and-scan",
      name: "Store and scan",
      tagline: "Keep every log in a list and re-check all of them on each retrieve.",
      time: "put O(1) · retrieve O(n + d log d)",
      space: "O(n)",
      pseudocode: [
        "logs = []                    # (id, timestamp)",
        "size = {Year: 4, Month: 7, Day: 10, Hour: 13, Minute: 16, Second: 19}",
        "put(id, ts): logs.append((id, ts))",
        "retrieve(start, end, gra):",
        "    i = size[gra]",
        "    begin, finish = start[:i], end[:i]",
        "    found = []",
        "    for id, ts in logs:",
        "        if begin <= ts[:i] <= finish:",
        "            found.append(id)",
        "    return sorted(found)",
      ],
      code: `class LogSystem:
    def __init__(self):
        self.logs = []
        self.size = {"Year": 4, "Month": 7, "Day": 10,
                     "Hour": 13, "Minute": 16, "Second": 19}
    def put(self, id, timestamp):
        self.logs.append((id, timestamp))
    def retrieve(self, start, end, gra):
        i = self.size[gra]
        begin, finish = start[:i], end[:i]
        found = [id for id, ts in self.logs if begin <= ts[:i] <= finish]
        return sorted(found)`,
      steps: [
        {
          title: "put() appends - nothing more",
          body:
            "A log is just an id plus a fixed-width timestamp. `put` stores the pair in a plain list, so it costs O(1) - no parsing, no sorting.\n\nAfter the three calls the list holds logs 1, 2 and 3 in arrival order.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "logs  (id, timestamp)",
              rows: [
                ["1", "2017:01:01:23:59:59"],
                ["2", "2017:01:01:22:59:59"],
                ["3", "2016:01:01:00:00:00"],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited" },
              caption: "appended in call order",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Year → i = 4",
          body:
            "`retrieve` starts by translating the granularity into a prefix length. `Year` keeps 4 characters: `size['Year'] = 4`.\n\nEvery timestamp and both bounds will be cut to this same length before comparing.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "granularity", value: "Year" },
                { name: "i", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Truncate the two bounds",
          body:
            "`start[:4]` = `2016` and `end[:4]` = `2017`. The ignored fields (month, day, hour...) simply disappear, so `2017:01:02:...` and `2017:12:31:...` both become the string `2017`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "begin", value: "2016" },
                { name: "finish", value: "2017" },
              ],
            },
          ],
        },
        {
          title: "Log 1: 2016 ≤ 2017 ≤ 2017",
          body:
            "For each stored log we compare its truncated timestamp with the range. Log 1's prefix is `2017`: it is ≥ `2016` and ≤ `2017`, so the test is True and its id is kept.\n\nThis is a chain - the prefix must sit between both bounds, not just below one of them.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "logs  (id, timestamp)",
              rows: [
                ["1", "2017:01:01:23:59:59"],
                ["2", "2017:01:01:22:59:59"],
                ["3", "2016:01:01:00:00:00"],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "begin", value: "2016" },
                { name: "ts[:4]", value: "2017", state: "active" },
                { name: "finish", value: "2017" },
                { name: "in range", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Logs 2 and 3 match too",
          body:
            "Log 2 (`2017`) also sits in [`2016`, `2017`], and log 3 (`2016`) lands exactly on the lower bound - inclusive, so it counts.\n\nAll three ids are appended: `found = [1, 2, 3]`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "logs  (id, timestamp)",
              rows: [
                ["1", "2017:01:01:23:59:59"],
                ["2", "2017:01:01:22:59:59"],
                ["3", "2016:01:01:00:00:00"],
              ],
              states: {
                "0,0": "found",
                "1,0": "found",
                "2,0": "found",
              },
            },
            {
              kind: "array",
              label: "found",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "sorted(found) → [1, 2, 3]",
          body:
            "The problem accepts any order, but the reference returns the ids sorted: `sorted([1, 2, 3]) = [1, 2, 3]`.\n\nThat is the whole Year query - every log compared once, at most n string comparisons.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "retrieve Year", value: "[1, 2, 3]", sub: "all three logs in range" },
          ],
        },
        {
          title: "Hour → i = 13",
          body:
            "Now the same range with `granularity = \"Hour\"`. The prefix length jumps to 13 - `2017:01:01:23` - so year, month, day and hour all matter.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "granularity", value: "Hour" },
                { name: "i", value: "13", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Truncate to the hour",
          body:
            "`start[:13]` = `2016:01:01:01` and `end[:13]` = `2017:01:01:23`. Minutes and seconds are now ignored on both sides.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "begin", value: "2016:01:01:01" },
                { name: "finish", value: "2017:01:01:23" },
              ],
            },
          ],
        },
        {
          title: "Log 3 falls before the range",
          body:
            "Log 3's prefix is `2016:01:01:00`. Compare it with the lower bound: `00` < `01` at the hour field, so the log is outside and its id is not appended.\n\nLogs 1 and 2 start with `2017:01:01:23` and `2017:01:01:22` - both inside.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "logs  (id, timestamp)",
              rows: [
                ["1", "2017:01:01:23:59:59"],
                ["2", "2017:01:01:22:59:59"],
                ["3", "2016:01:01:00:00:00"],
              ],
              states: {
                "0,0": "found",
                "1,0": "found",
                "2,0": "out",
                "2,1": "out",
              },
            },
            {
              kind: "calc",
              label: "log 3 prefix vs start",
              left: "2016:01:01:00",
              op: "<",
              right: "2016:01:01:01",
              result: "True",
              verdict: "too-small",
              verdictText: "before the range → dropped",
            },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "Only ids 1 and 2 survived, so `sorted(found) = [1, 2]`.\n\nEvery retrieve scans all n logs; the sort only touches the d matches. With at most 500 operations that is plenty fast - the next approaches remove the scan.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "retrieve Hour", value: "[1, 2]", sub: "log 3 excluded" },
          ],
        },
      ],
    },
    {
      id: "sorted-bisect",
      name: "Sorted timestamps + binary search",
      tagline: "Keep the logs sorted by timestamp, then cut the range out with two bisects instead of scanning.",
      time: "put O(n) · retrieve O(log n + d log d)",
      space: "O(n)",
      pseudocode: [
        "logs = []                    # sorted (timestamp, id)",
        "size = {Year: 4, Month: 7, Day: 10, Hour: 13, Minute: 16, Second: 19}",
        "put(id, ts): insort(logs, (ts, id))",
        "retrieve(start, end, gra):",
        "    i = size[gra]",
        "    begin, finish = start[:i], end[:i]",
        "    lo = bisect_left(logs, (begin, -1))",
        "    hi = bisect_left(logs, (finish + \"~\", -1))",
        "    return sorted(id for ts, id in logs[lo:hi])",
      ],
      code: `from bisect import bisect_left, insort
class LogSystem:
    def __init__(self):
        self.logs = []
        self.size = {"Year": 4, "Month": 7, "Day": 10,
                     "Hour": 13, "Minute": 16, "Second": 19}
    def put(self, id, timestamp):
        insort(self.logs, (timestamp, id))
    def retrieve(self, start, end, gra):
        i = self.size[gra]
        begin, finish = start[:i], end[:i]
        lo = bisect_left(self.logs, (begin, -1))
        hi = bisect_left(self.logs, (finish + "~", -1))
        return sorted(id for _, id in self.logs[lo:hi])`,
      steps: [
        {
          title: "put() inserts in sorted order",
          body:
            "Instead of appending, `insort` keeps the list ordered by `(timestamp, id)`. After the three calls the order is by time, not by arrival.\n\nInsertion shifts elements, so put costs O(n) - that is the price of a sorted list.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "logs · values are ids, labels are timestamps",
              values: [3, 2, 1],
              indexLabels: ["2016:01:01:00:00:00", "2017:01:01:22:59:59", "2017:01:01:23:59:59"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
          ],
        },
        {
          title: "Year → i = 4",
          body:
            "As before, the granularity decides how many characters are compared. Year keeps 4.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "granularity", value: "Year" }, { name: "i", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Truncate the bounds",
          body:
            "`begin = start[:4] = 2016` and `finish = end[:4] = 2017`. These prefixes are what the bisects will search for.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "begin", value: "2016" },
                { name: "finish", value: "2017" },
              ],
            },
          ],
        },
        {
          title: "lo = first timestamp ≥ 2016",
          body:
            "`bisect_left` returns the first index whose `(timestamp, id)` is not smaller than the key `(2016, -1)`. The earliest log starts with `2016:...`, which is greater than the bare prefix `2016`, so nothing is skipped: `lo = 0`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "logs · values are ids, labels are timestamps",
              values: [3, 2, 1],
              indexLabels: ["2016:01:01:00:00:00", "2017:01:01:22:59:59", "2017:01:01:23:59:59"],
              pointers: [{ name: "lo", index: 0 }],
            },
          ],
        },
        {
          title: "hi = first timestamp ≥ 2017~",
          body:
            "For the upper end we search for `(2017~, -1)`. The character `~` sorts after every digit and after `:`, so every timestamp that starts with `2017` is smaller than this key - and here no log is ≥ it.\n\nTherefore `hi = 3`, one past the last log.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "logs · values are ids, labels are timestamps",
              values: [3, 2, 1],
              indexLabels: ["2016:01:01:00:00:00", "2017:01:01:22:59:59", "2017:01:01:23:59:59"],
              caption: "hi = 3 - one past the last log (the half-open bound 2017~)",
            },
          ],
        },
        {
          title: "Slice, sort, return [1, 2, 3]",
          body:
            "`logs[0:3]` holds every log, in time order: ids `[3, 2, 1]`. Sorting the ids gives `[1, 2, 3]`.\n\nTwo bisects replaced the full scan - only the matched slice is touched.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "logs[lo:hi]",
              values: [3, 2, 1],
              indexLabels: ["2016:01:01:00:00:00", "2017:01:01:22:59:59", "2017:01:01:23:59:59"],
              window: { from: 0, to: 2 },
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "retrieve Year", value: "[1, 2, 3]", sub: "sorted ids of the slice" },
          ],
        },
        {
          title: "Hour → i = 13",
          body:
            "Repeat with `granularity = \"Hour\"`: only the first 13 characters of every timestamp and bound are compared.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "granularity", value: "Hour" }, { name: "i", value: "13", state: "active" }] },
          ],
        },
        {
          title: "Truncate to the hour",
          body:
            "`begin = 2016:01:01:01` and `finish = 2017:01:01:23`. Compare these with the stored prefixes.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "begin", value: "2016:01:01:01" },
                { name: "finish", value: "2017:01:01:23" },
              ],
            },
          ],
        },
        {
          title: "lo skips log 3: 2016:01:01:00 < start",
          body:
            "Log 3's prefix is `2016:01:01:00` - smaller than the key `2016:01:01:01`, so `bisect_left` skips it and lands on index 1.\n\nA log outside the range is never even looked at afterwards.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "logs · values are ids, labels are timestamps",
              values: [3, 2, 1],
              indexLabels: ["2016:01:01:00:00:00", "2017:01:01:22:59:59", "2017:01:01:23:59:59"],
              pointers: [{ name: "lo", index: 1 }],
              states: { 0: "out" },
            },
            {
              kind: "calc",
              label: "log 3 prefix vs start",
              left: "2016:01:01:00",
              op: "<",
              right: "2016:01:01:01",
              result: "True",
              verdict: "too-small",
              verdictText: "bisect moves past it",
            },
          ],
        },
        {
          title: "hi = 3 for the end key",
          body:
            "The key is `2017:01:01:23~`. Both remaining logs (`2017:01:01:22...` and `2017:01:01:23...`) are smaller, so `hi = 3`.\n\nHad the end been `2017:01:01:22:00:00`, `hi` would be 2 and log 1 would be excluded too.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "logs · values are ids, labels are timestamps",
              values: [3, 2, 1],
              indexLabels: ["2016:01:01:00:00:00", "2017:01:01:22:59:59", "2017:01:01:23:59:59"],
              pointers: [
                { name: "lo", index: 1 },
              ],
              caption: "hi = 3 - one past the last log",
            },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "`logs[1:3]` has ids `[2, 1]`; sorted that is `[1, 2]`.\n\nretrieve is now O(log n + d log d) - the scan over unrelated logs is gone.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "logs[lo:hi]",
              values: [3, 2, 1],
              indexLabels: ["2016:01:01:00:00:00", "2017:01:01:22:59:59", "2017:01:01:23:59:59"],
              window: { from: 1, to: 2 },
              states: { 0: "out", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "retrieve Hour", value: "[1, 2]", sub: "log 3 excluded" },
          ],
        },
      ],
    },
    {
      id: "granularity-index",
      name: "Per-granularity index",
      tagline: "Pre-sort one index per granularity so a retrieve is two bisects on short keys and nothing else.",
      time: "put O(n) · retrieve O(log n + d log d)",
      space: "O(n)",
      pseudocode: [
        "size = {Year: 4, Month: 7, Day: 10, Hour: 13, Minute: 16, Second: 19}",
        "index = {gra: [] for gra in size}      # sorted (prefix, id)",
        "put(id, ts):",
        "    for gra, i in size.items():",
        "        insort(index[gra], (ts[:i], id))",
        "retrieve(start, end, gra):",
        "    entries, i = index[gra], size[gra]",
        "    lo = bisect_left(entries, (start[:i], -1))",
        "    hi = bisect_left(entries, (end[:i] + \"~\", -1))",
        "    return sorted(id for _, id in entries[lo:hi])",
      ],
      code: `from bisect import bisect_left, insort
class LogSystem:
    size = {"Year": 4, "Month": 7, "Day": 10,
            "Hour": 13, "Minute": 16, "Second": 19}
    def __init__(self):
        self.index = {gra: [] for gra in self.size}
    def put(self, id, timestamp):
        for gra, i in self.size.items():
            insort(self.index[gra], (timestamp[:i], id))
    def retrieve(self, start, end, gra):
        entries, i = self.index[gra], self.size[gra]
        lo = bisect_left(entries, (start[:i], -1))
        hi = bisect_left(entries, (end[:i] + "~", -1))
        return sorted(id for _, id in entries[lo:hi])`,
      steps: [
        {
          title: "put(1) fills six indexes",
          body:
            "Each log is inserted into **every** granularity's index, keyed by its truncated timestamp. Six sorted insertions instead of one append - put becomes the expensive operation.\n\nThe same log 1 appears in all six buckets under different-length keys.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "index[gra]  ·  (prefix, id)",
              entries: [
                { key: "Year", value: "(2017, 1)", state: "new" },
                { key: "Month", value: "(2017:01, 1)", state: "new" },
                { key: "Day", value: "(2017:01:01, 1)", state: "new" },
                { key: "Hour", value: "(2017:01:01:23, 1)", state: "new" },
                { key: "Minute", value: "(2017:01:01:23:59, 1)", state: "new" },
                { key: "Second", value: "(2017:01:01:23:59:59, 1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "put(2) and put(3) keep buckets sorted",
          body:
            "After all three puts each bucket is a sorted list of `(prefix, id)`. Here are the Year and Hour buckets - notice that inside a bucket equal prefixes are ordered by id.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "index[gra]  ·  (prefix, id)",
              entries: [
                { key: "Year", value: "[(2016, 3), (2017, 1), (2017, 2)]", state: "active" },
                { key: "Hour", value: "[(2016:01:01:00, 3), (2017:01:01:22, 2), (2017:01:01:23, 1)]", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "Month", value: "3 entries" },
                { name: "Day", value: "3 entries" },
                { name: "Minute", value: "3 entries" },
                { name: "Second", value: "3 entries" },
              ],
            },
          ],
        },
        {
          title: "Year: entries = index['Year'], i = 4",
          body:
            "A retrieve now picks one bucket and one prefix length. Only the Year bucket is touched - the other five indexes are irrelevant.\n\nBecause the keys are already truncated, no slicing happens during the bisects.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "index['Year']  ·  (prefix, id)",
              values: ["(2016, 3)", "(2017, 1)", "(2017, 2)"],
            },
            { kind: "vars", items: [{ name: "i", value: "4", state: "active" }] },
          ],
        },
        {
          title: "lo = first entry ≥ (2016, -1)",
          body:
            "The first entry `(2016, 3)` is already greater than the key `(2016, -1)` (same prefix, larger id), so the lower bound is `lo = 0`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "index['Year']  ·  (prefix, id)",
              values: ["(2016, 3)", "(2017, 1)", "(2017, 2)"],
              pointers: [{ name: "lo", index: 0 }],
            },
          ],
        },
        {
          title: "hi = first entry ≥ (2017~, -1)",
          body:
            "`2017~` is greater than `2017`, so every entry with prefix `2017` stays below the key. Nothing qualifies as ≥ it: `hi = 3`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "index['Year']  ·  (prefix, id)",
              values: ["(2016, 3)", "(2017, 1)", "(2017, 2)"],
              caption: "hi = 3 - one past the last entry",
            },
          ],
        },
        {
          title: "Slice and sort → [1, 2, 3]",
          body:
            "`entries[0:3]` holds ids `[3, 1, 2]`, sorted into `[1, 2, 3]`.\n\nTwo binary searches plus a sort of d ids - and not a single log outside the range was ever compared.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "index['Year'][lo:hi]",
              values: ["(2016, 3)", "(2017, 1)", "(2017, 2)"],
              window: { from: 0, to: 2 },
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "retrieve Year", value: "[1, 2, 3]", sub: "ids of the slice, sorted" },
          ],
        },
        {
          title: "Hour: entries = index['Hour'], i = 13",
          body:
            "The same retrieve at Hour granularity reads a different bucket - the one whose keys already include the hour.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "index['Hour']  ·  (prefix, id)",
              values: ["(2016:01:01:00, 3)", "(2017:01:01:22, 2)", "(2017:01:01:23, 1)"],
            },
            { kind: "vars", items: [{ name: "i", value: "13", state: "active" }] },
          ],
        },
        {
          title: "lo skips the 2016 entry",
          body:
            "Key `(2016:01:01:01, -1)`: the first entry `2016:01:01:00` is smaller, so `bisect_left` returns 1.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "index['Hour']  ·  (prefix, id)",
              values: ["(2016:01:01:00, 3)", "(2017:01:01:22, 2)", "(2017:01:01:23, 1)"],
              pointers: [{ name: "lo", index: 1 }],
              states: { 0: "out" },
            },
            {
              kind: "calc",
              label: "first entry vs start",
              left: "2016:01:01:00",
              op: "<",
              right: "2016:01:01:01",
              result: "True",
              verdict: "too-small",
              verdictText: "bisect moves past it",
            },
          ],
        },
        {
          title: "hi = 3 for the hour end key",
          body:
            "The end key is `(2017:01:01:23~, -1)`: both remaining entries are smaller, so `hi = 3` and the slice is `entries[1:3]`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "index['Hour']  ·  (prefix, id)",
              values: ["(2016:01:01:00, 3)", "(2017:01:01:22, 2)", "(2017:01:01:23, 1)"],
              pointers: [
                { name: "lo", index: 1 },
              ],
              caption: "hi = 3 - one past the last log",
            },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "Slice ids `[2, 1]`, sort, return `[1, 2]`.\n\nThis design pays at put time and wins at retrieve time - ideal when queries dominate writes.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "index['Hour'][lo:hi]",
              values: ["(2016:01:01:00, 3)", "(2017:01:01:22, 2)", "(2017:01:01:23, 1)"],
              window: { from: 1, to: 2 },
              states: { 0: "out", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "retrieve Hour", value: "[1, 2]", sub: "log 3 excluded" },
          ],
        },
      ],
    },
  ],
};
