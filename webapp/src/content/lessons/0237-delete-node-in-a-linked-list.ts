import type { Lesson } from "../../lib/types";

export const deleteNodeInLinkedList: Lesson = {
  question: 237,
  statement:
    "Write a function that deletes a node from a singly-linked list. You are given only `node` - never the head - and all values in the list are unique. `node` is guaranteed not to be the tail, so it always has a neighbour. Modify the list in place so that `node`'s original value disappears.",
  example: {
    input: "head = [4, 5, 1, 9], node = 5",
    output: "[4, 1, 9]",
    explanation: "The node holding 5 is deleted, so 4 now points directly at 1.",
  },
  tags: ["Linked List"],
  approaches: [
    {
      id: "shift-and-cut",
      name: "Shift values, cut the tail",
      tagline: "No way back to the previous node, so pull every following value one slot left and drop the last node.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "while node.next.next:",
        "    node.val = node.next.val",
        "    node = node.next",
        "node.val = node.next.val",
        "node.next = None",
      ],
      code: `def delete_node(node):
    while node.next.next:
        node.val = node.next.val
        node = node.next
    node.val = node.next.val
    node.next = None`,
      steps: [
        {
          title: "The catch: no previous node",
          body:
            "Unlinking a node normally needs the one before it: `prev.next = node.next`. But we only hold `node` - the head, and therefore 4, is out of reach.\n\nThe idea instead: make this node *become* its neighbour, again and again, until the value we were asked to delete has been pushed off the end of the list.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 5, 1, 9],
              states: { 0: "muted", 1: "active", 2: "compare" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "node.val", value: "5" },
                { name: "node.next.val", value: "1" },
                { name: "node.next.next.val", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Loop check: node.next.next = 9",
          body:
            "The `while` keeps running as long as there is a node after `node.next`. Here `node.next` is 1 and `1.next` is 9, so `node.next.next` is 9 - not `None` - and we enter the loop.\n\nThe loop stops once `node` sits on the second-to-last node.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 5, 1, 9],
              states: { 1: "active", 2: "compare", 3: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "vars", items: [{ name: "node.next.next", value: "9 → not None → enter loop" }] },
          ],
        },
        {
          title: "Copy 1 into the node: 5 becomes 1",
          body:
            "Read first, write second: `node.next.val` is 1, and that value is stored into `node.val`. The cell that held 5 now holds 1.\n\nThe list temporarily contains two 1s - the re-valued node and its neighbour.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 1, 1, 9],
              states: { 1: "found", 2: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "copied", value: "node.next.val = 1" },
                { name: "node.val", value: "5 → 1" },
              ],
            },
          ],
        },
        {
          title: "Advance: node = node.next",
          body:
            "Move `node` onto the neighbour we just copied from. The 1 left behind at index 1 already looks correct to anyone reading the list.\n\nNow `node.val = 1`, `node.next.val = 9` and `node.next.next = None`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 1, 1, 9],
              states: { 1: "visited", 2: "active", 3: "compare" },
              pointers: [{ name: "node", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "node.val", value: "1" },
                { name: "node.next.val", value: "9" },
                { name: "node.next.next", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Loop check: None → stop",
          body:
            "`node.next.next` is `None` now, so the `while` ends and the two lines after it run exactly once. The value we were asked to delete is one slot from falling off the end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 1, 1, 9],
              states: { 1: "visited", 2: "active", 3: "compare" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "vars", items: [{ name: "node.next.next", value: "None → exit loop" }] },
          ],
        },
        {
          title: "Last copy: 1 becomes 9",
          body:
            "Same read-then-write for the final pair: `node.next.val = 9` is copied into `node.val`. The list is now `[4, 1, 9, 9]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 1, 9, 9],
              states: { 2: "found", 3: "active" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "vars", items: [{ name: "copied", value: "node.next.val = 9" }] },
          ],
        },
        {
          title: "Cut the tail: node.next = None",
          body:
            "The last node is now a duplicate, so drop it: `node.next = None` makes the node holding 9 the tail. The length shrinks by one - exactly as if 5 had been unlinked.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 1, 9, 9],
              states: { 2: "found", 3: "out" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "vars", items: [{ name: "node.next", value: "None" }] },
          ],
        },
        {
          title: "Result: [4, 1, 9]",
          body:
            "Reading the list gives `4 → 1 → 9`: the original 5 is gone.\n\nEvery node after the deleted one shifted once, so this is O(n). The next approach does the same job with a single copy.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "list", label: "head", nodes: [4, 1, 9], states: { 1: "found" } },
            { kind: "answer", label: "list after", value: "[4, 1, 9]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "copy-next-unlink",
      name: "Copy next, unlink next",
      tagline: "Turn the node into its neighbour in one move: take the next value, then skip the next node.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: ["nxt = node.next", "node.val = nxt.val", "node.next = nxt.next"],
      code: `def delete_node(node):
    nxt = node.next
    node.val = nxt.val
    node.next = nxt.next`,
      steps: [
        {
          title: "Keep the neighbour in a variable",
          body:
            "Instead of shifting the whole suffix, do one copy and then delete the *neighbour* - the list only has to stop containing the value 5.\n\nFirst grab it: `nxt = node.next`, the node holding 1. Nothing is modified yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 5, 1, 9],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "node", index: 1 },
                { name: "nxt", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt.val", value: "1" }] },
          ],
        },
        {
          title: "Copy nxt.val: 5 becomes 1",
          body:
            "Read `nxt.val = 1`, then write it into `node.val`. The node we must delete now carries its neighbour's value.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 1, 1, 9],
              states: { 1: "found", 2: "active" },
              pointers: [
                { name: "node", index: 1 },
                { name: "nxt", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "copied", value: "nxt.val = 1" }] },
          ],
        },
        {
          title: "Two nodes now hold 1",
          body:
            "The values are equal, but they are different objects. That is fine: callers only ever see values by following `next` pointers, so keeping the *identity* of `node` and dropping the neighbour is invisible from outside.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 1, 1, 9],
              states: { 1: "found", 2: "found" },
              pointers: [
                { name: "node", index: 1 },
                { name: "nxt", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "node.val == nxt.val", value: "1 == 1" }] },
          ],
        },
        {
          title: "Read nxt.next before unlinking",
          body:
            "The next assignment is `node.next = nxt.next`, and Python evaluates the right-hand side first: `nxt.next` is the node holding 9.\n\nIf the link were cut before reading it, 9 would be lost - that is why the value is read first.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 1, 1, 9],
              states: { 1: "active", 2: "compare", 3: "found" },
              pointers: [
                { name: "node", index: 1 },
                { name: "nxt", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt.next", value: "9" }] },
          ],
        },
        {
          title: "Skip nxt: node.next = 9",
          body:
            "Assign the pointer: the node now points straight at 9. The old neighbour has no references left, so Python garbage-collects it.\n\nThe list reads `4 → 1 → 9` - and that 1 is the original `node`, re-valued.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 1, 9],
              states: { 1: "found" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "vars", items: [{ name: "nxt", value: "unreachable → GC", state: "muted" }] },
          ],
        },
        {
          title: "Constant time",
          body:
            "Three statements, no loop: O(1) time and O(1) space. That is why this is the expected interview answer even though the shifting version also works.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 1, 9],
              states: { 1: "found" },
            },
            { kind: "answer", label: "list after", value: "[4, 1, 9]", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
