import type { Lesson } from "../../lib/types";

export const flatten2DVector: Lesson = {
  question: 251,
  statement:
    "Design an iterator that flattens a 2D vector. `Vector2D(vec2d)` is built from a list of integer lists, `next()` returns the next integer in row-major order, and `hasNext()` reports whether any integer remains. Rows may be empty, so the iterator must skip them correctly.",
  example: {
    input: "vec = [[1,2],[3],[4]] · next(), next(), next(), hasNext(), next(), hasNext()",
    output: "[1, 2, 3, true, 4, false]",
    explanation:
      "Row-major order visits 1 and 2 from row 0, then 3, then 4. After 4 nothing is left, so the final hasNext() is false.",
  },
  tags: ["Array", "Two Pointers", "Design", "Iterator"],
  approaches: [
    {
      id: "flatten-upfront",
      name: "Flatten upfront",
      tagline: "Copy every row into one flat list in the constructor - next() becomes an index bump.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "__init__: nums = every element of vec2d, row by row",
        "__init__: i = 0",
        "next():",
        "    value = nums[i]",
        "    i += 1",
        "    return value",
        "hasNext():",
        "    return i < len(nums)",
      ],
      code: `class Vector2D:
    def __init__(self, vec2d):
        self.nums = [x for row in vec2d for x in row]
        self.i = 0

    def next(self):
        value = self.nums[self.i]
        self.i += 1
        return value

    def hasNext(self):
        return self.i < len(self.nums)`,
      steps: [
        {
          title: "Constructor: flatten to [1, 2, 3, 4]",
          body:
            "The constructor does the hard work once: the comprehension walks `vec2d` row by row and copies every element into one flat list. `i` starts at 0, the first element.\n\n`[[1,2],[3],[4]]` becomes `[1, 2, 3, 4]`. Empty rows simply contribute nothing - no other method needs to care about them.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "vec2d",
              rows: [[1, 2], [3, ""], [4, ""]],
              caption: "row-major order: row 0, then row 1, then row 2",
            },
            {
              kind: "array",
              label: "nums (flattened)",
              values: [1, 2, 3, 4],
              caption: "all of row 0, then row 1, then row 2",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "len(nums)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "next(): read nums[0]",
          body:
            "First `next()` call. Before the index moves anywhere, read the value it points at: `nums[0] = 1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "value", value: "nums[0] = 1" }] },
          ],
        },
        {
          title: "Advance i: 0 → 1",
          body:
            "The index is bumped only after the value is saved, so the same element can never be returned twice. `next()` hands back 1 and `i` now points at 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "returns", value: "1" }] },
          ],
        },
        {
          title: "next(): read nums[1]",
          body: "Second call: the index sits on 2, so `nums[1] = 2` is the value to save.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "value", value: "nums[1] = 2" }] },
          ],
        },
        {
          title: "Advance i: 1 → 2",
          body: "Return 2 and move on. So far `next()` has produced `1, 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "returns", value: "1, 2" }] },
          ],
        },
        {
          title: "next(): read 3, advance to i = 3",
          body:
            "Third call. `nums[2] = 3` is read first, then `i` becomes 3 - the same two-line rhythm as before.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "nums[2] = 3" },
                { name: "i", value: "2 → 3" },
                { name: "returns", value: "1, 2, 3" },
              ],
            },
          ],
        },
        {
          title: "hasNext(): is 3 < 4?",
          body:
            "Now the decision. `i = 3` and `len(nums) = 4`, so exactly one element is still unread. The comparison is computed first: `3 < 4` is true.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "one element left",
            },
          ],
        },
        {
          title: "next(): read 4, advance to i = 4",
          body:
            "Fourth call: `nums[3] = 4` is read, then `i` becomes 4. Every element has now been returned exactly once.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "nums[3] = 4" },
                { name: "i", value: "3 → 4" },
                { name: "returns", value: "1, 2, 3, 4" },
              ],
            },
          ],
        },
        {
          title: "hasNext(): is 4 < 4?",
          body:
            "`i` has caught up with the length: `4 < 4` is false, so the iterator reports it is exhausted.\n\nThe full call sequence is `1, 2, 3, true, 4, false`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "4" },
                { name: "len(nums)", value: "4" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "4",
              result: "False",
              verdict: "too-big",
              verdictText: "4 is not less than 4 → exhausted",
            },
            {
              kind: "answer",
              label: "returns",
              value: "[1, 2, 3, true, 4, false]",
              sub: "next, next, next, hasNext, next, hasNext",
            },
          ],
        },
      ],
    },
    {
      id: "iterator-stack",
      name: "Stack of row iterators",
      tagline: "Keep one iterator per non-empty row and pop the front entry as it drains - the reference solution.",
      time: "O(1) per call",
      space: "O(r) for r rows",
      pseudocode: [
        "from collections import deque",
        "class Vector2D:",
        "    __init__: stack = deque of (len(row), iter(row)) for each non-empty row",
        "    next():",
        "        length, it = stack.popleft()",
        "        if length > 1:",
        "            stack.appendleft((length - 1, it))",
        "        return next(it)",
        "    hasNext():",
        "        return bool(stack)",
      ],
      code: `from collections import deque

class Vector2D:
    def __init__(self, vec2d):
        self.stack = deque((len(row), iter(row)) for row in vec2d if row)

    def next(self):
        length, it = self.stack.popleft()
        if length > 1:
            self.stack.appendleft((length - 1, it))
        return next(it)

    def hasNext(self):
        return bool(self.stack)`,
      steps: [
        {
          title: "Constructor: one entry per non-empty row",
          body:
            "Each row with values becomes a tuple `(remaining, iterator)`; empty rows are dropped by `if row`. The deque is consumed from the **front**, so row 0 is served first.\n\n`(2, it0)` means row 0 still has 2 values and `it0` is its iterator.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "vec2d",
              rows: [[1, 2], [3, ""], [4, ""]],
              caption: "three non-empty rows → three deque entries",
            },
            {
              kind: "array",
              label: "stack (front → back)",
              values: ["(2, it0)", "(1, it1)", "(1, it2)"],
              indexLabels: ["front", "", "back"],
              caption: "each entry: values left in the row + its iterator",
            },
            {
              kind: "hash",
              label: "iterators",
              entries: [
                { key: "it0", value: "→ 1, 2" },
                { key: "it1", value: "→ 3" },
                { key: "it2", value: "→ 4" },
              ],
            },
          ],
        },
        {
          title: "next(): pop the front entry",
          body:
            "`popleft()` removes the first entry and unpacks it: `length = 2` and `it = it0`. Nothing has been returned yet - the entry is out of the deque.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "stack after pop",
              values: ["(1, it1)", "(1, it2)"],
              pointers: [{ name: "front", index: 0 }],
              caption: "popped: (2, it0)",
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "2" },
                { name: "it", value: "it0" },
              ],
            },
          ],
        },
        {
          title: "Is 2 > 1?",
          body:
            "The row is finished only when the entry says 1 value left. Here `2 > 1` is true, so the iterator must stay in the deque to produce its second value.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stack after pop",
              values: ["(1, it1)", "(1, it2)"],
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "row 0 still has a value",
            },
          ],
        },
        {
          title: "Push (1, it0) back to the front",
          body:
            "`appendleft((2 - 1, it0))` puts the same iterator back with one value left. The deque is unchanged in size, but its front entry now says 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stack (front → back)",
              values: ["(1, it0)", "(1, it1)", "(1, it2)"],
              states: { 0: "found" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "new entry", value: "(2 − 1, it0) = (1, it0)" }],
            },
          ],
        },
        {
          title: "next(it0) yields 1",
          body:
            "Only now is the iterator asked for a value: `next(it0) = 1`, returned to the caller. Because the deque holds the *same* iterator object, its remaining count 1 stays accurate.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "stack (front → back)",
              values: ["(1, it0)", "(1, it1)", "(1, it2)"],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "hash",
              label: "iterators",
              entries: [
                { key: "it0", value: "1 consumed · next is 2", state: "active" },
                { key: "it1", value: "→ 3" },
                { key: "it2", value: "→ 4" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "1" }] },
          ],
        },
        {
          title: "next(): pop (1, it0)",
          body: "Second call pops the front entry again: `length = 1`, `it = it0`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "stack after pop",
              values: ["(1, it1)", "(1, it2)"],
              pointers: [{ name: "front", index: 0 }],
              caption: "popped: (1, it0)",
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "1" },
                { name: "it", value: "it0" },
              ],
            },
          ],
        },
        {
          title: "Is 1 > 1?",
          body:
            "`1 > 1` is false: this was the last value of row 0, so nothing is pushed back and the row disappears from the deque.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stack after pop",
              values: ["(1, it1)", "(1, it2)"],
            },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "1",
              result: "False",
              verdict: "too-small",
              verdictText: "no values left → do not push",
            },
          ],
        },
        {
          title: "next(it0) yields 2",
          body:
            "No push happens; `next(it0)` returns 2. Row 0 is fully consumed, and the deque now starts with row 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "stack",
              values: ["(1, it1)", "(1, it2)"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "vars", items: [{ name: "returns", value: "1, 2" }] },
          ],
        },
        {
          title: "next(): pop (1, it1) → 3",
          body:
            "Third call: pop `(1, it1)`, `1 > 1` is false, so `next(it1)` returns 3 and row 1 leaves the deque.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "stack",
              values: ["(1, it2)"],
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "1" },
                { name: "returns", value: "1, 2, 3" },
              ],
            },
          ],
        },
        {
          title: "hasNext(): is the deque non-empty?",
          body:
            "One row remains, so `bool(stack)` is true - there is more to read.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "stack",
              values: ["(1, it2)"],
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "len(stack)", value: "1" },
                { name: "bool(stack)", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next(): pop (1, it2) → 4",
          body:
            "Last call: pop `(1, it2)`, no push, `next(it2)` returns 4. The deque is now empty.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "stack",
              values: [],
              caption: "empty",
            },
            { kind: "vars", items: [{ name: "returns", value: "1, 2, 3, 4" }] },
          ],
        },
        {
          title: "hasNext(): empty → false",
          body:
            "`bool([])` is false, so the iterator is exhausted.\n\nThe deque held one iterator per row and each `next()` did O(1) deque work - the sequence is `1, 2, 3, true, 4, false`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "stack", values: [], caption: "empty" },
            {
              kind: "vars",
              items: [{ name: "bool(stack)", value: "False", state: "muted" }],
            },
            {
              kind: "answer",
              label: "returns",
              value: "[1, 2, 3, true, 4, false]",
              sub: "next, next, next, hasNext, next, hasNext",
            },
          ],
        },
      ],
    },
    {
      id: "row-col-pointers",
      name: "Row and column pointers",
      tagline: "Two indices walk the 2D vector directly - skip finished rows lazily, so nothing is copied.",
      time: "O(1) amortized per call",
      space: "O(1)",
      pseudocode: [
        "__init__: vec = vec2d; row = col = 0",
        "_skip():",
        "    while row < len(vec) and col == len(vec[row]):",
        "        row += 1",
        "        col = 0",
        "next():",
        "    _skip()",
        "    value = vec[row][col]",
        "    col += 1",
        "    return value",
        "hasNext():",
        "    _skip()",
        "    return row < len(vec)",
      ],
      code: `class Vector2D:
    def __init__(self, vec2d):
        self.vec = vec2d
        self.row = self.col = 0

    def _skip(self):
        while self.row < len(self.vec) and self.col == len(self.vec[self.row]):
            self.row += 1
            self.col = 0

    def next(self):
        self._skip()
        value = self.vec[self.row][self.col]
        self.col += 1
        return value

    def hasNext(self):
        self._skip()
        return self.row < len(self.vec)`,
      steps: [
        {
          title: "Start at row 0, col 0",
          body:
            "Nothing is copied - the iterator only stores the vector and a cursor `(row, col)`.\n\nThe cursor may sit on a finished row for a moment, but `_skip()` repairs that before any read.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "vec",
              rows: [[1, 2], [3, ""], [4, ""]],
              states: { "0,0": "active" },
              caption: "row 0: [1, 2] · row 1: [3] · row 2: [4]",
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "0" },
                { name: "col", value: "0" },
              ],
            },
          ],
        },
        {
          title: "next(): skip check for row 0",
          body:
            "`next()` first calls `_skip()`. Compute both halves of the while condition: `row < len(vec)` is `0 < 3` → true; `col == len(vec[0])` is `0 == 2` → false. The loop body does not run, so `(0, 0)` is a valid position.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "vec",
              rows: [[1, 2], [3, ""], [4, ""]],
              states: { "0,0": "active" },
            },
            {
              kind: "calc",
              label: "row < len(vec)",
              left: "0",
              op: "<",
              right: "3",
              result: "True",
            },
            {
              kind: "calc",
              label: "col == len(vec[row])",
              left: "0",
              op: "=",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "0 < 2 → still inside row 0",
            },
          ],
        },
        {
          title: "Read vec[0][0] = 1, col → 1",
          body:
            "Read the cell the cursor points at: `vec[0][0] = 1`. Then advance the inner index, `col = 1`, and return the saved value.\n\nAdvancing now means the next call starts exactly where this one stopped.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "vec",
              rows: [[1, 2], [3, ""], [4, ""]],
              states: { "0,0": "found", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "1" },
                { name: "col", value: "0 → 1" },
                { name: "returns", value: "1" },
              ],
            },
          ],
        },
        {
          title: "next(): 1 == 2? No → read 2, col → 2",
          body:
            "Second call. The skip check is `col == len(vec[0])` → `1 == 2`, false, so no skip. Read `vec[0][1] = 2` and advance `col` to 2.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "vec",
              rows: [[1, 2], [3, ""], [4, ""]],
              states: { "0,0": "visited", "0,1": "found" },
            },
            {
              kind: "calc",
              label: "col == len(vec[row])",
              left: "1",
              op: "=",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "1 < 2 → still inside row 0",
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "2" },
                { name: "col", value: "1 → 2" },
                { name: "returns", value: "1, 2" },
              ],
            },
          ],
        },
        {
          title: "next(): 2 == 2 → row must advance",
          body:
            "Third call. Now `col == len(vec[0])` is `2 == 2` → true, so row 0 is exhausted. Compute that first, then move: `row = 1`, `col = 0`.\n\nThe while condition is re-checked on the new row: `0 == len([3]) = 1` is false, so the skip stops there.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "vec",
              rows: [[1, 2], [3, ""], [4, ""]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active" },
            },
            {
              kind: "calc",
              label: "col == len(vec[row])",
              left: "2",
              op: "=",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "row 0 is finished → advance",
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "0 → 1" },
                { name: "col", value: "2 → 0" },
              ],
            },
          ],
        },
        {
          title: "Read vec[1][0] = 3, col → 1",
          body: "Read 3, advance the inner index to 1, and return.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "vec",
              rows: [[1, 2], [3, ""], [4, ""]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "found", "2,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "3" },
                { name: "col", value: "0 → 1" },
                { name: "returns", value: "1, 2, 3" },
              ],
            },
          ],
        },
        {
          title: "hasNext(): 1 == 1 → row → 2",
          body:
            "`hasNext()` also calls `_skip()`. `col == len(vec[1])` is `1 == 1` → true, so advance to `row = 2`, `col = 0`. Re-check: `0 == len([4]) = 1` is false - stop.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "vec",
              rows: [[1, 2], [3, ""], [4, ""]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "2,0": "active" },
            },
            {
              kind: "calc",
              label: "col == len(vec[row])",
              left: "1",
              op: "=",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "row 1 is finished → advance",
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "1 → 2" },
                { name: "col", value: "1 → 0" },
              ],
            },
          ],
        },
        {
          title: "hasNext(): is 2 < 3?",
          body:
            "After skipping, the cursor is on a live row. Compute the final test: `row < len(vec)` is `2 < 3` → true, so there is more to read.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "vec",
              rows: [[1, 2], [3, ""], [4, ""]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "2,0": "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "row 2 exists",
            },
          ],
        },
        {
          title: "next(): read 4, col → 1",
          body:
            "Fourth call: skip check `0 == 1` is false, so read `vec[2][0] = 4` and advance `col` to 1.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "vec",
              rows: [[1, 2], [3, ""], [4, ""]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "2,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "4" },
                { name: "col", value: "0 → 1" },
                { name: "returns", value: "1, 2, 3, 4" },
              ],
            },
          ],
        },
        {
          title: "hasNext(): 1 == 1 → row 3, then 3 < 3 false",
          body:
            "Last call. `col == len(vec[2])` is `1 == 1` → true, so `row` becomes 3 and `col` resets to 0. Re-check: `row < len(vec)` is `3 < 3` → false, and the col test is short-circuited.\n\n`hasNext()` returns `3 < 3` → false. Nothing was copied: the iterator used O(1) space and each cell was read exactly once.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "vec",
              rows: [[1, 2], [3, ""], [4, ""]],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "2,0": "visited",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "2 → 3" },
                { name: "col", value: "1 → 0" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "no row left → hasNext is false",
            },
            {
              kind: "answer",
              label: "returns",
              value: "[1, 2, 3, true, 4, false]",
              sub: "O(1) space · each cell read once",
            },
          ],
        },
      ],
    },
  ],
};
