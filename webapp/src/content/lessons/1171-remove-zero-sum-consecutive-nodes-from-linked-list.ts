import type { Lesson } from "../../lib/types";

export const removeZeroSumNodes: Lesson = {
  question: 1171,
  statement:
    "Given the `head` of a linked list, repeatedly delete consecutive runs of nodes whose values sum to `0` until no such run is left, then return the head of the final list. If every node is deleted, return an empty list.",
  example: {
    input: "head = [1, 2, -3, 3, 1]",
    output: "[3, 1]",
    explanation: "1 + 2 + (-3) = 0, so the first three nodes vanish and the list becomes 3 → 1.",
  },
  tags: ["Linked List", "Hash Table", "Prefix Sum"],
  approaches: [
    {
      id: "rescan-brute-force",
      name: "Brute force rescan",
      tagline: "Hunt for any zero-sum run, cut it, restart - until a full scan finds nothing.",
      time: "O(n³) worst case",
      space: "O(1) extra",
      pseudocode: [
        "dummy = Node(0, head), changed = True",
        "while changed:",
        "    changed = False",
        "    prev = dummy",
        "    while prev.next:",
        "        total, end = 0, prev.next",
        "        while end:",
        "            total += end.val",
        "            if total == 0:",
        "                prev.next = end.next; changed = True",
        "                break",
        "            end = end.next",
        "        if changed: break",
        "        prev = prev.next",
        "return dummy.next",
      ],
      code: `def remove_zero_sum_sublists(head):
    dummy = ListNode(0, head)
    changed = True
    while changed:
        changed = False
        prev = dummy
        while prev.next:
            total, end = 0, prev.next
            while end:
                total += end.val
                if total == 0:
                    prev.next = end.next
                    changed = True
                    break
                end = end.next
            if changed:
                break
            prev = prev.next
    return dummy.next`,
      steps: [
        {
          title: "Scan from the front: total = 1",
          body:
            "The literal solution: find **any** run that sums to zero, cut it, and start the scan over. `prev` is the node *before* the run, `end` extends it, `total` accumulates.\n\nFirst run starts at 1: `0 + 1 = 1`, not zero - so the run must grow.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "end", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Extend: 1 + 2 = 3",
          body:
            "Keep `prev` fixed and move `end` one node right: `total = 1 + 2 = 3`. Still not zero.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "muted", 1: "visited", 2: "active" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "end", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Extend again: 3 + (−3) = 0",
          body:
            "Next value is −3: `3 + (-3) = 0`. This run - nodes 1, 2, −3 - sums to zero, so it can be removed.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "end", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "total",
              left: "3",
              op: "+",
              right: "−3",
              result: "0",
              verdict: "match",
              verdictText: "this run sums to zero",
            },
          ],
        },
        {
          title: "Cut the run: prev.next = end.next",
          body:
            "One splice removes the whole run: `prev.next` jumps from 1 to the node after −3, which is 3. The nodes 1, 2, −3 are gone.\n\n`changed = True`, so the outer loop restarts the scan from the beginning - cutting can create *new* zero-sum runs.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head after the cut",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "muted", 1: "out", 2: "out", 3: "out", 4: "visited", 5: "visited" },
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "1, 2, −3", state: "muted" },
                { name: "changed", value: "True", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Rescan: 3 + 1 = 4 → no zero run",
          body:
            "The scan starts over on the shortened list. From 3: `total = 3`, extend to 1: `3 + 1 = 4`. No run sums to zero anywhere, so `changed` stays `False` and the outer loop ends.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "muted", 1: "out", 2: "out", 3: "out", 4: "visited", 5: "active" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "end", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "total", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Return [3, 1]",
          body:
            "Nothing changed in the last full scan, so the list is final: `3 → 1`.",
          pseudoLine: 15,
          codeLine: 19,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Each restart redoes a full O(n²) scan, and up to O(n) nodes can be cut - O(n³) worst case. The next approach replaces the rescanning with prefix sums.",
          },
          visual: [
            {
              kind: "list",
              label: "final list",
              nodes: [3, 1],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "[3, 1]", sub: "no zero-sum run remains" },
          ],
        },
      ],
    },
    {
      id: "two-pass-prefix-map",
      name: "Two-pass prefix map",
      tagline: "Equal prefix sums mean the nodes in between sum to zero - record the last node per prefix, then cut.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dummy = Node(0, head)",
        "prefix, last = 0, {}",
        "cur = dummy",
        "while cur:                        # pass 1",
        "    prefix += cur.val",
        "    last[prefix] = cur            # keep the LAST node per prefix",
        "    cur = cur.next",
        "prefix, cur = 0, dummy           # pass 2",
        "while cur:",
        "    prefix += cur.val",
        "    cur.next = last[prefix].next  # jump to the last equal prefix",
        "    cur = cur.next",
        "return dummy.next",
      ],
      code: `def remove_zero_sum_sublists(head):
    dummy = ListNode(0, head)
    prefix, last = 0, {}
    cur = dummy
    while cur:
        prefix += cur.val
        last[prefix] = cur
        cur = cur.next
    prefix, cur = 0, dummy
    while cur:
        prefix += cur.val
        cur.next = last[prefix].next
        cur = cur.next
    return dummy.next`,
      steps: [
        {
          title: "Pass 1: record prefix 0 at the dummy",
          body:
            "Key fact: if the prefix sum is the same at two nodes, everything **between** them sums to zero (it is their difference).\n\nSo pass 1 records, for every prefix value, the **last** node that had it. Starting at the dummy: `prefix = 0`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "hash", label: "last", entries: [{ key: "0", value: "idx 0 (dummy)", state: "new" }] },
            { kind: "vars", items: [{ name: "prefix", value: "0" }] },
          ],
        },
        {
          title: "Add 1: prefix = 1",
          body: "`prefix = 0 + 1 = 1`. This value is new, so store the current node under it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "idx 0 (dummy)" },
                { key: "1", value: "idx 1", state: "new" },
              ],
            },
            { kind: "calc", label: "prefix", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Add 2: prefix = 3",
          body: "`prefix = 1 + 2 = 3`, another new value - stored with the node holding 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "idx 0 (dummy)" },
                { key: "1", value: "idx 1" },
                { key: "3", value: "idx 2", state: "new" },
              ],
            },
            { kind: "calc", label: "prefix", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Add −3: 3 + (−3) = 0 - seen before",
          body:
            "Compute first: `prefix = 3 + (-3) = 0`. And 0 is already in the map from the dummy!\n\nThat means the nodes after the dummy up to here sum to zero - exactly the run we want gone.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "idx 0 (dummy)", state: "found" },
                { key: "1", value: "idx 1" },
                { key: "3", value: "idx 2" },
              ],
            },
            { kind: "calc", label: "prefix", left: "3", op: "+", right: "−3", result: "0", verdict: "match", verdictText: "0 was already recorded" },
          ],
        },
        {
          title: "Overwrite last[0] with the newer node",
          body:
            "We keep the **last** occurrence: `last[0]` moves from the dummy to the node holding −3. Why last? Because the cut jumps from an occurrence to the *final* one, which removes the longest zero-sum run - exactly what repeated deletion would do.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "idx 3", state: "found" },
                { key: "1", value: "idx 1" },
                { key: "3", value: "idx 2" },
              ],
            },
          ],
        },
        {
          title: "Add 3: prefix = 0 + 3 = 3 - again",
          body:
            "The running prefix keeps going from 0: `prefix = 0 + 3 = 3`. Another value we have seen - between idx 2 and here the nodes 2, −3, 3 sum to zero too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "visited", 4: "active" },
              pointers: [{ name: "cur", index: 4 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "idx 3" },
                { key: "1", value: "idx 1" },
                { key: "3", value: "idx 2", state: "found" },
              ],
            },
            { kind: "calc", label: "prefix", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "Overwrite last[3] with idx 4",
          body: "Same rule: the later node wins, so `last[3] = idx 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "idx 3" },
                { key: "1", value: "idx 1" },
                { key: "3", value: "idx 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Add 1: prefix = 4",
          body: "Last node: `prefix = 3 + 1 = 4`, a fresh value. Pass 1 is complete - the map holds the last node for every prefix.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "cur", index: 5 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "idx 3" },
                { key: "1", value: "idx 1" },
                { key: "3", value: "idx 4" },
                { key: "4", value: "idx 5", state: "new" },
              ],
            },
            { kind: "calc", label: "prefix", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Pass 2: prefix 0 → jump past idx 3",
          body:
            "Reset `cur` to the dummy and `prefix` to 0. `last[0]` is idx 3, so `cur.next = last[0].next` makes the dummy point at the node after −3 - the node holding 3.\n\nOne assignment deletes the entire run 1, 2, −3.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "active", 1: "out", 2: "out", 3: "out", 4: "visited", 5: "visited" },
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "hash", label: "last", entries: [{ key: "0", value: "idx 3", state: "found" }, { key: "1", value: "idx 1" }, { key: "3", value: "idx 4" }, { key: "4", value: "idx 5" }] },
            { kind: "vars", items: [{ name: "prefix", value: "0" }] },
          ],
        },
        {
          title: "prefix = 0 + 3 = 3 → last[3] is this node",
          body:
            "`cur` is now the node holding 3: `prefix = 0 + 3 = 3`. `last[3]` is idx 4 - the very node we are on - so `cur.next = last[3].next` keeps 1 and moves on.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "visited", 1: "out", 2: "out", 3: "out", 4: "active", 5: "visited" },
              pointers: [{ name: "cur", index: 4 }],
            },
            { kind: "calc", label: "prefix", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "prefix = 3 + 1 = 4 → cut to None",
          body:
            "At the final node: `prefix = 3 + 1 = 4` and `last[4]` is itself, so `cur.next = None`. Pass 2 is done and every zero-sum run has been skipped in one walk.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "visited", 1: "out", 2: "out", 3: "out", 4: "visited", 5: "active" },
              pointers: [{ name: "cur", index: 5 }],
            },
            { kind: "calc", label: "prefix", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Return [3, 1]",
          body: "Two linear passes, no rescanning: O(n) time and O(n) space for the map.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "final list",
              nodes: [3, 1],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "[3, 1]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "one-pass-popitem",
      name: "One-pass prefix map",
      tagline: "Walk once, and when a prefix repeats, pop map entries until it is gone - the map always describes the current list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dummy = Node(0, head)",
        "prefix, lookup = 0, {}",
        "cur = dummy",
        "while cur:",
        "    prefix += cur.val",
        "    node = lookup.get(prefix, cur)   # earlier node, or cur",
        "    while prefix in lookup:",
        "        lookup.popitem()             # newest entries go first",
        "    lookup[prefix] = node",
        "    node.next = cur.next",
        "    cur = cur.next",
        "return dummy.next",
      ],
      code: `def remove_zero_sum_sublists(head):
    dummy = ListNode(0, head)
    prefix, lookup = 0, {}
    cur = dummy
    while cur:
        prefix += cur.val
        node = lookup.get(prefix, cur)
        while prefix in lookup:
            lookup.popitem()
        lookup[prefix] = node
        node.next = cur.next
        cur = cur.next
    return dummy.next`,
      steps: [
        {
          title: "Start: prefix 0 at the dummy",
          body:
            "One pass instead of two. `lookup` maps prefix → the node where it was **first** seen *in the current list*. The dummy gives us `prefix = 0` before any real node.\n\n`lookup.get(0, cur)` misses, so `node = cur`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "hash", label: "lookup", entries: [{ key: "0", value: "idx 0 (dummy)", state: "new" }] },
            { kind: "vars", items: [{ name: "node", value: "idx 0 (dummy)" }] },
          ],
        },
        {
          title: "Add 1: prefix = 1",
          body: "`prefix = 0 + 1 = 1`, not in the map - store it and advance. `node.next = cur.next` changes nothing yet.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "idx 0 (dummy)" },
                { key: "1", value: "idx 1", state: "new" },
              ],
            },
            { kind: "calc", label: "prefix", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Add 2: prefix = 3",
          body: "`prefix = 1 + 2 = 3`, also new - recorded and on we go.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "idx 0 (dummy)" },
                { key: "1", value: "idx 1" },
                { key: "3", value: "idx 2", state: "new" },
              ],
            },
            { kind: "calc", label: "prefix", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Add −3: prefix = 0 - already there",
          body:
            "Compute first: `prefix = 3 + (-3) = 0`. It is in `lookup`, so `node = lookup[0]` is the dummy - the node just before the zero-sum run.\n\nNow the map must forget everything recorded after that 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "idx 0 (dummy)", state: "found" },
                { key: "1", value: "idx 1" },
                { key: "3", value: "idx 2" },
              ],
            },
            { kind: "calc", label: "prefix", left: "3", op: "+", right: "−3", result: "0", verdict: "match", verdictText: "0 is already in lookup" },
          ],
        },
        {
          title: "popitem removes 3, then 1",
          body:
            "`popitem()` removes the **most recently inserted** entry: first 3, then 1. Both were recorded after the earlier 0, so they describe nodes inside the run we are about to delete.\n\n0 is still present, so the while loop continues.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [{ key: "0", value: "idx 0 (dummy)", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "3, then 1", state: "muted" },
                { name: "prefix", value: "0" },
              ],
            },
          ],
        },
        {
          title: "popitem removes 0 as well",
          body:
            "One more `popitem()` and the map is empty - 0 is gone, so the loop stops. The next line stores 0 again, now pointing at the dummy.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "lookup", entries: [], emptyHint: "empty - 0 was the last entry" },
            { kind: "vars", items: [{ name: "popped", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Re-store 0 and cut: dummy.next = 3",
          body:
            "`lookup[0] = node` (the dummy), then `node.next = cur.next`: the dummy jumps over 1, 2, −3 and points at 3.\n\nThe map now matches the shortened list again - nothing stale is left in it.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "active", 1: "out", 2: "out", 3: "out", 4: "visited", 5: "visited" },
              pointers: [{ name: "cur", index: 3 }],
            },
            { kind: "hash", label: "lookup", entries: [{ key: "0", value: "idx 0 (dummy)", state: "new" }] },
          ],
        },
        {
          title: "Add 3: prefix = 0 + 3 = 3",
          body:
            "Continue from the node holding 3: `prefix = 0 + 3 = 3`. Not in the map - store it. `node.next = cur.next` keeps the node holding 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "visited", 1: "out", 2: "out", 3: "out", 4: "active", 5: "visited" },
              pointers: [{ name: "cur", index: 4 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "idx 0 (dummy)" },
                { key: "3", value: "idx 4", state: "new" },
              ],
            },
            { kind: "calc", label: "prefix", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "Add 1: prefix = 4 → tail",
          body:
            "`prefix = 3 + 1 = 4` is new, and `node.next = cur.next` sets the last next to `None`. The list is clean and the map has exactly one entry per prefix still present.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: ["dummy", 1, 2, -3, 3, 1],
              states: { 0: "visited", 1: "out", 2: "out", 3: "out", 4: "visited", 5: "active" },
              pointers: [{ name: "cur", index: 5 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "idx 0 (dummy)" },
                { key: "3", value: "idx 4" },
                { key: "4", value: "idx 5", state: "new" },
              ],
            },
            { kind: "calc", label: "prefix", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Return [3, 1]",
          body:
            "One pass, O(n) time. `popitem()` is the trick that keeps the map in sync with the list without a second pass - a plain dict in Python 3.7+ pops the newest key too.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "final list",
              nodes: [3, 1],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "[3, 1]", sub: "O(n) time · O(n) space · one pass" },
          ],
        },
      ],
    },
  ],
};
