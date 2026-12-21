import type { Lesson } from "../../lib/types";

export const verifyPreorderBST: Lesson = {
  question: 255,
  statement:
    "Given an array of unique integers `preorder`, return `true` if it is a valid preorder traversal of a binary search tree, and `false` otherwise. Preorder lists a node first, then its whole left subtree, then its whole right subtree.",
  example: {
    input: "preorder = [5, 2, 1, 3, 6]",
    output: "true",
    explanation: "5 is the root, [2, 1, 3] is its left subtree and [6] its right subtree - every value respects the BST split.",
  },
  tags: ["Stack", "Binary Search Tree", "Array"],
  approaches: [
    {
      id: "recursive-split",
      name: "Recursive split",
      tagline: "The root comes first - find where its left subtree ends, verify the split, then recurse.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "check(lo, hi):",
        "    if lo >= hi: return True",
        "    root = preorder[lo]",
        "    mid = lo + 1",
        "    while mid <= hi and preorder[mid] < root:",
        "        mid += 1",
        "    for j in range(mid, hi + 1):",
        "        if preorder[j] < root: return False",
        "    return check(lo + 1, mid - 1) and check(mid, hi)",
        "return check(0, len(preorder) - 1)",
      ],
      code: `def verify_preorder(preorder):
    def check(lo, hi):
        if lo >= hi:
            return True
        root = preorder[lo]
        mid = lo + 1
        while mid <= hi and preorder[mid] < root:
            mid += 1
        for j in range(mid, hi + 1):
            if preorder[j] < root:
                return False
        return check(lo + 1, mid - 1) and check(mid, hi)

    return check(0, len(preorder) - 1)`,
      steps: [
        {
          title: "Root first: preorder[0] = 5",
          body:
            "Preorder visits a node, then its whole left subtree, then its whole right subtree. So `preorder[0] = 5` must be the root of the tree.\n\n`check(0, 4)` is asked whether [5, 2, 1, 3, 6] is a valid preorder - it starts from the root.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 0: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              caption: "check(0, 4)",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "check(0, 4)", args: "lo = 0 · hi = 4", state: "active" }] },
            { kind: "vars", items: [{ name: "root", value: "5" }] },
          ],
        },
        {
          title: "Scan the left run: 2, 1, 3",
          body:
            "`mid` walks right while values stay smaller than the root: `2 < 5` → mid = 2, `1 < 5` → mid = 3, `3 < 5` → mid = 4.\n\nThe next value is 6 - this comparison is the one that stops the scan.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [{ name: "mid", index: 4 }],
            },
            { kind: "calc", label: "preorder[mid] < root", left: "6", op: "<", right: "5", result: "False", verdict: "too-big", verdictText: "6 is not smaller than the root → stop here" },
            { kind: "vars", items: [{ name: "mid", value: "4" }] },
          ],
        },
        {
          title: "The right side must all be > 5",
          body:
            "Everything from `mid` to `hi` is supposed to be 5's right subtree, so each value there must be greater than 5. The range is just [6]: `6 < 5` is false, so it passes.\n\nA single smaller value hiding here would prove the split wrong.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
              window: { from: 4, to: 4 },
              caption: "right side: [6]",
            },
            { kind: "vars", items: [{ name: "right side", value: "[6]" }, { name: "all > 5", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Recurse into the left half",
          body:
            "The split is valid, so both halves must be valid preorders too. `check(1, 3)` is called first: root = 2, mid starts at 2.\n\nThe parent frame waits while the child runs - that is the recursion.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 0: "visited", 1: "active" },
              window: { from: 1, to: 3 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "check(1, 3)", args: "lo = 1 · hi = 3", state: "active" },
                { name: "check(0, 4)", args: "waiting for the left half", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "root", value: "2" }, { name: "mid", value: "2" }] },
          ],
        },
        {
          title: "3 < 2? No → split at 3",
          body:
            "Scan the range [2, 1, 3]: `1 < 2` → mid = 3; then `3 < 2` is false, so the scan stops.\n\n2's left subtree is [1] and its right subtree is [3] - both single values.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 1: "active", 2: "visited", 3: "compare" },
              pointers: [{ name: "mid", index: 3 }],
            },
            { kind: "calc", label: "preorder[mid] < root", left: "3", op: "<", right: "2", result: "False", verdict: "too-big", verdictText: "3 belongs to the right subtree of 2" },
            { kind: "vars", items: [{ name: "mid", value: "3" }] },
          ],
        },
        {
          title: "Single values hit the base case",
          body:
            "`check(2, 2)` and `check(3, 3)` have `lo >= hi`, so they return True at once - an empty or one-value range is always a valid preorder.\n\nThe right subtree of the root, `check(4, 4)` = [6], is a leaf too.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "check(2, 2)", value: "True", state: "found" },
                { name: "check(3, 3)", value: "True", state: "found" },
                { name: "check(4, 4)", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Counterexample: [5, 2, 6, 1, 3]",
          body:
            "Root 5: `2 < 5` → mid = 2, then `6 < 5` is false, so the right side starts at index 2. It must all be > 5 - yet it contains 1.\n\n`1 < 5` is true, so the function returns False: a value smaller than the root cannot sit in its right subtree.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 6, 1, 3],
              states: { 0: "active", 1: "visited", 2: "muted", 3: "compare" },
            },
            { kind: "calc", left: "1", op: "<", right: "5", result: "True", verdict: "too-small", verdictText: "1 is in 5's right subtree but smaller → return False" },
            { kind: "answer", label: "return", value: "false", sub: "for [5, 2, 6, 1, 3]" },
          ],
        },
        {
          title: "Every range agreed → true",
          body:
            "Each recursive call returned True, so `check(0, 4)` returns True: [5, 2, 1, 3, 6] is a valid preorder of a BST.\n\nThe cost: each `check` rescans its range, so a skewed tree does O(n²) comparisons.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "a valid BST preorder" },
          ],
        },
      ],
    },
    {
      id: "stack-lower-bound",
      name: "Stack + lower bound",
      tagline: "The stack holds the ancestors still waiting for a right subtree; every popped ancestor raises the lower bound.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "stack = []",
        'low = float("-inf")',
        "for p in preorder:",
        "    if p < low: return False",
        "    while stack and p > stack[-1]:",
        "        low = stack.pop()",
        "    stack.append(p)",
        "return True",
      ],
      code: `def verify_preorder(preorder):
    stack = []
    low = float("-inf")
    for p in preorder:
        if p < low:
            return False
        while stack and p > stack[-1]:
            low = stack.pop()
        stack.append(p)
    return True`,
      steps: [
        {
          title: "p = 5: nothing to pop yet",
          body:
            "Walk preorder as if walking the tree. The stack holds the ancestors still waiting for their right subtree, and `low` is the smallest value allowed from now on - it starts at -inf.\n\nFirst value 5: `5 < -inf` is false and the stack is empty, so the while loop is skipped. Push 5.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 0: "active" },
              pointers: [{ name: "p", index: 0 }],
            },
            { kind: "calc", label: "p < low", left: "5", op: "<", right: "−∞", result: "False" },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "−∞" }] },
          ],
        },
        {
          title: "p = 2: 2 > 5 is false → push",
          body:
            "`2 < -inf` is still false. Compare with the top: `2 > 5` is false, so 5 is not popped - 2 is a left descendant of 5.\n\nPush 2: the stack becomes [5, 2].",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "p", index: 1 }],
            },
            { kind: "calc", label: "p > stack[-1]", left: "2", op: ">", right: "5", result: "False" },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "muted" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "−∞" }] },
          ],
        },
        {
          title: "p = 1: 1 > 2 is false → push",
          body:
            "Same story one level deeper: `1 > 2` is false, so 2 stays and 1 is pushed as its left child.\n\nThe stack [5, 2, 1] is exactly the path root → 2 → 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "p", index: 2 }],
            },
            { kind: "calc", label: "p > stack[-1]", left: "1", op: ">", right: "2", result: "False" },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "muted" }, { value: "2", state: "muted" }, { value: "1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "−∞" }] },
          ],
        },
        {
          title: "p = 3: 3 > 1 is true → pop",
          body:
            "Now `p = 3` is bigger than the top 1. That means 1's right subtree has started: 1 can never appear again, so pop it. The bound rises to `low = 1` - every future value must now be greater than 1.\n\nThe stack shrinks to [5, 2].",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 2: "out", 3: "active" },
              pointers: [{ name: "p", index: 3 }],
            },
            { kind: "calc", label: "p > stack[-1]", left: "3", op: ">", right: "1", result: "True", verdict: "too-big", verdictText: "3 is past 1's left subtree → pop 1" },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "muted" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "1", state: "active" }, { name: "popped", value: "1" }] },
          ],
        },
        {
          title: "p = 3: 3 > 2 is true → pop",
          body:
            "Still bigger: `3 > 2`, so 2 is popped as well and `low` becomes 2.\n\nAfter this, everything remaining in the stack is an ancestor whose right subtree 3 belongs to.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "p", index: 3 }],
            },
            { kind: "calc", label: "p > stack[-1]", left: "3", op: ">", right: "2", result: "True", verdict: "too-big", verdictText: "3 is past 2's left subtree → pop 2" },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "2", state: "active" }, { name: "popped", value: "2" }] },
          ],
        },
        {
          title: "p = 3: 3 > 5 is false → push",
          body:
            "`3 > 5` is false, so popping stops. Push 3.\n\nThe stack [5, 3] says: 3 is a right descendant of 5, and the finished left subtree of 5 is summarized by `low = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "p", index: 3 }],
            },
            { kind: "calc", label: "p > stack[-1]", left: "3", op: ">", right: "5", result: "False", verdict: "too-small", verdictText: "3 is not past 5 → stop popping" },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "muted" }, { value: "3", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "2" }] },
          ],
        },
        {
          title: "p = 6: 6 > 3 is true → pop",
          body:
            "6 is larger than 3, so 3's right subtree begins: pop 3 and raise the bound to 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 3: "out", 4: "active" },
              pointers: [{ name: "p", index: 4 }],
            },
            { kind: "calc", label: "p > stack[-1]", left: "6", op: ">", right: "3", result: "True", verdict: "too-big", verdictText: "pop 3" },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "3", state: "active" }, { name: "popped", value: "3" }] },
          ],
        },
        {
          title: "p = 6: 6 > 5 is true → pop",
          body:
            "6 is larger than 5 too, so 5 is popped and `low` becomes 5. The stack is now empty.\n\nThat is the last ancestor - 6 sits on the far right of the tree.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 0: "out", 4: "active" },
              pointers: [{ name: "p", index: 4 }],
            },
            { kind: "calc", label: "p > stack[-1]", left: "6", op: ">", right: "5", result: "True", verdict: "too-big", verdictText: "pop 5" },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "5", state: "active" }, { name: "popped", value: "5" }] },
          ],
        },
        {
          title: "Stack empty → push 6",
          body:
            "Nothing left to compare, so the while loop ends. Push 6: the stack is [6].\n\nThe bound `low = 5` stays - anything after 6 must still be greater than 5, because it would live in 5's right subtree.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "p", index: 4 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "6", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "5" }] },
          ],
        },
        {
          title: "Counterexample: [5, 2, 6, 1, 3]",
          body:
            "Push 5, push 2. Then 6 is bigger than 2 and than 5, so both are popped - `low` becomes 5 - and 6 is pushed.\n\nNext comes 1: `1 < low = 5`. Impossible: 1 would have to be in the right subtree of 5 while being smaller than 5. Return False.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 6, 1, 3],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "compare" },
              pointers: [{ name: "p", index: 3 }],
            },
            { kind: "calc", label: "p < low", left: "1", op: "<", right: "5", result: "True", verdict: "too-small", verdictText: "below the bound → return False" },
            { kind: "stack", label: "stack", items: [{ value: "6", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "5" }] },
          ],
        },
        {
          title: "Back to the example → true",
          body:
            "For [5, 2, 1, 3, 6] every value stayed above the bound, so the loop finished and the function returns True.\n\nThe stack never held more than one root-to-leaf path - that is the O(h) space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [5, 2, 1, 3, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "6", state: "found" }], topLabel: "top" },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "in-place-stack",
      name: "In-place stack",
      tagline: "Same stack logic, but the input array itself stores the stack - O(1) extra space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "low, top = -inf, -1",
        "for p in preorder:",
        "    if p < low: return False",
        "    while top >= 0 and p > preorder[top]:",
        "        low = preorder[top]",
        "        top -= 1",
        "    top += 1",
        "    preorder[top] = p",
        "return True",
      ],
      code: `def verify_preorder(preorder):
    low, top = float("-inf"), -1
    for p in preorder:
        if p < low:
            return False
        while top >= 0 and p > preorder[top]:
            low = preorder[top]
            top -= 1
        top += 1
        preorder[top] = p
    return True`,
      steps: [
        {
          title: "Reuse the array as the stack",
          body:
            "The stack only ever holds values we have already read, so it can live inside the input: `preorder[0..top]` is the stack.\n\nStart with `low = -inf`, `top = -1`. First value 5: nothing to pop, `top` becomes 0 and `preorder[0] = 5`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "preorder (stack in place)",
              values: [5, 2, 1, 3, 6],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
            { kind: "stack", label: "logical stack", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "−∞" }, { name: "top", value: "0" }] },
          ],
        },
        {
          title: "p = 2: 2 > 5 is false → push",
          body:
            "Compare with the top of the stack, `preorder[0] = 5`: `2 > 5` is false, so nothing is popped. `top` becomes 1 and `preorder[1] = 2` (it already held 2).",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "preorder (stack in place)",
              values: [5, 2, 1, 3, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "top", index: 1 }],
            },
            { kind: "calc", label: "p > preorder[top]", left: "2", op: ">", right: "5", result: "False" },
            { kind: "stack", label: "logical stack", items: [{ value: "5", state: "muted" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "−∞" }, { name: "top", value: "1" }] },
          ],
        },
        {
          title: "p = 1: 1 > 2 is false → push",
          body:
            "`1 > 2` is false, so 2 stays. `top` becomes 2 and `preorder[2] = 1`.\n\nThe logical stack [5, 2, 1] is the path root → 2 → 1.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "preorder (stack in place)",
              values: [5, 2, 1, 3, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "top", index: 2 }],
            },
            { kind: "calc", label: "p > preorder[top]", left: "1", op: ">", right: "2", result: "False" },
            { kind: "stack", label: "logical stack", items: [{ value: "5", state: "muted" }, { value: "2", state: "muted" }, { value: "1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "−∞" }, { name: "top", value: "2" }] },
          ],
        },
        {
          title: "p = 3: 3 > 1 is true → pop",
          body:
            "3 is bigger than the top 1, so 1's right subtree has begun: `low = preorder[2] = 1` and `top` drops to 1.\n\nIndex 2 is no longer part of the stack - it will be overwritten later.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "preorder (stack in place)",
              values: [5, 2, 1, 3, 6],
              states: { 2: "out", 3: "active" },
              pointers: [{ name: "top", index: 1 }],
            },
            { kind: "calc", label: "p > preorder[top]", left: "3", op: ">", right: "1", result: "True", verdict: "too-big", verdictText: "pop index 2" },
            { kind: "stack", label: "logical stack", items: [{ value: "5", state: "muted" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "1", state: "active" }, { name: "top", value: "1" }] },
          ],
        },
        {
          title: "p = 3: 3 > 2 is true → pop",
          body:
            "`3 > 2` too, so index 1 is dropped: `low = 2`, `top = 0`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "preorder (stack in place)",
              values: [5, 2, 1, 3, 6],
              states: { 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
            { kind: "calc", label: "p > preorder[top]", left: "3", op: ">", right: "2", result: "True", verdict: "too-big", verdictText: "pop index 1" },
            { kind: "stack", label: "logical stack", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "2", state: "active" }, { name: "top", value: "0" }] },
          ],
        },
        {
          title: "3 > 5 is false → write 3 at index 1",
          body:
            "Popping stops. `top` becomes 1 and `preorder[1] = 3` - the old 2 is overwritten. That is safe because index 1 was already read.\n\nThe stack is now [5, 3].",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "preorder (stack in place)",
              values: [5, 3, 1, 3, 6],
              states: { 0: "visited", 1: "active", 2: "out" },
              pointers: [{ name: "top", index: 1 }],
            },
            { kind: "calc", label: "p > preorder[top]", left: "3", op: ">", right: "5", result: "False", verdict: "too-small", verdictText: "stop popping → push 3" },
            { kind: "stack", label: "logical stack", items: [{ value: "5", state: "muted" }, { value: "3", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "2" }, { name: "top", value: "1" }] },
          ],
        },
        {
          title: "p = 6: 6 > 3 is true → pop",
          body:
            "6 starts 3's right subtree: pop index 1, `low = 3`, `top = 0`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "preorder (stack in place)",
              values: [5, 3, 1, 3, 6],
              states: { 1: "out", 4: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
            { kind: "calc", label: "p > preorder[top]", left: "6", op: ">", right: "3", result: "True", verdict: "too-big", verdictText: "pop index 1" },
            { kind: "stack", label: "logical stack", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "3", state: "active" }, { name: "top", value: "0" }] },
          ],
        },
        {
          title: "p = 6: 6 > 5 is true → pop",
          body:
            "`6 > 5` as well, so index 0 is dropped: `low = 5`, `top = -1`. The stack is empty.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "preorder (stack in place)",
              values: [5, 3, 1, 3, 6],
              states: { 0: "out", 4: "active" },
              pointers: [],
            },
            { kind: "calc", label: "p > preorder[top]", left: "6", op: ">", right: "5", result: "True", verdict: "too-big", verdictText: "pop index 0" },
            { kind: "stack", label: "logical stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "5", state: "active" }, { name: "top", value: "−1" }] },
          ],
        },
        {
          title: "Stack empty → write 6 at index 0",
          body:
            "`top` was -1, so `top += 1` makes it 0 and `preorder[0] = 6`. The array now reads [6, 3, 1, 3, 6] - only the first `top + 1` entries are meaningful; the rest are leftovers already read.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "preorder (stack in place)",
              values: [6, 3, 1, 3, 6],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
            { kind: "stack", label: "logical stack", items: [{ value: "6", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "low", value: "5" }, { name: "top", value: "0" }] },
          ],
        },
        {
          title: "Every value respected the bound → true",
          body:
            "The loop ends. Writes only ever touched positions at or before the current read index, so upcoming values were never corrupted.\n\nSame O(n) time as the stack version, but O(1) extra space - the array is the stack.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "preorder (stack in place)",
              values: [6, 3, 1, 3, 6],
              states: { 0: "found" },
              caption: "the stack occupied preorder[0..0] at the end",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
