import type { Lesson } from "../../lib/types";

export const rotateList: Lesson = {
  question: 61,
  statement:
    "Given the `head` of a linked list, rotate the list to the right by `k` places: the last `k` nodes move to the front, keeping their order. `k` can be larger than the list length.",
  example: {
    input: "head = [1, 2, 3, 4, 5], k = 2",
    output: "[4, 5, 1, 2, 3]",
    explanation: "The last 2 nodes (4 and 5) move to the front.",
  },
  tags: ["Linked List", "Two Pointers"],
  approaches: [
    {
      id: "rotate-one-at-a-time",
      name: "Rotate one step, k times",
      tagline: "Each rotation moves the tail to the front - so just repeat it k times.",
      time: "O(k · n)",
      space: "O(1)",
      pseudocode: [
        "if not head or not head.next: return head",
        "for _ in range(k):",
        "    prev, tail = None, head",
        "    while tail.next:",
        "        prev, tail = tail, tail.next",
        "    tail.next = head",
        "    prev.next = None",
        "    head = tail",
        "return head",
      ],
      code: `def rotate_right(head, k):
    if not head or not head.next:
        return head
    for _ in range(k):
        prev, tail = None, head
        while tail.next:
            prev, tail = tail, tail.next
        tail.next = head
        prev.next = None
        head = tail
    return head`,
      steps: [
        {
          title: "k = 2 rotations to perform",
          body:
            "One right rotation moves the tail to the front. Doing it k times is the most literal solution: no counting, no modulo, just repeat.\n\nWith head = [1, 2, 3, 4, 5] and k = 2 we expect [4, 5, 1, 2, 3].",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "list", label: "head", nodes: [1, 2, 3, 4, 5], pointers: [{ name: "head", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "rotations done", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Walk to the tail: 4 hops",
          body:
            "A rotation needs the last node and the one before it. Walk until `tail.next` is None, dragging `prev` behind.\n\nFrom the head to node 5 takes n − 1 = 4 hops.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "hops to the tail = n − 1", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "active" },
              pointers: [
                { name: "prev", index: 3 },
                { name: "tail", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Rewire: 5 → 1 and 4 → None",
          body:
            "`tail.next = head` links the old tail in front; `prev.next = None` cuts the list after 4. The nodes are the same - only two arrows changed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "after 1 rotation",
              nodes: [5, 1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "tail.next", value: "→ 1" },
                { name: "prev.next", value: "→ None" },
              ],
            },
          ],
        },
        {
          title: "head = 5 → rotation 1 done",
          body:
            "The tail becomes the new head. `[1, 2, 3, 4, 5]` is now `[5, 1, 2, 3, 4]` - exactly one place to the right.\n\nOne rotation left.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "list", label: "head", nodes: [5, 1, 2, 3, 4], pointers: [{ name: "head", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "rotations done", value: "1" },
                { name: "k left", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Second walk: tail 4, prev 3",
          body: "The same walk on the new list: 4 is now the tail and 3 is right before it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [5, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "active" },
              pointers: [
                { name: "prev", index: 3 },
                { name: "tail", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "head = 4 → [4, 5, 1, 2, 3]",
          body:
            "The old tail 4 becomes the head and 3 points to None. k = 2 rotations are complete.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 5, 1, 2, 3],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "vars", items: [{ name: "rotations done", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return head = 4",
          body:
            "Each rotation walks the whole list, so O(k · n) - for k up to 2·10⁹ this is hopeless. The next approaches compute the final cut position directly.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "[4, 5, 1, 2, 3]", sub: "O(k · n) time · O(1) space" }],
        },
      ],
    },
    {
      id: "node-list-slice",
      name: "Node list + slice",
      tagline: "Collect the nodes in an array, rotate the array by slicing, then relink in the new order.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if not head or not head.next: return head",
        "nodes = []",
        "cur = head",
        "while cur:",
        "    nodes.append(cur); cur = cur.next",
        "n = len(nodes)",
        "k %= n",
        "if k == 0: return head",
        "rotated = nodes[-k:] + nodes[:-k]",
        "for a, b in zip(rotated, rotated[1:]):",
        "    a.next = b",
        "rotated[-1].next = None",
        "return rotated[0]",
      ],
      code: `def rotate_right(head, k):
    if not head or not head.next:
        return head
    nodes = []
    cur = head
    while cur:
        nodes.append(cur)
        cur = cur.next
    n = len(nodes)
    k %= n
    if k == 0:
        return head
    rotated = nodes[-k:] + nodes[:-k]
    for a, b in zip(rotated, rotated[1:]):
        a.next = b
    rotated[-1].next = None
    return rotated[0]`,
      steps: [
        {
          title: "Collect the nodes while walking",
          body:
            "Keep a Python list of node references in list order. Once we have it, rotating is just slicing - no pointer chasing during the reorder.\n\n`cur` starts at the head.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "array", label: "nodes", values: [], caption: "empty so far" },
          ],
        },
        {
          title: "n = 5 nodes collected",
          body:
            "After the walk `nodes = [1, 2, 3, 4, 5]` and `n = len(nodes) = 5`. Positions are now plain indexes.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "k % n = 2 % 5 = 2",
          body:
            "Rotating n times returns the original list, so only the remainder matters: `k %= n`. Here 2 % 5 = 2 - and k = 7 would give the same 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "k = k % n", left: "2", op: "%", right: "5", result: "2" },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "Split: last 2 + first 3",
          body:
            "The cut index is `n − k = 5 − 2 = 3`. `nodes[-k:]` is [4, 5] and `nodes[:-k]` is [1, 2, 3], so rotated = [4, 5] + [1, 2, 3].",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "cut = n − k", left: "5", op: "−", right: "2", result: "3" },
            {
              kind: "array",
              label: "rotated",
              values: [4, 5, 1, 2, 3],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              caption: "last k nodes first, then the rest",
            },
          ],
        },
        {
          title: "Relink consecutive pairs",
          body:
            "The loop sets `a.next = b` for every neighbouring pair: 4 → 5 → 1 → 2 → 3. The old links are overwritten, so the list now follows the rotated order.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "rotated",
              nodes: [4, 5, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            { kind: "vars", items: [{ name: "pairs relinked", value: "4" }] },
          ],
        },
        {
          title: "Cut the old tail: 3.next = None",
          body:
            "Without this line 3 would still point back to 4 and the list would be a cycle. The new tail must point to None.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "rotated",
              nodes: [4, 5, 1, 2, 3],
              states: { 4: "active" },
              pointers: [{ name: "new tail", index: 4 }],
            },
            { kind: "vars", items: [{ name: "rotated[-1].next", value: "None" }] },
          ],
        },
        {
          title: "Return rotated[0] = 4",
          body:
            "The head of the new order is 4. Every node was visited a constant number of times: O(n) time - but the node list costs O(n) extra space.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "[4, 5, 1, 2, 3]", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "close-ring-and-cut",
      name: "Close the ring, then cut",
      tagline: "Make the list circular, walk to the new tail, cut. One pass to count, one to cut.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if not head or not head.next: return head",
        "n, tail = 1, head",
        "while tail.next:",
        "    tail = tail.next; n += 1",
        "tail.next = head                 # close the ring",
        "steps = n - k % n",
        "new_tail = tail",
        "for _ in range(steps):",
        "    new_tail = new_tail.next",
        "new_head = new_tail.next",
        "new_tail.next = None             # cut the ring",
        "return new_head",
      ],
      code: `def rotate_right(head, k):
    if not head or not head.next:
        return head
    n, tail = 1, head
    while tail.next:
        tail = tail.next
        n += 1
    tail.next = head
    steps = n - k % n
    new_tail = tail
    for _ in range(steps):
        new_tail = new_tail.next
    new_head = new_tail.next
    new_tail.next = None
    return new_head`,
      steps: [
        {
          title: "Count while walking: n = 1, tail = 1",
          body:
            "The ring trick needs the length and the tail. Start with `n = 1` and `tail` on the head; every successful hop adds one node.\n\nIf the list is empty or has one node, rotating changes nothing - the guard returns early.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "tail", index: 0 }],
            },
            { kind: "vars", items: [{ name: "n", value: "1" }] },
          ],
        },
        {
          title: "4 hops → n = 1 + 4 = 5",
          body:
            "`tail.next` is not None four times, so the loop runs four times: `tail` lands on 5 and `n` grows to 1 + 4 = 5.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "n = 1 + hops", left: "1", op: "+", right: "4", result: "5" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "tail", index: 4 }],
            },
          ],
        },
        {
          title: "Close the ring: 5.next = 1",
          body:
            "Pointing the tail at the head turns the list into a cycle. Rotating right by k is now just choosing a different place to cut the ring.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "ring",
              nodes: [1, 2, 3, 4, 5],
              states: { 4: "active" },
              cycleTo: 0,
            },
            { kind: "vars", items: [{ name: "tail.next", value: "→ head" }] },
          ],
        },
        {
          title: "steps = 5 − 2 % 5 = 3",
          body:
            "First reduce k: `k % n = 2 % 5 = 2` (for k = 4 and n = 3 it would be 1). Then the new tail sits `n − k` steps after the old tail: 5 − 2 = 3.\n\nWalking 3 from the tail is the same as walking n − k from the head.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "k % n", left: "2", op: "%", right: "5", result: "2" },
            { kind: "calc", label: "steps = n − (k % n)", left: "5", op: "−", right: "2", result: "3" },
          ],
        },
        {
          title: "Walk 3 steps: 5 → 1 → 2 → 3",
          body:
            "Starting at the old tail, `new_tail` moves 3 times around the ring and stops on 3. The cut will happen right after it.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "ring",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted", 4: "visited" },
              pointers: [{ name: "new_tail", index: 2 }],
              cycleTo: 0,
            },
            { kind: "vars", items: [{ name: "steps left", value: "0" }] },
          ],
        },
        {
          title: "new_head = new_tail.next = 4",
          body: "The node after the cut position becomes the head: `3.next` is 4.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "ring",
              nodes: [1, 2, 3, 4, 5],
              states: { 2: "active", 3: "found" },
              pointers: [
                { name: "new_tail", index: 2 },
                { name: "new_head", index: 3, tone: "mint" },
              ],
              cycleTo: 0,
            },
          ],
        },
        {
          title: "Cut: 3.next = None",
          body: "Breaking the ring after 3 finishes the rotation: the chain now starts at 4 and ends at 3.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [4, 5, 1, 2, 3],
              states: { 0: "found" },
              pointers: [{ name: "new_head", index: 0 }],
            },
          ],
        },
        {
          title: "Return 4 → [4, 5, 1, 2, 3]",
          body:
            "One walk to count, one walk to the cut: O(n) time and O(1) extra space - the ring is the whole trick.\n\nk = 0 or k a multiple of n gives steps = n, the walk ends back on the tail and the list is unchanged.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "[4, 5, 1, 2, 3]", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
