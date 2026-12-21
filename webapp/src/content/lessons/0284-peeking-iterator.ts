import type { Lesson } from "../../lib/types";

export const peekingIterator: Lesson = {
  question: 284,
  statement:
    "Design a `PeekingIterator` on top of an existing iterator: `peek()` returns the next element **without** advancing, `next()` returns it and advances, and `hasNext()` reports whether elements remain. Each call should run in O(1) time - the interesting part is doing it with O(1) extra space.",
  example: {
    input: "iterable = [1, 2, 3] · calls: peek, next, peek, next, next, hasNext",
    output: "1, 1, 2, 2, 3, false",
    explanation:
      "peek() shows 1 without consuming it, so the following next() also returns 1. peek() then shows 2, next() returns 2, next() returns 3, and hasNext() is false.",
  },
  tags: ["Design", "Iterator", "Array"],
  approaches: [
    {
      id: "buffer-all",
      name: "Buffer the whole iterator",
      tagline: "Drain the iterator into a list once - every call becomes an index lookup.",
      time: "O(n) init · O(1) per call",
      space: "O(n)",
      pseudocode: [
        "class PeekingIterator:",
        "    __init__(iterator):",
        "        vals = list(iterator)     # drain it now",
        "        i = 0",
        "    peek(): return vals[i]",
        "    next():",
        "        val = vals[i]",
        "        i += 1",
        "        return val",
        "    hasNext(): return i < len(vals)",
      ],
      code: `class PeekingIterator:
    def __init__(self, iterator):
        self.vals = list(iterator)
        self.i = 0
    def peek(self):
        return self.vals[self.i]
    def next(self):
        val = self.vals[self.i]
        self.i += 1
        return val
    def hasNext(self):
        return self.i < len(self.vals)`,
      steps: [
        {
          title: "Init: drain [1, 2, 3]",
          body:
            "The most literal design: read the iterator **once**, in the constructor. `list(iterator)` pulls 1, 2, 3 into `vals`, and `i` marks the first unconsumed index.\n\nEverything after this is answered from the list - the underlying iterator is already empty.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3],
              pointers: [{ name: "i", index: 0 }],
              caption: "copied once, in order",
            },
            { kind: "vars", items: [{ name: "iterator left", value: "0 elements" }] },
          ],
        },
        {
          title: "peek() reads vals[0]",
          body:
            "`peek()` computes `vals[i] = vals[0] = 1` and changes nothing - no pointer moves, so the element is still there for `next()`.\n\nLooking without consuming: that is the whole contract of peek.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "peek()", value: "1" }] },
          ],
        },
        {
          title: "next() reads vals[0] = 1",
          body:
            "`next()` starts the same way - read the current element into `val` **before** changing anything.\n\n`val = vals[0] = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "val", value: "1" }] },
          ],
        },
        {
          title: "Advance i to 1",
          body:
            "`i += 1` moves the boundary: index 0 is consumed forever. `next()` returns the saved `val = 1`.\n\nCell 0 becomes a visited cell - it will never be read again.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "returned", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "peek() reads vals[1] = 2",
          body: "Same pair again: `peek()` computes `vals[1] = 2` without moving `i`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "peek()", value: "2" }] },
          ],
        },
        {
          title: "next() reads vals[1] = 2",
          body: "`val = vals[1] = 2` - the read happens before the advance.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "val", value: "2" }] },
          ],
        },
        {
          title: "i → 2, return 2",
          body: "`i` becomes 2 and 2 is returned. Only `vals[2] = 3` is left.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "returned", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next() reads vals[2] = 3",
          body: "No peek in between this time: `next()` reads `vals[2] = 3` directly.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "val", value: "3" }] },
          ],
        },
        {
          title: "i → 3, return 3",
          body: "`i` becomes 3 - one past the end - and 3 is returned.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "i = 3 is past the last index",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "returned", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "hasNext(): 3 < 3 → False",
          body:
            "`hasNext()` compares `i < len(vals)`: `3 < 3` is False - nothing left.\n\nCorrect and simple, but it stores every element up front: O(n) memory even if the caller stops after one `next()`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3", op: "<", right: "3", result: "False", verdictText: "no elements left" },
            {
              kind: "answer",
              label: "call results",
              value: "1, 1, 2, 2, 3, False",
              sub: "O(n) memory · every element buffered",
            },
          ],
        },
      ],
    },
    {
      id: "eager-lookahead",
      name: "Always one ahead",
      tagline: "Keep the next value pre-pulled, so peek() is a field read and next() refreshes it.",
      time: "O(1) per call",
      space: "O(1)",
      pseudocode: [
        "class PeekingIterator:",
        "    __init__(iterator):",
        "        has_next = iterator.hasNext()",
        "        nxt = iterator.next() if has_next else None",
        "    peek(): return nxt",
        "    next():",
        "        val = nxt",
        "        has_next = iterator.hasNext()",
        "        nxt = iterator.next() if has_next else None",
        "        return val",
        "    hasNext(): return has_next",
      ],
      code: `class PeekingIterator:
    def __init__(self, iterator):
        self.iterator = iterator
        self.has_next = iterator.hasNext()
        self.nxt = iterator.next() if self.has_next else None
    def peek(self):
        return self.nxt
    def next(self):
        val = self.nxt
        self.has_next = self.iterator.hasNext()
        self.nxt = self.iterator.next() if self.has_next else None
        return val
    def hasNext(self):
        return self.has_next`,
      steps: [
        {
          title: "Init: pull the first value",
          body:
            "Keep the iterator **one step ahead**: as soon as the object exists, ask whether anything is there and pull the first element into `nxt`.\n\nThe underlying iterator now points at 2 - element 1 lives in our field.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "iterable",
              values: [1, 2, 3],
              states: { 0: "visited" },
              pointers: [{ name: "iterator", index: 1 }],
              caption: "the iterator has already handed out 1",
            },
            {
              kind: "vars",
              items: [
                { name: "has_next", value: "True" },
                { name: "nxt", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "peek() → 1",
          body:
            "`peek()` is now trivial: return `nxt`. No branch, no pull - the iterator is not touched at all.\n\nThat is the whole trick of this design.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "iterable",
              values: [1, 2, 3],
              states: { 0: "visited" },
              pointers: [{ name: "iterator", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: "1" },
                { name: "peek()", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next(): val = nxt = 1",
          body:
            "`next()` first saves the cached value: `val = nxt = 1`. Only then does it prepare the next one.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "vars", items: [{ name: "val", value: "1" }, { name: "nxt", value: "1" }] }],
        },
        {
          title: "Refresh has_next: True",
          body:
            "Ask the iterator whether more remains: it still holds 2 and 3, so `has_next = True`.\n\nThis is computed fresh because the previous pull may have consumed the last element.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "iterable",
              values: [1, 2, 3],
              states: { 0: "visited" },
              pointers: [{ name: "iterator", index: 1 }],
            },
            { kind: "vars", items: [{ name: "has_next", value: "True" }] },
          ],
        },
        {
          title: "Pull 2 into nxt",
          body:
            "Since `has_next` is True, pull the following element: `nxt = iterator.next() = 2`. The underlying pointer moves on to 3.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "iterable",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "iterator", index: 2 }],
            },
            { kind: "vars", items: [{ name: "nxt", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Return 1",
          body: "Finally `return val` hands back 1 - the value peeked earlier. `nxt` already holds 2, ready for the next peek.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "val", value: "1" },
                { name: "nxt", value: "2", state: "new" },
                { name: "returned", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "peek() → 2",
          body: "`peek()` again just reads `nxt = 2`. The iterator still points at 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "iterable",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "iterator", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: "2" },
                { name: "peek()", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next() → 2, pull 3",
          body:
            "`val = nxt = 2`. Then `has_next` is still True, so `nxt` becomes 3 - the iterator is exhausted after this pull. Return 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "iterable",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "iterator exhausted",
            },
            {
              kind: "vars",
              items: [
                { name: "val", value: "2" },
                { name: "nxt", value: "3", state: "new" },
                { name: "returned", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next() → 3, nxt = None",
          body:
            "`val = nxt = 3`; now `iterator.hasNext()` is False, so the conditional sets `nxt = None`. Return 3.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "has_next", value: "False" },
                { name: "nxt", value: "None", state: "muted" },
                { name: "returned", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "hasNext() → False",
          body:
            "`hasNext()` simply returns the stored flag: False.\n\nEvery call is O(1) - one pull per element at most, one field read per peek.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "vars", items: [{ name: "has_next", value: "False" }] },
            {
              kind: "answer",
              label: "call results",
              value: "1, 1, 2, 2, 3, False",
              sub: "O(1) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "lazy-cache",
      name: "Cache on first peek",
      tagline: "Pull from the iterator only when peek() needs a value; next() consumes the cache.",
      time: "O(1) per call",
      space: "O(1)",
      pseudocode: [
        "class PeekingIterator:",
        "    __init__(iterator):",
        "        cached = None",
        "        has_cached = False",
        "        has_next = iterator.hasNext()",
        "    peek():",
        "        if not has_cached:",
        "            cached = iterator.next()",
        "            has_cached = True",
        "        return cached",
        "    next():",
        "        val = peek()",
        "        has_cached = False",
        "        has_next = iterator.hasNext()",
        "        return val",
        "    hasNext(): return has_next",
      ],
      code: `class PeekingIterator:
    def __init__(self, iterator):
        self.iterator = iterator
        self.cached = None
        self.has_cached = False
        self.has_next = iterator.hasNext()
    def peek(self):
        if not self.has_cached:
            self.cached = self.iterator.next()
            self.has_cached = True
        return self.cached
    def next(self):
        val = self.peek()
        self.has_cached = False
        self.has_next = self.iterator.hasNext()
        return val
    def hasNext(self):
        return self.has_next`,
      steps: [
        {
          title: "Init: empty cache",
          body:
            "The lazy design: pull from the iterator **only when peek() actually needs a value**. Three fields: `cached` (the pulled value), `has_cached` (is it valid?) and `has_next` (copied from the iterator once).\n\nNothing has been pulled yet - the iterator still points at 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "iterable",
              values: [1, 2, 3],
              pointers: [{ name: "iterator", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cached", value: "None", state: "muted" },
                { name: "has_cached", value: "False" },
                { name: "has_next", value: "True" },
              ],
            },
          ],
        },
        {
          title: "peek(): is the cache empty?",
          body:
            "First call to `peek()`. Evaluate the guard **before** pulling anything: `has_cached` is False, so `not has_cached` is True - a pull is needed.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "has_cached", value: "False" },
                { name: "not has_cached", value: "True", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Pull 1 into cached",
          body:
            "`cached = iterator.next() = 1` and `has_cached = True`. The underlying iterator moves on to 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "iterable",
              values: [1, 2, 3],
              states: { 0: "visited" },
              pointers: [{ name: "iterator", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cached", value: "1", state: "new" },
                { name: "has_cached", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Return cached = 1",
          body:
            "`peek()` returns 1 - the iterator advanced internally, but the *visible* sequence did not: 1 is still owed to the caller.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "cached", value: "1" },
                { name: "peek()", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next(): val = peek() = 1",
          body:
            "`next()` reuses `peek()`: the cache is valid, so no pull happens - `val` is simply 1.\n\nReusing peek() is why next() needs no branch of its own.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "iterable",
              values: [1, 2, 3],
              states: { 0: "visited" },
              pointers: [{ name: "iterator", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "has_cached", value: "True" },
                { name: "val", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Consume: has_cached = False",
          body:
            "The value has been handed out, so the cache is invalidated: `has_cached = False`. `cached` still holds 1, but the flag says “do not trust it”.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "cached", value: "1", state: "muted" },
                { name: "has_cached", value: "False", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Refresh has_next → return 1",
          body:
            "`has_next = iterator.hasNext()` is True (2 and 3 remain). Then `return val` gives 1.\n\nThe caller saw `next() = 1` - exactly what peek promised.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "has_next", value: "True" },
                { name: "returned", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "peek() again: pull 2",
          body:
            "The cache is empty again, so `peek()` pulls the next value: `cached = 2`, `has_cached = True`, return 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "iterable",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "iterator", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cached", value: "2", state: "new" },
                { name: "has_cached", value: "True" },
                { name: "peek()", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next() → 2",
          body:
            "`val = peek() = 2`, then the cache is consumed (`has_cached = False`) and `has_next` is refreshed - still True because 3 remains. Return 2.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "val", value: "2" },
                { name: "returned", value: "2", state: "found" },
                { name: "has_cached", value: "False" },
                { name: "has_next", value: "True" },
              ],
            },
          ],
        },
        {
          title: "next() → 3, has_next = False",
          body:
            "The last `next()`: `val = peek()` pulls 3, consumes it, and `iterator.hasNext()` is now False. Return 3 - the cache stays empty from here on.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "iterable",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "iterator exhausted",
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "3", state: "found" },
                { name: "has_next", value: "False" },
              ],
            },
          ],
        },
        {
          title: "hasNext() → False",
          body:
            "`hasNext()` returns the stored flag: False.\n\nSame O(1) per call as the eager design, but nothing is pulled unless peek() or next() asks for it.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            { kind: "vars", items: [{ name: "has_next", value: "False" }] },
            {
              kind: "answer",
              label: "call results",
              value: "1, 1, 2, 2, 3, False",
              sub: "O(1) time · O(1) space · lazy",
            },
          ],
        },
      ],
    },
  ],
};
