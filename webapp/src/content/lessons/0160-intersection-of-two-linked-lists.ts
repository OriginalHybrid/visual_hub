import type { Lesson } from "../../lib/types";

export const intersectionOfTwoLinkedLists: Lesson = {
  question: 160,
  statement:
    "Given the heads of two singly linked lists `headA` and `headB`, return the node at which the two lists intersect, or `null` if they never intersect. The lists intersect only when they share the exact same tail nodes - the check is node identity, not equal values. The example input is described with `intersectVal`, `skipA` and `skipB`: the shared tail begins after `skipA` nodes of A and `skipB` nodes of B.",
  example: {
    input: "intersectVal = 8, listA = [4,1,8,4,5], listB = [5,6,1,8,4,5], skipA = 2, skipB = 3",
    output: "Intersected at '8'",
    explanation: "After skipping 2 nodes in A and 3 in B, both lists continue at the same node with value 8 - the shared tail 8 → 4 → 5.",
  },
  tags: ["Linked List", "Two Pointers", "Hash Table"],
  approaches: [
    {
      id: "hash-set",
      name: "Hash set of nodes",
      tagline: "Store every node of A, then walk B until a node is already known.",
      time: "O(m + n)",
      space: "O(m)",
      pseudocode: [
        "seen = set()",
        "node = headA",
        "while node:",
        "    seen.add(node)",
        "    node = node.next",
        "node = headB",
        "while node:",
        "    if node in seen:",
        "        return node",
        "    node = node.next",
        "return None",
      ],
      code: `def get_intersection_node(headA, headB):
    seen = set()
    node = headA
    while node:
        seen.add(node)
        node = node.next
    node = headB
    while node:
        if node in seen:
            return node
        node = node.next
    return None`,
      steps: [
        {
          title: "Two lists, one shared tail",
          body:
            "`headA` is 4 → 1 → 8 → 4 → 5 and `headB` is 5 → 6 → 1 → 8 → 4 → 5. After `skipA = 2` and `skipB = 3` both lists continue into the **same** three nodes: 8 → 4 → 5.\n\nThe diagram draws that tail twice because the lists are drawn separately - but it is one chain. A set of node objects matches the shared part by identity, never by value.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "headA",
              nodes: [4, 1, 8, 4, 5],
              states: { 2: "active", 3: "active", 4: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "list",
              label: "headB",
              nodes: [5, 6, 1, 8, 4, 5],
              states: { 3: "active", 4: "active", 5: "active" },
            },
            {
              kind: "array",
              label: "shared tail",
              values: [8, 4, 5],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "one chain of node objects - drawn at the end of both lists",
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no nodes visited yet" },
          ],
        },
        {
          title: "Walk all of A into the set",
          body:
            "`node` visits every A node once and adds it to `seen`: five rows, one per node object. When it steps past the last node it becomes `None`, the `while` ends, and `node` is reassigned to `headB`.\n\nFrom now on every B node is looked up in this set - a miss means 'A never touched it'.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "headA",
              nodes: [4, 1, 8, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "list",
              label: "headB",
              nodes: [5, 6, 1, 8, 4, 5],
              states: { 3: "active", 4: "active", 5: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "A0 (4)", value: "seen" },
                { key: "A1 (1)", value: "seen" },
                { key: "A2 (8)", value: "seen" },
                { key: "A3 (4)", value: "seen" },
                { key: "A4 (5)", value: "seen" },
              ],
            },
          ],
        },
        {
          title: "B0 (value 5): not in seen",
          body:
            "First B node: look up `B0` in the set. It is not there - A never touched it - so the `if` is false and `node = node.next` moves to B1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "headA",
              nodes: [4, 1, 8, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "list",
              label: "headB",
              nodes: [5, 6, 1, 8, 4, 5],
              states: { 0: "compare" },
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "A0 (4)", value: "seen" },
                { key: "A1 (1)", value: "seen" },
                { key: "A2 (8)", value: "seen" },
                { key: "A3 (4)", value: "seen" },
                { key: "A4 (5)", value: "seen" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup", value: "B0 in seen?" }, { name: "result", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "B1 (value 6): not in seen",
          body:
            "`B1` holds 6, which never appears in A at all. Another miss - advance to B2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "headA",
              nodes: [4, 1, 8, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "list",
              label: "headB",
              nodes: [5, 6, 1, 8, 4, 5],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "A0 (4)", value: "seen" },
                { key: "A1 (1)", value: "seen" },
                { key: "A2 (8)", value: "seen" },
                { key: "A3 (4)", value: "seen" },
                { key: "A4 (5)", value: "seen" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup", value: "B1 in seen?" }, { name: "result", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "B2 (value 1): equal value, different node",
          body:
            "`B2` holds 1, and `A1` also holds 1 - but the set contains **node objects**, and B2 is not A1. The lookup is a miss.\n\nThis is the classic trap: comparing values would wrongly declare an intersection here.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Identity, not value",
            text: "Two different nodes can store the same number. The intersection is defined as one shared node object, so always compare nodes with is / in a set of objects.",
          },
          visual: [
            {
              kind: "list",
              label: "headA",
              nodes: [4, 1, 8, 4, 5],
              states: { 0: "visited", 1: "muted", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "list",
              label: "headB",
              nodes: [5, 6, 1, 8, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "node", index: 2 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "A0 (4)", value: "seen" },
                { key: "A1 (1)", value: "seen", state: "muted" },
                { key: "A2 (8)", value: "seen" },
                { key: "A3 (4)", value: "seen" },
                { key: "A4 (5)", value: "seen" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup", value: "B2 in seen?" }, { name: "result", value: "miss - same value, other node", state: "muted" }] },
          ],
        },
        {
          title: "B3 (value 8): found → return",
          body:
            "`B3` is the node `A2` - the first node of the shared tail - so the lookup hits and `return node` stops the walk.\n\nEvery node of A was inserted once and every node of B checked once: O(m + n).",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "headA",
              nodes: [4, 1, 8, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "returned", index: 2, tone: "mint" }],
            },
            {
              kind: "list",
              label: "headB",
              nodes: [5, 6, 1, 8, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "node", index: 3 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "A0 (4)", value: "seen" },
                { key: "A1 (1)", value: "seen" },
                { key: "A2 (8)", value: "seen", state: "found" },
                { key: "A3 (4)", value: "seen" },
                { key: "A4 (5)", value: "seen" },
              ],
            },
            { kind: "answer", label: "return", value: "node 8", sub: "B3 is A2 - the first shared node" },
          ],
        },
      ],
    },
    {
      id: "length-difference",
      name: "Length difference",
      tagline: "Count both lists, advance the longer one by the difference, then walk together.",
      time: "O(m + n)",
      space: "O(1)",
      pseudocode: [
        "lenA, lenB = length(headA), length(headB)",
        "diff = abs(lenA - lenB)",
        "long, short = headA, headB",
        "if lenB > lenA: long, short = headB, headA",
        "for _ in range(diff):",
        "    long = long.next",
        "while long is not short:",
        "    long, short = long.next, short.next",
        "return long",
      ],
      code: `def get_intersection_node(headA, headB):
    lenA, lenB = length(headA), length(headB)
    diff = abs(lenA - lenB)
    long, short = headA, headB
    if lenB > lenA:
        long, short = headB, headA
    for _ in range(diff):
        long = long.next
    while long is not short:
        long, short = long.next, short.next
    return long

def length(head):
    n = 0
    while head:
        n += 1
        head = head.next
    return n`,
      steps: [
        {
          title: "Measure both lists",
          body:
            "Walk each list once just to count: `lenA = 5`, `lenB = 6`. Nothing is compared yet.\n\nThe longer list has one extra node before the shared tail, so its pointer must start one step ahead.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "list", label: "headA", nodes: [4, 1, 8, 4, 5], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" } },
            { kind: "list", label: "headB", nodes: [5, 6, 1, 8, 4, 5], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" } },
            { kind: "vars", items: [{ name: "lenA", value: "5" }, { name: "lenB", value: "6", state: "active" }] },
          ],
        },
        {
          title: "Extra nodes: 6 − 5 = 1",
          body:
            "The difference tells exactly how far ahead the longer list is. Compute it first: `6 - 5 = 1`.\n\nOnly after that do we move anything - B is the longer list, so `long = headB` and `short = headA`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "list", label: "headA", nodes: [4, 1, 8, 4, 5], pointers: [{ name: "short", index: 0 }] },
            { kind: "list", label: "headB", nodes: [5, 6, 1, 8, 4, 5], pointers: [{ name: "long", index: 0, tone: "mint" }] },
            { kind: "calc", label: "diff = lenB − lenA", left: "6", op: "−", right: "5", result: "1" },
            { kind: "vars", items: [{ name: "long", value: "headB" }, { name: "short", value: "headA" }, { name: "diff", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Advance the longer list by 1",
          body:
            "`long` moves from B0 to B1. Now both pointers are the same distance from the end, so a shared node - if any - must appear on the same step in both lists.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "list", label: "headA", nodes: [4, 1, 8, 4, 5], pointers: [{ name: "short", index: 0 }] },
            { kind: "list", label: "headB", nodes: [5, 6, 1, 8, 4, 5], states: { 0: "visited" }, pointers: [{ name: "long", index: 1, tone: "mint" }] },
            { kind: "vars", items: [{ name: "long", value: "B1" }, { name: "short", value: "A0" }, { name: "steps left", value: "0" }] },
          ],
        },
        {
          title: "Compare A0 (4) with B1 (6)",
          body:
            "The loop runs while `long is not short`. First check: A0 holds 4, B1 holds 6 - not the same node, so both pointers advance.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "list", label: "headA", nodes: [4, 1, 8, 4, 5], states: { 0: "active" }, pointers: [{ name: "short", index: 0 }] },
            { kind: "list", label: "headB", nodes: [5, 6, 1, 8, 4, 5], states: { 0: "visited", 1: "compare" }, pointers: [{ name: "long", index: 1, tone: "mint" }] },
            { kind: "vars", items: [{ name: "short", value: "A0 (4)" }, { name: "long", value: "B1 (6)" }, { name: "same node?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "A1 vs B2: 1 = 1, but not the same node",
          body:
            "Both advance: `short = A1` and `long = B2`. Their values are both 1 - yet the loop compares identity, and A1 and B2 are two different objects.\n\nSo the walk continues; only value-blind comparison would stop here.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why the values can agree",
            text: "The intersection is a shared node, not a shared number. Identical values elsewhere in the lists mean nothing.",
          },
          visual: [
            { kind: "list", label: "headA", nodes: [4, 1, 8, 4, 5], states: { 0: "visited", 1: "compare" }, pointers: [{ name: "short", index: 1 }] },
            { kind: "list", label: "headB", nodes: [5, 6, 1, 8, 4, 5], states: { 0: "visited", 1: "visited", 2: "compare" }, pointers: [{ name: "long", index: 2, tone: "mint" }] },
            { kind: "vars", items: [{ name: "short", value: "A1 (1)" }, { name: "long", value: "B2 (1)" }, { name: "same node?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "A2 is B3 → return it",
          body:
            "One more step puts both pointers on the very same node - value 8, the head of the shared tail. `long is not short` is false, so return `long`.\n\nIf the lists never met, both pointers would reach `None` together and return `None`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "list", label: "headA", nodes: [4, 1, 8, 4, 5], states: { 0: "visited", 1: "visited", 2: "found", 3: "found", 4: "found" }, pointers: [{ name: "short", index: 2 }] },
            { kind: "list", label: "headB", nodes: [5, 6, 1, 8, 4, 5], states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found", 5: "found" }, pointers: [{ name: "long", index: 3, tone: "mint" }] },
            { kind: "answer", label: "return", value: "node 8", sub: "A2 and B3 are the same node" },
          ],
        },
      ],
    },
    {
      id: "two-pointer-switch",
      name: "Two pointers that switch lists",
      tagline: "No lengths, no set: each pointer walks both lists and they meet on the shared node.",
      time: "O(m + n)",
      space: "O(1)",
      pseudocode: [
        "curA, curB = headA, headB",
        "while curA is not curB:",
        "    curA = curA.next if curA else headB",
        "    curB = curB.next if curB else headA",
        "return curA",
      ],
      code: `def get_intersection_node(headA, headB):
    curA, curB = headA, headB
    while curA is not curB:
        curA = curA.next if curA else headB
        curB = curB.next if curB else headA
    return curA`,
      steps: [
        {
          title: "Each pointer walks both lists",
          body:
            "Start `curA = headA`, `curB = headB`. Every round both move one node; when a pointer falls off the end of its list it jumps to the **other** head.\n\nSo each pointer walks its own list plus the other list's prefix - the same total distance for both - and they arrive at the first shared node together.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "list", label: "headA", nodes: [4, 1, 8, 4, 5], pointers: [{ name: "curA", index: 0 }] },
            { kind: "list", label: "headB", nodes: [5, 6, 1, 8, 4, 5], pointers: [{ name: "curB", index: 0, tone: "mint" }] },
            { kind: "vars", items: [{ name: "curA", value: "A0" }, { name: "curB", value: "B0" }] },
          ],
        },
        {
          title: "curA runs off A → jump to headB",
          body:
            "After a few rounds `curA` has visited all five A nodes and its next is `None`. The expression `curA.next if curA else headB` redirects it to B0.\n\n`curB` is meanwhile at the end of B - the two pointers are on the same list now.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "list", label: "headA", nodes: [4, 1, 8, 4, 5], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" } },
            { kind: "list", label: "headB", nodes: [5, 6, 1, 8, 4, 5], states: { 0: "compare", 5: "active" }, pointers: [{ name: "curA", index: 0 }, { name: "curB", index: 5, tone: "mint" }] },
            { kind: "vars", items: [{ name: "curA", value: "None → headB = B0", state: "active" }, { name: "curB", value: "B5" }] },
          ],
        },
        {
          title: "One round later: curB jumps to headA",
          body:
            "`curB` also reaches the end of B and is redirected to `headA`. Now `curA` is on B1 and `curB` on A0 - each has walked the full length of the other list's prefix plus its own list.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "list", label: "headA", nodes: [4, 1, 8, 4, 5], states: { 0: "compare" }, pointers: [{ name: "curB", index: 0, tone: "mint" }] },
            { kind: "list", label: "headB", nodes: [5, 6, 1, 8, 4, 5], states: { 0: "visited", 1: "active" }, pointers: [{ name: "curA", index: 1 }] },
            { kind: "vars", items: [{ name: "curA", value: "B1" }, { name: "curB", value: "None → headA = A0", state: "active" }] },
          ],
        },
        {
          title: "Same distance left: 8 = 8",
          body:
            "Count what each pointer must still cover before the shared node. `curA` has walked 5 nodes of A and needs 3 more of B: `5 + 3 = 8`. `curB` walked 6 nodes of B and needs 2 more of A: `6 + 2 = 8`.\n\nEqual totals mean they land on the intersection at the same moment - no length counting needed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "list", label: "headA", nodes: [4, 1, 8, 4, 5], states: { 0: "active" }, pointers: [{ name: "curB", index: 0, tone: "mint" }] },
            { kind: "list", label: "headB", nodes: [5, 6, 1, 8, 4, 5], states: { 0: "visited", 1: "active" }, pointers: [{ name: "curA", index: 1 }] },
            { kind: "calc", label: "curA", left: "5", op: "+", right: "3", result: "8", verdict: "match", verdictText: "A + B prefix" },
            { kind: "calc", label: "curB", left: "6", op: "+", right: "2", result: "8", verdict: "match", verdictText: "B + A prefix" },
          ],
        },
        {
          title: "curA is curB → return node 8",
          body:
            "Two rounds later both pointers sit on the same node: value 8. The `while` condition `curA is not curB` is now false, so return `curA`.\n\nWith no intersection, both would become `None` together and it would return `None`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "list", label: "headA", nodes: [4, 1, 8, 4, 5], states: { 0: "visited", 1: "visited", 2: "found", 3: "found", 4: "found" }, pointers: [{ name: "curB", index: 2, tone: "mint" }] },
            { kind: "list", label: "headB", nodes: [5, 6, 1, 8, 4, 5], states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found", 5: "found" }, pointers: [{ name: "curA", index: 3 }] },
            { kind: "answer", label: "return", value: "node 8", sub: "curA and curB point at the same node" },
          ],
        },
      ],
    },
  ],
};
