import type { Lesson } from "../../lib/types";

export const lfuCache: Lesson = {
  question: 460,
  statement:
    "Design a Least Frequently Used (LFU) cache. `LFUCache(capacity)` holds at most `capacity` keys; `get(key)` returns the stored value or `-1`, and `put(key, value)` inserts or updates a key. Both count as a use. When the cache is full, evict the key with the smallest use count - ties go to the least recently used key.",
  example: {
    input:
      "LFUCache(2); put(1, 1); put(2, 2); get(1); put(3, 3); get(2); get(3); put(4, 4); get(1); get(3); get(4)",
    output: "[null, null, null, 1, null, -1, 3, null, -1, 3, 4]",
    explanation:
      "Capacity 2. get(1) lifts key 1 to frequency 2, so put(3, 3) evicts key 2 (frequency 1). get(3) lifts 3 to 2, and put(4, 4) evicts 1: both have frequency 2, but 1 was used less recently.",
  },
  tags: ["Hash Table", "Linked List", "Design", "Doubly-Linked List"],
  approaches: [
    {
      id: "dict-plus-scan",
      name: "Dict + scan for the victim",
      tagline: "One dict holds value, frequency and a recency stamp - eviction scans everything for the smallest pair.",
      time: "O(n) per eviction, O(1) otherwise",
      space: "O(capacity)",
      pseudocode: [
        "cache = {}                    # key -> [value, freq, stamp]",
        "clock = 0",
        "def get(key):",
        "    if key not in cache: return -1",
        "    return use(key)             # bump freq, refresh stamp",
        "def put(key, value):",
        "    if key in cache:",
        "        cache[key][0] = value",
        "        use(key)",
        "        return",
        "    if len(cache) == capacity:",
        "        victim = min(cache, key=(freq, stamp))",
        "        del cache[victim]",
        "    clock += 1",
        "    cache[key] = [value, 1, clock]",
        "def use(key):",
        "    clock += 1",
        "    cache[key][1] += 1",
        "    cache[key][2] = clock",
        "    return cache[key][0]",
      ],
      code: `class LFUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.cache = {}          # key -> [value, freq, stamp]
        self.clock = 0

    def get(self, key):
        if key not in self.cache:
            return -1
        return self._use(key)

    def put(self, key, value):
        if key in self.cache:
            self.cache[key][0] = value
            self._use(key)
            return
        if len(self.cache) == self.capacity:
            victim = min(self.cache, key=lambda k: self.cache[k][1:])
            del self.cache[victim]
        self.clock += 1
        self.cache[key] = [value, 1, self.clock]

    def _use(self, key):
        self.clock += 1
        entry = self.cache[key]
        entry[1] += 1
        entry[2] = self.clock
        return entry[0]`,
      steps: [
        {
          title: "Capacity 2, empty cache",
          body:
            "Each entry stores three things: the `value`, how often the key was used (`freq`), and when it was last used (`stamp`). The stamp is a counter that only grows, so a bigger stamp means more recent.\n\nEviction will pick the smallest `(freq, stamp)` pair: lowest frequency first, and among equal frequencies the oldest stamp - exactly LFU with LRU tie-breaking.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "cache", entries: [], emptyHint: "key → [value, freq, stamp]" },
            {
              kind: "vars",
              items: [
                { name: "capacity", value: "2" },
                { name: "clock", value: "0" },
              ],
            },
          ],
        },
        {
          title: "put(1, 1) then put(2, 2)",
          body:
            "Both keys are new and the cache is not full yet, so nothing is evicted. Each insert takes the next stamp: 1 gets `t1`, 2 gets `t2`, both at frequency 1.\n\nSame frequency, different stamp - if an eviction happened now, 1 would lose because `t1 < t2` (it is the older one).",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "v1 · f1 · t1" },
                { key: "2", value: "v2 · f1 · t2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "clock", value: "2" }] },
          ],
        },
        {
          title: "get(1): a hit bumps the frequency",
          body:
            "Key 1 is present, so its value is returned - but first it must be marked as used. Its frequency goes from 1 to 2 (`1 + 1 = 2`) and it receives the newest stamp, `t3`.\n\nAfter this, key 1 is the *most* frequently used entry, while 2 still sits at frequency 1.",
          pseudoLine: 18,
          codeLine: 26,
          note: {
            kind: "tip",
            title: "get is a write",
            text: "A successful get changes frequency and recency. Missing that is the classic LFU bug.",
          },
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "v1 · f2 · t3", state: "found" },
                { key: "2", value: "v2 · f1 · t2" },
              ],
            },
            { kind: "calc", label: "new frequency", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "clock", value: "3" }, { name: "returns", value: "1" }] },
          ],
        },
        {
          title: "put(3, 3): who is the victim?",
          body:
            "3 is new and the cache is full (`2 = 2`), so something must go. Compare the sort keys: key 1 is `(f2, t3)` and key 2 is `(f1, t2)`.\n\n`(1, 2) < (2, 3)` - frequency decides first, so the victim is 2. Nothing is removed yet; the next step does that.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "f2 · t3", state: "muted" },
                { key: "2", value: "f1 · t2", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "1 →", value: "(f2, t3)" },
                { name: "2 →", value: "(f1, t2)", state: "active" },
                { name: "min", value: "(1, 2) → key 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Evict key 2",
          body:
            "`del cache[2]` removes the victim. Only key 1 remains, at frequency 2 - the cache now has room for one more entry.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "cache", entries: [{ key: "1", value: "v1 · f2 · t3" }] },
            { kind: "vars", items: [{ name: "evicted", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Insert 3 at frequency 1",
          body:
            "The new key always starts at frequency 1 with the current stamp: `cache[3] = [3, 1, t4]`.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "v1 · f2 · t3" },
                { key: "3", value: "v3 · f1 · t4", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "clock", value: "4" }] },
          ],
        },
        {
          title: "get(2): miss → -1",
          body:
            "Key 2 was just evicted, so the membership test fails and `-1` is returned. No frequency or stamp changes on a miss.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "v1 · f2 · t3" },
                { key: "3", value: "v3 · f1 · t4" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "get(3): hit → f2 · t5",
          body:
            "Key 3 is present, so its frequency rises to 2 and it gets stamp `t5`. Now 1 and 3 share frequency 2, but 1's stamp `t3` is older.",
          pseudoLine: 18,
          codeLine: 26,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "v1 · f2 · t3" },
                { key: "3", value: "v3 · f2 · t5", state: "found" },
              ],
            },
            { kind: "calc", label: "new frequency", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "clock", value: "5" }, { name: "returns", value: "3" }] },
          ],
        },
        {
          title: "put(4, 4): the tie-break decides",
          body:
            "Full again, so compare keys: 1 is `(f2, t3)` and 3 is `(f2, t5)`. Frequencies are equal - `2 = 2` - so the stamp breaks the tie: `t3 < t5`, meaning 1 is the least recently used of the two.\n\nVictim: key 1.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "f2 · t3", state: "active" },
                { key: "3", value: "f2 · t5", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "frequencies", value: "2 = 2 (tie)" },
                { name: "recency", value: "t3 < t5" },
                { name: "victim", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Evict key 1",
          body: "`del cache[1]` removes the older of the two frequency-2 entries.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "cache", entries: [{ key: "3", value: "v3 · f2 · t5" }] },
            { kind: "vars", items: [{ name: "evicted", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Insert 4 at frequency 1",
          body: "`cache[4] = [4, 1, t6]` - new keys always re-enter at the bottom of the frequency ladder.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "3", value: "v3 · f2 · t5" },
                { key: "4", value: "v4 · f1 · t6", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "clock", value: "6" }] },
          ],
        },
        {
          title: "The last gets → answer",
          body:
            "`get(1)` misses because 1 was evicted: `-1`. `get(3)` hits, rising to frequency 3, and returns 3. `get(4)` hits, rising to frequency 2, and returns 4.\n\nThe full return list matches the expected output.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "cache (final)",
              entries: [
                { key: "3", value: "v3 · f3 · t7" },
                { key: "4", value: "v4 · f2 · t8" },
              ],
            },
            {
              kind: "answer",
              label: "returns",
              value: "[null, null, null, 1, null, -1, 3, null, -1, 3, 4]",
            },
          ],
        },
      ],
    },
    {
      id: "frequency-buckets-list",
      name: "Frequency buckets (lists)",
      tagline: "Group keys by frequency in plain lists - the oldest key sits at the front of its bucket.",
      time: "O(bucket size) per touch",
      space: "O(capacity)",
      pseudocode: [
        "cache = {}                 # key -> [value, freq]",
        "buckets = {}               # freq -> [keys], oldest first",
        "min_freq = 0",
        "def get(key):",
        "    if key not in cache: return -1",
        "    bump(key)",
        "    return cache[key][0]",
        "def put(key, value):",
        "    if key in cache:",
        "        cache[key][0] = value",
        "        bump(key)",
        "        return",
        "    if len(cache) == capacity:",
        "        victim = buckets[min_freq].pop(0)",
        "        del cache[victim]",
        "    cache[key] = [value, 1]",
        "    buckets[1].append(key)",
        "    min_freq = 1",
        "def bump(key):",
        "    f = cache[key][1]",
        "    buckets[f].remove(key)",
        "    if buckets[f] is empty and min_freq == f:",
        "        min_freq += 1",
        "    cache[key][1] = f + 1",
        "    buckets[f + 1].append(key)",
      ],
      code: `class LFUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.cache = {}              # key -> [value, freq]
        self.buckets = {}            # freq -> [keys], least recent first
        self.min_freq = 0

    def get(self, key):
        if key not in self.cache:
            return -1
        self._bump(key)
        return self.cache[key][0]

    def put(self, key, value):
        if key in self.cache:
            self.cache[key][0] = value
            self._bump(key)
            return
        if len(self.cache) == self.capacity:
            victim = self.buckets[self.min_freq].pop(0)
            del self.cache[victim]
        self.cache[key] = [value, 1]
        self.buckets.setdefault(1, []).append(key)
        self.min_freq = 1

    def _bump(self, key):
        entry = self.cache[key]
        bucket = self.buckets[entry[1]]
        bucket.remove(key)                    # O(bucket size)
        if not bucket and self.min_freq == entry[1]:
            self.min_freq += 1
        entry[1] += 1
        self.buckets.setdefault(entry[1], []).append(key)`,
      steps: [
        {
          title: "One bucket per frequency",
          body:
            "Instead of scanning all keys, group them: `buckets[f]` is the list of keys used exactly `f` times, oldest first. `min_freq` remembers the smallest non-empty bucket, so the eviction victim is always `buckets[min_freq][0]`.\n\nThis is LRU per frequency level - the list order is the tie-breaker.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "freq 1", value: "[ ]" },
                { key: "freq 2", value: "[ ]" },
              ],
              emptyHint: "no buckets yet",
            },
            { kind: "vars", items: [{ name: "min_freq", value: "0" }, { name: "capacity", value: "2" }] },
          ],
        },
        {
          title: "put(1, 1) and put(2, 2)",
          body:
            "Both keys are new: each is stored at frequency 1 and appended to bucket 1. The list is `[1, 2]` - 1 is older, so 1 is first in line for a tie at frequency 1.\n\n`min_freq` becomes 1.",
          pseudoLine: 17,
          codeLine: 23,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "v1 · f1" },
                { key: "2", value: "v2 · f1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "freq 1", value: "[1, 2]" },
                { key: "freq 2", value: "[ ]" },
              ],
            },
            { kind: "vars", items: [{ name: "min_freq", value: "1" }] },
          ],
        },
        {
          title: "get(1): move from bucket 1 to 2",
          body:
            "1 sits in bucket 1. A use means: remove it from bucket 1 (`[1, 2]` becomes `[2]`) and append it to bucket 2 (`[1]`). Its frequency is `1 + 1 = 2`.\n\nBucket 1 is not empty, so `min_freq` stays 1. Return the value 1.",
          pseudoLine: 21,
          codeLine: 29,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "v1 · f2", state: "found" },
                { key: "2", value: "v2 · f1" },
              ],
            },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "freq 1", value: "[2]" },
                { key: "freq 2", value: "[1]", state: "new" },
              ],
            },
            { kind: "calc", label: "new frequency", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "min_freq", value: "1" }, { name: "returns", value: "1" }] },
          ],
        },
        {
          title: "put(3, 3): victim is bucket 1's front",
          body:
            "The cache is full and 3 is new, so evict. `min_freq = 1`, and `buckets[1] = [2]` - the front of the smallest bucket is the least recently used at the lowest frequency.\n\nVictim: 2. Identify it before removing anything.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "freq 1", value: "[2]", state: "active" },
                { key: "freq 2", value: "[1]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "min_freq", value: "1" },
                { name: "victim", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Evict key 2",
          body: "`pop(0)` removes it from the bucket and `del cache[2]` drops its value. Bucket 1 is now empty.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            { kind: "hash", label: "cache", entries: [{ key: "1", value: "v1 · f2" }] },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "freq 1", value: "[ ]" },
                { key: "freq 2", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "Insert 3 at frequency 1",
          body: "The new key goes to bucket 1 and `min_freq` resets to 1 - a fresh key is always the most likely victim next.",
          pseudoLine: 17,
          codeLine: 23,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "v1 · f2" },
                { key: "3", value: "v3 · f1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "freq 1", value: "[3]" },
                { key: "freq 2", value: "[1]" },
              ],
            },
            { kind: "vars", items: [{ name: "min_freq", value: "1" }] },
          ],
        },
        {
          title: "get(2): miss → -1",
          body: "2 is no longer in `cache`, so return -1 without touching any bucket.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "v1 · f2" },
                { key: "3", value: "v3 · f1" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "get(3): bucket 1 empties → min_freq 2",
          body:
            "Moving 3 from bucket 1 to bucket 2 leaves bucket 1 empty. Because it was the minimum, `min_freq` must move up: `1 + 1 = 2`.\n\nBucket 2 becomes `[1, 3]` - 1 has waited longer, so it is in front. Return 3.",
          pseudoLine: 22,
          codeLine: 30,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "freq 1", value: "[ ]", state: "muted" },
                { key: "freq 2", value: "[1, 3]", state: "new" },
              ],
            },
            { kind: "calc", label: "min_freq", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "min_freq", value: "2", state: "active" }, { name: "returns", value: "3" }] },
          ],
        },
        {
          title: "put(4, 4): victim is 1",
          body:
            "Full again. `min_freq = 2` and `buckets[2] = [1, 3]` - the front is 1, the least recently used among frequency-2 keys.\n\nVictim: 1.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "freq 1", value: "[ ]" },
                { key: "freq 2", value: "[1, 3]", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "min_freq", value: "2" },
                { name: "victim", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Evict key 1",
          body: "Remove 1 from its bucket and from `cache`. Bucket 2 keeps 3.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            { kind: "hash", label: "cache", entries: [{ key: "3", value: "v3 · f2" }] },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "freq 1", value: "[ ]" },
                { key: "freq 2", value: "[3]" },
              ],
            },
          ],
        },
        {
          title: "Insert 4 at frequency 1",
          body: "Bucket 1 receives 4 and `min_freq` drops back to 1.",
          pseudoLine: 17,
          codeLine: 23,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "3", value: "v3 · f2" },
                { key: "4", value: "v4 · f1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "freq 1", value: "[4]" },
                { key: "freq 2", value: "[3]" },
              ],
            },
            { kind: "vars", items: [{ name: "min_freq", value: "1" }] },
          ],
        },
        {
          title: "The last gets → answer",
          body:
            "`get(1)` misses (`-1`). `get(3)` moves 3 from bucket 2 to 3 and returns 3. `get(4)` moves 4 from bucket 1 to 2 and returns 4.\n\nEvery operation touched one list entry - no scan over all keys.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "buckets (final)",
              entries: [
                { key: "freq 2", value: "[4]" },
                { key: "freq 3", value: "[3]" },
              ],
            },
            {
              kind: "answer",
              label: "returns",
              value: "[null, null, null, 1, null, -1, 3, null, -1, 3, 4]",
            },
          ],
        },
      ],
    },
    {
      id: "ordered-dict-buckets",
      name: "Buckets with OrderedDict",
      tagline: "Each frequency bucket is an OrderedDict: popitem(last=False) is O(1) LFU+LRU eviction.",
      time: "O(1) per get/put",
      space: "O(capacity)",
      pseudocode: [
        "nodes = defaultdict(OrderedDict)   # freq -> {key: value}",
        "key_freq = {}                     # key -> freq",
        "min_freq = 0",
        "def get(key):",
        "    if key not in key_freq: return -1",
        "    value = nodes[key_freq[key]][key]",
        "    touch(key, value)",
        "    return value",
        "def put(key, value):",
        "    if key in key_freq:",
        "        touch(key, value); return",
        "    if len(key_freq) == capacity:",
        "        victim = nodes[min_freq].popitem(last=False)",
        "        del key_freq[victim]",
        "    min_freq = 1",
        "    touch(key, value)",
        "def touch(key, value):",
        "    f = key_freq.get(key, 0)",
        "    if f:",
        "        del nodes[f][key]",
        "        if nodes[f] is empty:",
        "            del nodes[f]",
        "            if f == min_freq: min_freq += 1",
        "    key_freq[key] = f + 1",
        "    nodes[f + 1][key] = value",
      ],
      code: `from collections import OrderedDict, defaultdict

class LFUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.min_freq = 0
        self.nodes = defaultdict(OrderedDict)   # freq -> {key: value}
        self.key_freq = {}                     # key -> freq

    def get(self, key):
        if key not in self.key_freq:
            return -1
        value = self.nodes[self.key_freq[key]][key]
        self._touch(key, value)
        return value

    def put(self, key, value):
        if key in self.key_freq:
            self._touch(key, value)
            return
        if len(self.key_freq) == self.capacity:
            victim, _ = self.nodes[self.min_freq].popitem(last=False)
            del self.key_freq[victim]
        self.min_freq = 1
        self._touch(key, value)

    def _touch(self, key, value):
        freq = self.key_freq.get(key, 0)
        if freq:
            del self.nodes[freq][key]
            if not self.nodes[freq]:
                del self.nodes[freq]
                if freq == self.min_freq:
                    self.min_freq += 1
        self.key_freq[key] = freq + 1
        self.nodes[freq + 1][key] = value`,
      steps: [
        {
          title: "One OrderedDict per frequency",
          body:
            "`nodes[f]` is an `OrderedDict` of every key at frequency `f`, oldest first. `key_freq` finds a key's bucket directly, and `min_freq` points at the smallest non-empty one.\n\nEviction becomes `nodes[min_freq].popitem(last=False)` - remove the oldest key of the lowest bucket, O(1), with the LRU tie-break built in.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "nodes", entries: [], emptyHint: "freq → {key: value}" },
            { kind: "hash", label: "key_freq", entries: [], emptyHint: "key → freq" },
            { kind: "vars", items: [{ name: "min_freq", value: "0" }, { name: "capacity", value: "2" }] },
          ],
        },
        {
          title: "put(1, 1) and put(2, 2)",
          body:
            "Each new key is touched for the first time: frequency `0 + 1 = 1`, so both land in `nodes[1]` in insertion order - `{1: 1, 2: 2}`. `min_freq` is set to 1.",
          pseudoLine: 16,
          codeLine: 25,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [{ key: "freq 1", value: "{1: 1, 2: 2}", state: "new" }],
            },
            {
              kind: "hash",
              label: "key_freq",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "min_freq", value: "1" }] },
          ],
        },
        {
          title: "get(1): move to the next bucket",
          body:
            "1 lives in bucket 1 with value 1. Touch it: delete it from `nodes[1]` (leaving `{2: 2}`) and insert it at frequency `1 + 1 = 2`. Bucket 1 is not empty, so `min_freq` stays 1.\n\nReturn 1.",
          pseudoLine: 24,
          codeLine: 36,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [
                { key: "freq 1", value: "{2: 2}" },
                { key: "freq 2", value: "{1: 1}", state: "new" },
              ],
            },
            { kind: "calc", label: "new frequency", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "min_freq", value: "1" }, { name: "returns", value: "1" }] },
          ],
        },
        {
          title: "put(3, 3): popitem picks 2",
          body:
            "Full and 3 is new, so evict. `min_freq = 1` and `nodes[1]` is `{2: 2}` - `popitem(last=False)` returns the *first* item, `(2, 2)`, in O(1).\n\nVictim: 2. The pop happens next.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [
                { key: "freq 1", value: "{2: 2}", state: "active" },
                { key: "freq 2", value: "{1: 1}" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "min_freq", value: "1" },
                { name: "victim", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Evict key 2",
          body: "The dict entry is dropped: `del key_freq[2]`. Bucket 1 is now empty.",
          pseudoLine: 14,
          codeLine: 23,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [
                { key: "freq 1", value: "{ }", state: "muted" },
                { key: "freq 2", value: "{1: 1}" },
              ],
            },
            { kind: "hash", label: "key_freq", entries: [{ key: "1", value: "2" }] },
          ],
        },
        {
          title: "Insert 3 at frequency 1",
          body:
            "`min_freq` resets to 1 and the touch adds 3 there: `nodes[1] = {3: 3}` and `key_freq[3] = 1`.",
          pseudoLine: 25,
          codeLine: 36,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [
                { key: "freq 1", value: "{3: 3}", state: "new" },
                { key: "freq 2", value: "{1: 1}" },
              ],
            },
            {
              kind: "hash",
              label: "key_freq",
              entries: [
                { key: "1", value: "2" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "min_freq", value: "1" }] },
          ],
        },
        {
          title: "get(2): miss → -1",
          body: "2 has no entry in `key_freq`, so return -1 immediately - no bucket work at all.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "key_freq",
              entries: [
                { key: "1", value: "2" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "get(3): bucket 1 empties → min_freq 2",
          body:
            "Touching 3 empties bucket 1 completely. Since that bucket was the minimum, `min_freq` advances: `1 + 1 = 2`.\n\n3 joins bucket 2, whose OrderedDict becomes `{1: 1, 3: 3}` - 1 is still first, i.e. the LRU among frequency-2 keys. Return 3.",
          pseudoLine: 23,
          codeLine: 34,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [
                { key: "freq 1", value: "gone", state: "muted" },
                { key: "freq 2", value: "{1: 1, 3: 3}", state: "new" },
              ],
            },
            { kind: "calc", label: "min_freq", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "min_freq", value: "2", state: "active" }, { name: "returns", value: "3" }] },
          ],
        },
        {
          title: "put(4, 4): tie → the LRU goes",
          body:
            "Full again. `min_freq = 2` and `nodes[2]` is `{1: 1, 3: 3}` - even though both keys have frequency 2, the OrderedDict remembers that 1 was used first.\n\n`popitem(last=False)` will return 1. Frequency ties are broken by recency, for free.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [{ key: "freq 2", value: "{1: 1, 3: 3}", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "frequencies", value: "2 = 2 (tie)" },
                { name: "victim", value: "1 (oldest)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Evict key 1",
          body: "`del key_freq[1]` finishes the eviction. Bucket 2 keeps only 3.",
          pseudoLine: 14,
          codeLine: 23,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [{ key: "freq 2", value: "{3: 3}" }],
            },
            { kind: "hash", label: "key_freq", entries: [{ key: "3", value: "2" }] },
          ],
        },
        {
          title: "Insert 4 at frequency 1",
          body: "`min_freq = 1` and `nodes[1] = {4: 4}` - the ladder restarts at the bottom.",
          pseudoLine: 25,
          codeLine: 36,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [
                { key: "freq 1", value: "{4: 4}", state: "new" },
                { key: "freq 2", value: "{3: 3}" },
              ],
            },
            { kind: "vars", items: [{ name: "min_freq", value: "1" }] },
          ],
        },
        {
          title: "The last gets → answer",
          body:
            "`get(1)` misses (`-1`). `get(3)` moves 3 to bucket 3 and returns 3. `get(4)` moves 4 to bucket 2 and returns 4.\n\nEvery operation was a constant number of dictionary edits - true O(1).",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "nodes (final)",
              entries: [
                { key: "freq 2", value: "{4: 4}" },
                { key: "freq 3", value: "{3: 3}" },
              ],
            },
            {
              kind: "answer",
              label: "returns",
              value: "[null, null, null, 1, null, -1, 3, null, -1, 3, 4]",
            },
          ],
        },
      ],
    },
  ],
};
