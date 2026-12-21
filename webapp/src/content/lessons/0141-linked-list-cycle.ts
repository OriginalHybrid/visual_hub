import type { Lesson } from "../../lib/types";

export const linkedListCycle: Lesson = {
  question: 141,
  statement:
    "Given `head`, the head of a linked list, return `true` if the list contains a cycle. A cycle exists when following `next` pointers from some node leads back to a node already visited. `pos` (used only to describe the input) is the index the tail connects to, or `-1` when there is no cycle.",
  example: {
    input: "head = [3, 2, 0, -4], pos = 1",
    output: "true",
    explanation: "The tail node (-4) points back to node 1 (value 2), so the list never ends - the return arrow in the diagram.",
  },
  tags: ["Linked List", "Two Pointers", "Hash Table"],
  approaches: [
    {
      id: "visited-set",
      name: "Visited set",
      tagline: "Walk once and remember every node; a repeat means a cycle.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = set()",
        "node = head",
        "while node:",
        "    if node in seen: return True",
        "    seen.add(node)",
        "    node = node.next",
        "return False",
      ],
      code: `def has_cycle(head):
    seen = set()
    node = head
    while node:
        if node in seen:
            return True
        seen.add(node)
        node = node.next
    return False`,
      steps: [
        {
          title: "Walk once, remember every node",
          body:
            "There is a cycle exactly when some node is reached twice. So keep a set of the nodes already visited and walk from `head` - the set stores node objects, and each row below names one by its index.\n\nThe example list is `3 → 2 → 0 → -4`, and because `pos = 1` the tail points back to node 1 - the return arrow in the diagram. With a cycle the pointer never becomes `None`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no nodes visited yet" },
            { kind: "vars", items: [{ name: "pos", value: "1" }] },
          ],
        },
        {
          title: "Node 0 (value 3): not seen → add",
          body:
            "Look up node 0 in `seen`: the set is empty, so the answer is *no*. Add the node and move to the next one.\n\nEach step is one lookup plus one insert - nothing else happens.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "visited" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "3", value: "node 0", state: "new" }] },
            { kind: "vars", items: [{ name: "lookup", value: "3 in seen? no", state: "muted" }] },
          ],
        },
        {
          title: "Node 1 (value 2): not seen → add",
          body:
            "`2` is not in the set either - add it and advance to node 2.\n\nThe set now holds two nodes, both behind us.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "node", index: 2 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "3", value: "node 0" },
                { key: "2", value: "node 1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup", value: "2 in seen? no", state: "muted" }] },
          ],
        },
        {
          title: "Node 2 (value 0): not seen → add",
          body:
            "Same story: `0` is new, so insert it and step forward. The walk is still on the straight part of the list.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "node", index: 3 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "3", value: "node 0" },
                { key: "2", value: "node 1" },
                { key: "0", value: "node 2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup", value: "0 in seen? no", state: "muted" }] },
          ],
        },
        {
          title: "Node 3 (value -4): add, then follow the tail arrow",
          body:
            "`-4` is new as well, so it is inserted and the pointer moves on. But `node.next` is not `None`: because `pos = 1`, the tail's next pointer is node 1 again.\n\nThat is the moment the walk re-enters ground it has already covered.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "node", index: 1, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "3", value: "node 0" },
                { key: "2", value: "node 1" },
                { key: "0", value: "node 2" },
                { key: "-4", value: "node 3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "node.next", value: "node 1 (via pos = 1)", state: "active" }] },
          ],
        },
        {
          title: "Node 1 again (value 2): found → return True",
          body:
            "Now the lookup hits: node 1 is already in `seen`, which by definition means the list loops. Return `True`.\n\nWithout a cycle the walk would have ended at `None` and returned `False` - the set is only as large as the list.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "visited", 1: "found", 2: "visited", 3: "visited" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "3", value: "node 0" },
                { key: "2", value: "node 1", state: "found" },
                { key: "0", value: "node 2" },
                { key: "-4", value: "node 3" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "node 1 was reached twice" },
          ],
        },
      ],
    },
    {
      id: "floyd",
      name: "Floyd: slow & fast",
      tagline: "Two runners at different speeds must collide inside a cycle - no memory needed.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "slow = fast = head",
        "while fast and fast.next:",
        "    slow, fast = slow.next, fast.next.next",
        "    if fast is slow: return True",
        "return False",
      ],
      code: `def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if fast is slow:
            return True
    return False`,
      steps: [
        {
          title: "Two runners on the same list",
          body:
            "`slow` moves one node per round, `fast` moves two. If the list ends, `fast` falls off it and there is no cycle. If there is a cycle, both runners are trapped in it - and `fast` gains one node per round on `slow`, so it must eventually land on it.\n\nNo set is needed: two pointers are enough.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              pointers: [
                { name: "slow", index: 0 },
                { name: "fast", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "pos", value: "1" }] },
          ],
        },
        {
          title: "Can fast take two steps?",
          body:
            "The `while` condition is checked first: `fast` is node 0 and `fast.next` is node 1 - both exist, so `fast.next.next` is safe to take.\n\nThis check is what protects the walk from running off the end.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "active" },
              pointers: [
                { name: "slow", index: 0 },
                { name: "fast", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "fast", value: "node 0" },
                { name: "fast.next", value: "node 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Round 1: slow → 1, fast → 2",
          body:
            "Advance: `slow` takes one step to node 1, `fast` takes two steps to node 2. Only now compare - `fast is slow`? Node 2 vs node 1: no.\n\nSo the loop repeats.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 1: "visited", 2: "compare" },
              pointers: [
                { name: "slow", index: 1 },
                { name: "fast", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "slow", value: "node 1" },
                { name: "fast", value: "node 2" },
                { name: "fast is slow?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Check again: fast = 2, next is 3",
          body:
            "`fast` sits on node 2 and `fast.next` is node 3, so another double step is possible.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 2: "active" },
              pointers: [
                { name: "slow", index: 1 },
                { name: "fast", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "fast.next", value: "node 3", state: "found" },
                { name: "fast.next.next", value: "exists", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Round 2: slow → 2, fast wraps to 1",
          body:
            "`slow` moves to node 2. `fast` goes 2 → 3 → **1**: after node 3 the tail's `next` is node 1, exactly the `pos = 1` connection, so `fast` re-enters the cycle it started in.\n\nCompare: node 2 vs node 1 - still different.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 1: "compare", 2: "visited" },
              pointers: [
                { name: "slow", index: 2 },
                { name: "fast", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "slow", value: "node 2" },
                { name: "fast", value: "node 1 (wrapped)" },
                { name: "fast is slow?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Round 3: both land on node 3 → meet",
          body:
            "`fast` can still move (1 → 2 → 3), and `slow` moves 2 → 3. Compare: both pointers are on node 3 - the very same node object.\n\nThat is the meeting: inside a cycle the gap shrinks by one every round, so it cannot stay positive forever. Return `True`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 3: "found" },
              pointers: [
                { name: "slow", index: 3 },
                { name: "fast", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "slow", value: "node 3" },
                { name: "fast", value: "node 3" },
                { name: "fast is slow?", value: "yes", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "the runners met inside the cycle" },
          ],
        },
      ],
    },
  ],
};
