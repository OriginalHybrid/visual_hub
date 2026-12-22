import type { Lesson } from "../../lib/types";

export const linkedListComponents: Lesson = {
  question: 817,
  statement:
    "You are given the `head` of a linked list with unique integer values and an integer array `nums` that is a subset of those values. Return the number of connected components of `nums` in the list, where two values are connected when they appear consecutively in the linked list.",
  example: {
    input: "head = [0, 1, 2, 3], nums = [0, 1, 3]",
    output: "2",
    explanation:
      "0 and 1 are neighbours in the list, so they form one component; 3 has no neighbour in nums, so it is a second component.",
  },
  tags: ["Linked List", "Hash Table"],
  approaches: [
    {
      id: "mark-then-count",
      name: "Mark then count",
      tagline: "Walk the list once writing a True/False flag per node, then count the runs of True in the flags.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "member = set(nums)",
        "flags = []",
        "cur = head",
        "while cur:",
        "    flags.append(cur.val in member)",
        "    cur = cur.next",
        "count = 0",
        "for i, in_run in enumerate(flags):",
        "    if in_run and (i == 0 or not flags[i - 1]):",
        "        count += 1",
        "return count",
      ],
      code: `def num_components(head, nums):
    member = set(nums)
    flags = []
    cur = head
    while cur:
        flags.append(cur.val in member)
        cur = cur.next
    count = 0
    for i, in_run in enumerate(flags):
        if in_run and (i == 0 or not flags[i - 1]):
            count += 1
    return count`,
      steps: [
        {
          title: "Turn nums into a set",
          body:
            "Every question in this problem is a membership question: *is this node value in nums?* A Python `set` answers it in O(1), so build it once: `member = {0, 1, 3}`.\n\nThen walk the list with `cur`, recording for each node whether its value is a member.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "hash",
              label: "member",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "flags", value: "[]" }] },
          ],
        },
        {
          title: "0 is a member → append True",
          body:
            "Compute the membership first: `0 in {0, 1, 3}` is True. Only then append it to `flags` and advance `cur`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "hash",
              label: "member",
              entries: [
                { key: "0", value: "✓", state: "found" },
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "calc", left: "0", op: "in", right: "member", result: "True" },
            { kind: "array", label: "flags", values: ["True"], states: { 0: "found" } },
          ],
        },
        {
          title: "1 is a member → append True",
          body:
            "`cur` moves to 1. The lookup `1 in {0, 1, 3}` is True again, so `flags` becomes `[True, True]` and `cur` advances to 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            {
              kind: "hash",
              label: "member",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓", state: "found" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "calc", left: "1", op: "in", right: "member", result: "True" },
            {
              kind: "array",
              label: "flags",
              values: ["True", "True"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "2 is not a member → append False",
          body:
            "`2 in {0, 1, 3}` is False - 2 is simply not in `nums`. The flag records that this node belongs to no component: `flags = [True, True, False]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "hash",
              label: "member",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "calc", left: "2", op: "in", right: "member", result: "False" },
            {
              kind: "array",
              label: "flags",
              values: ["True", "True", "False"],
              states: { 0: "found", 1: "found", 2: "out" },
            },
          ],
        },
        {
          title: "3 is a member → append True",
          body:
            "The last node: `3 in {0, 1, 3}` is True, so `flags = [True, True, False, True]`. `cur` becomes `None` and the first pass is done.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "hash",
              label: "member",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "3", value: "✓", state: "found" },
              ],
            },
            { kind: "calc", left: "3", op: "in", right: "member", result: "True" },
            {
              kind: "array",
              label: "flags",
              values: ["True", "True", "False", "True"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found" },
            },
          ],
        },
        {
          title: "i = 0 starts a run → count 1",
          body:
            "Now scan `flags`. A component starts wherever a True appears right after a False - or at the very beginning.\n\nAt `i = 0`, `in_run` is True and there is no previous flag (`i == 0` counts as a boundary), so `count` becomes 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "flags",
              values: ["True", "True", "False", "True"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 1 continues, i = 2 ends the run",
          body:
            "At `i = 1`, True follows True - same run, no increment. At `i = 2` the flag is False, so nothing is counted and the run `[True, True]` closes.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "flags",
              values: ["True", "True", "False", "True"],
              states: { 0: "found", 1: "found", 2: "out", 3: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "i = 3 starts a new run → count 2",
          body:
            "At `i = 3`, True appears after a False, so the condition fires again: `count += 1` makes 2. Two runs, two components.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "flags",
              values: ["True", "True", "False", "True"],
              states: { 0: "found", 1: "found", 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "The list was walked once to build `flags`, and the flags scanned once: O(n) time and O(n) extra space for the flags. The components are `{0, 1}` and `{3}`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "flags",
              values: ["True", "True", "False", "True"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "{0, 1} and {3}" },
          ],
        },
      ],
    },
    {
      id: "run-counting",
      name: "Run counting",
      tagline: "Remember only the previous node's membership: a component starts when a member follows a non-member.",
      time: "O(n + m)",
      space: "O(m)",
      pseudocode: [
        "member = set(nums)",
        "count = 0",
        "prev_in = False",
        "cur = head",
        "while cur:",
        "    cur_in = cur.val in member",
        "    if cur_in and not prev_in:",
        "        count += 1",
        "    prev_in = cur_in",
        "    cur = cur.next",
        "return count",
      ],
      code: `def num_components(head, nums):
    member = set(nums)
    count = 0
    prev_in = False
    cur = head
    while cur:
        cur_in = cur.val in member
        if cur_in and not prev_in:
            count += 1
        prev_in = cur_in
        cur = cur.next
    return count`,
      steps: [
        {
          title: "count = 0, prev_in = False",
          body:
            "Instead of storing every flag, remember only the **previous** node's membership. A new component starts exactly when the current node is a member and the previous one was not.\n\nThere is no previous node yet, so `prev_in = False`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "hash",
              label: "member",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "prev_in", value: "False" },
              ],
            },
          ],
        },
        {
          title: "cur = 0: is 0 a member?",
          body:
            "First compute the membership of the current node: `0 in {0, 1, 3}` is True, so `cur_in = True`. Nothing is decided yet.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "hash",
              label: "member",
              entries: [
                { key: "0", value: "✓", state: "found" },
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "calc", left: "0", op: "in", right: "member", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "cur_in", value: "True", state: "active" },
                { name: "prev_in", value: "False" },
              ],
            },
          ],
        },
        {
          title: "prev_in was False → new component",
          body:
            "Now evaluate the condition: `True and not False` is True. Node 0 begins a fresh run, so `count` becomes 1.\n\nAfterwards `prev_in = True` remembers that we are inside a component.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "True",
              op: "and",
              right: "not False",
              result: "True",
              verdict: "match",
              verdictText: "count it",
            },
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "found" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "new" },
                { name: "prev_in", value: "True" },
              ],
            },
          ],
        },
        {
          title: "cur = 1: is 1 a member?",
          body:
            "Advance `cur` to 1. The lookup `1 in {0, 1, 3}` is True again - compute it before deciding anything.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            { kind: "calc", left: "1", op: "in", right: "member", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "cur_in", value: "True", state: "active" },
                { name: "prev_in", value: "True" },
              ],
            },
          ],
        },
        {
          title: "prev_in was True → same component",
          body:
            "`True and not True` is False: 1 continues the run that 0 started, so `count` stays 1 and `prev_in` remains True.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "True", op: "and", right: "not True", result: "False" },
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "cur", index: 1 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "cur = 2: is 2 a member?",
          body:
            "`2 in {0, 1, 3}` is False - the run stops here, `cur_in` is False.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            { kind: "calc", left: "2", op: "in", right: "member", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "cur_in", value: "False", state: "active" },
                { name: "prev_in", value: "True" },
              ],
            },
          ],
        },
        {
          title: "No count, prev_in resets to False",
          body:
            "The condition `False and ...` is False, so `count` is untouched. Then `prev_in = cur_in` stores False - the next member will be treated as the start of a new run.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "out" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "prev_in", value: "False", state: "active" },
              ],
            },
          ],
        },
        {
          title: "cur = 3: is 3 a member?",
          body:
            "Move to the last node: `3 in {0, 1, 3}` is True.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
            { kind: "calc", left: "3", op: "in", right: "member", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "cur_in", value: "True", state: "active" },
                { name: "prev_in", value: "False" },
              ],
            },
          ],
        },
        {
          title: "prev_in was False → count 2",
          body:
            "`True and not False` is True, so 3 starts the second component: `count = 2`. Then `prev_in` becomes True, `cur` becomes `None`, and the loop ends.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "True",
              op: "and",
              right: "not False",
              result: "True",
              verdict: "match",
              verdictText: "count it",
            },
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "One pass, one membership test per node, and no flags list: O(n + m) time with O(m) space for the set. The runs are `{0, 1}` and `{3}`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "out", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n + m) time · O(m) space" },
          ],
        },
      ],
    },
    {
      id: "sentinel-lookahead",
      name: "Sentinel lookahead",
      tagline: "Put a dummy node before the head and count every step from outside the set to inside it.",
      time: "O(n + m)",
      space: "O(m)",
      pseudocode: [
        "lookup = set(nums)",
        "dummy = ListNode(-1); dummy.next = head",
        "curr = dummy",
        "result = 0",
        "while curr and curr.next:",
        "    if curr.val not in lookup and curr.next.val in lookup:",
        "        result += 1",
        "    curr = curr.next",
        "return result",
      ],
      code: `def num_components(head, nums):
    lookup = set(nums)
    dummy = ListNode(-1)
    dummy.next = head
    curr = dummy
    result = 0
    while curr and curr.next:
        if curr.val not in lookup and curr.next.val in lookup:
            result += 1
        curr = curr.next
    return result`,
      steps: [
        {
          title: "Sentinel in front of the head",
          body:
            "The reference trick: put a dummy node with value -1 before the head. Then every node - including the head - has a left neighbour, and a component is just a **boundary crossing** from a non-member to a member.\n\n`curr` starts on the dummy and `result` at 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["d", 0, 1, 2, 3],
              states: { 0: "muted" },
              pointers: [{ name: "curr", index: 0 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "curr = d: check -1 and 0",
          body:
            "The condition inspects two neighbours, so compute both memberships. `-1 in {0, 1, 3}` is False - so `not in` is True: we are outside. And `0 in {0, 1, 3}` is True: the next node is inside.\n\nOutside → inside means a component is beginning.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["d", 0, 1, 2, 3],
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "curr", index: 0 }],
            },
            {
              kind: "calc",
              label: "curr.val not in lookup",
              left: "-1",
              op: "in",
              right: "lookup",
              result: "False",
              verdictText: "so not in → True",
            },
            {
              kind: "calc",
              label: "curr.next.val in lookup",
              left: "0",
              op: "in",
              right: "lookup",
              result: "True",
            },
          ],
        },
        {
          title: "Crossing → result = 1",
          body:
            "Both halves were True, so `result += 1`. Then `curr` advances onto node 0 - we are inside the component now.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["d", 0, 1, 2, 3],
              states: { 0: "muted", 1: "found" },
              pointers: [{ name: "curr", index: 1 }],
            },
            { kind: "vars", items: [{ name: "result", value: "1", state: "new" }] },
          ],
        },
        {
          title: "curr = 0: already inside → no count",
          body:
            "Now `curr.val = 0` **is** in the set, so `curr.val not in lookup` is False and the whole condition fails - even though the next node 1 is also a member.\n\nThat is exactly why the left neighbour matters: 1 does not start a component, it continues 0's.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["d", 0, 1, 2, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "curr", index: 1 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "in",
              right: "lookup",
              result: "True",
              verdictText: "so not in → False",
            },
          ],
        },
        {
          title: "curr = 1: still inside → no count",
          body:
            "`1 in {0, 1, 3}` is True again, so there is no boundary. `curr` moves on to node 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["d", 0, 1, 2, 3],
              states: { 0: "muted", 1: "visited", 2: "active", 3: "compare" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "calc", left: "1", op: "in", right: "lookup", result: "True" },
            { kind: "vars", items: [{ name: "result", value: "1" }] },
          ],
        },
        {
          title: "curr = 2: outside, but 3 is inside",
          body:
            "Compute both sides again: `2 in {0, 1, 3}` is False (so `not in` is True), and `3 in {0, 1, 3}` is True. Another crossing is about to be counted.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["d", 0, 1, 2, 3],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "curr", index: 3 }],
            },
            { kind: "calc", left: "2", op: "in", right: "lookup", result: "False" },
            { kind: "calc", left: "3", op: "in", right: "lookup", result: "True" },
          ],
        },
        {
          title: "Crossing → result = 2",
          body:
            "`result` becomes 2 - one per run of members in the list. Then `curr` moves to node 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["d", 0, 1, 2, 3],
              states: { 0: "muted", 1: "found", 2: "found", 3: "out", 4: "found" },
              pointers: [{ name: "curr", index: 4 }],
            },
            { kind: "vars", items: [{ name: "result", value: "2", state: "found" }] },
          ],
        },
        {
          title: "curr = 3: tail → loop ends",
          body:
            "`3 in {0, 1, 3}` is True, so no new crossing is found. But `curr.next` is `None`, so the `while curr and curr.next` condition fails and the walk stops.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["d", 0, 1, 2, 3],
              states: { 0: "muted", 1: "found", 2: "found", 3: "out", 4: "active" },
            },
            { kind: "calc", left: "3", op: "in", right: "lookup", result: "True" },
            { kind: "vars", items: [{ name: "result", value: "2" }] },
          ],
        },
        {
          title: "Return result = 2",
          body:
            "One pass over the list with O(1) set lookups: O(n + m) time and O(m) space for the set. The components are `{0, 1}` and `{3}`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "components",
              nodes: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "out", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "{0, 1} and {3}" },
          ],
        },
      ],
    },
  ],
};
