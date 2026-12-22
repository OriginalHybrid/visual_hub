import type { Lesson } from "../../lib/types";

export const splitLinkedListInParts: Lesson = {
  question: 725,
  statement:
    "Given the `head` of a singly linked list and an integer `k`, split the list into `k` consecutive parts. No two parts may differ in size by more than one, and the earlier parts always get the extra nodes. Empty parts are allowed and returned as `null`.",
  example: {
    input: "head = [1,2,3], k = 5",
    output: "[[1],[2],[3],[],[]]",
    explanation: "3 nodes over 5 parts: the first 3 parts get one node each, the last 2 are empty.",
  },
  tags: ["Linked List", "Math", "Two Pointers"],
  approaches: [
    {
      id: "array-of-nodes",
      name: "Array of nodes",
      tagline: "Copy every node into an array, compute the part sizes, then slice the array k times.",
      time: "O(n + k)",
      space: "O(n)",
      pseudocode: [
        "nodes = every node of the list, in order",
        "width, extra = divmod(len(nodes), k)",
        "result = []",
        "start = 0",
        "for i in range(k):",
        "    size = width + (1 if i < extra else 0)",
        "    part = nodes[start:start + size]",
        "    if part: part[-1].next = None",
        "    result.append(part[0] if part else None)",
        "    start += size",
        "return result",
      ],
      code: `def split_list_to_parts(head, k):
    nodes = []
    cur = head
    while cur:
        nodes.append(cur)
        cur = cur.next
    width, extra = divmod(len(nodes), k)
    result = []
    start = 0
    for i in range(k):
        size = width + (1 if i < extra else 0)
        part = nodes[start:start + size]
        if part:
            part[-1].next = None
        result.append(part[0] if part else None)
        start += size
    return result`,
      steps: [
        {
          title: "Walk the list into an array",
          body:
            "A linked list cannot be indexed, so first copy every node into a plain array. `cur` visits each node once and appends it.\n\nWith `head = [1,2,3]` the array ends up holding 3 nodes - from here on, slicing is trivial.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              caption: "every node, in list order",
            },
            { kind: "vars", items: [{ name: "collected", value: "3" }] },
          ],
        },
        {
          title: "Split 3 nodes over 5 parts",
          body:
            "`divmod(3, 5)` gives `width = 0` and `extra = 3`: each part gets at least 0 nodes, and the first 3 parts get one more.\n\nThis works because `n = width * k + extra` with `0 <= extra < k`. So part sizes are only ever `width` or `width + 1` - they differ by at most one, and the extras go to the earliest parts.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3],
              caption: "3 nodes to hand out",
            },
            { kind: "calc", label: "divmod(n, k)", left: "3", op: "÷", right: "5", result: "0 remainder 3" },
            {
              kind: "vars",
              items: [
                { name: "width", value: "0" },
                { name: "extra", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 0: size = 0 + 1 = 1",
          body:
            "For part 0, the check is `i < extra` → `0 < 3` → True, so this part receives an extra node: `size = width + 1 = 1`.\n\nCompute the size first - the slice happens in the next step.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "calc", label: "size", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "i < extra", value: "True" },
              ],
            },
          ],
        },
        {
          title: "i = 0: take [1]",
          body:
            "`nodes[0:1]` is `[1]`. Before keeping it, cut the chain: `1.next = None`, so this part is an independent list.\n\nThe first part is done and `start` moves to 1.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "found" },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "hash", label: "result", entries: [{ key: "part 0", value: "[1]", state: "new" }] },
            { kind: "vars", items: [{ name: "start", value: "1" }] },
          ],
        },
        {
          title: "i = 1: size = 0 + 1 = 1",
          body:
            "`1 < 3` is still True, so part 1 also gets one node. Same formula, next index.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "start", index: 1 }],
            },
            { kind: "calc", label: "size", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "i < extra", value: "True" },
              ],
            },
          ],
        },
        {
          title: "i = 1: take [2]",
          body:
            "`nodes[1:2]` is `[2]`, and `2.next = None`. The result now holds two parts and `start` is 2.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "start", index: 1 }],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "part 0", value: "[1]" },
                { key: "part 1", value: "[2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: size = 0 + 1 = 1",
          body:
            "`2 < 3` is True - the last extra node goes to part 2. After this one the extras are used up.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "start", index: 2 }],
            },
            { kind: "calc", label: "size", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "i < extra", value: "True" },
              ],
            },
          ],
        },
        {
          title: "i = 2: take [3]",
          body:
            "`nodes[2:3]` is `[3]`, and `3.next = None` makes it the last real part. `start` becomes 3 - past the end of the array.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "start", index: 2 }],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "part 0", value: "[1]" },
                { key: "part 1", value: "[2]" },
                { key: "part 2", value: "[3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: no extras left",
          body:
            "`3 < 3` is False, so `size = 0 + 0 = 0`. The slice `nodes[3:3]` is empty.\n\n`part[0]` would crash on an empty list - that is exactly why the code appends `None` instead.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "all 3 nodes have been handed out",
            },
            { kind: "calc", label: "size", left: "0", op: "+", right: "0", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "i < extra", value: "False" },
              ],
            },
          ],
        },
        {
          title: "i = 3 and 4: both empty",
          body:
            "`i = 3` fails `i < extra`, so `size = 0` and only `None` is appended; `i = 4` does exactly the same.\n\nCheck the totals: 1 + 1 + 1 + 0 + 0 = 3 nodes - exactly the list length, and the largest part is only one bigger than the smallest.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "part 0", value: "[1]", state: "found" },
                { key: "part 1", value: "[2]", state: "found" },
                { key: "part 2", value: "[3]", state: "found" },
                { key: "part 3", value: "None", state: "muted" },
                { key: "part 4", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the k parts",
          body: "The parts keep the original order and there are exactly `k = 5` of them.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "[[1],[2],[3],[],[]]", sub: "3 nodes split over 5 parts" },
          ],
        },
      ],
    },
    {
      id: "size-split-in-place",
      name: "Size split in place",
      tagline: "Count once, compute width and extra with divmod, then cut the original chain part by part.",
      time: "O(n + k)",
      space: "O(1)",
      pseudocode: [
        "n = number of nodes",
        "width, extra = divmod(n, k)",
        "result = []",
        "cur = head",
        "for i in range(k):",
        "    part_head = cur",
        "    size = width + (1 if i < extra else 0)",
        "    walk size - 1 steps from cur to the tail",
        "    if tail: tail.next = None; cur = tail.next",
        "    result.append(part_head)",
        "return result",
      ],
      code: `def split_list_to_parts(head, k):
    n = 0
    cur = head
    while cur:
        n += 1
        cur = cur.next
    width, extra = divmod(n, k)
    result = []
    cur = head
    for i in range(k):
        part_head = cur
        size = width + (1 if i < extra else 0)
        for _ in range(size - 1):
            cur = cur.next
        if cur:
            nxt = cur.next
            cur.next = None
            cur = nxt
        result.append(part_head)
    return result`,
      steps: [
        {
          title: "Count the nodes first",
          body:
            "The in-place version needs the length before it can decide sizes. Walk the chain once with `cur` and count.\n\n`n = 3` for `[1,2,3]` - no array is kept this time.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "divmod(3, 5) = (0, 3)",
          body:
            "`width = 0` base nodes per part and `extra = 3` parts that receive one more. Same arithmetic as the array version - but the nodes themselves are never copied.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "divmod(n, k)", left: "3", op: "÷", right: "5", result: "0 remainder 3" },
            {
              kind: "vars",
              items: [
                { name: "width", value: "0" },
                { name: "extra", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 0: size = 0 + 1 = 1",
          body:
            "`0 < 3` → this part gets the extra node, so `size = 1`. Walking `size - 1 = 0` steps leaves `cur` sitting on the part's tail already.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "part_head", index: 0 }],
            },
            { kind: "calc", label: "size", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "steps to walk", value: "0" }] },
          ],
        },
        {
          title: "i = 0: cut after node 1",
          body:
            "The tail is node 1. Save `nxt = 2`, set `1.next = None`, and move `cur` to 2.\n\nFirst part done: `[1]`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "found" },
              pointers: [{ name: "tail", index: 0 }],
            },
            { kind: "hash", label: "result", entries: [{ key: "part 0", value: "[1]", state: "new" }] },
            { kind: "vars", items: [{ name: "cur", value: "2" }] },
          ],
        },
        {
          title: "i = 1: size = 0 + 1 = 1",
          body: "`1 < 3` is True again, so part 1 also takes one node. `cur` currently points at node 2.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "part_head", index: 1 }],
            },
            { kind: "calc", label: "size", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "steps to walk", value: "0" }] },
          ],
        },
        {
          title: "i = 1: cut after node 2",
          body:
            "Tail is node 2: `2.next = None`, `cur` moves to 3. The second part is `[2]`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "tail", index: 1 }],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "part 0", value: "[1]" },
                { key: "part 1", value: "[2]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "cur", value: "3" }] },
          ],
        },
        {
          title: "i = 2: size = 0 + 1 = 1",
          body: "`2 < 3` is True - the last extra goes to part 2. `cur` points at node 3.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "part_head", index: 2 }],
            },
            { kind: "calc", label: "size", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "steps to walk", value: "0" }] },
          ],
        },
        {
          title: "i = 2: cut after node 3",
          body:
            "Tail is node 3, and `3.next` is `None`, so `nxt = None`: after the cut `cur` becomes `None`. The third part is `[3]` and the whole chain has been used.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "tail", index: 2 }],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "part 0", value: "[1]" },
                { key: "part 1", value: "[2]" },
                { key: "part 2", value: "[3]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "cur", value: "None" }] },
          ],
        },
        {
          title: "i = 3: size 0, nothing left",
          body:
            "`3 < 3` is False, so `size = 0`. With `cur = None`, `part_head` is `None` and the walk loop does not run.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "size", left: "0", op: "+", right: "0", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "part_head", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 3: if cur is None, skip the cut",
          body:
            "`if cur:` is False - there is no tail to cut - so only `None` is appended. `i = 4` repeats the same story: five parts, three non-empty.\n\nTotal work: one full count pass plus at most one pass over the nodes while cutting - O(n + k).",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "part 0", value: "[1]", state: "found" },
                { key: "part 1", value: "[2]", state: "found" },
                { key: "part 2", value: "[3]", state: "found" },
                { key: "part 3", value: "None", state: "muted" },
                { key: "part 4", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the parts",
          body: "Same answer as before, but with O(1) extra space: only a few pointers were rewired.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "answer", label: "return", value: "[[1],[2],[3],[],[]]", sub: "O(n + k) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
