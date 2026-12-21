import type { Lesson } from "../../lib/types";

export const linkedListCycleII: Lesson = {
  question: 142,
  statement:
    "Given the `head` of a linked list, return the node where a cycle begins - the first node you would visit twice. If there is no cycle, return `None`. The input `pos` tells you where the tail connects (or -1), but your algorithm must not rely on it.",
  example: {
    input: "head = [3,2,0,-4], pos = 1",
    output: "tail connects to node index 1",
    explanation: "The last node -4 points back to the node with value 2, so following next gives 3 → 2 → 0 → -4 → 2 → ... forever.",
  },
  tags: ["Linked List", "Two Pointers", "Hash Table"],
  approaches: [
    {
      id: "visited-set",
      name: "Visited set",
      tagline: "Walk once and remember every node. The first node seen twice is the cycle entry.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = set()",
        "node = head",
        "while node is not None:",
        "    if node in seen:",
        "        return node          # first repeat = cycle entry",
        "    seen.add(node)",
        "    node = node.next",
        "return None",
      ],
      code: `def detect_cycle(head):
    seen = set()
    node = head
    while node:
        if node in seen:
            return node
        seen.add(node)
        node = node.next
    return None`,
      steps: [
        {
          title: "Start at the head, set empty",
          body:
            "The most literal idea: follow `next` and write down every node you step on. A node met a second time can only be the first node of the cycle - everything before it is a one-way path with no way back.\n\n`node = head` (value 3) and `seen` is empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no nodes visited yet" },
          ],
        },
        {
          title: "3 not in seen → miss",
          body:
            "Check the current node against the set: `3 in seen` is false. This is only the lookup - nothing has been decided or stored yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "3 not found" },
            { kind: "vars", items: [{ name: "lookup", value: "3 → miss", state: "muted" }] },
          ],
        },
        {
          title: "Store 3, advance to 2",
          body:
            "The lookup missed, so remember the node and follow its link: `seen = {3}` and `node` moves to 2 at index 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "3", value: "index 0", state: "new" }] },
          ],
        },
        {
          title: "2, 0, -4 - all new too",
          body:
            "The same miss happens for the next three nodes, so all of them are stored: `seen = {3, 2, 0, -4}`. After -4, `node = -4.next` brings us back to 2 at index 1 - the return arrow shows that edge.\n\nFour nodes stored, and every lookup so far has missed. The next one will not.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "visited", 1: "active", 2: "visited", 3: "visited" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "3", value: "index 0" },
                { key: "2", value: "index 1" },
                { key: "0", value: "index 2" },
                { key: "-4", value: "index 3" },
              ],
            },
          ],
        },
        {
          title: "2 is already in seen → hit",
          body:
            "Now the lookup succeeds: `2 in seen` is true, because index 1 was visited earlier. A repeat proves a cycle, and the repeated node is exactly where it begins.\n\nWe reached it through `-4.next` - the arrow from the tail.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "visited", 1: "found", 2: "visited", 3: "visited" },
              pointers: [{ name: "node", index: 1, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "3", value: "index 0" },
                { key: "2", value: "seen again!", state: "found" },
                { key: "0", value: "index 2" },
                { key: "-4", value: "index 3" },
              ],
            },
          ],
        },
        {
          title: "Return node 2",
          body:
            "Return the repeated node: value 2 at index 1. We never used `pos` - the list itself revealed the entry.\n\nOne set entry per node: O(n) time and O(n) space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "visited", 1: "found", 2: "visited", 3: "visited" },
            },
            { kind: "answer", label: "return", value: "node 2 (index 1)", sub: "the first node visited twice" },
          ],
        },
      ],
    },
    {
      id: "floyd-length",
      name: "Floyd + ring length",
      tagline: "Meet inside the ring, measure it, then start one pointer a full ring ahead.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "slow = fast = head",
        "while fast and fast.next:",
        "    slow = slow.next",
        "    fast = fast.next.next",
        "    if slow is fast:",
        "        length = ring length from the meeting node",
        "        first = head",
        "        second = head advanced by length steps",
        "        while first is not second:",
        "            first, second = first.next, second.next",
        "        return first",
        "return None",
      ],
      code: `def detect_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            length = 1
            probe = slow.next
            while probe is not slow:
                probe = probe.next
                length += 1
            first = head
            second = head
            for _ in range(length):
                second = second.next
            while first is not second:
                first = first.next
                second = second.next
            return first
    return None`,
      steps: [
        {
          title: "Race: slow 1 hop, fast 2",
          body:
            "Floyd's idea: let `slow` move one node and `fast` move two. Inside a cycle `fast` keeps gaining on `slow`, so if a cycle exists they must land on the same node.\n\nBoth start at the head (3, index 0).",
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
          ],
        },
        {
          title: "Round 1: slow → 2, fast → 0",
          body:
            "`slow` takes one hop: 3 → 2 (index 1). `fast` takes two: 3 → 2 → 0 (index 2).\n\nDifferent nodes, so keep going.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "slow", index: 1 },
                { name: "fast", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 2: slow → 0, fast → 2",
          body:
            "`slow`: 2 → 0 (index 2). `fast`: 0 → -4 → 2 (index 1).\n\nStill different - `fast` has already run more than a full lap and keeps coming around.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 2: "active", 1: "compare" },
              pointers: [
                { name: "slow", index: 2 },
                { name: "fast", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 3: both land on -4 → meet",
          body:
            "`slow`: 0 → -4 (index 3). `fast`: 2 → 0 → -4 (index 3). Same node - the race stops with a meeting point inside the ring.\n\nCount the hops: `slow` did 3, `fast` did 6. Fast always covers exactly twice slow's distance.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 3: "found" },
              pointers: [
                { name: "slow", index: 3, tone: "mint" },
                { name: "fast", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "hops",
              left: "6",
              op: "=",
              right: "2 × 3",
              result: "6",
              verdict: "match",
              verdictText: "fast covered twice slow's distance",
            },
          ],
        },
        {
          title: "Measure the ring: length = 3",
          body:
            "Walk once around from the meeting node until you come back to it: -4 → 2 → 0 → -4. Three nodes, so `length = 3`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "probe", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "3", state: "found" },
                { name: "ring", value: "-4 → 2 → 0 → -4" },
              ],
            },
          ],
        },
        {
          title: "Start second a ring ahead",
          body:
            "Put `first` at the head and advance `second` exactly `length = 3` steps: 3 → 2 → 0 → -4, landing on index 3.\n\nNow `second` is one full ring ahead of `first` along the path - their gap is 3, a multiple of the ring length.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "first", index: 0 },
                { name: "second", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "3 (index 0)" },
                { name: "second", value: "-4 (index 3)" },
                { name: "gap", value: "3 = ring length" },
              ],
            },
          ],
        },
        {
          title: "Walk together: meet at 2",
          body:
            "Move both one step at a time: `first` 3 → 2 and `second` -4 → 2. Equal, so stop.\n\nWhy the entry? The gap is exactly one ring, so it never changes modulo the ring. When `first` arrives at the entry after `a = 1` hop, `second` has done `a + length = 4` hops - the entry plus a full lap - which is the entry again.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "visited", 1: "found", 3: "visited" },
              pointers: [
                { name: "first", index: 1, tone: "mint" },
                { name: "second", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "2 (index 1)", state: "found" },
                { name: "second", value: "2 (index 1)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return node 2",
          body:
            "Return `first`: value 2 at index 1. The race plus one lap of counting is O(n), and only a handful of pointers are stored - O(1) space.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "node 2 (index 1)", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "floyd-reset",
      name: "Floyd + reset",
      tagline: "After the meeting, restart one pointer at the head - the entry is exactly where they meet again.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "slow = fast = head",
        "while fast and fast.next:",
        "    slow = slow.next",
        "    fast = fast.next.next",
        "    if slow is fast:",
        "        fast = head",
        "        while slow is not fast:",
        "            slow = slow.next",
        "            fast = fast.next",
        "        return slow",
        "return None",
      ],
      code: `def detect_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            fast = head
            while slow is not fast:
                slow = slow.next
                fast = fast.next
            return slow
    return None`,
      steps: [
        {
          title: "Race: slow 1 hop, fast 2",
          body:
            "Same race as before: `fast` covers two nodes while `slow` covers one. If they meet, there is a cycle - and the meeting point has a hidden relationship to the entry.\n\nBoth pointers start on 3 (index 0).",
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
          ],
        },
        {
          title: "Round 1: slow → 2, fast → 0",
          body: "`slow`: 3 → 2 (index 1). `fast`: 3 → 2 → 0 (index 2). Different, continue.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "slow", index: 1 },
                { name: "fast", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 2: slow → 0, fast → 2",
          body: "`slow`: 2 → 0 (index 2). `fast`: 0 → -4 → 2 (index 1). Different, continue.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 2: "active", 1: "compare" },
              pointers: [
                { name: "slow", index: 2 },
                { name: "fast", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 3: both land on -4 → meet",
          body:
            "`slow`: 0 → -4 (index 3). `fast`: 2 → 0 → -4 (index 3). They meet - a cycle is proven.\n\n`slow` walked 3 hops, `fast` 6: fast = two hops for every one of slow.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 3: "found" },
              pointers: [
                { name: "slow", index: 3, tone: "mint" },
                { name: "fast", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "hops",
              left: "6",
              op: "=",
              right: "2 × 3",
              result: "6",
              verdict: "match",
              verdictText: "fast covered twice slow's distance",
            },
          ],
        },
        {
          title: "Name the distances: a, b, c",
          body:
            "Read them off the picture: `a` = head → entry = 1 (3 → 2). `b` = entry → meeting = 2 (2 → 0 → -4). `c` = meeting → entry = 1 (-4 → 2). The ring is `b + c = 3`.\n\n`slow` walked `a + b`. `fast` walked twice that - but also `a + b` plus one extra lap `c + b`. Both counts of fast's walk must be equal, and comparing them cancels `a + b + b` on each side.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 1: "found", 3: "active" },
              pointers: [
                { name: "slow", index: 3 },
                { name: "fast", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "2" },
                { name: "c", value: "1" },
              ],
            },
            { kind: "calc", label: "slow", left: "a + b", op: "=", right: "1 + 2", result: "3" },
            { kind: "calc", label: "fast", left: "2(a + b)", op: "=", right: "2 × 3", result: "6" },
            {
              kind: "calc",
              label: "fast, one lap more",
              left: "a + b + c + b",
              op: "=",
              right: "1 + 2 + 1 + 2",
              result: "6",
            },
            {
              kind: "calc",
              label: "so",
              left: "a",
              op: "=",
              right: "c",
              result: "1",
              verdict: "match",
              verdictText: "head and meeting point are equally far from the entry",
            },
          ],
        },
        {
          title: "Reset fast to the head",
          body:
            "Because `a = c`, walking `a` hops from the head and `c` hops from the meeting point arrive at the same node - the entry. Send `fast` back to the head (index 0); `slow` stays on -4 (index 3).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "active", 3: "active" },
              pointers: [
                { name: "fast", index: 0 },
                { name: "slow", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "c", value: "1" },
                { name: "to walk", value: "a = c = 1" },
              ],
            },
          ],
        },
        {
          title: "One hop each: both land on 2",
          body:
            "`fast`: 3 → 2 (1 hop = a). `slow`: -4 → 2 (1 hop = c). Equal - and that node is the entry.\n\nThe while condition `slow is not fast` is now false, so the loop stops.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 0: "visited", 1: "found", 3: "visited" },
              pointers: [
                { name: "fast", index: 1, tone: "mint" },
                { name: "slow", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "hops",
              left: "a",
              op: "=",
              right: "c",
              result: "1 each",
              verdict: "match",
              verdictText: "same node reached from both sides",
            },
          ],
        },
        {
          title: "Return node 2",
          body:
            "Return `slow`: value 2 at index 1. One race plus one short walk: O(n) time and O(1) space - no set needed.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 2, 0, -4],
              cycleTo: 1,
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "node 2 (index 1)", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
