import type { Lesson } from "../../lib/types";

export const binarySearchTreeIteratorII: Lesson = {
  question: 1586,
  statement:
    "Design an iterator over a binary search tree that walks the inorder sequence in both directions. `next()` moves one step right and returns the value, `prev()` moves one step left and returns the value, and `hasNext()` / `hasPrev()` report whether each move is possible. The pointer starts just before the smallest value.",
  example: {
    input:
      '["BSTIterator", "next", "next", "prev", "next", "hasNext", "next", "next", "next", "hasNext", "hasPrev", "prev", "prev"] with root = [7, 3, 15, null, null, 9, 20]',
    output: "[null, 3, 7, 3, 7, true, 9, 15, 20, false, true, 15, 9]",
    explanation: "The inorder sequence is 3, 7, 9, 15, 20 - next and prev simply move along it.",
  },
  tags: ["Stack", "Tree", "Binary Search Tree", "Design", "Iterator"],
  approaches: [
    {
      id: "flatten-inorder",
      name: "Flatten inorder + index",
      tagline: "Build the sorted list once, then next and prev are just index moves.",
      time: "O(n) build, O(1) per call",
      space: "O(n)",
      pseudocode: [
        "inorder(node, out): left → node → right",
        "pos = -1                          # before the first value",
        "hasNext: pos + 1 < len(vals)",
        "next: pos += 1; return vals[pos]",
        "hasPrev: pos - 1 >= 0",
        "prev: pos -= 1; return vals[pos]",
      ],
      code: `def inorder(node, out):
    if node is None:
        return
    inorder(node.left, out)
    out.append(node.val)
    inorder(node.right, out)

class BSTIterator:
    def __init__(self, root):
        self.vals = []
        inorder(root, self.vals)
        self.pos = -1

    def hasNext(self): return self.pos + 1 < len(self.vals)
    def next(self):
        self.pos += 1
        return self.vals[self.pos]
    def hasPrev(self): return self.pos - 1 >= 0
    def prev(self):
        self.pos -= 1
        return self.vals[self.pos]`,
      steps: [
        {
          title: "Inorder gives sorted order",
          body:
            "For a BST, visiting **left → node → right** yields the values in increasing order: `3, 7, 9, 15, 20`.\n\nThe plan: build that list once, then `next` and `prev` are pure index moves.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 0: "active" },
              caption: "index 0 = 7 · 1 = 3 · 2 = 15 · 5 = 9 · 6 = 20",
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "-1" },
                { name: "vals", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Dive left: 7 → 3",
          body:
            "The helper recurses left **before** appending anything. From 7 we reach 3, and 3's left child is `None`, so the dive stops.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "recursion",
              frames: [
                { name: "inorder", args: "node = 3", state: "active" },
                { name: "inorder", args: "node = 7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Append 3 - the smallest",
          body:
            "`out.append(3)` → `vals = [3]`. The right child of 3 is `None`, so the call returns to 7.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 1: "found" },
            },
            { kind: "array", label: "vals", values: [3], states: { 0: "found" } },
            {
              kind: "frames",
              label: "recursion",
              frames: [{ name: "inorder", args: "node = 7", state: "active" }],
            },
          ],
        },
        {
          title: "Back at 7: append 7",
          body:
            "After the left subtree finishes, 7 appends itself: `vals = [3, 7]`. Then the helper recurses into the right child 15.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            { kind: "array", label: "vals", values: [3, 7], states: { 0: "found", 1: "found" } },
            {
              kind: "frames",
              label: "recursion",
              frames: [
                { name: "inorder", args: "node = 15", state: "active" },
                { name: "inorder", args: "node = 7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right subtree: 9, 15, 20",
          body:
            "Inside 15's call: dive left to 9 → append 9; append 15; recurse right to 20 → append 20. The list is complete: `[3, 7, 9, 15, 20]`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 2: "found", 5: "found", 6: "found" },
            },
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "frames",
              label: "recursion",
              frames: [{ name: "inorder", args: "node = 20", state: "active" }],
            },
          ],
        },
        {
          title: "pos = -1: before the first value",
          body:
            "The pointer starts outside the list: `next()` moves it right, `prev()` moves it left.\n\n`hasNext` checks `pos + 1 < len(vals)`; `hasPrev` checks `pos - 1 >= 0`.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              caption: "the pointer sits before index 0",
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "-1" },
                { name: "vals[pos]", value: "nothing yet", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "next(): pos 0 → 3",
          body: "`pos` becomes 0 and `vals[0] = 3` is returned.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 0: "active" },
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0", state: "active" },
                { name: "returned", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next(): pos 1 → 7",
          body:
            "One more step right: `pos = 1` and `vals[1] = 7`. The tree is not touched at all - the list already holds every value.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "pos", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "1", state: "active" },
                { name: "returned", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "prev(): pos 0 → 3",
          body:
            "`prev()` decrements the index and returns `vals[0] = 3` again. The list never changes - only the pointer moves.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0", state: "active" },
                { name: "returned", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next() again → 7, no re-walk",
          body:
            "Moving right is just `pos += 1`: 7 comes back instantly. After the one-time O(n) build, every call is O(1).",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 1: "active" },
              pointers: [{ name: "pos", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "1", state: "active" },
                { name: "returned", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Run to the end: 9, 15, 20",
          body:
            "Three more `next()` calls return 9, 15 and 20, leaving `pos = 4`. Now `hasNext` is `4 + 1 < 5` → **false**: we sit on the last value.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "pos", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "4", state: "active" },
                { name: "hasNext", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "prev() twice: 15, then 9",
          body:
            "`hasPrev` is `4 - 1 >= 0` → true, so we can walk back: `prev()` returns 15, another `prev()` returns 9.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 2: "active" },
              pointers: [{ name: "pos", index: 2 }],
            },
            { kind: "answer", label: "return", value: "9", sub: "demo sequence: 3, 7, 3, 7, 9, 15, 20, 15, 9" },
          ],
        },
      ],
    },
    {
      id: "stack-cache",
      name: "Lazy stack + cache",
      tagline: "Expand the tree only when next() runs past the values you already saw.",
      time: "O(1) amortized",
      space: "O(h + visited)",
      pseudocode: [
        "stack, vals, pos = [], [], -1",
        "push_left(root)",
        "push_left(node): while node: stack.append(node); node = node.left",
        "hasNext: pos + 1 < len(vals) or stack",
        "next: pos += 1",
        "    if pos == len(vals):",
        "        node = stack.pop(); push_left(node.right); vals.append(node.val)",
        "    return vals[pos]",
        "hasPrev: pos - 1 >= 0",
        "prev: pos -= 1; return vals[pos]",
      ],
      code: `class BSTIterator:
    def __init__(self, root):
        self.stack, self.vals, self.pos = [], [], -1
        self._push_left(root)

    def _push_left(self, node):
        while node:
            self.stack.append(node)
            node = node.left

    def hasNext(self):
        return self.pos + 1 < len(self.vals) or bool(self.stack)

    def next(self):
        self.pos += 1
        if self.pos == len(self.vals):
            node = self.stack.pop()
            self._push_left(node.right)
            self.vals.append(node.val)
        return self.vals[self.pos]

    def hasPrev(self): return self.pos - 1 >= 0

    def prev(self):
        self.pos -= 1
        return self.vals[self.pos]`,
      steps: [
        {
          title: "Init: push the left spine",
          body:
            "`_push_left(root)` stacks 7, then 3 - so 3 sits on top. Popping always yields the next smallest unvisited value.\n\n`vals` and `pos` start empty: nothing has been visited yet.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 0: "compare", 1: "active" },
              caption: "stack nodes are outlined, the current node is active",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "7" }, { value: "3" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "-1" },
                { name: "vals", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "next(): pos = -1 + 1 = 0",
          body:
            "`pos` becomes 0. Is a value cached at index 0? `len(vals) = 0`, and `0 == 0` - nothing is cached there yet, so the tree must be expanded.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 0: "compare", 1: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "7" }, { value: "3" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0", state: "active" },
                { name: "len(vals)", value: "0" },
                { name: "cached?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop 3, cache it, return 3",
          body:
            "`stack.pop()` removes 3. Its right child is `None`, so `_push_left` adds nothing. Append the value: `vals = [3]`.\n\nReturn `vals[0] = 3`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 0: "compare", 1: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "7" }], topLabel: "top" },
            {
              kind: "array",
              label: "vals",
              values: [3],
              states: { 0: "found" },
              pointers: [{ name: "pos", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "returned", value: "3", state: "found" }] },
          ],
        },
        {
          title: "next(): pos = 1, cache miss",
          body:
            "`pos` becomes 1 and `len(vals) = 1` - again `pos == len(vals)`, so 7 is not cached yet.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 0: "active", 1: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "7" }], topLabel: "top" },
            { kind: "array", label: "vals", values: [3], states: { 0: "visited" } },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "1", state: "active" },
                { name: "len(vals)", value: "1" },
                { name: "cached?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop 7, push 15 and 9",
          body:
            "Pop 7. `_push_left(7.right = 15)` pushes 15, then 9, so the stack is `[15, 9]` with 9 on top.\n\nAppend 7 → `vals = [3, 7]`; return `vals[1] = 7`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 0: "found", 2: "compare", 5: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "15" }, { value: "9" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "vals",
              values: [3, 7],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "pos", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "returned", value: "7", state: "found" }] },
          ],
        },
        {
          title: "prev(): pos 0 → 3",
          body:
            "`prev()` just decrements: `pos = 0`, return `vals[0] = 3`. No stack work - the cache already remembers the past.",
          pseudoLine: 10,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 0: "found", 1: "found", 2: "compare", 5: "compare" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "15" }, { value: "9" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "vals",
              values: [3, 7],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "pos", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "returned", value: "3", state: "found" }] },
          ],
        },
        {
          title: "next() again: cached, no pop",
          body:
            "`pos` becomes 1, and `1 < len(vals) = 2` - 7 is already cached, so the `if` body is skipped. Return 7.\n\nA `prev()` followed by a `next()` costs nothing extra.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "15" }, { value: "9" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "vals",
              values: [3, 7],
              states: { 1: "active" },
              pointers: [{ name: "pos", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "7", state: "found" },
                { name: "stack pops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "hasNext(): true while the stack lasts",
          body:
            "`pos + 1 = 2` equals `len(vals) = 2`, so the first test fails - but the stack still holds `[15, 9]`. `hasNext` returns **true**.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "15" }, { value: "9" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "vals",
              values: [3, 7],
              pointers: [{ name: "pos", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos + 1", value: "2" },
                { name: "len(vals)", value: "2" },
                { name: "hasNext", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next(): pop 9 → return 9",
          body:
            "`pos = 2 == len(vals)` → pop 9. Its right child is `None`, so nothing is pushed; append 9 → `vals = [3, 7, 9]`. Return 9.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 5: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "15" }], topLabel: "top" },
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9],
              states: { 2: "found" },
              pointers: [{ name: "pos", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "next(): pop 15, push 20",
          body:
            "Pop 15, then `_push_left(20)` pushes 20. Append 15 → `vals = [3, 7, 9, 15]`. Return 15.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 2: "found", 6: "compare" },
            },
            { kind: "stack", label: "stack", items: [{ value: "20" }], topLabel: "top" },
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15],
              states: { 3: "found" },
              pointers: [{ name: "pos", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "next(): pop 20 → hasNext false",
          body:
            "Pop 20 and append it → `vals = [3, 7, 9, 15, 20]`. The stack is empty and `pos = 4` is at the end, so `hasNext` is **false**.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [7, 3, 15, "null", "null", 9, 20],
              states: { 0: "found", 1: "found", 2: "found", 5: "found", 6: "found" },
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 4: "found" },
              pointers: [{ name: "pos", index: 4, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "hasNext", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "prev() twice: 15, then 9",
          body:
            "`hasPrev` is `4 - 1 >= 0` → true. `prev()` returns 15, another `prev()` returns 9 - the same canonical sequence as the flatten approach, but the values were materialized lazily instead of all at once.",
          pseudoLine: 10,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 2: "active" },
              pointers: [{ name: "pos", index: 2, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "9", sub: "demo sequence: 3, 7, 3, 7, 9, 15, 20, 15, 9" },
          ],
        },
      ],
    },
  ],
};
