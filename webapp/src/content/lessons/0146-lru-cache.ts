import type { Lesson } from "../../lib/types";

export const lruCache: Lesson = {
  question: 146,
  statement:
    "Design a data structure that follows the Least Recently Used (LRU) cache policy. `LRUCache(capacity)` holds at most `capacity` keys; `get(key)` returns the stored value or `-1`, and `put(key, value)` inserts or updates a key, evicting the least recently used key when the cache is full. Every successful `get` or `put` counts as a use of that key.",
  example: {
    input:
      'LRUCache(2); put(1, 1); put(2, 2); get(1); put(3, 3); get(2); put(4, 4); get(1); get(3); get(4)',
    output: "[null, null, null, 1, null, -1, null, -1, 3, 4]",
    explanation:
      "Capacity 2. get(1) returns 1 and makes 1 the most recent, so put(3, 3) evicts 2 and the following get(2) returns -1. put(4, 4) then evicts 1, so get(1) is -1 again, and the final gets return 3 and 4.",
  },
  tags: ["Hash Table", "Linked List", "Design", "Doubly-Linked List"],
  approaches: [
    {
      id: "dict-plus-list",
      name: "Dict + recency list",
      tagline: "Values in a dict, recency in a plain list - every touch is a linear scan.",
      time: "O(n) per get/put",
      space: "O(capacity)",
      pseudocode: [
        "cache, order = {}, []          # order: LRU first, MRU last",
        "def get(key):",
        "    if key not in cache:",
        "        return -1",
        "    order.remove(key)          # O(n) scan",
        "    order.append(key)          # now most recent",
        "    return cache[key]",
        "def put(key, value):",
        "    if key in cache:",
        "        order.remove(key)",
        "    elif len(cache) == capacity:",
        "        del cache[order.pop(0)]  # evict LRU",
        "    cache[key] = value",
        "    order.append(key)",
      ],
      code: `class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.cache = {}
        self.order = []          # least recent first

    def get(self, key):
        if key not in self.cache:
            return -1
        self.order.remove(key)   # O(n)
        self.order.append(key)
        return self.cache[key]

    def put(self, key, value):
        if key in self.cache:
            self.order.remove(key)
        elif len(self.cache) == self.capacity:
            del self.cache[self.order.pop(0)]   # evict LRU
        self.cache[key] = value
        self.order.append(key)`,
      steps: [
        {
          title: "Capacity 2, empty cache",
          body:
            "An LRU cache needs two things: fast lookup of a value, and knowledge of how recent each key is. Here the dict holds `key → value` while `order` holds the same keys from least recently used (front) to most recently used (back).\n\nKeep one invariant in mind for the whole trace: `order[0]` is always the next eviction victim.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "cache", entries: [], emptyHint: "empty" },
            {
              kind: "vars",
              items: [
                { name: "capacity", value: "2" },
                { name: "order", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "put(1, 1) and put(2, 2): fill it",
          body:
            "First put: 1 is not cached and `len(cache) = 0 < 2`, so nothing is evicted - store 1, then append it. Second put: 2 is not cached and `len(cache) = 1 < 2`, so there is still room - store 2, then append it.\n\nAfter both calls `order = [1, 2]`: 1 has not been touched since, so it is the least recent; 2 is the most recent.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "order (LRU → MRU)",
              values: [1, 2],
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "null, null" }] },
          ],
        },
        {
          title: "get(1): hit, then refresh recency",
          body:
            "1 is in the dict, so the value is 1 - but a hit is not passive. Reading a key makes it the most recently used, so it must move to the back: `order.remove(1)` scans for it (O(n)), then `append` puts it at the end.\n\n`order` was [1, 2]; it becomes [2, 1]. Now 2 is the least recently used key.",
          pseudoLine: 5,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "get is secretly a write",
            text: "A get hit mutates the recency order. Forgetting that is the classic LRU bug.",
          },
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "2" },
              ],
            },
            {
              kind: "array",
              label: "order (LRU → MRU)",
              values: [2, 1],
              states: { 0: "muted", 1: "found" },
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
              caption: "was [1, 2] - 1 moved to the back",
            },
            { kind: "vars", items: [{ name: "returns", value: "1" }] },
          ],
        },
        {
          title: "put(3, 3): full - who is the victim?",
          body:
            "Before changing anything, run the checks. 3 is not in the dict, and `len(cache) = 2` equals `capacity = 2`, so this put must evict first.\n\nThe victim is always `order[0]`, the least recently used key - here 2. Nothing has been removed yet; the next step does that.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "order (LRU → MRU)",
              values: [2, 1],
              states: { 0: "compare", 1: "muted" },
              pointers: [
                { name: "victim", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "size", value: "2" },
                { name: "capacity", value: "2" },
                { name: "victim", value: "order[0] = 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Evict 2",
          body:
            "`order.pop(0)` removes and returns 2, and `del cache[2]` drops its value. The cache is back under capacity, with `order = [1]`.",
          pseudoLine: 12,
          codeLine: 18,
          note: {
            kind: "warn",
            title: "Two O(n) operations",
            text: "pop(0) shifts every remaining element, and remove in get scans the list. That is why this version is slow.",
          },
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [{ key: "1", value: "1" }],
            },
            {
              kind: "array",
              label: "order",
              values: [1],
              pointers: [{ name: "LRU = MRU", index: 0 }],
            },
            { kind: "vars", items: [{ name: "evicted", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Insert 3 as the newest",
          body:
            "There is room now: `cache[3] = 3` and `order.append(3)` give `order = [1, 3]`. 1 becomes the next eviction victim if another key arrives.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "1" },
                { key: "3", value: "3", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "order (LRU → MRU)",
              values: [1, 3],
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "get(2): miss → -1",
          body:
            "2 was evicted two steps ago, so the lookup fails. On a miss nothing is refreshed - `order` stays [1, 3] - and the call returns -1.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "1" },
                { key: "3", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "order (LRU → MRU)",
              values: [1, 3],
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "put(4, 4): full again - victim is 1",
          body:
            "4 is new and the cache is full (2 = 2), so again an eviction is required before inserting. `order[0]` is 1, the least recently used key.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "3", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "order (LRU → MRU)",
              values: [1, 3],
              states: { 0: "compare", 1: "muted" },
              pointers: [
                { name: "victim", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "size", value: "2" },
                { name: "capacity", value: "2" },
                { name: "victim", value: "order[0] = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Evict 1, append 4",
          body:
            "The eviction line drops 1 from both structures; then 4 is stored and appended. `order` becomes [3, 4], with 3 the least recent again.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "3", value: "3" },
                { key: "4", value: "4", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "order (LRU → MRU)",
              values: [3, 4],
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "get(1): miss → -1",
          body:
            "1 was just evicted, so the dict lookup fails and -1 is returned. `order` is untouched: [3, 4].",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "3", value: "3" },
                { key: "4", value: "4" },
              ],
            },
            {
              kind: "array",
              label: "order (LRU → MRU)",
              values: [3, 4],
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "get(3): hit → refresh",
          body:
            "3 is present, so its value is returned after a refresh. `order` was [3, 4]: `remove(3)` leaves [4], `append(3)` gives [4, 3]. Now 4 is the least recent.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "3", value: "3", state: "found" },
                { key: "4", value: "4" },
              ],
            },
            {
              kind: "array",
              label: "order (LRU → MRU)",
              values: [4, 3],
              states: { 0: "muted", 1: "found" },
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
              caption: "was [3, 4]",
            },
            { kind: "vars", items: [{ name: "returns", value: "3" }] },
          ],
        },
        {
          title: "get(4): hit → refresh, done",
          body:
            "4 is present too: return 4, unlink it from the front and append it, so `order` is [3, 4] again.\n\nThe results are correct, but every touch scanned the list - O(n) per operation. The next approach removes that scan.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "3", value: "3" },
                { key: "4", value: "4", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "order (LRU → MRU)",
              values: [3, 4],
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
              caption: "was [4, 3]",
            },
            {
              kind: "answer",
              label: "returns",
              value: "[null, null, null, 1, null, -1, null, -1, 3, 4]",
            },
          ],
        },
      ],
    },
    {
      id: "ordered-dict",
      name: "OrderedDict",
      tagline: "Python's OrderedDict already is a dict + linked list: move_to_end and popitem are the whole LRU.",
      time: "O(1) per get/put",
      space: "O(capacity)",
      pseudocode: [
        "cache = OrderedDict()       # LRU first, MRU last",
        "def get(key):",
        "    if key not in cache:",
        "        return -1",
        "    cache.move_to_end(key)  # mark most recent",
        "    return cache[key]",
        "def put(key, value):",
        "    if key in cache:",
        "        cache.move_to_end(key)",
        "    elif len(cache) == capacity:",
        "        cache.popitem(last=False)   # evict LRU",
        "    cache[key] = value",
      ],
      code: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.cache = OrderedDict()   # LRU first, MRU last

    def get(self, key):
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key, value):
        if key in self.cache:
            self.cache.move_to_end(key)
        elif len(self.cache) == self.capacity:
            self.cache.popitem(last=False)   # evict LRU
        self.cache[key] = value`,
      steps: [
        {
          title: "One structure instead of two",
          body:
            "`OrderedDict` is a hash map that also remembers insertion order - internally it is already a dict plus a linked list. The convention here: the first entry is the least recently used, the last is the most recently used.\n\n`move_to_end(key)` and `popitem(last=False)` both run in O(1), so every cache operation becomes O(1).",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "cache (LRU → MRU)", entries: [], emptyHint: "empty OrderedDict" },
            { kind: "vars", items: [{ name: "capacity", value: "2" }] },
          ],
        },
        {
          title: "put(1, 1) and put(2, 2)",
          body:
            "Each put checks membership first: neither key exists and the size is below capacity, so both are inserted at the end. Insertion order is exactly recency order: [1, 2].",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "cache (LRU → MRU)",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "recency of keys",
              values: [1, 2],
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "get(1): hit → move_to_end",
          body:
            "1 exists, so return 1 - and mark it as used. `move_to_end(1)` unlinks its entry and relinks it at the back in O(1): [1, 2] becomes [2, 1].\n\nThe dict itself now iterates in the new order - one structure, two views.",
          pseudoLine: 5,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "No scan",
            text: "move_to_end finds the entry through the hash table and relinks it - constant time, unlike list.remove.",
          },
          visual: [
            {
              kind: "hash",
              label: "cache (LRU → MRU)",
              entries: [
                { key: "2", value: "2" },
                { key: "1", value: "1", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "recency of keys",
              values: [2, 1],
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
              caption: "was [1, 2]",
            },
            { kind: "vars", items: [{ name: "returns", value: "1" }] },
          ],
        },
        {
          title: "put(3, 3): full → victim is the first item",
          body:
            "3 is new and `len(cache) = 2` equals capacity. In an OrderedDict the least recently used entry is simply the first one - 2. Compute the victim first; the next step removes it.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "cache (LRU → MRU)",
              entries: [
                { key: "2", value: "2", state: "active" },
                { key: "1", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "recency of keys",
              values: [2, 1],
              states: { 0: "compare", 1: "muted" },
              pointers: [
                { name: "victim", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "size", value: "2" },
                { name: "capacity", value: "2" },
                { name: "victim", value: "first item = 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "popitem(last=False) removes 2",
          body:
            "`popitem(last=False)` pops the first entry - key 2 with value 2 - in O(1). The dict is now {1: 1}.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "cache (LRU → MRU)",
              entries: [{ key: "1", value: "1" }],
            },
            {
              kind: "array",
              label: "recency of keys",
              values: [1],
              pointers: [{ name: "LRU = MRU", index: 0 }],
            },
            { kind: "vars", items: [{ name: "evicted", value: "(2, 2)", state: "found" }] },
          ],
        },
        {
          title: "Insert 3 at the back",
          body:
            "`cache[3] = 3` appends the new entry at the end - the most recently used position. Order is now [1, 3].",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "cache (LRU → MRU)",
              entries: [
                { key: "1", value: "1" },
                { key: "3", value: "3", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "recency of keys",
              values: [1, 3],
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "get(2): miss → -1",
          body:
            "2 is gone, so the membership test fails and -1 is returned. Nothing moves in the dict.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "cache (LRU → MRU)",
              entries: [
                { key: "1", value: "1" },
                { key: "3", value: "3" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "put(4, 4): victim is 1",
          body:
            "Same check: 4 is new and the cache is full, so the first entry - 1 - is next to go.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "cache (LRU → MRU)",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "3", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "recency of keys",
              values: [1, 3],
              states: { 0: "compare", 1: "muted" },
              pointers: [
                { name: "victim", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Evict 1, append 4",
          body:
            "`popitem(last=False)` drops 1, then 4 is inserted at the back: [3, 4].",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "cache (LRU → MRU)",
              entries: [
                { key: "3", value: "3" },
                { key: "4", value: "4", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "recency of keys",
              values: [3, 4],
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "get(1): miss → -1",
          body: "1 was evicted, so this returns -1 and leaves the order alone.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "cache (LRU → MRU)",
              entries: [
                { key: "3", value: "3" },
                { key: "4", value: "4" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "get(3): hit → move_to_end",
          body: "3 is present: return 3 and move it to the back. [3, 4] becomes [4, 3].",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "cache (LRU → MRU)",
              entries: [
                { key: "4", value: "4" },
                { key: "3", value: "3", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "recency of keys",
              values: [4, 3],
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
              caption: "was [3, 4]",
            },
            { kind: "vars", items: [{ name: "returns", value: "3" }] },
          ],
        },
        {
          title: "get(4): hit → move_to_end, done",
          body:
            "4 is present: return 4 and move it to the back again, restoring [3, 4].\n\nSame results as the list version, but every operation stayed O(1). An interviewer may still forbid OrderedDict and ask you to build the structure yourself - that is the next approach.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "cache (LRU → MRU)",
              entries: [
                { key: "3", value: "3" },
                { key: "4", value: "4", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "recency of keys",
              values: [3, 4],
              pointers: [
                { name: "LRU", index: 0 },
                { name: "MRU", index: 1, tone: "mint" },
              ],
              caption: "was [4, 3]",
            },
            {
              kind: "answer",
              label: "returns",
              value: "[null, null, null, 1, null, -1, null, -1, 3, 4]",
            },
          ],
        },
      ],
    },
    {
      id: "hash-doubly-linked",
      name: "Hash map + doubly linked list",
      tagline: "The dict finds the node, the linked list keeps recency - every operation rewires O(1) pointers.",
      time: "O(1) per get/put",
      space: "O(capacity)",
      pseudocode: [
        "cache = {}                        # key -> node",
        "head, tail = Node(), Node()        # sentinels",
        "head.next, tail.prev = tail, head",
        "def get(key):",
        "    if key not in cache:",
        "        return -1",
        "    node = cache[key]",
        "    touch(node)                   # unlink + push front",
        "    return node.val",
        "def put(key, value):",
        "    if key in cache:",
        "        cache[key].val = value",
        "        touch(cache[key])",
        "    else:",
        "        if len(cache) == capacity:",
        "            lru = tail.prev",
        "            unlink(lru); del cache[lru.key]",
        "        cache[key] = Node(key, value)",
        "        touch(cache[key])",
      ],
      code: `class Node:
    def __init__(self, key=0, val=0):
        self.key, self.val, self.prev, self.next = key, val, None, None

class LRUCache:
    def __init__(self, capacity):
        self.capacity, self.cache = capacity, {}
        self.head, self.tail = Node(), Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def _touch(self, node):                 # move node to the MRU end
        if node.prev:
            node.prev.next, node.next.prev = node.next, node.prev
        node.prev, node.next = self.head, self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        if key not in self.cache:
            return -1
        self._touch(self.cache[key])
        return self.cache[key].val

    def put(self, key, value):
        if key in self.cache:
            self.cache[key].val = value
            self._touch(self.cache[key])
        else:
            if len(self.cache) == self.capacity:
                lru = self.tail.prev
                lru.prev.next, self.tail.prev = self.tail, lru.prev
                del self.cache[lru.key]
            self.cache[key] = Node(key, value)
            self._touch(self.cache[key])`,
      steps: [
        {
          title: "Sentinels around an empty list",
          body:
            "Two structures share one job: `cache` maps a key to its node, and a doubly linked list keeps recency order. Two sentinel nodes `head` and `tail` bracket the list, so inserting or removing never needs an `if node is None` special case.\n\nConvention: right after `head` sits the most recent node, right before `tail` the least recent one.",
          pseudoLine: 3,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why sentinels",
            text: "With permanent head and tail nodes, every real node has neighbours - no edge cases for the first or last element.",
          },
          visual: [
            { kind: "hash", label: "cache", entries: [], emptyHint: "key → node" },
            {
              kind: "vars",
              items: [
                { name: "capacity", value: "2" },
                { name: "head ↔ tail", value: "empty list" },
              ],
            },
          ],
        },
        {
          title: "put(1, 1) and put(2, 2): push to the front",
          body:
            "Neither key is cached and the cache is not full, so each node is created, pushed right after `head`, and registered in the dict. Front means most recently used.\n\nAfter both puts the list is [2, 1] and the dict holds both keys - 1 is now the least recent.",
          pseudoLine: 18,
          codeLine: 33,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "node(1)" },
                { key: "2", value: "node(2)", state: "new" },
              ],
            },
            {
              kind: "list",
              label: "recency list (MRU → LRU)",
              nodes: [2, 1],
              states: { 0: "active", 1: "muted" },
              pointers: [
                { name: "head.next", index: 0 },
                { name: "tail.prev", index: 1 },
              ],
            },
          ],
        },
        {
          title: "get(1): hit → touch moves it front",
          body:
            "The dict finds node 1 instantly. `_touch` unlinks it - its neighbours now point at each other - and pushes it after `head`: [2, 1] becomes [1, 2]. Then return 1.\n\nNo scan of the list was needed: the node knew its own neighbours.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "node(1)", state: "found" },
                { key: "2", value: "node(2)" },
              ],
            },
            {
              kind: "list",
              label: "recency list (MRU → LRU)",
              nodes: [1, 2],
              states: { 0: "found", 1: "muted" },
              pointers: [
                { name: "head.next", index: 0 },
                { name: "tail.prev", index: 1 },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "1" }] },
          ],
        },
        {
          title: "put(3, 3): full - LRU is tail.prev",
          body:
            "3 is new and `len(cache) = 2` equals capacity. In a doubly linked list the least recently used node is always the one just before `tail` - here 2. Identify it first; the next step removes it.",
          pseudoLine: 16,
          codeLine: 30,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "node(1)" },
                { key: "2", value: "node(2)", state: "active" },
              ],
            },
            {
              kind: "list",
              label: "recency list (MRU → LRU)",
              nodes: [1, 2],
              states: { 0: "muted", 1: "compare" },
              pointers: [
                { name: "head.next", index: 0 },
                { name: "victim = tail.prev", index: 1 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "size", value: "2" },
                { name: "capacity", value: "2" },
                { name: "victim", value: "node(2)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Unlink 2, delete it from cache",
          body:
            "Its neighbours are relinked around it in O(1): `tail.prev` becomes 1. Then `del cache[2]` - a node left in the dict would be a memory leak and a stale hit.",
          pseudoLine: 17,
          codeLine: 32,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [{ key: "1", value: "node(1)" }],
            },
            {
              kind: "list",
              label: "recency list",
              nodes: [1],
              pointers: [{ name: "head.next = tail.prev", index: 0 }],
            },
            { kind: "vars", items: [{ name: "evicted", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Insert 3 at the front",
          body:
            "Create node 3, push it after `head`, and store it in the dict: the list is [3, 1].",
          pseudoLine: 19,
          codeLine: 34,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "node(1)" },
                { key: "3", value: "node(3)", state: "new" },
              ],
            },
            {
              kind: "list",
              label: "recency list (MRU → LRU)",
              nodes: [3, 1],
              states: { 0: "active", 1: "muted" },
              pointers: [
                { name: "head.next", index: 0 },
                { name: "tail.prev", index: 1 },
              ],
            },
          ],
        },
        {
          title: "get(2): miss → -1",
          body:
            "The dict has no node for 2, so return -1 immediately - no list work at all.",
          pseudoLine: 5,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "node(1)" },
                { key: "3", value: "node(3)" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "put(4, 4): victim is 1",
          body:
            "4 is new and the cache is full again, so `tail.prev` - now 1 - is the node to drop.",
          pseudoLine: 16,
          codeLine: 30,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "1", value: "node(1)", state: "active" },
                { key: "3", value: "node(3)" },
              ],
            },
            {
              kind: "list",
              label: "recency list (MRU → LRU)",
              nodes: [3, 1],
              states: { 0: "muted", 1: "compare" },
              pointers: [
                { name: "head.next", index: 0 },
                { name: "victim = tail.prev", index: 1 },
              ],
            },
          ],
        },
        {
          title: "Evict 1, insert 4",
          body:
            "Unlink 1 and `del cache[1]`, then create node 4 and push it to the front: [4, 3].",
          pseudoLine: 17,
          codeLine: 32,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "3", value: "node(3)" },
                { key: "4", value: "node(4)", state: "new" },
              ],
            },
            {
              kind: "list",
              label: "recency list (MRU → LRU)",
              nodes: [4, 3],
              states: { 0: "active", 1: "muted" },
              pointers: [
                { name: "head.next", index: 0 },
                { name: "tail.prev", index: 1 },
              ],
            },
          ],
        },
        {
          title: "get(1): miss → -1",
          body: "1 is no longer cached: return -1. The list stays [4, 3].",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "3", value: "node(3)" },
                { key: "4", value: "node(4)" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "get(3): hit → touch → [3, 4]",
          body:
            "Node 3 sits just before `tail`, so it is unlinked there and pushed after `head`: [4, 3] becomes [3, 4]. Return 3.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "3", value: "node(3)", state: "found" },
                { key: "4", value: "node(4)" },
              ],
            },
            {
              kind: "list",
              label: "recency list (MRU → LRU)",
              nodes: [3, 4],
              states: { 0: "found", 1: "muted" },
              pointers: [
                { name: "head.next", index: 0 },
                { name: "tail.prev", index: 1 },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "3" }] },
          ],
        },
        {
          title: "get(4): hit → touch, done",
          body:
            "Touch 4 - [3, 4] becomes [4, 3] - and return it.\n\nEvery operation touched a constant number of pointers and one dict entry: true O(1), the expected interview answer.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "3", value: "node(3)" },
                { key: "4", value: "node(4)", state: "found" },
              ],
            },
            {
              kind: "list",
              label: "recency list (MRU → LRU)",
              nodes: [4, 3],
              pointers: [
                { name: "head.next", index: 0 },
                { name: "tail.prev", index: 1 },
              ],
            },
            {
              kind: "answer",
              label: "returns",
              value: "[null, null, null, 1, null, -1, null, -1, 3, 4]",
            },
          ],
        },
      ],
    },
  ],
};
