import type { Lesson } from "../../lib/types";

export const copyListWithRandomPointer: Lesson = {
  question: 138,
  statement:
    "A linked list of `n` nodes is given. Each node has a `val`, a `next` pointer and a `random` pointer that may point to any node in the list - or to `None`. Return a deep copy: brand-new nodes whose `next` and `random` pointers reproduce the same structure, with no copied pointer referencing an original node.",
  example: {
    input: "head = [[7,null],[13,0],[11,4],[10,2],[1,0]]",
    output: "[[7,null],[13,0],[11,4],[10,2],[1,0]]",
    explanation:
      "Each pair is [value, random target index]: 13 → node 0 (7), 11 → node 4 (1), 10 → node 2 (11), 1 → node 0 (7).",
  },
  tags: ["Linked List", "Hash Table", "Two Pointers"],
  approaches: [
    {
      id: "scan-for-random",
      name: "Copy, then scan for randoms",
      tagline: "Clone the chain, then for every random pointer walk both lists side by side until the target appears.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dummy = tail = Node(0)",
        "cur = head",
        "while cur:",
        "    tail.next = Node(cur.val)",
        "    tail, cur = tail.next, cur.next",
        "orig, copy = head, dummy.next",
        "while orig:",
        "    if orig.random:",
        "        p, q = head, dummy.next",
        "        while p is not orig.random:",
        "            p, q = p.next, q.next",
        "        copy.random = q",
        "    orig, copy = orig.next, copy.next",
        "return dummy.next",
      ],
      code: `def copy_random_list(head):
    dummy = tail = Node(0)
    cur = head
    while cur:
        tail.next = Node(cur.val)
        tail, cur = tail.next, cur.next
    orig, copy = head, dummy.next
    while orig:
        if orig.random:
            p, q = head, dummy.next
            while p is not orig.random:
                p, q = p.next, q.next
            copy.random = q
        orig, copy = orig.next, copy.next
    return dummy.next`,
      steps: [
        {
          title: "Clone the chain first",
          body:
            "The first loop copies only what is easy: each `val`, chained through `next` behind a dummy head. `tail` always points at the last copied node, so `tail.next = Node(cur.val)` appends exactly one twin and then both pointers move on.\n\nNothing points at the copies yet - every `random` on them is still `None`. The second loop fixes that.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "original",
              nodes: [7, 13, 11, 10, 1],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "list",
              label: "copy (random = None)",
              nodes: [7, 13, 11, 10, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "dummy", value: "Node(0)" },
                { name: "tail", value: "copy of 1" },
              ],
            },
          ],
        },
        {
          title: "Node 7 has no random",
          body:
            "`orig` starts at the head and `copy` at the copied head. For node 7, `orig.random` is `None`, so the `if` body is skipped: no walk, no assignment. Both pointers simply advance.\n\nLeetCode's input says `[7,null]` - the null is exactly this skip.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "original",
              nodes: [7, 13, 11, 10, 1],
              states: { 0: "active" },
              pointers: [{ name: "orig", index: 0 }],
            },
            {
              kind: "list",
              label: "copy",
              nodes: [7, 13, 11, 10, 1],
              pointers: [{ name: "copy", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "7.random", value: "None" },
                { name: "action", value: "skip" },
              ],
            },
          ],
        },
        {
          title: "Node 13: target is the head",
          body:
            "13's random points at node 0 (value 7). The plan: send `p` to the original head and `q` to the copied head, then advance them in lockstep until `p` is the target.\n\nHere `p` is already the target, so the `while` check fails immediately: **0 steps**, and `q` stays on 7′.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "original",
              nodes: [7, 13, 11, 10, 1],
              states: { 0: "found", 1: "active" },
              pointers: [
                { name: "p", index: 0 },
                { name: "orig", index: 1 },
              ],
            },
            {
              kind: "list",
              label: "copy",
              nodes: [7, 13, 11, 10, 1],
              pointers: [{ name: "q", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "node 0 (7)" },
                { name: "walk", value: "0 steps" },
              ],
            },
          ],
        },
        {
          title: "Attach 13's twin",
          body:
            "The walk left `q` on copy[0], so `copy.random = q` gives 13′ a random edge to 7′. Then `orig` and `copy` move to the next pair.\n\nEvery node repeats this: restart `p` at the head, count steps to the target, apply the same count to `q`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "copy",
              nodes: [7, 13, 11, 10, 1],
              states: { 0: "found", 1: "active" },
              pointers: [
                { name: "copy", index: 1 },
                { name: "random", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "13′.random", value: "7′", state: "found" }],
            },
          ],
        },
        {
          title: "Node 11: walk 4 steps",
          body:
            "11's random points at node 4 (value 1). Starting at the head, `p` walks 7 → 13 → 11 → 10 → 1 - four advances - while `q` mirrors each one on the copy: 7′ → 13′ → 11′ → 10′ → 1′.\n\nThe farther the target, the longer the walk. That is the quadratic worst case hiding in this simple approach.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "original",
              nodes: [7, 13, 11, 10, 1],
              states: { 2: "active", 4: "found" },
              pointers: [
                { name: "p", index: 4 },
                { name: "orig", index: 2 },
              ],
            },
            {
              kind: "list",
              label: "copy",
              nodes: [7, 13, 11, 10, 1],
              states: { 4: "compare" },
              pointers: [{ name: "q", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "walk", value: "4 steps" },
                { name: "p and q", value: "0→1→2→3→4" },
              ],
            },
          ],
        },
        {
          title: "Attach 11's twin",
          body:
            "`q` is now on 1′, the copy of 11's random target, so `copy.random = q` links 11′ → 1′.\n\nCompare with the next approach, which looks each target up in a dictionary instead of walking the list every time.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "copy",
              nodes: [7, 13, 11, 10, 1],
              states: { 2: "active", 4: "found" },
              pointers: [
                { name: "copy", index: 2 },
                { name: "random", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "11′.random", value: "1′", state: "found" },
                { name: "total walk", value: "0 + 4" },
              ],
            },
          ],
        },
        {
          title: "The remaining walks: 2 and 0",
          body:
            "The same procedure handles the last two nodes: 10's random is node 2 (two steps) and 1's random is node 0 (zero steps).\n\nSummed up: 0 + 4 + 2 + 0 = 6 advances for this five-node list. On a bad input - every random pointing at the tail - it is about n².",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "original",
              nodes: [7, 13, 11, 10, 1],
              pointers: [
                { name: "10.random", index: 2 },
                { name: "1.random", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "10 → node 2", value: "2 steps" },
                { name: "1 → node 0", value: "0 steps" },
                { name: "total walk", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Return the copied head",
          body:
            "Return `dummy.next`, the head of the fully independent copy: new nodes, same values, same next chain, same random edges.\n\nCorrect, but the nested walk costs O(n²) time. The next two approaches both reach O(n).",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "copy",
              nodes: [7, 13, 11, 10, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "head", index: 0 }],
            },
            {
              kind: "answer",
              label: "return",
              value: "7′ → 13′ → 11′ → 10′ → 1′",
              sub: "deep copy · O(n²) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "hash-map",
      name: "Hash map of old → new",
      tagline: "First map every original node to its twin, then wire next and random with O(1) lookups.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "copies = {None: None}",
        "cur = head",
        "while cur:",
        "    copies[cur] = Node(cur.val)",
        "    cur = cur.next",
        "cur = head",
        "while cur:",
        "    copies[cur].next = copies[cur.next]",
        "    copies[cur].random = copies[cur.random]",
        "    cur = cur.next",
        "return copies[head]",
      ],
      code: `def copy_random_list(head):
    copies = {None: None}
    cur = head
    while cur:
        copies[cur] = Node(cur.val)
        cur = cur.next
    cur = head
    while cur:
        copies[cur].next = copies[cur.next]
        copies[cur].random = copies[cur.random]
        cur = cur.next
    return copies[head]`,
      steps: [
        {
          title: "Map the first node: 7 → 7′",
          body:
            "New plan: before linking anything, build a dictionary from every **old node** to its **new twin**. `copies[cur] = Node(cur.val)` creates 7′ and stores it under key 7.\n\nThe seed entry `None → None` is there so that a `random` of `None` can be looked up later without a special case.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "original",
              nodes: [7, 13, 11, 10, 1],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "hash",
              label: "copies",
              entries: [
                { key: "None", value: "None", state: "muted" },
                { key: "7", value: "7′", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Every node gets a twin",
          body:
            "The loop visits all five nodes, so the map ends with a twin for each: 13 → 13′, 11 → 11′, 10 → 10′, 1 → 1′. No pointers have been touched yet.\n\nThat is the key discipline of this approach: finish the map first, link afterwards.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "original",
              nodes: [7, 13, 11, 10, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "cur", index: 4 }],
            },
            {
              kind: "hash",
              label: "copies",
              entries: [
                { key: "None", value: "None", state: "muted" },
                { key: "7", value: "7′" },
                { key: "13", value: "13′" },
                { key: "11", value: "11′" },
                { key: "10", value: "10′" },
                { key: "1", value: "1′" },
              ],
            },
          ],
        },
        {
          title: "Node 7: resolve next",
          body:
            "Second pass, `cur` back at the head. Before assigning, read what `next` must become: `copies[7.next] = copies[13] = 13′`. The map row for 13 lights up.\n\nComputing the target first keeps the linking honest - no guessing.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "original",
              nodes: [7, 13, 11, 10, 1],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "hash",
              label: "copies",
              entries: [
                { key: "None", value: "None", state: "muted" },
                { key: "7", value: "7′", state: "active" },
                { key: "13", value: "13′", state: "found" },
                { key: "11", value: "11′", state: "muted" },
                { key: "10", value: "10′", state: "muted" },
                { key: "1", value: "1′", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "copies[7.next]", value: "copies[13] = 13′" }],
            },
          ],
        },
        {
          title: "Node 7: resolve random, then link",
          body:
            "And for `random`: `copies[7.random] = copies[None] = None`. With both targets resolved, assign `7′.next = 13′` and `7′.random = None`.\n\nThe copy list now starts to exist as a list, not just a set of loose nodes.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "copy",
              nodes: ["7′", "13′"],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "7′", index: 0 }],
            },
            {
              kind: "hash",
              label: "copies",
              entries: [
                { key: "None", value: "None", state: "found" },
                { key: "7", value: "7′", state: "active" },
                { key: "13", value: "13′", state: "muted" },
                { key: "11", value: "11′", state: "muted" },
                { key: "10", value: "10′", state: "muted" },
                { key: "1", value: "1′", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "copies[7.random]", value: "copies[None] = None" },
                { name: "7′.random", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Node 13: next = 11′, random = 7′",
          body:
            "Node 13: `copies[13.next] = copies[11] = 11′` and `copies[13.random] = copies[7] = 7′`. Both rows are highlighted before the links are written.\n\nNotice how the map makes a far-away target as cheap as a neighbour - no walking.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "original",
              nodes: [7, 13, 11, 10, 1],
              states: { 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            {
              kind: "list",
              label: "copy",
              nodes: ["7′", "13′", "11′"],
              states: { 0: "visited", 1: "active", 2: "visited" },
              pointers: [
                { name: "13′", index: 1 },
                { name: "random", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "copies",
              entries: [
                { key: "None", value: "None", state: "muted" },
                { key: "7", value: "7′", state: "found" },
                { key: "13", value: "13′", state: "active" },
                { key: "11", value: "11′", state: "found" },
                { key: "10", value: "10′", state: "muted" },
                { key: "1", value: "1′", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Wire the rest of the list",
          body:
            "The remaining nodes are wired the same way: `11′.random = copies[1] = 1′`, `10′.random = copies[11] = 11′`, `1′.random = copies[7] = 7′`. Every lookup is O(1), so the whole pass is linear.\n\nFinal copy: 7′ → 13′ → 11′ → 10′ → 1′ with all random edges mirrored.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "copy",
              nodes: ["7′", "13′", "11′", "10′", "1′"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "cur", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "11′.random", value: "1′" },
                { name: "10′.random", value: "11′" },
                { name: "1′.random", value: "7′" },
              ],
            },
          ],
        },
        {
          title: "Return copies[head] = 7′",
          body:
            "Two passes over the list, one dictionary entry per node: O(n) time and O(n) space.\n\nThe space is the only thing left to improve - and the next approach removes it entirely.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "copies (final)",
              entries: [
                { key: "None", value: "None" },
                { key: "7", value: "7′" },
                { key: "13", value: "13′" },
                { key: "11", value: "11′" },
                { key: "10", value: "10′" },
                { key: "1", value: "1′" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "7′ → 13′ → 11′ → 10′ → 1′",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "weave",
      name: "Weave, copy randoms, split",
      tagline: "Splice each copy right behind its original so node.next is the copy, then unweave into two lists.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "cur = head",
        "while cur:",
        "    dup = Node(cur.val)",
        "    dup.next = cur.next",
        "    cur.next = dup",
        "    cur = dup.next",
        "cur = head",
        "while cur:",
        "    if cur.random:",
        "        cur.next.random = cur.random.next",
        "    cur = cur.next.next",
        "dummy = Node(0)",
        "copy_tail, cur = dummy, head",
        "while cur:",
        "    copy_tail.next = cur.next",
        "    cur.next = cur.next.next",
        "    copy_tail, cur = copy_tail.next, cur.next",
        "return dummy.next",
      ],
      code: `def copy_random_list(head):
    cur = head
    while cur:
        dup = Node(cur.val)
        dup.next = cur.next
        cur.next = dup
        cur = dup.next
    cur = head
    while cur:
        if cur.random:
            cur.next.random = cur.random.next
        cur = cur.next.next
    dummy = Node(0)
    copy_tail, cur = dummy, head
    while cur:
        copy_tail.next = cur.next
        cur.next = cur.next.next
        copy_tail, cur = copy_tail.next, cur.next
    return dummy.next`,
      steps: [
        {
          title: "Weave the first copy in",
          body:
            "Now the O(1)-space trick. Instead of a dictionary, splice each copy directly behind its original: `7 → 7′ → 13 → …`. Then `node.next` **is** the copy of `node`.\n\n`dup.next = cur.next` saves the remainder, `cur.next = dup` inserts the twin, and `cur = dup.next` moves on to the next original.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "woven",
              nodes: [7, "7′", 13, 11, 10, 1],
              states: { 0: "visited", 1: "found", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
          ],
        },
        {
          title: "The whole list is interleaved",
          body:
            "After the loop the list has doubled: each original is followed by its copy, alternating to the end. Ten nodes for our five.\n\nThat interleaved shape is the entire old → new map, encoded in the pointers themselves.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "woven",
              nodes: [7, "7′", 13, "13′", 11, "11′", 10, "10′", 1, "1′"],
              states: { 0: "visited", 1: "found", 2: "visited", 3: "found", 4: "visited", 5: "found", 6: "visited", 7: "found", 8: "visited", 9: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "invariant", value: "node.next is node's copy" }],
            },
          ],
        },
        {
          title: "13′.random = 13.random.next",
          body:
            "Walk the woven list again, now only over originals (`cur = cur.next.next`). For 13, `cur.random` is 7 at index 0 - and the copy of 7 sits immediately after it, at index 1.\n\nSo `cur.next.random = cur.random.next`: one pointer hop replaces the dictionary lookup.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "woven",
              nodes: [7, "7′", 13, "13′", 11, "11′", 10, "10′", 1, "1′"],
              states: { 0: "compare", 1: "found", 2: "active", 3: "active" },
              pointers: [
                { name: "cur", index: 2 },
                { name: "cur.random", index: 0 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "13" },
                { name: "cur.random", value: "7" },
                { name: "cur.random.next", value: "7′", state: "found" },
              ],
            },
          ],
        },
        {
          title: "11′.random = 1′",
          body:
            "11's random is node 4 (value 1). In the woven list, 1 sits at index 8 and its copy at index 9. Again `cur.random.next` walks from original to twin: 1 → 1′.\n\nThe pattern holds for every node because originals and copies alternate.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "woven",
              nodes: [7, "7′", 13, "13′", 11, "11′", 10, "10′", 1, "1′"],
              states: { 4: "active", 5: "found", 8: "compare", 9: "found" },
              pointers: [
                { name: "cur", index: 4 },
                { name: "cur.random", index: 8 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "11" },
                { name: "cur.random", value: "1" },
                { name: "cur.random.next", value: "1′", state: "found" },
              ],
            },
          ],
        },
        {
          title: "10′ and 1′ get their randoms",
          body:
            "The remaining edges: 10's random is 11 → 11′, and 1's random is 7 → 7′. Node 7 has `random = None`, so the `if` guard skips it.\n\nNo map, no extra list - the woven pointers carried every correspondence.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "10.random", value: "11 → 11′", state: "found" },
                { name: "1.random", value: "7 → 7′", state: "found" },
                { name: "7.random", value: "None → skipped", state: "muted" },
              ],
            },
            {
              kind: "list",
              label: "woven",
              nodes: [7, "7′", 13, "13′", 11, "11′", 10, "10′", 1, "1′"],
              states: { 4: "visited", 5: "found", 6: "visited", 7: "found", 8: "visited", 9: "found" },
            },
          ],
        },
        {
          title: "Unweave into two lists",
          body:
            "Last loop: rebuild both lists. `copy_tail.next = cur.next` appends the copy to the output; `cur.next = cur.next.next` reconnects the original to the next original; then both pointers advance.\n\nAt the end the original is exactly as it was and the copy is a separate chain.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "original (restored)",
              nodes: [7, 13, 11, 10, 1],
            },
            {
              kind: "list",
              label: "copy (extracted)",
              nodes: ["7′", "13′", "11′", "10′", "1′"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "dummy.next", value: "7′" }],
            },
          ],
        },
        {
          title: "Return the copy",
          body:
            "Return `dummy.next`, the copied head. Three linear passes, O(1) extra space - the best possible complexity for this problem.\n\nIt is harder to read than the hash map, which is why the map is a perfectly good interview answer too.",
          pseudoLine: 18,
          codeLine: 19,
          visual: [
            {
              kind: "list",
              label: "copy",
              nodes: ["7′", "13′", "11′", "10′", "1′"],
              pointers: [{ name: "head", index: 0, tone: "mint" }],
            },
            {
              kind: "answer",
              label: "return",
              value: "7′ → 13′ → 11′ → 10′ → 1′",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
