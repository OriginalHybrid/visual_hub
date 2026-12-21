import type { Lesson } from "../../lib/types";

export const allOneDataStructure: Lesson = {
  question: 432,
  statement:
    "Design a data structure that stores string keys with counts and supports `inc(key)`, `dec(key)`, `getMaxKey()` and `getMinKey()` - each in O(1) average time. `inc` adds 1 (a new key starts at 1), `dec` subtracts 1 (a key at 1 is removed), and the getters return any key with the largest/smallest count, or `\"\"` when empty.",
  example: {
    input:
      'allOne = AllOne(); inc("hello"); inc("hello"); getMaxKey(); getMinKey(); inc("leet"); getMaxKey(); getMinKey()',
    output: '["hello", "hello", "hello", "leet"]',
    explanation:
      "hello reaches 2, so it is both max and min. After leet appears at 1, max stays hello and min becomes leet.",
  },
  tags: ["Hash Table", "Linked List", "Design"],
  approaches: [
    {
      id: "scan-every-key",
      name: "One dict, scan every key",
      tagline: "Store key -> count and let getMaxKey/getMinKey walk the whole dictionary each time.",
      time: "O(1) inc/dec, O(k) getters",
      space: "O(k)",
      pseudocode: [
        "counts = {}                     # key -> count",
        "inc(key): counts[key] = counts.get(key, 0) + 1",
        "dec(key): counts[key] -= 1; drop the key when it reaches 0",
        "getMaxKey(): scan every key, keep the largest count",
        "getMinKey(): scan every key, keep the smallest count",
      ],
      code: `class AllOne:
    def __init__(self):
        self.counts = {}                 # key -> count

    def inc(self, key):
        self.counts[key] = self.counts.get(key, 0) + 1

    def dec(self, key):
        self.counts[key] -= 1
        if self.counts[key] == 0:
            del self.counts[key]

    def getMaxKey(self):
        return max(self.counts, key=self.counts.get) if self.counts else ""

    def getMinKey(self):
        return min(self.counts, key=self.counts.get) if self.counts else ""`,
      steps: [
        {
          title: 'inc("hello") → 1',
          body:
            "`counts` starts empty, so `counts.get('hello', 0)` falls back to the default 0. Add 1 and store it: `counts['hello'] = 1`.\n\nThat is the entire `inc` - one dictionary read, one write, O(1).",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "hello", value: "1", state: "new" }] },
            { kind: "calc", label: "new count", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: 'inc("hello") again → 2',
          body:
            "The key exists now, so the default is ignored: `counts.get('hello', 0) = 1`, and `1 + 1 = 2`.\n\nStill O(1) - but the dictionary has no idea which key is the largest or the smallest.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "hello", value: "2", state: "active" }] },
            { kind: "calc", label: "new count", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: 'getMaxKey() → "hello"',
          body:
            "`max(counts, key=counts.get)` walks every key and keeps the one with the biggest count. Only hello exists, so it wins with 2.\n\nThat walk is the cost of this design: O(k) for k distinct keys.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "hello", value: "2", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "best key", value: "hello", state: "found" },
                { name: "best count", value: "2" },
              ],
            },
          ],
        },
        {
          title: 'getMinKey() → "hello"',
          body:
            "`min` does the same walk in the other direction. With one key, hello is also the minimum.\n\nBoth getters agree until a second key appears.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "hello", value: "2", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "best key", value: "hello", state: "found" },
                { name: "best count", value: "2" },
              ],
            },
          ],
        },
        {
          title: 'inc("leet") → 1',
          body:
            "leet is new: `counts.get('leet', 0) = 0`, then `0 + 1 = 1`. Now `counts = {hello: 2, leet: 1}`.\n\nTwo different counts - finally the getters have something to compare.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "hello", value: "2" },
                { key: "leet", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "new count", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "getMaxKey(): 2 vs 1 → hello",
          body:
            "The scan compares the counts: hello has 2, leet has 1. Since `2 > 1`, hello is kept.\n\nFor k keys the scan touches all k - exactly the work the next approaches remove.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "hello", value: "2", state: "found" },
                { key: "leet", value: "1" },
              ],
            },
            { kind: "calc", label: "compare", left: "2", op: ">", right: "1", result: "True", verdict: "match", verdictText: "hello wins" },
          ],
        },
        {
          title: "getMinKey(): 1 vs 2 → leet",
          body: "Same walk, opposite winner: `1 < 2`, so leet is the minimum.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "hello", value: "2" },
                { key: "leet", value: "1", state: "found" },
              ],
            },
            { kind: "calc", label: "compare", left: "1", op: "<", right: "2", result: "True", verdict: "match", verdictText: "leet wins" },
          ],
        },
        {
          title: "All operations done",
          body:
            "The canonical sequence returns `hello, hello` for the first getters and `hello, leet` after leet appears.\n\nEvery inc/dec was O(1); every getter was O(k). Correct, but the getters are the bottleneck.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "counts (final)",
              entries: [
                { key: "hello", value: "2" },
                { key: "leet", value: "1" },
              ],
            },
            {
              kind: "answer",
              label: "returns",
              value: '"hello", "hello", "hello", "leet"',
              sub: "getMax · getMin · getMax · getMin",
            },
          ],
        },
      ],
    },
    {
      id: "count-buckets",
      name: "Count buckets",
      tagline: "Also group keys by count: getMaxKey/getMinKey then only scan the distinct counts, not every key.",
      time: "O(1) inc/dec, O(d) getters (d = distinct counts)",
      space: "O(k)",
      pseudocode: [
        "cnt, bucket = {}, {}            # key -> count, count -> keys",
        "inc(key):",
        "    c = cnt.get(key, 0)",
        "    if c: remove key from bucket[c] (drop the set if empty)",
        "    cnt[key] = c + 1",
        "    add key to bucket[c + 1]",
        "dec(key):",
        "    c = cnt[key]",
        "    remove key from bucket[c] (drop the set if empty)",
        "    if c == 1: remove key from cnt",
        "    else: cnt[key] = c - 1; add key to bucket[c - 1]",
        "getMaxKey(): return a key from bucket[max count]",
        "getMinKey(): return a key from bucket[min count]",
      ],
      code: `class AllOne:
    def __init__(self):
        self.cnt = {}                # key -> count
        self.bucket = {}             # count -> set of keys

    def _move(self, key, old, new):
        if old:
            self.bucket[old].discard(key)
            if not self.bucket[old]:
                del self.bucket[old]
        if new:
            self.cnt[key] = new
            self.bucket.setdefault(new, set()).add(key)
        else:
            del self.cnt[key]

    def inc(self, key):
        c = self.cnt.get(key, 0)
        self._move(key, c, c + 1)

    def dec(self, key):
        c = self.cnt[key]
        self._move(key, c, c - 1)

    def getMaxKey(self):
        return next(iter(self.bucket[max(self.bucket)])) if self.bucket else ""

    def getMinKey(self):
        return next(iter(self.bucket[min(self.bucket)])) if self.bucket else ""`,
      steps: [
        {
          title: "Two maps: key → count, count → keys",
          body:
            "`cnt` answers *how many?*; `bucket` answers *who has this count?* - it maps a count to the set of keys at that count, and only non-empty sets are kept.\n\nKeeping both in sync is the whole design. `_move` does one transition: leave the old count, join the new one.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "cnt", entries: [], emptyHint: "no keys yet" },
            { kind: "hash", label: "bucket", entries: [], emptyHint: "no counts yet" },
          ],
        },
        {
          title: 'inc("hello"): c = 0 → bucket 1',
          body:
            "`c = cnt.get('hello', 0) = 0`. There is no old bucket to leave, so `_move` only joins the new one: `cnt['hello'] = 1` and `bucket[1] = {hello}`.\n\nA brand-new key always starts at count 1.",
          pseudoLine: 3,
          codeLine: 18,
          visual: [
            { kind: "hash", label: "cnt", entries: [{ key: "hello", value: "1", state: "new" }] },
            { kind: "hash", label: "bucket", entries: [{ key: "1", value: "{hello}", state: "new" }] },
            { kind: "calc", label: "new count", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: 'inc("hello") again: 1 + 1 = 2',
          body:
            "Now `c = 1`. First hello leaves `bucket[1]` - and since that set becomes empty it is deleted. Then `cnt['hello'] = 2` and hello joins `bucket[2]`.\n\nOrder matters: remove from the old bucket before adding to the new one, so an emptied bucket never lingers.",
          pseudoLine: 5,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "cnt", entries: [{ key: "hello", value: "2", state: "active" }] },
            { kind: "hash", label: "bucket", entries: [{ key: "2", value: "{hello}", state: "found" }] },
            { kind: "vars", items: [{ name: "removed from", value: "bucket 1 → empty → deleted", state: "muted" }] },
          ],
        },
        {
          title: 'getMaxKey() → "hello"',
          body:
            "`max(bucket)` gives the largest count that still has keys - 2 - and any key of that set works: hello.\n\nNo key is scanned, only the distinct counts.",
          pseudoLine: 12,
          codeLine: 26,
          visual: [
            { kind: "hash", label: "bucket", entries: [{ key: "2", value: "{hello}", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "max count", value: "2", state: "found" },
                { name: "return", value: "hello", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'getMinKey() → "hello"',
          body: "`min(bucket)` is also 2 - only one count exists - so hello is returned again.",
          pseudoLine: 13,
          codeLine: 29,
          visual: [
            { kind: "hash", label: "bucket", entries: [{ key: "2", value: "{hello}", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "min count", value: "2", state: "found" },
                { name: "return", value: "hello", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'inc("leet"): bucket 1 appears',
          body:
            "`c = 0` for the new key, so leet goes straight into `bucket[1]`. There are now two count buckets: 1 and 2.",
          pseudoLine: 3,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "hello", value: "2" },
                { key: "leet", value: "1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "bucket",
              entries: [
                { key: "1", value: "{leet}", state: "new" },
                { key: "2", value: "{hello}" },
              ],
            },
          ],
        },
        {
          title: "getMaxKey(): max(1, 2) → hello",
          body:
            "Compare the count keys: `max(1, 2) = 2`. The set at 2 is `{hello}`.",
          pseudoLine: 12,
          codeLine: 26,
          visual: [
            {
              kind: "hash",
              label: "bucket",
              entries: [
                { key: "1", value: "{leet}" },
                { key: "2", value: "{hello}", state: "found" },
              ],
            },
            { kind: "calc", label: "max count", left: "2", op: ">", right: "1", result: "2" },
          ],
        },
        {
          title: "getMinKey(): min(1, 2) → leet",
          body:
            "`min(1, 2) = 1`, and the set at 1 is `{leet}`.\n\nThe getters are now O(d) where d is the number of distinct counts - much smaller than k, but still a scan. The linked list removes even that.",
          pseudoLine: 13,
          codeLine: 29,
          visual: [
            {
              kind: "hash",
              label: "bucket",
              entries: [
                { key: "1", value: "{leet}", state: "found" },
                { key: "2", value: "{hello}" },
              ],
            },
            { kind: "calc", label: "min count", left: "1", op: "<", right: "2", result: "1" },
          ],
        },
        {
          title: "All operations done",
          body:
            "Same returns as before - `hello, hello, hello, leet` - but the getters never looked at a key that was not at an extreme count.\n\ninc/dec stay O(1): one discard, one add.",
          pseudoLine: 13,
          codeLine: 29,
          visual: [
            {
              kind: "hash",
              label: "bucket (final)",
              entries: [
                { key: "1", value: "{leet}" },
                { key: "2", value: "{hello}" },
              ],
            },
            {
              kind: "answer",
              label: "returns",
              value: '"hello", "hello", "hello", "leet"',
              sub: "getMax · getMin · getMax · getMin",
            },
          ],
        },
      ],
    },
    {
      id: "bucket-linked-list",
      name: "Buckets in a doubly linked list",
      tagline: "Keep the count buckets sorted in a linked list: the min is head.next, the max is tail.prev, and neighbours are one hop away.",
      time: "O(1) for every operation",
      space: "O(k)",
      pseudocode: [
        "buckets = sorted doubly linked list, sentinels 0 and ∞",
        "owner = {}                        # key -> bucket",
        "inc(key):",
        "    c = owner[key].count if key in owner else 0",
        "    nxt = bucket after c",
        "    if nxt is tail or nxt.count > c + 1:",
        "        insert bucket c+1 before nxt",
        "    add key to bucket c+1, owner[key] = it",
        "    remove key from bucket c; drop bucket if empty",
        "dec(key):",
        "    c = owner[key].count",
        "    prv = bucket before c",
        "    if c > 1:",
        "        if prv is head or prv.count < c - 1:",
        "            insert bucket c-1 before c",
        "        add key to bucket c-1, owner[key] = it",
        "    else:",
        "        remove key from owner",
        "    remove key from bucket c; drop it if empty",
        "getMaxKey(): any key in tail.prev",
        "getMinKey(): any key in head.next",
      ],
      code: `class Bucket:
    def __init__(self, count):
        self.count, self.keys = count, set()
        self.prev = self.next = None

class AllOne:
    def __init__(self):
        self.head, self.tail = Bucket(0), Bucket(0)
        self.head.next, self.tail.prev = self.tail, self.head
        self.owner = {}                                 # key -> bucket

    def _insert(self, pos, count):                       # new bucket before pos
        b = Bucket(count)
        b.prev, b.next = pos.prev, pos
        pos.prev.next, pos.prev = b, b
        return b

    def _drop(self, b):
        b.prev.next, b.next.prev = b.next, b.prev

    def inc(self, key):
        old = self.owner.get(key)
        c = old.count if old else 0
        nxt = old.next if old else self.head.next
        if nxt is self.tail or nxt.count > c + 1:
            nxt = self._insert(nxt, c + 1)
        nxt.keys.add(key)
        self.owner[key] = nxt
        if old:
            old.keys.remove(key)
            if not old.keys:
                self._drop(old)

    def dec(self, key):
        old = self.owner[key]
        prv = old.prev
        del self.owner[key]
        if old.count > 1:
            if prv is self.head or prv.count < old.count - 1:
                prv = self._insert(old, old.count - 1)
            prv.keys.add(key)
            self.owner[key] = prv
        old.keys.remove(key)
        if not old.keys:
            self._drop(old)

    def getMaxKey(self):
        return next(iter(self.tail.prev.keys)) if self.tail.prev is not self.head else ""

    def getMinKey(self):
        return next(iter(self.head.next.keys)) if self.head.next is not self.tail else ""`,
      steps: [
        {
          title: "Sentinels + one bucket per count",
          body:
            "The buckets live in a doubly linked list sorted by count. `head` (count 0) and `tail` (count ∞) are sentinels, so every real bucket has a neighbour on both sides.\n\nEach bucket holds a set of keys with that exact count, and `owner` answers *which bucket holds this key?* in O(1). The minimum is `head.next`, the maximum is `tail.prev`.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            { kind: "list", label: "bucket chain", nodes: ["0 · head", "∞ · tail"], pointers: [{ name: "head", index: 0 }, { name: "tail", index: 1, tone: "mint" }] },
            { kind: "hash", label: "owner", entries: [], emptyHint: "no keys yet" },
          ],
        },
        {
          title: 'inc("hello"): ∞ > 1 → insert bucket 1',
          body:
            "hello is not in `owner`, so `c = 0`. The next bucket is the tail sentinel: `∞ > 0 + 1 = 1`, so no bucket for count 1 exists and one is inserted before the tail.\n\nOnly then is hello added to it and `owner['hello']` set.",
          pseudoLine: 6,
          codeLine: 25,
          visual: [
            { kind: "calc", label: "need a new bucket?", left: "∞", op: ">", right: "1", result: "True" },
            { kind: "list", label: "bucket chain", nodes: ["0 · head", "1 · {hello}", "∞ · tail"], pointers: [{ name: "min", index: 1 }, { name: "max", index: 1, tone: "mint" }] },
            { kind: "hash", label: "owner", entries: [{ key: "hello", value: "bucket 1", state: "new" }] },
          ],
        },
        {
          title: 'inc("hello") again: insert bucket 2',
          body:
            "Now `c = 1` and the next bucket is the tail: `∞ > 2`. Insert bucket 2, add hello there, then remove hello from bucket 1 - which is empty afterwards - and drop bucket 1.\n\nThe chain stays sorted: 0 ↔ 2 ↔ ∞.",
          pseudoLine: 6,
          codeLine: 25,
          visual: [
            { kind: "calc", label: "need a new bucket?", left: "∞", op: ">", right: "2", result: "True" },
            { kind: "list", label: "bucket chain", nodes: ["0 · head", "2 · {hello}", "∞ · tail"], pointers: [{ name: "min", index: 1 }, { name: "max", index: 1, tone: "mint" }] },
            { kind: "vars", items: [{ name: "dropped", value: "bucket 1 (empty)", state: "muted" }] },
          ],
        },
        {
          title: 'getMaxKey() → "hello"',
          body:
            "The maximum bucket is `tail.prev` - count 2 - and any key of its set is a valid answer: hello.\n\nNo scan at all: the sorted chain already knows where the extremes are.",
          pseudoLine: 20,
          codeLine: 48,
          visual: [
            { kind: "list", label: "bucket chain", nodes: ["0 · head", "2 · {hello}", "∞ · tail"], pointers: [{ name: "max", index: 1, tone: "mint" }] },
            { kind: "vars", items: [{ name: "return", value: "hello", state: "found" }] },
          ],
        },
        {
          title: 'getMinKey() → "hello"',
          body:
            "The minimum bucket is `head.next` - the same bucket here - so hello is returned again.",
          pseudoLine: 21,
          codeLine: 51,
          visual: [
            { kind: "list", label: "bucket chain", nodes: ["0 · head", "2 · {hello}", "∞ · tail"], pointers: [{ name: "min", index: 1 }] },
            { kind: "vars", items: [{ name: "return", value: "hello", state: "found" }] },
          ],
        },
        {
          title: 'inc("leet"): bucket 1 before bucket 2',
          body:
            "`c = 0` for the new key. Now `head.next` is bucket 2: `2 > 1`, so bucket 1 must be inserted between the head and bucket 2 - not appended at the end. Sorted order is the invariant.\n\nleet joins bucket 1.",
          pseudoLine: 6,
          codeLine: 25,
          visual: [
            { kind: "calc", label: "need a new bucket?", left: "2", op: ">", right: "1", result: "True" },
            { kind: "list", label: "bucket chain", nodes: ["0 · head", "1 · {leet}", "2 · {hello}", "∞ · tail"], pointers: [{ name: "min", index: 1 }, { name: "max", index: 2, tone: "mint" }] },
            { kind: "hash", label: "owner", entries: [{ key: "leet", value: "bucket 1", state: "new" }, { key: "hello", value: "bucket 2" }] },
          ],
        },
        {
          title: 'getMaxKey() → "hello"',
          body: "`tail.prev` is bucket 2 → hello.",
          pseudoLine: 20,
          codeLine: 48,
          visual: [
            { kind: "list", label: "bucket chain", nodes: ["0 · head", "1 · {leet}", "2 · {hello}", "∞ · tail"], pointers: [{ name: "max", index: 2, tone: "mint" }] },
            { kind: "vars", items: [{ name: "return", value: "hello", state: "found" }] },
          ],
        },
        {
          title: 'getMinKey() → "leet"',
          body: "`head.next` is bucket 1 → leet. The canonical sequence is complete.",
          pseudoLine: 21,
          codeLine: 51,
          visual: [
            { kind: "list", label: "bucket chain", nodes: ["0 · head", "1 · {leet}", "2 · {hello}", "∞ · tail"], pointers: [{ name: "min", index: 1 }] },
            { kind: "vars", items: [{ name: "return", value: "leet", state: "found" }] },
          ],
        },
        {
          title: 'dec("hello"): check bucket before 2',
          body:
            "hello is at count 2, so it should move to count 1. `prv` is bucket 1. Before touching any keys, compare: is `prv.count < 2 - 1`? `1 < 1` is False - a bucket for count 1 already exists and can be reused.\n\nThe chain is still untouched at this point.",
          pseudoLine: 14,
          codeLine: 39,
          visual: [
            { kind: "calc", label: "need a new bucket?", left: "1", op: "<", right: "2 - 1", result: "False" },
            { kind: "list", label: "bucket chain (before)", nodes: ["0 · head", "1 · {leet}", "2 · {hello}", "∞ · tail"], pointers: [{ name: "prv", index: 1 }, { name: "old", index: 2, tone: "mint" }] },
            { kind: "hash", label: "owner (before)", entries: [{ key: "hello", value: "bucket 2" }, { key: "leet", value: "bucket 1" }] },
          ],
        },
        {
          title: "Merge hello into bucket 1",
          body:
            "Only now are keys updated: hello joins bucket 1 (a merge), `owner['hello']` points there, and hello leaves bucket 2 - which becomes empty and is dropped from the chain.\n\nOne comparison, two set updates, one unlink: O(1).",
          pseudoLine: 16,
          codeLine: 41,
          visual: [
            { kind: "list", label: "bucket chain (after)", nodes: ["0 · head", "1 · {hello, leet}", "∞ · tail"], pointers: [{ name: "min", index: 1 }, { name: "max", index: 1, tone: "mint" }] },
            { kind: "hash", label: "owner (after)", entries: [{ key: "hello", value: "bucket 1", state: "active" }, { key: "leet", value: "bucket 1" }] },
            { kind: "vars", items: [{ name: "dropped", value: "bucket 2 (empty)", state: "muted" }] },
          ],
        },
        {
          title: 'dec("leet"): count 1 → remove',
          body:
            "`c = 1`, so there is no lower bucket to move to: leet is deleted from `owner`, removed from bucket 1, and the bucket is only dropped if it became empty - it still holds hello, so the chain is unchanged.\n\nEvery operation touched a constant number of buckets.",
          pseudoLine: 19,
          codeLine: 44,
          visual: [
            { kind: "hash", label: "owner", entries: [{ key: "hello", value: "bucket 1", state: "found" }] },
            { kind: "list", label: "bucket chain", nodes: ["0 · head", "1 · {hello}", "∞ · tail"], pointers: [{ name: "min", index: 1 }, { name: "max", index: 1, tone: "mint" }] },
            { kind: "vars", items: [{ name: "dropped", value: "nothing - bucket 1 not empty" }] },
          ],
        },
        {
          title: "Every operation is O(1)",
          body:
            "The canonical run returns `hello, hello, hello, leet`; after the dec demo only hello remains, so both getters return hello.\n\nEach op touches at most two neighbouring buckets plus one dictionary entry - O(1) average, O(k) space for the buckets and the owner map.",
          pseudoLine: 21,
          codeLine: 51,
          visual: [
            {
              kind: "hash",
              label: "owner (final)",
              entries: [{ key: "hello", value: "bucket 1" }],
            },
            {
              kind: "answer",
              label: "returns",
              value: '"hello", "hello", "hello", "leet"',
              sub: "canonical run · after dec demo: hello, hello",
            },
          ],
        },
      ],
    },
  ],
};
