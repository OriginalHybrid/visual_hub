import type { Lesson } from "../../lib/types";

export const printImmutableLinkedListInReverse: Lesson = {
  question: 1265,
  statement:
    "You are given the head of an immutable singly linked list. You may only call `node.getValue()`, `node.getNext()` and `node.printValue()` - you cannot modify the nodes. Print every value in reverse order.",
  example: {
    input: "head = 1 → 2 → 3 → 4",
    output: "4 3 2 1",
    explanation: "The list is read front to back but printed back to front.",
  },
  tags: ["Linked List", "Recursion"],
  approaches: [
    {
      id: "collect",
      name: "Collect, then print",
      tagline: "Walk once into a list, then print it backwards.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "nodes = []",
        "curr = head",
        "while curr:",
        "    nodes.append(curr)",
        "    curr = curr.getNext()",
        "for node in reversed(nodes):",
        "    node.printValue()",
      ],
      code: `def print_linked_list_in_reverse(head):
    nodes = []
    curr = head
    while curr:
        nodes.append(curr)
        curr = curr.getNext()
    for node in reversed(nodes):
        node.printValue()`,
      steps: [
        {
          title: "Walk the list once",
          body:
            "The list is immutable, so the only way to see later nodes twice is to remember them. Push each node into a list as you follow `getNext()`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "list", label: "list", nodes: [1, 2, 3, 4], states: { 0: "active" }, pointers: [{ name: "curr", index: 0 }] },
            { kind: "array", label: "nodes", values: [1], states: { 0: "visited" } },
          ],
        },
        {
          title: "Every node stored",
          body: "After the walk `nodes = [node1, node2, node3, node4]` - the same order as the list.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "list", label: "list", nodes: [1, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" } },
            { kind: "array", label: "nodes", values: [1, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" } },
          ],
        },
        {
          title: "Print from the end",
          body: "`reversed(nodes)` visits 4, 3, 2, 1 and calls `printValue()` on each - the required reverse output.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "array", label: "print order", values: [4, 3, 2, 1], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "output", value: "4 3 2 1" },
          ],
        },
      ],
    },
    {
      id: "recursion",
      name: "Recursion",
      tagline: "Go to the end first; print on the way back.",
      time: "O(n)",
      space: "O(n) call stack",
      pseudocode: [
        "def print_reverse(node):",
        "    if node is None: return",
        "    print_reverse(node.getNext())",
        "    node.printValue()",
      ],
      code: `def print_linked_list_in_reverse(head):
    if not head:
        return
    print_linked_list_in_reverse(head.getNext())
    head.printValue()`,
      steps: [
        {
          title: "Descend to the end",
          body:
            "The recursive call happens **before** printing. So each frame walks deeper first - 1 asks about 2, 2 asks about 3, 3 asks about 4, 4 asks about None.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "frames", label: "call stack (descending)", frames: [{ name: "print(4)", args: "next=None", state: "active" }, { name: "print(3)", state: "waiting" }, { name: "print(2)", state: "waiting" }, { name: "print(1)", state: "waiting" }] },
          ],
        },
        {
          title: "Base case returns",
          body: "`print(None)` returns immediately - nothing to print. Now the frames finish in reverse order, which is exactly what we want.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "print(None)", args: "returns", state: "done" }, { name: "print(4)", state: "returning" }, { name: "print(3)", state: "waiting" }, { name: "print(2)", state: "waiting" }, { name: "print(1)", state: "waiting" }] },
          ],
        },
        {
          title: "Print while unwinding: 4, then 3",
          body: "As each frame returns, it executes `head.printValue()`. 4 prints first, then 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "output", values: [4, 3], states: { 0: "found", 1: "found" } },
            { kind: "frames", label: "call stack", frames: [{ name: "print(2)", state: "returning" }, { name: "print(1)", state: "waiting" }] },
          ],
        },
        {
          title: "Finally 2, then 1",
          body: "The output is `4 3 2 1`.\n\nThe call stack did the reversing for us - but a 10⁵-node list could overflow Python's recursion limit.",
          pseudoLine: 4,
          codeLine: 5,
          note: { kind: "warn", title: "Deep lists", text: "Recursion depth equals list length; the iterative versions avoid that." },
          visual: [{ kind: "answer", label: "output", value: "4 3 2 1" }],
        },
      ],
    },
    {
      id: "sqrt-buckets",
      name: "√n buckets",
      tagline: "The reference solution: bucket nodes, print buckets backwards - O(√n) extra space.",
      time: "O(n)",
      space: "O(√n)",
      pseudocode: [
        "count the nodes → n",
        "size = ceil(sqrt(n))",
        "walk the list in buckets of size",
        "print each bucket reversed, buckets last-first",
      ],
      code: `import math

def print_linked_list_in_reverse(head):
    count, curr = 0, head
    while curr:
        count += 1
        curr = curr.getNext()
    size = int(math.ceil(count ** 0.5))

    buckets = []
    curr = head
    while curr:
        bucket = []
        for _ in range(size):
            if not curr:
                break
            bucket.append(curr)
            curr = curr.getNext()
        buckets.append(bucket)

    for bucket in reversed(buckets):
        for node in reversed(bucket):
            node.printValue()`,
      steps: [
        {
          title: "Count first: n = 4",
          body: "Before bucketing you need the length. Walk the list once with `getNext()` and count - this pass prints nothing.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "list", label: "list", nodes: [1, 2, 3, 4] },
            { kind: "vars", items: [{ name: "count", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Bucket size = ⌈√4⌉ = 2",
          body: "Two nodes per bucket keeps both the bucket count and each bucket small - the product is n, so both are about √n.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "⌈√4⌉", op: "=", right: "", result: "2", verdictText: "bucket size" },
          ],
        },
        {
          title: "Fill buckets: [1,2] [3,4]",
          body: "Walk again, cutting the list into chunks of 2 nodes.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            { kind: "array", label: "bucket 0", values: [1, 2], states: { 0: "visited", 1: "visited" } },
            { kind: "array", label: "bucket 1", values: [3, 4], states: { 0: "visited", 1: "visited" } },
            { kind: "vars", items: [{ name: "buckets", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Print buckets last-first, each reversed",
          body:
            "Bucket 1 reversed gives 4, 3; bucket 0 reversed gives 2, 1.\n\nThe output is right, and at any moment only one bucket (√n nodes) plus the list of buckets is in memory.",
          pseudoLine: 4,
          codeLine: 16,
          note: { kind: "tip", title: "Trade-off", text: "O(√n) space instead of O(n) - useful when memory is tight." },
          visual: [
            { kind: "array", label: "output", values: [4, 3, 2, 1], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "output", value: "4 3 2 1" },
          ],
        },
      ],
    },
  ],
};
