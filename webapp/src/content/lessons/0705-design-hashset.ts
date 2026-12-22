import type { Lesson } from "../../lib/types";

export const designHashSet: Lesson = {
  question: 705,
  statement:
    "Design a HashSet without using any built-in hash table libraries. Implement `MyHashSet` with `add(key)`, `remove(key)` and `contains(key)`; keys satisfy `0 <= key <= 10^6` and at most 10^4 calls are made.",
  example: {
    input:
      '["MyHashSet","add","add","contains","contains","add","contains","remove","contains"] with args [[],[1],[2],[1],[3],[2],[2],[2],[2]]',
    output: "[null, null, null, true, false, null, true, null, false]",
    explanation:
      "add(1) and add(2) store the keys; contains(1) is true but contains(3) is false; adding 2 again changes nothing; after remove(2) the last contains(2) is false.",
  },
  tags: ["Hash Table", "Design", "Array"],
  approaches: [
    {
      id: "boolean-array",
      name: "Big boolean array",
      tagline: "Keys are bounded, so let the key itself be the index: one slot per key, no hashing at all.",
      time: "O(1)",
      space: "O(max key)",
      pseudocode: [
        "data = [False] * (10**6 + 1)   # one slot per possible key",
        "add(key):",
        "    data[key] = True",
        "remove(key):",
        "    data[key] = False",
        "contains(key):",
        "    return data[key]",
      ],
      code: `class MyHashSet:
    def __init__(self):
        self.data = [False] * (10 ** 6 + 1)

    def add(self, key):
        self.data[key] = True

    def remove(self, key):
        self.data[key] = False

    def contains(self, key):
        return self.data[key]`,
      steps: [
        {
          title: "One slot per possible key",
          body:
            "Keys are small integers (at most 10^6), so hashing is optional: the key itself can be the index. `data[key]` is `True` exactly when `key` is in the set.\n\nAllocate 1,000,001 slots, every one `False`. Only slots 0-3 are drawn below - the rest behave identically.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "data",
              values: ["False", "False", "False", "False"],
              indexLabels: [0, 1, 2, 3],
              caption: "slots 0-3 of 1,000,001 · the key is the index",
            },
            {
              kind: "vars",
              items: [
                { name: "slots", value: "1,000,001" },
                { name: "max key", value: "10^6" },
              ],
            },
          ],
        },
        {
          title: "add(1): False → True",
          body:
            "Read before writing: `data[1]` currently holds `False`, so 1 is not in the set. Then store `True` in that single slot.\n\nOne index, one read, one write - no hashing and no scanning.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "data",
              values: ["False", "True", "False", "False"],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "key", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "data[1] before", value: "False", state: "muted" },
                { name: "after write", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "add(2): False → True",
          body:
            "Same move for 2: read `data[2] = False`, then write `True`. Every key owns exactly one slot, so the two adds cannot interfere.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "data",
              values: ["False", "True", "True", "False"],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "key", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "data[2] before", value: "False", state: "muted" },
                { name: "after write", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "contains(1): read slot 1",
          body:
            "`contains` is a single read: `data[1]` is `True`, so 1 is present and we return `True`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "data",
              values: ["False", "True", "True", "False"],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "found" },
              pointers: [{ name: "key", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "data[1]", value: "True", state: "found" },
                { name: "return", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "contains(3): slot is False",
          body:
            "Slot 3 was never written, so it still holds `False` → return `False`. A miss costs exactly the same as a hit.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "data",
              values: ["False", "True", "True", "False"],
              indexLabels: [0, 1, 2, 3],
              states: { 3: "compare" },
              pointers: [{ name: "key", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "data[3]", value: "False", state: "muted" },
                { name: "return", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "add(2) again: no change",
          body:
            "A key can be added twice. Read `data[2]` first: it is already `True`, so writing `True` over it changes nothing. A set stores no duplicates.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "data",
              values: ["False", "True", "True", "False"],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "key", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "data[2] before", value: "True", state: "muted" },
                { name: "after write", value: "True (same)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "contains(2): still True",
          body: "`data[2]` is `True` → return `True`. The duplicate add did not disturb anything.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "data",
              values: ["False", "True", "True", "False"],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "found" },
              pointers: [{ name: "key", index: 2 }],
            },
            { kind: "vars", items: [{ name: "data[2]", value: "True", state: "found" }] },
          ],
        },
        {
          title: "remove(2): True → False",
          body:
            "Read `data[2] = True`, then write `False`. The key is forgotten in one write - no list to search, no shifting.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data",
              values: ["False", "True", "False", "False"],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "key", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "data[2] before", value: "True", state: "muted" },
                { name: "after write", value: "False", state: "new" },
              ],
            },
          ],
        },
        {
          title: "contains(2): now False",
          body:
            "The same query as two steps ago now reads `False` → return `False`. The remove in between is the only difference.\n\nSlots 1 and 3 are untouched: 1 is still present, 3 was never added.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "data",
              values: ["False", "True", "False", "False"],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "compare" },
              pointers: [{ name: "key", index: 2 }],
            },
            { kind: "vars", items: [{ name: "data[2]", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Result of the whole run",
          body:
            "The constructor and `add`/`remove` return `null`; `contains` returns the boolean it read. Collecting every return value gives the expected output.\n\nThis design is O(1) per call, but it always pays 1,000,001 slots - even for a set holding one key.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "data (final)",
              values: ["False", "True", "False", "False"],
              indexLabels: [0, 1, 2, 3],
              caption: "1 is still present · 2 was removed · 3 was never added",
            },
            {
              kind: "answer",
              label: "output",
              value: "[null, null, null, true, false, null, true, null, false]",
              sub: "O(1) per operation · O(10^6) space",
            },
          ],
        },
      ],
    },
    {
      id: "list-buckets",
      name: "List buckets (chaining)",
      tagline: "The real hash-set design: hash the key to a bucket, then chain collisions inside it.",
      time: "O(1) average, O(n) worst",
      space: "O(n)",
      pseudocode: [
        "buckets = [[] for _ in range(SIZE)]   # SIZE = 2",
        "add(key):",
        "    bucket = buckets[key % SIZE]",
        "    if key not in bucket: bucket.append(key)",
        "remove(key):",
        "    bucket = buckets[key % SIZE]",
        "    if key in bucket: bucket.remove(key)",
        "contains(key):",
        "    return key in buckets[key % SIZE]",
      ],
      code: `SIZE = 2   # tiny on purpose: collisions become visible

class MyHashSet:
    def __init__(self):
        self.buckets = [[] for _ in range(SIZE)]

    def add(self, key):
        bucket = self.buckets[key % SIZE]
        if key not in bucket:
            bucket.append(key)

    def remove(self, key):
        bucket = self.buckets[key % SIZE]
        if key in bucket:
            bucket.remove(key)

    def contains(self, key):
        return key in self.buckets[key % SIZE]`,
      steps: [
        {
          title: "A table of empty buckets",
          body:
            "A real hash set stores only the keys that were added. `buckets` is a fixed array of small lists; a key lives in bucket `key % SIZE`.\n\n`SIZE = 2` here on purpose - small enough that a collision happens within our nine operations. Production code picks a much larger prime size.",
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
            { kind: "vars", items: [{ name: "SIZE", value: "2" }, { name: "stored keys", value: "0" }] },
          ],
        },
        {
          title: "add(1) → bucket 1",
          body:
            "Compute the bucket first: `1 % 2 = 1`. Then scan bucket 1 - it is empty, so `1` is not present and we append it.\n\nScanning before inserting is what keeps the set duplicate-free.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "bucket index", left: "1", op: "%", right: "2", result: "1" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "[ ]" },
                { key: "bucket 1", value: "[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "add(2) → bucket 0",
          body:
            "`2 % 2 = 0`, bucket 0 is empty → append 2. Each bucket is just a Python list, so appending is one operation.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "bucket index", left: "2", op: "%", right: "2", result: "0" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "[2]", state: "new" },
                { key: "bucket 1", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "contains(1): scan bucket 1",
          body:
            "`1 % 2 = 1` → open bucket 1, which holds `[1]`. Compare the target 1 with the stored 1: equal → return `True`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "bucket index", left: "1", op: "%", right: "2", result: "1" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "[2]" },
                { key: "bucket 1", value: "[1]", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "1" },
                { name: "compare", value: "1 == 1", state: "found" },
                { name: "return", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "contains(3): collision in bucket 1",
          body:
            "`3 % 2 = 1` - the same bucket as 1. That is a collision, and the bucket list is how we resolve it: scan `[1]`, compare 1 with 3, they differ and the list ends → return `False`.\n\nThe scan is the price of a collision; a larger table just makes the lists shorter.",
          pseudoLine: 9,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Chaining in one sentence",
            text: "Different keys may share a bucket; the bucket holds all of them and we compare keys one by one.",
          },
          visual: [
            { kind: "calc", label: "bucket index", left: "3", op: "%", right: "2", result: "1" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "[2]" },
                { key: "bucket 1", value: "[1]", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "3" },
                { name: "compare", value: "1 ≠ 3", state: "muted" },
                { name: "return", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "add(2) again: already there",
          body:
            "`2 % 2 = 0` → bucket 0 holds `[2]`. The scan finds 2, so the `if` is false and nothing is appended. The bucket stays exactly as it was.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "bucket index", left: "2", op: "%", right: "2", result: "0" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "[2]", state: "found" },
                { key: "bucket 1", value: "[1]" },
              ],
            },
            { kind: "vars", items: [{ name: "scan", value: "2 already present", state: "found" }] },
          ],
        },
        {
          title: "contains(2) → True",
          body:
            "`2 % 2 = 0` → bucket 0 = `[2]` → 2 matches → return `True`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "bucket index", left: "2", op: "%", right: "2", result: "0" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "[2]", state: "found" },
                { key: "bucket 1", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "remove(2): empty bucket 0",
          body:
            "`2 % 2 = 0` → scan bucket 0, find 2, remove it. Bucket 0 becomes empty again.\n\nOnly the bucket is touched - bucket 1 is untouched.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "bucket index", left: "2", op: "%", right: "2", result: "0" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "[ ]", state: "active" },
                { key: "bucket 1", value: "[1]" },
              ],
            },
            { kind: "vars", items: [{ name: "removed", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "contains(2): empty bucket → False",
          body:
            "`2 % 2 = 0` → bucket 0 is empty, nothing matches → return `False`. Same bucket as before, different answer, because the scan finds nothing.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "bucket index", left: "2", op: "%", right: "2", result: "0" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "[ ]", state: "active" },
                { key: "bucket 1", value: "[1]" },
              ],
            },
            { kind: "vars", items: [{ name: "return", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Result of the whole run",
          body:
            "Every call touched exactly one bucket: O(1) on average, O(n) in the worst case when all keys collide. Space is O(n) for the stored keys plus O(SIZE) for the buckets.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "buckets (final)",
              entries: [
                { key: "bucket 0", value: "[ ]" },
                { key: "bucket 1", value: "[1]" },
              ],
            },
            {
              kind: "answer",
              label: "output",
              value: "[null, null, null, true, false, null, true, null, false]",
              sub: "O(1) average per operation · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
