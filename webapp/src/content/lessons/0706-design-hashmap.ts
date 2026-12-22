import type { Lesson } from "../../lib/types";

export const designHashMap: Lesson = {
  question: 706,
  statement:
    "Design a HashMap without using any built-in hash table libraries. Implement `MyHashMap` with `put(key, value)`, `get(key)` (the stored value, or `-1` if the key is absent) and `remove(key)`; keys and values satisfy `0 <= key, value <= 10^6`.",
  example: {
    input: '["MyHashMap","put","put","get","remove","get"] with args [[],[1,1],[2,2],[1],[1],[3]]',
    output: "[null, null, null, 1, null, -1]",
    explanation:
      "put(1,1) and put(2,2) store two pairs; get(1) returns 1; remove(1) deletes it; get(3) finds no mapping and returns -1.",
  },
  tags: ["Hash Table", "Design", "Array"],
  approaches: [
    {
      id: "sentinel-array",
      name: "Big array with sentinel",
      tagline: "One slot per key, each holding its value. -1 marks 'no value', so the key can index the array directly.",
      time: "O(1)",
      space: "O(max key)",
      pseudocode: [
        "data = [-1] * (10**6 + 1)   # -1 means 'no value'",
        "put(key, value):",
        "    data[key] = value",
        "get(key):",
        "    return data[key]",
        "remove(key):",
        "    data[key] = -1",
      ],
      code: `class MyHashMap:
    def __init__(self):
        self.data = [-1] * (10 ** 6 + 1)

    def put(self, key, value):
        self.data[key] = value

    def get(self, key):
        return self.data[key]

    def remove(self, key):
        self.data[key] = -1`,
      steps: [
        {
          title: "One slot per key, all -1",
          body:
            "Keys are bounded by 10^6, so the key itself can be the index - exactly like the HashSet. Each slot now carries a value, and `-1` marks 'no value'.\n\nThat sentinel is safe because stored values are always >= 0, so `-1` can never be a real value. Slots 0-3 are drawn below.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [-1, -1, -1, -1],
              indexLabels: [0, 1, 2, 3],
              caption: "slots 0-3 of 1,000,001 · -1 = empty",
            },
            {
              kind: "vars",
              items: [
                { name: "slots", value: "1,000,001" },
                { name: "sentinel", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "put(1, 1): -1 → 1",
          body:
            "Read the slot first: `data[1]` is `-1`, so nothing is stored there. Then overwrite it with 1.\n\nThe old value is what tells us this was an insert; had it been a number, the same line would be an update.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [-1, 1, -1, -1],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "key", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "data[1] before", value: "-1", state: "muted" },
                { name: "after write", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "put(2, 2): -1 → 2",
          body:
            "`data[2]` is `-1` → write 2. Two independent slots, two independent entries - no interaction at all.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [-1, 1, 2, -1],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "key", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "data[2] before", value: "-1", state: "muted" },
                { name: "after write", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "get(1): read slot 1",
          body:
            "`get` is one read: `data[1]` is 1, so return 1. No search, no loop.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [-1, 1, 2, -1],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "found" },
              pointers: [{ name: "key", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "data[1]", value: "1", state: "found" },
                { name: "return", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "remove(1): 1 → -1",
          body:
            "Read `data[1] = 1`, then write the sentinel back: `-1`. The key is gone - and `get` on it would now return -1, the required 'absent' answer.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [-1, -1, 2, -1],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "key", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "data[1] before", value: "1", state: "muted" },
                { name: "after write", value: "-1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "get(3): -1 → not found",
          body:
            "Slot 3 still holds `-1` → return -1. That is exactly the expected output for a key that was never stored.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [-1, -1, 2, -1],
              indexLabels: [0, 1, 2, 3],
              states: { 3: "compare" },
              pointers: [{ name: "key", index: 3 }],
            },
            { kind: "vars", items: [{ name: "data[3]", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "Result of the whole run",
          body:
            "`put` and `remove` return `null`; `get` returns the value it read. Every call was O(1), but the 1,000,001 slots are allocated even when the map holds one pair.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data (final)",
              values: [-1, -1, 2, -1],
              indexLabels: [0, 1, 2, 3],
              caption: "1 was removed · 2 is still stored · 3 was never used",
            },
            {
              kind: "answer",
              label: "output",
              value: "[null, null, null, 1, null, -1]",
              sub: "O(1) per operation · O(10^6) space",
            },
          ],
        },
      ],
    },
    {
      id: "bucket-pairs",
      name: "Bucket pairs (chaining)",
      tagline: "Hash the key to a bucket, then keep [key, value] pairs in it and scan them by key.",
      time: "O(1) average, O(n) worst",
      space: "O(n)",
      pseudocode: [
        "buckets = [[] for _ in range(SIZE)]   # SIZE = 2",
        "put(key, value):",
        "    bucket = buckets[key % SIZE]",
        "    for pair in bucket:",
        "        if pair[0] == key: pair[1] = value; return",
        "    bucket.append([key, value])",
        "get(key):",
        "    for pair in buckets[key % SIZE]:",
        "        if pair[0] == key: return pair[1]",
        "    return -1",
        "remove(key):",
        "    bucket = buckets[key % SIZE]",
        "    bucket[:] = [p for p in bucket if p[0] != key]",
      ],
      code: `SIZE = 2   # tiny on purpose: collisions become visible

class MyHashMap:
    def __init__(self):
        self.buckets = [[] for _ in range(SIZE)]

    def put(self, key, value):
        bucket = self.buckets[key % SIZE]
        for pair in bucket:
            if pair[0] == key:
                pair[1] = value
                return
        bucket.append([key, value])

    def get(self, key):
        for pair in self.buckets[key % SIZE]:
            if pair[0] == key:
                return pair[1]
        return -1

    def remove(self, key):
        bucket = self.buckets[key % SIZE]
        bucket[:] = [p for p in bucket if p[0] != key]`,
      steps: [
        {
          title: "Two buckets of pairs",
          body:
            "Each bucket is a list of `[key, value]` pairs. A key belongs to bucket `key % SIZE`; inside the bucket we compare keys one by one.\n\n`SIZE = 2` keeps collisions visible - with more buckets the lists would just be shorter. Real code uses a much larger prime size.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "buckets (SIZE = 2)",
              entries: [
                { key: "bucket 0", value: "[ ]" },
                { key: "bucket 1", value: "[ ]" },
              ],
            },
            { kind: "vars", items: [{ name: "SIZE", value: "2" }, { name: "stored pairs", value: "0" }] },
          ],
        },
        {
          title: "put(1, 1) → bucket 1",
          body:
            "Compute the bucket first: `1 % 2 = 1`. Bucket 1 is empty, so the scan finds no pair with key 1 - append `[1, 1]`.\n\nIf the key had been there, its value would be overwritten instead of appending a second pair.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "bucket index", left: "1", op: "%", right: "2", result: "1" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "[ ]" },
                { key: "bucket 1", value: "[[1, 1]]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "put(2, 2) → bucket 0",
          body:
            "`2 % 2 = 0` → bucket 0 is empty → append `[2, 2]`. Now each bucket holds one pair.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "bucket index", left: "2", op: "%", right: "2", result: "0" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "[[2, 2]]", state: "new" },
                { key: "bucket 1", value: "[[1, 1]]" },
              ],
            },
          ],
        },
        {
          title: "get(1): pair found",
          body:
            "`1 % 2 = 1` → scan bucket 1. The pair `[1, 1]` has `pair[0] == 1`, so return `pair[1] = 1`.\n\nMatching on the key is what keeps the answer correct even when several keys share a bucket.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "bucket index", left: "1", op: "%", right: "2", result: "1" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "[[2, 2]]" },
                { key: "bucket 1", value: "[[1, 1]]", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pair[0]", value: "1" },
                { name: "target", value: "1" },
                { name: "return", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "remove(1): rebuild bucket 1",
          body:
            "`1 % 2 = 1` → the pair is matched by key, then the bucket is rebuilt keeping only pairs whose key is not 1. It becomes empty.\n\nMatching on the key first is what keeps the other pairs in the bucket safe.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            { kind: "calc", label: "bucket index", left: "1", op: "%", right: "2", result: "1" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "[[2, 2]]" },
                { key: "bucket 1", value: "[ ]", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "removed", value: "[1, 1]", state: "muted" }] },
          ],
        },
        {
          title: "get(3): collision, no match",
          body:
            "`3 % 2 = 1` - the same bucket 1 that held 1. It is empty now, so the loop ends without a match → return -1.\n\nNote that 3 collides with the removed 1, yet the answer stays correct because we compare keys.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "bucket index", left: "3", op: "%", right: "2", result: "1" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "[[2, 2]]" },
                { key: "bucket 1", value: "[ ]", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "return", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "Result of the whole run",
          body:
            "Each call touched one bucket: O(1) on average, O(n) worst when every key collides. Space is O(n) for the pairs plus O(SIZE) for the buckets.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "buckets (final)",
              entries: [
                { key: "bucket 0", value: "[[2, 2]]" },
                { key: "bucket 1", value: "[ ]" },
              ],
            },
            {
              kind: "answer",
              label: "output",
              value: "[null, null, null, 1, null, -1]",
              sub: "O(1) average per operation · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
