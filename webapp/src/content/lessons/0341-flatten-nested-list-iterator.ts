import type { Lesson } from "../../lib/types";

export const flattenNestedListIterator: Lesson = {
  question: 341,
  statement:
    "You are given a nested list of integers `nestedList`. Each element is either an integer or a list whose elements may also be integers or other lists. Implement an iterator over it: `next()` returns the next integer in the flattened order, and `hasNext()` tells whether one remains.",
  example: {
    input: "nestedList = [[1,1],2,[1,1]]",
    output: "[1,1,2,1,1]",
    explanation: "Calling next() five times yields 1, 1, 2, 1, 1 - then hasNext() is false.",
  },
  tags: ["Stack", "Tree", "Depth-First Search", "Design", "Queue", "Iterator"],
  approaches: [
    {
      id: "eager-flatten",
      name: "Eager flatten",
      tagline: "Do all the work in the constructor: copy every integer into a plain list, then just index it.",
      time: "O(n) build · O(1) per call",
      space: "O(n)",
      pseudocode: [
        "__init__: flat = []; _walk(nestedList); i = 0",
        "_walk(items):",
        "    for item in items:",
        "        if item is an integer: flat.append(item)",
        "        else: _walk(item.getList())",
        "next(): value = flat[i]; i += 1; return value",
        "hasNext(): return i < len(flat)",
      ],
      code: `class NestedIterator:
    def __init__(self, nestedList):
        self.flat = []
        self._walk(nestedList)
        self.i = 0
    def _walk(self, items):
        for item in items:
            if item.isInteger():
                self.flat.append(item.getInteger())
            else:
                self._walk(item.getList())
    def next(self):
        value = self.flat[self.i]
        self.i += 1
        return value
    def hasNext(self):
        return self.i < len(self.flat)`,
      steps: [
        {
          title: "Constructor: flatten everything up front",
          body:
            "The eager idea: do all the work once, in `__init__`. `_walk` visits the nested list recursively and copies every integer into a plain Python list `flat` - after that the iterator is a trivial index.\n\nStart with `flat = []` and call `_walk` on the top list `[[1,1], 2, [1,1]]`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nestedList",
              values: ["[1,1]", "2", "[1,1]"],
              indexLabels: [0, 1, 2],
              caption: "each cell is either an integer or a list",
            },
            {
              kind: "frames",
              label: "_walk calls",
              frames: [{ name: "_walk(top)", args: "[[1,1], 2, [1,1]]", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "flat", value: "[]" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First item is a list → descend",
          body:
            "The loop reads `item = [1,1]`. Before doing anything, ask what it is: `item.isInteger()` is **false**, so it cannot be appended - instead `_walk` is called on `item.getList()`.\n\nThe new call sits on top of the old one, which waits where it was.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nestedList",
              values: ["[1,1]", "2", "[1,1]"],
              indexLabels: [0, 1, 2],
              states: { 0: "active" },
              caption: "item = [1,1]",
            },
            {
              kind: "vars",
              items: [
                { name: "item", value: "[1,1]" },
                { name: "isInteger", value: "false", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "_walk calls",
              frames: [
                { name: "_walk([1,1])", args: "[1, 1]", state: "active" },
                { name: "_walk(top)", args: "[[1,1], 2, [1,1]]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 is an integer → append",
          body:
            "Inside `_walk([1,1])` the first `item` is `1`, and `isInteger()` is true, so it is appended: `flat = [1]`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "current items",
              values: ["1", "1"],
              indexLabels: [0, 1],
              states: { 0: "active" },
              caption: "the list _walk is visiting",
            },
            {
              kind: "array",
              label: "flat",
              values: [1],
              states: { 0: "active" },
              caption: "one integer copied out of the nested list",
            },
          ],
        },
        {
          title: "Second 1 → flat = [1, 1]",
          body:
            "The second item is also an integer: `flat = [1, 1]`. The loop then ends, `_walk([1,1])` returns, and its frame is popped - the top-level call is active again, now at index 1.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nestedList",
              values: ["[1,1]", "2", "[1,1]"],
              indexLabels: [0, 1, 2],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "_walk calls",
              frames: [{ name: "_walk(top)", args: "[[1,1], 2, [1,1]]", state: "active" }],
            },
          ],
        },
        {
          title: "2 is an integer → append",
          body:
            "Back in the top call, `item = 2` is an integer, so it is appended directly: `flat = [1, 1, 2]`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nestedList",
              values: ["[1,1]", "2", "[1,1]"],
              indexLabels: [0, 1, 2],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "array",
              label: "flat",
              values: [1, 1, 2],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "Third item is a list → descend",
          body:
            "`item = [1,1]` is a list, so the walker descends into it one more time. The top-level frame waits with its index parked on the third cell.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nestedList",
              values: ["[1,1]", "2", "[1,1]"],
              indexLabels: [0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "_walk calls",
              frames: [
                { name: "_walk([1,1])", args: "[1, 1]", state: "active" },
                { name: "_walk(top)", args: "[[1,1], 2, [1,1]]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Both 1s appended → flat done",
          body:
            "The two remaining integers are appended: `flat = [1, 1, 2, 1, 1]`. Both calls unwind and the constructor stores the cursor `i = 0`.\n\nFrom now on every operation is O(1) - but the whole list was paid for up front, even if the client only ever asks for the first value.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "flat (final)",
              values: [1, 1, 2, 1, 1],
              states: { 3: "found", 4: "found" },
              caption: "exactly the flattened order",
            },
            {
              kind: "vars",
              items: [{ name: "i", value: "0" }],
            },
          ],
        },
        {
          title: "next(): return flat[0] = 1",
          body:
            "The iterator itself is trivial: `next()` reads `flat[i]`, increments `i`, and returns the value.\n\nFirst call: `flat[0] = 1`, `i` becomes 1.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [1, 1, 2, 1, 1],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "The rest of the calls",
          body:
            "The next four calls return `flat[1..4] = 1, 2, 1, 1`, leaving `i = 5`.\n\n`hasNext()` is just `i < len(flat)`: `5 < 5` is false, so the iterator is exhausted.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "flat",
              values: [1, 1, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "5" },
                { name: "hasNext", value: "false", state: "muted" },
              ],
            },
            { kind: "answer", label: "next() values", value: "[1, 1, 2, 1, 1]", sub: "O(n) build · O(1) per call" },
          ],
        },
      ],
    },
    {
      id: "stack-of-frames",
      name: "Stack of frames",
      tagline: "Keep [list, index] frames on a stack and only dig when hasNext asks for a value.",
      time: "O(n) total · O(1) amortized per item",
      space: "O(h) - h is the nesting depth",
      pseudocode: [
        "__init__: stack = [[nestedList, 0]]",
        "next():",
        "    item_list, i = stack[-1]",
        "    stack[-1][1] += 1",
        "    return item_list[i].getInteger()",
        "hasNext():",
        "    while stack:",
        "        item_list, i = stack[-1]",
        "        if i == len(item_list): stack.pop()",
        "        elif item_list[i].isInteger(): return True",
        "        else:",
        "            stack[-1][1] += 1",
        "            stack.append([item_list[i].getList(), 0])",
        "    return False",
      ],
      code: `class NestedIterator:
    def __init__(self, nestedList):
        self.stack = [[nestedList, 0]]
    def next(self):
        item_list, i = self.stack[-1]
        self.stack[-1][1] += 1
        return item_list[i].getInteger()
    def hasNext(self):
        while self.stack:
            item_list, i = self.stack[-1]
            if i == len(item_list):
                self.stack.pop()
            elif item_list[i].isInteger():
                return True
            else:
                self.stack[-1][1] += 1
                self.stack.append([item_list[i].getList(), 0])
        return False`,
      steps: [
        {
          title: "Constructor: push the first frame",
          body:
            "A frame is a pair `[list, index]`: which list we are inside, and which item of it comes next. The stack starts with one frame for the top-level list.\n\nInner lists will add frames on top - the top of the stack is always the list currently being inspected.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nestedList",
              values: ["[1,1]", "2", "[1,1]"],
              indexLabels: [0, 1, 2],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "i=0 · [[1,1], 2, [1,1]]", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "hasNext: peek the top frame",
          body:
            "`hasNext` always works on `stack[-1]`. Here `item_list = [[1,1], 2, [1,1]]` and `i = 0`, so the current item is `item_list[0] = [1,1]`.\n\nClassify it before touching anything: `isInteger()` is **false**.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "i=0 · [[1,1], 2, [1,1]]", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "item_list",
              values: ["[1,1]", "2", "[1,1]"],
              indexLabels: [0, 1, 2],
              states: { 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "item", value: "[1,1]" },
                { name: "isInteger", value: "false", state: "active" },
              ],
            },
          ],
        },
        {
          title: "It is a list → descend",
          body:
            "The `else` branch runs: the parent index advances `0 → 1` (so this item will not be seen again) and a new frame `[[1,1], 0]` is pushed.\n\nThe stack now remembers both positions - that is the whole trick.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nestedList",
              values: ["[1,1]", "2", "[1,1]"],
              indexLabels: [0, 1, 2],
              states: { 0: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "i=1 · [[1,1], 2, [1,1]]" },
                { value: "i=0 · [1,1]", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Top item 1 is an integer → True",
          body:
            "Peek again: the top frame is `[[1,1], 0]` and `item_list[0] = 1`. This time `isInteger()` is **true**, so `hasNext` returns True - the stack already points at the next value.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "i=1 · [[1,1], 2, [1,1]]" },
                { value: "i=0 · [1,1]", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "item", value: "1" },
                { name: "isInteger", value: "true", state: "found" },
                { name: "hasNext", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next() returns 1, then 1",
          body:
            "`next()` reads `item_list[i]`, advances the frame index, and returns the value: first `1` (index 0 → 1), then `1` again (index 1 → 2).\n\nBetween the calls the client asks `hasNext()` - both times the top item is still an integer.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "i=1 · [[1,1], 2, [1,1]]" },
                { value: "i=2 · [1,1]", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "[1,1]",
              values: ["1", "1"],
              indexLabels: [0, 1],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "returned", value: "1, 1", state: "found" }] },
          ],
        },
        {
          title: "Frame done → pop, then peek 2",
          body:
            "`hasNext` peeks `[[1,1], 2]`: `i == len(item_list)`, so this frame is popped. The parent frame is on top again with `i = 1`, and `item_list[1] = 2` is an integer → return True.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "i=1 · [[1,1], 2, [1,1]]", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "nestedList",
              values: ["[1,1]", "2", "[1,1]"],
              indexLabels: [0, 1, 2],
              states: { 0: "visited", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "item", value: "2" },
                { name: "isInteger", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next() returns 2",
          body:
            "Read `item_list[1] = 2`, advance the parent index `1 → 2`, return 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "i=2 · [[1,1], 2, [1,1]]", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Third item is a list → push again",
          body:
            "`item_list[2] = [1,1]` is classified first: `isInteger()` is false. So the parent index advances `2 → 3` and `[[1,1], 0]` is pushed.\n\nIts first item is 1, so `hasNext` returns True.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "item", value: "[1,1]" },
                { name: "isInteger", value: "false", state: "active" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "i=3 · [[1,1], 2, [1,1]]" },
                { value: "i=0 · [1,1]", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "next() returns 1, then 1",
          body:
            "Same as the first inner list: two integers, two calls, and the inner frame index ends at 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "i=3 · [[1,1], 2, [1,1]]" },
                { value: "i=2 · [1,1]", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "returned", value: "1, 1", state: "found" }] },
          ],
        },
        {
          title: "Inner frame exhausted → pop",
          body:
            "`hasNext` sees `i == 2 == len([1,1])` and pops the inner frame. The top-level frame is back on top with `i = 3`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "i=3 · [[1,1], 2, [1,1]]", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Top frame exhausted too → False",
          body:
            "The top-level frame also has `i == 3 == len(item_list)`, so it is popped as well. The while loop ends with an empty stack and `hasNext` returns False.\n\nEvery integer was returned exactly once, and every item was pushed and popped at most once.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "hasNext", value: "False", state: "muted" }] },
            { kind: "answer", label: "next() values", value: "[1, 1, 2, 1, 1]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "generator",
      name: "Generator with yield from",
      tagline: "Let Python keep the stack for you: a recursive generator yields integers one at a time.",
      time: "O(n) total · O(1) amortized per item",
      space: "O(h) - the paused generator chain",
      pseudocode: [
        "__init__: gen = _flatten(nestedList); head = next(gen, None)",
        "_flatten(items):",
        "    for item in items:",
        "        if item is an integer: yield item",
        "        else: yield from _flatten(item.getList())",
        "next(): value = head; head = next(gen, None); return value",
        "hasNext(): return head is not None",
      ],
      code: `class NestedIterator:
    def __init__(self, nestedList):
        self.gen = self._flatten(nestedList)
        self.head = next(self.gen, None)
    def _flatten(self, items):
        for item in items:
            if item.isInteger():
                yield item.getInteger()
            else:
                yield from self._flatten(item.getList())
    def next(self):
        value = self.head
        self.head = next(self.gen, None)
        return value
    def hasNext(self):
        return self.head is not None`,
      steps: [
        {
          title: "Constructor: create the generator",
          body:
            "`_flatten` is a generator: calling it only builds a generator object, no line of its body runs yet. The first value appears when `next(gen)` is called, which runs the body until the first `yield`.\n\nSo the constructor just wires things up: `gen` and `head`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nestedList",
              values: ["[1,1]", "2", "[1,1]"],
              indexLabels: [0, 1, 2],
            },
            {
              kind: "vars",
              items: [
                { name: "gen", value: "_flatten(top)" },
                { name: "head", value: "not started", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "First pull: head = 1",
          body:
            "`next(self.gen, None)` starts the generator. The first item `[1,1]` is a list, so `yield from _flatten([1,1])` hands control to a nested generator - which yields its first 1.\n\n`head = 1`: the iterator now holds one value in reserve.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "generator chain",
              frames: [
                { name: "_flatten([1,1])", args: "yield 1", state: "active" },
                { name: "_flatten(top)", args: "yield from ...", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "head", value: "1", state: "found" }],
            },
          ],
        },
        {
          title: "next() returns 1 again",
          body:
            "`next()` returns the reserved `head = 1`, then immediately pulls a new one: the generator resumes right after its yield and `_flatten([1,1])` yields its second 1.\n\n`head` is 1 again.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "generator chain",
              frames: [
                { name: "_flatten([1,1])", args: "yield 1", state: "active" },
                { name: "_flatten(top)", args: "yield from ...", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "1", state: "found" },
                { name: "head", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next() returns 1, head = 2",
          body:
            "Return 1 and pull again: `_flatten([1,1])` is finished, so `yield from` returns to `_flatten(top)`, which continues with `item = 2` and yields 2.\n\nThis is the magic of `yield from`: when the nested generator is exhausted, the outer one resumes at exactly the right place.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "generator chain",
              frames: [{ name: "_flatten(top)", args: "yield 2", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "1", state: "found" },
                { name: "head", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "hasNext: head is 2 → True",
          body:
            "`hasNext` is one comparison: `self.head is not None`. It does **not** touch the generator - the value was already pulled by `next()`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "head", value: "2" },
                { name: "hasNext", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next() returns 2, head = 1",
          body:
            "Return 2 and pull: the top list continues with `[1,1]`, so `yield from _flatten([1,1])` runs again and yields 1.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "generator chain",
              frames: [
                { name: "_flatten([1,1])", args: "yield 1", state: "active" },
                { name: "_flatten(top)", args: "yield from ...", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "2", state: "found" },
                { name: "head", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next() returns 1, head = 1",
          body:
            "Return 1 and pull again: the second 1 of the inner list is yielded. `head` stays 1.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "generator chain",
              frames: [
                { name: "_flatten([1,1])", args: "yield 1", state: "active" },
                { name: "_flatten(top)", args: "yield from ...", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "1", state: "found" },
                { name: "head", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next() returns 1, head = None",
          body:
            "Return 1 and pull one last time: the inner generator ends, the outer loop ends too, and `StopIteration` is caught by the default `None`.\n\n`head = None` marks the iterator as exhausted.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "returned", value: "1", state: "found" },
                { name: "head", value: "None (exhausted)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "hasNext: head is None → False",
          body:
            "One last comparison: `None is not None` is false. The client stops calling `next()`.\n\nThe generator kept the whole stack for us - the code is the recursive walk from the first approach, made lazy by `yield`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "head", value: "None", state: "muted" },
                { name: "hasNext", value: "False", state: "muted" },
              ],
            },
            { kind: "answer", label: "next() values", value: "[1, 1, 2, 1, 1]", sub: "lazy · O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
