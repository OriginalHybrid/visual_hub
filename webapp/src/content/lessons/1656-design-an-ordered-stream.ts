import type { Lesson } from "../../lib/types";

export const designAnOrderedStream: Lesson = {
  question: 1656,
  statement:
    "Design a stream of `n` `(idKey, value)` pairs that arrive in arbitrary order, where `idKey` is an integer from 1 to `n`. `insert(idKey, value)` stores the pair and returns the largest list of consecutive values in increasing `idKey` order, starting from the smallest `idKey` that has not been returned yet.",
  example: {
    input: `["OrderedStream", "insert", "insert", "insert", "insert", "insert"]
[[5], [3, "ccccc"], [1, "aaaaa"], [2, "bbbbb"], [5, "eeeee"], [4, "ddddd"]]`,
    output: `[null, [], ["aaaaa"], ["bbbbb", "ccccc"], [], ["ddddd", "eeeee"]]`,
    explanation:
      "Id 3 arrives first, but it cannot be returned before 1 and 2. Once 1 arrives its prefix is returned, then 2 completes 2-3, and finally 4 completes 4-5.",
  },
  tags: ["Array", "Hash Table", "Design", "Data Stream"],
  approaches: [
    {
      id: "rescan-prefix",
      name: "Rescan from id 1",
      tagline:
        "Store the pairs in a dict, and after every insert rebuild the consecutive run from id 1, returning only the fresh part.",
      time: "O(n²) total",
      space: "O(n)",
      pseudocode: [
        "class OrderedStream:",
        "    __init__(n): stored = {}; returned = 0",
        "    insert(idKey, value):",
        "        stored[idKey] = value",
        "        stream = values at k = 1, 2, ... while k in stored",
        "        fresh = stream[returned:]    # skip already returned values",
        "        returned = len(stream)",
        "        return fresh",
      ],
      code: `class OrderedStream:
    def __init__(self, n):
        self.stored = {}
        self.returned = 0

    def insert(self, idKey, value):
        self.stored[idKey] = value
        stream = []
        k = 1
        while k in self.stored:
            stream.append(self.stored[k])
            k += 1
        fresh = stream[self.returned:]
        self.returned = len(stream)
        return fresh`,
      steps: [
        {
          title: "Empty stream, returned = 0",
          body:
            "`stored` maps each id to its value, and `returned` counts how many leading ids were already handed back. Both start empty.\n\nThe widget shows the five id slots - nothing has arrived yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "stored", entries: [], emptyHint: "no pairs yet" },
            {
              kind: "array",
              label: "ids 1..5",
              values: ["-", "-", "-", "-", "-"],
              indexLabels: ["1", "2", "3", "4", "5"],
              caption: "cell i will hold the value for id i",
            },
            { kind: "vars", items: [{ name: "returned", value: "0" }] },
          ],
        },
        {
          title: "insert(3, ccccc): store the pair",
          body:
            "Pairs arrive out of order, so id 3 lands while 1 and 2 are still missing. Storing is just `stored[3] = \"ccccc\"` - the cell lights up.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ids 1..5",
              values: ["-", "-", "ccccc", "-", "-"],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 2: "active" },
              pointers: [{ name: "idKey", index: 2 }],
            },
            { kind: "hash", label: "stored", entries: [{ key: "3", value: "ccccc", state: "new" }] },
          ],
        },
        {
          title: "Rescan 1 → stops at the first gap",
          body:
            "The rescan starts at `k = 1`: it is not in `stored`, so the while loop exits immediately and `stream = []`.\n\n`fresh = stream[0:] = []`, so `insert` returns the empty list - id 3 has to wait for its predecessors.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ids 1..5",
              values: ["-", "-", "ccccc", "-", "-"],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "compare", 2: "visited" },
              pointers: [{ name: "k", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "stream", value: "[]" },
                { name: "fresh", value: "[]", state: "muted" },
                { name: "returned", value: "0" },
              ],
            },
          ],
        },
        {
          title: "insert(1, aaaaa): prefix of length 1",
          body:
            "Now `k = 1` is present, so `stream = [\"aaaaa\"]`; `k = 2` is missing and the loop stops.\n\n`fresh = stream[0:] = [\"aaaaa\"]` and `returned` becomes `len(stream) = 1`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "ids 1..5",
              values: ["aaaaa", "-", "ccccc", "-", "-"],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "found", 1: "compare", 2: "visited" },
              pointers: [{ name: "k", index: 1 }],
            },
            {
              kind: "hash",
              label: "stored",
              entries: [
                { key: "1", value: "aaaaa", state: "found" },
                { key: "3", value: "ccccc" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "stream", value: `["aaaaa"]` },
                { name: "fresh", value: `["aaaaa"]`, state: "found" },
                { name: "returned", value: "1" },
              ],
            },
          ],
        },
        {
          title: "insert(2, bbbbb): three in a row",
          body:
            "The scan runs over 1 (aaaaa), 2 (bbbbb) and 3 (ccccc), stopping at the missing 4: `stream` has length 3.\n\n`returned` was 1, so `fresh = stream[1:] = [\"bbbbb\", \"ccccc\"]` - aaaaa is skipped because it was already returned. `returned` becomes 3.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "ids 1..5",
              values: ["aaaaa", "bbbbb", "ccccc", "-", "-"],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "k", index: 3 }],
            },
            {
              kind: "hash",
              label: "stored",
              entries: [
                { key: "1", value: "aaaaa" },
                { key: "2", value: "bbbbb" },
                { key: "3", value: "ccccc" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "stream", value: "length 3" },
                { name: "fresh", value: `["bbbbb", "ccccc"]`, state: "found" },
                { name: "returned", value: "3" },
              ],
            },
          ],
        },
        {
          title: "insert(5, eeeee): hole at 4 blocks it",
          body:
            "Id 5 is stored, but the rescan still stops at the missing id 4, so `stream` keeps length 3.\n\n`fresh = stream[3:] = []` - nothing can be released yet, even though 5 exists.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ids 1..5",
              values: ["aaaaa", "bbbbb", "ccccc", "-", "eeeee"],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "compare", 4: "active" },
              pointers: [{ name: "k", index: 3 }],
            },
            {
              kind: "hash",
              label: "stored",
              entries: [
                { key: "1", value: "aaaaa", state: "muted" },
                { key: "2", value: "bbbbb", state: "muted" },
                { key: "3", value: "ccccc", state: "muted" },
                { key: "5", value: "eeeee", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "stream", value: "length 3" },
                { name: "fresh", value: "[]", state: "muted" },
                { name: "returned", value: "3" },
              ],
            },
          ],
        },
        {
          title: "insert(4, ddddd): the last gap closes",
          body:
            "With every id from 1 to 5 present, the rescan builds the full list `[\"aaaaa\", \"bbbbb\", \"ccccc\", \"ddddd\", \"eeeee\"]` of length 5.\n\n`fresh = stream[3:] = [\"ddddd\", \"eeeee\"]` and `returned` jumps to 5.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "ids 1..5",
              values: ["aaaaa", "bbbbb", "ccccc", "ddddd", "eeeee"],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "stream", value: "length 5" },
                { name: "fresh", value: `["ddddd", "eeeee"]`, state: "found" },
                { name: "returned", value: "5" },
              ],
            },
          ],
        },
        {
          title: "All calls answered",
          body:
            "The six returns are `[null, [], [\"aaaaa\"], [\"bbbbb\", \"ccccc\"], [], [\"ddddd\", \"eeeee\"]]` - `null` is the constructor.\n\nEvery insert re-walks the same prefix from id 1, so `n` inserts cost O(n²) in total. The next approaches remove that waste.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              value: `[null, [], ["aaaaa"], ["bbbbb", "ccccc"], [], ["ddddd", "eeeee"]]`,
              sub: "returned values, constructor included",
            },
          ],
        },
      ],
    },
    {
      id: "pointer-dict",
      name: "Pointer + dictionary",
      tagline:
        "Keep one pointer at the next id owed and walk forward only while that id exists - no rescanning ever.",
      time: "O(1) amortized per insert",
      space: "O(n)",
      pseudocode: [
        "class OrderedStream:",
        "    __init__(n): stored = {}; ptr = 1",
        "    insert(idKey, value):",
        "        stored[idKey] = value",
        "        chunk = []",
        "        while ptr in stored:",
        "            chunk.append(stored[ptr])",
        "            ptr += 1",
        "        return chunk",
      ],
      code: `class OrderedStream:
    def __init__(self, n):
        self.stored = {}
        self.ptr = 1

    def insert(self, idKey, value):
        self.stored[idKey] = value
        chunk = []
        while self.ptr in self.stored:
            chunk.append(self.stored[self.ptr])
            self.ptr += 1
        return chunk`,
      steps: [
        {
          title: "ptr = 1: the next id we owe",
          body:
            "Instead of remembering what was already returned, keep a single pointer at the **smallest id not yet returned**. Ids below `ptr` are done forever.\n\n`stored` still holds the arrivals, and initially nothing has arrived.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "stored", entries: [], emptyHint: "no pairs yet" },
            {
              kind: "array",
              label: "ids 1..5",
              values: ["-", "-", "-", "-", "-"],
              indexLabels: ["1", "2", "3", "4", "5"],
            },
            { kind: "vars", items: [{ name: "ptr", value: "1", state: "active" }] },
          ],
        },
        {
          title: "insert(3, ccccc): ptr is blocked",
          body:
            "Store id 3, then check the pointer: `1 in stored` is false, so the while body never runs and `chunk = []`.\n\nId 3 stays parked - the pointer refuses to skip the gap at 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ids 1..5",
              values: ["-", "-", "ccccc", "-", "-"],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "compare", 2: "active" },
              pointers: [{ name: "ptr", index: 0 }],
            },
            { kind: "hash", label: "stored", entries: [{ key: "3", value: "ccccc", state: "new" }] },
            { kind: "vars", items: [{ name: "chunk", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "insert(1, aaaaa): ptr drains one",
          body:
            "Now `1 in stored` is true: append `stored[1] = \"aaaaa\"`, advance `ptr` to 2, then check again - 2 is absent, so the loop stops.\n\nReturn `[\"aaaaa\"]`. The pointer moved forward, never back.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ids 1..5",
              values: ["aaaaa", "-", "ccccc", "-", "-"],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "found", 1: "compare", 2: "visited" },
              pointers: [{ name: "ptr", index: 1 }],
            },
            {
              kind: "hash",
              label: "stored",
              entries: [
                { key: "1", value: "aaaaa", state: "found" },
                { key: "3", value: "ccccc" },
              ],
            },
            { kind: "vars", items: [{ name: "chunk", value: `["aaaaa"]`, state: "found" }, { name: "ptr", value: "2" }] },
          ],
        },
        {
          title: "insert(2, bbbbb): drain 2 and 3",
          body:
            "`ptr = 2` is present: take bbbbb, `ptr` becomes 3 - also present: take ccccc, `ptr` becomes 4 - absent, stop.\n\nReturn `[\"bbbbb\", \"ccccc\"]`. Two values came out in one call because the pointer walked a consecutive run.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ids 1..5",
              values: ["aaaaa", "bbbbb", "ccccc", "-", "-"],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "muted", 1: "found", 2: "found", 3: "compare" },
              pointers: [{ name: "ptr", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "chunk", value: `["bbbbb", "ccccc"]`, state: "found" },
                { name: "ptr", value: "4" },
              ],
            },
          ],
        },
        {
          title: "insert(5, eeeee): ptr still blocked",
          body:
            "Store 5, but the pointer sits at 4, which is missing - the while condition fails and `chunk = []`.\n\nNo matter how many high ids arrive, nothing passes a gap at the pointer.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ids 1..5",
              values: ["aaaaa", "bbbbb", "ccccc", "-", "eeeee"],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "compare", 4: "active" },
              pointers: [{ name: "ptr", index: 3 }],
            },
            {
              kind: "hash",
              label: "stored",
              entries: [
                { key: "1", value: "aaaaa", state: "muted" },
                { key: "2", value: "bbbbb", state: "muted" },
                { key: "3", value: "ccccc", state: "muted" },
                { key: "5", value: "eeeee", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "chunk", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "insert(4, ddddd): drain the rest",
          body:
            "`ptr = 4` is present now: take ddddd, then 5 - take eeeee, then 6 - absent, stop.\n\nReturn `[\"ddddd\", \"eeeee\"]`. Every id was appended exactly once across all calls, so the total work is O(n).",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why amortized O(1)",
            text: "The pointer only moves forward, and it moves past each id at most once. n inserts together do at most n pointer moves, even if one single insert does many.",
          },
          visual: [
            {
              kind: "array",
              label: "ids 1..5",
              values: ["aaaaa", "bbbbb", "ccccc", "ddddd", "eeeee"],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "chunk", value: `["ddddd", "eeeee"]`, state: "found" },
                { name: "ptr", value: "6" },
              ],
            },
          ],
        },
        {
          title: "All calls answered",
          body:
            "Same output as before: `[null, [], [\"aaaaa\"], [\"bbbbb\", \"ccccc\"], [], [\"ddddd\", \"eeeee\"]]`.\n\nThe difference is the cost: no rescan, just one pointer walking forward through the whole stream.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              value: `[null, [], ["aaaaa"], ["bbbbb", "ccccc"], [], ["ddddd", "eeeee"]]`,
              sub: "same answers, O(n) total work",
            },
          ],
        },
      ],
    },
    {
      id: "pointer-array",
      name: "Pointer + array",
      tagline:
        "The reference solution: preallocate n + 1 slots, let idKey be the index, and drain from the pointer in amortized O(1).",
      time: "O(1) amortized per insert",
      space: "O(n)",
      pseudocode: [
        "class OrderedStream:",
        "    __init__(n): values = [None] * (n + 1); ptr = 1",
        "    insert(idKey, value):",
        "        values[idKey] = value",
        "        chunk = []",
        "        while ptr <= n and values[ptr] is not None:",
        "            chunk.append(values[ptr])",
        "            ptr += 1",
        "        return chunk",
      ],
      code: `class OrderedStream:
    def __init__(self, n):
        self.values = [None] * (n + 1)
        self.ptr = 1

    def insert(self, idKey, value):
        self.values[idKey] = value
        chunk = []
        while self.ptr < len(self.values) and self.values[self.ptr]:
            chunk.append(self.values[self.ptr])
            self.ptr += 1
        return chunk`,
      steps: [
        {
          title: "Index 0 is a dummy",
          body:
            "Ids are 1-based, so allocate `n + 1` slots and ignore index 0. Now `values[idKey]` is a direct index - no dict hashing needed.\n\n`ptr = 1` still marks the next id owed, exactly like the previous approach.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "values",
              values: ["-", "-", "-", "-", "-", "-"],
              indexLabels: ["dummy", "1", "2", "3", "4", "5"],
              pointers: [{ name: "ptr", index: 1 }],
              caption: "idKey indexes straight into the list",
            },
            { kind: "vars", items: [{ name: "ptr", value: "1", state: "active" }] },
          ],
        },
        {
          title: "insert(3, ccccc): store at index 3",
          body:
            "`values[3] = \"ccccc\"`. The while condition checks `ptr = 1`: `values[1]` is still `None`, so the loop is skipped and `chunk = []` is returned.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: ["-", "-", "-", "ccccc", "-", "-"],
              indexLabels: ["dummy", "1", "2", "3", "4", "5"],
              states: { 1: "compare", 3: "active" },
              pointers: [{ name: "ptr", index: 1 }],
            },
            { kind: "vars", items: [{ name: "chunk", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "insert(1, aaaaa): drain index 1",
          body:
            "`values[1]` is now filled: append aaaaa, `ptr` becomes 2, and `values[2]` is `None` - stop.\n\nReturn `[\"aaaaa\"]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "values",
              values: ["-", "aaaaa", "-", "ccccc", "-", "-"],
              indexLabels: ["dummy", "1", "2", "3", "4", "5"],
              states: { 1: "found", 2: "compare", 3: "visited" },
              pointers: [{ name: "ptr", index: 2 }],
            },
            { kind: "vars", items: [{ name: "chunk", value: `["aaaaa"]`, state: "found" }, { name: "ptr", value: "2" }] },
          ],
        },
        {
          title: "insert(2, bbbbb): drain 2 and 3",
          body:
            "Fill index 2, then the pointer eats it: chunk gets bbbbb, `ptr` = 3 - `values[3]` is ccccc, chunk gets it too, `ptr` = 4 - empty, stop.\n\nReturn `[\"bbbbb\", \"ccccc\"]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "values",
              values: ["-", "aaaaa", "bbbbb", "ccccc", "-", "-"],
              indexLabels: ["dummy", "1", "2", "3", "4", "5"],
              states: { 1: "muted", 2: "found", 3: "found", 4: "compare" },
              pointers: [{ name: "ptr", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "chunk", value: `["bbbbb", "ccccc"]`, state: "found" },
                { name: "ptr", value: "4" },
              ],
            },
          ],
        },
        {
          title: "insert(5, eeeee): hole at index 4",
          body:
            "`values[5] = \"eeeee\"`, but the pointer is at 4, which is still `None` - the while condition fails, `chunk = []`.\n\nThe array bound `ptr < len(values)` is not the blocker yet; the empty slot is.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "values",
              values: ["-", "aaaaa", "bbbbb", "ccccc", "-", "eeeee"],
              indexLabels: ["dummy", "1", "2", "3", "4", "5"],
              states: { 1: "muted", 2: "muted", 3: "muted", 4: "compare", 5: "active" },
              pointers: [{ name: "ptr", index: 4 }],
            },
            { kind: "vars", items: [{ name: "chunk", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "insert(4, ddddd): drain to the end",
          body:
            "Fill index 4. The pointer eats ddddd (`ptr` = 5), then eeeee (`ptr` = 6), and finally `ptr = 6 = len(values)` fails the bound check - even though every slot is gone.\n\nReturn `[\"ddddd\", \"eeeee\"]`.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "The bound check earns its keep",
            text: "Without `ptr < len(values)`, the loop would read past the end of the list after draining id n. The second half of the condition alone is not enough.",
          },
          visual: [
            {
              kind: "array",
              label: "values",
              values: ["-", "aaaaa", "bbbbb", "ccccc", "ddddd", "eeeee"],
              indexLabels: ["dummy", "1", "2", "3", "4", "5"],
              states: { 1: "muted", 2: "muted", 3: "muted", 4: "found", 5: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "chunk", value: `["ddddd", "eeeee"]`, state: "found" },
                { name: "ptr", value: "6 = len(values)" },
              ],
            },
          ],
        },
        {
          title: "All calls answered",
          body:
            "`[null, [], [\"aaaaa\"], [\"bbbbb\", \"ccccc\"], [], [\"ddddd\", \"eeeee\"]]` - identical to the dict version, with array indexing instead of hashing.\n\nEach id is appended once and the pointer moves past it once, so the whole sequence is O(n) time.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              value: `[null, [], ["aaaaa"], ["bbbbb", "ccccc"], [], ["ddddd", "eeeee"]]`,
              sub: "the reference solution: O(n) total, O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
