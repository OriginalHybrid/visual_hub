import type { Lesson } from "../../lib/types";

export const operationsOnTree: Lesson = {
  question: 1993,
  statement:
    "Design a `LockingTree` over a rooted tree given as a `parent` array. `lock(num, user)` locks an unlocked node for a user, `unlock(num, user)` releases a node locked by that same user, and `upgrade(num, user)` locks a node while unlocking all of its locked descendants - allowed only when the node is unlocked, has at least one locked descendant, and has no locked ancestor.",
  example: {
    input:
      "parent = [-1,0,0,1,1,2,2]; lock(2,2), unlock(2,3), unlock(2,2), lock(4,5), upgrade(0,1), lock(0,1)",
    output: "[null, true, false, true, true, true, false]",
    explanation:
      "Node 2 is locked by user 2, so user 3 cannot unlock it - user 2 can. Then 4 is locked, and upgrade(0,1) succeeds: 0 is unlocked, 4 is a locked descendant, and 0 has no locked ancestor. It unlocks 4 and locks 0, so the last lock(0,1) fails.",
  },
  tags: ["Tree", "Depth-First Search", "Hash Table", "Design"],
  approaches: [
    {
      id: "lock-map-subtree-scan",
      name: "Lock map + subtree scan",
      tagline:
        "Keep locked nodes in a dict; upgrade walks ancestors up and scans the whole subtree down.",
      time: "lock/unlock O(1) · upgrade O(n)",
      space: "O(n)",
      pseudocode: [
        "children = build from parent        # adjacency",
        "locked = {}                        # node -> user",
        "lock(num, user):",
        "    if num in locked: return False",
        "    locked[num] = user; return True",
        "unlock(num, user):",
        "    if locked.get(num) != user: return False",
        "    del locked[num]; return True",
        "upgrade(num, user):",
        "    if num or any ancestor in locked: return False",
        "    found = False; stack = [num]",
        "    while stack: pop node",
        "        if node in locked: del, found = True",
        "        push every child of node",
        "    if not found: return False",
        "    locked[num] = user; return True",
      ],
      code: `class LockingTree:
    def __init__(self, parent):
        self.parent = parent
        self.children = [[] for _ in parent]
        for node, p in enumerate(parent):
            if p != -1: self.children[p].append(node)
        self.locked = {}                  # node -> user

    def lock(self, num, user):
        if num in self.locked: return False
        self.locked[num] = user
        return True

    def unlock(self, num, user):
        if self.locked.get(num) != user: return False
        del self.locked[num]
        return True

    def upgrade(self, num, user):
        node = num
        while node != -1:                 # num and all ancestors
            if node in self.locked: return False
            node = self.parent[node]
        found, stack = False, [num]
        while stack:                      # scan the whole subtree
            node = stack.pop()
            if node in self.locked:
                del self.locked[node]; found = True
            stack.extend(self.children[node])
        if found: self.locked[num] = user
        return found`,
      steps: [
        {
          title: "Build children from parent",
          body:
            "`parent[i]` names the parent of node i, and `parent[0] = -1` marks the root. Flipping every edge once into a child list means all later searches only walk downward.\n\nThe arcs above the array are the tree edges: 0 has children 1 and 2, 1 has children 3 and 4, and 2 has children 5 and 6.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "parent (index = node)",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 0, to: 2, tone: "muted" },
                { from: 1, to: 3, tone: "muted" },
                { from: 1, to: 4, tone: "muted" },
                { from: 2, to: 5, tone: "muted" },
                { from: 2, to: 6, tone: "muted" },
              ],
              caption: "parent[4] = 1 → edge 1 → 4",
            },
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "0", value: "[1, 2]" },
                { key: "1", value: "[3, 4]" },
                { key: "2", value: "[5, 6]" },
              ],
              emptyHint: "leaves 3, 4, 5 and 6 have no children",
            },
          ],
        },
        {
          title: "lock(2, 2) → true",
          body:
            "Node 2 is not in `locked`, so the check passes and the node is stored: `locked[2] = 2`. The map grows by one row.\n\nIf another user tried to lock 2 now, the same check would refuse it.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (parent array)",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "hash", label: "locked", entries: [{ key: "2", value: "2", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "2 in locked?", value: "no", state: "muted" },
                { name: "return", value: "true" },
              ],
            },
          ],
        },
        {
          title: "unlock(2, 3) → false",
          body:
            "`locked.get(2)` is 2, but the caller is user 3 - the guard `!= user` fires and nothing is deleted.\n\nOnly the user who locked a node may unlock it.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (parent array)",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "hash", label: "locked", entries: [{ key: "2", value: "2", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "locked.get(2)", value: "2" },
                { name: "user", value: "3" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "unlock(2, 2) → true",
          body:
            "Now the user matches, so the entry is deleted. Node 2 is free for anyone to lock again.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (parent array)",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 2: "found" },
            },
            { kind: "hash", label: "locked", entries: [], emptyHint: "node 2 released" },
            { kind: "vars", items: [{ name: "return", value: "true" }] },
          ],
        },
        {
          title: "lock(4, 5) → true",
          body:
            "Node 4 is unlocked, so user 5 takes it: `locked = {4: 5}`. The one locked node is deep in the tree - 4 is a child of 1 and a grandchild of 0.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (parent array)",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 4: "active" },
              pointers: [{ name: "num", index: 4 }],
            },
            { kind: "hash", label: "locked", entries: [{ key: "4", value: "5", state: "new" }] },
          ],
        },
        {
          title: "upgrade(0, 1): ancestors clear",
          body:
            "The first condition walks from 0 up to the root: neither 0 nor any ancestor may be locked. Here `parent[0] = -1`, so the walk ends immediately - all clear.\n\nWithout this check an upgrade could steal a node out from under a locked parent.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "tree (parent array)",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "hash", label: "locked", entries: [{ key: "4", value: "5" }] },
            {
              kind: "vars",
              items: [
                { name: "owner of 0", value: "free" },
                { name: "ancestors", value: "none" },
              ],
            },
          ],
        },
        {
          title: "Scan subtree: 4 is locked",
          body:
            "Second condition: at least one locked descendant. The stack starts at 0 and pops 0, 2, 6, 5, 1 - none locked - then 4, which is locked by user 5.\n\nThe stack at that moment holds 4 on top with 3 waiting below.",
          pseudoLine: 13,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "tree (parent array)",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 4: "active" },
              connectors: [
                { from: 0, to: 1, tone: "accent" },
                { from: 0, to: 2, tone: "accent" },
                { from: 1, to: 4, tone: "accent" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4", state: "active" }, { value: "3" }],
              topLabel: "top",
            },
            { kind: "hash", label: "locked", entries: [{ key: "4", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Delete 4 → found = true",
          body:
            "Because 4 is locked, it is removed from the map and `found` flips to True. The scan continues - 3 and its empty subtree are harmless - but nothing else is locked.\n\nBoth upgrade conditions now hold, so the upgrade may proceed.",
          pseudoLine: 13,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "tree (parent array)",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 4: "found" },
            },
            { kind: "hash", label: "locked", entries: [], emptyHint: "4 unlocked" },
            { kind: "vars", items: [{ name: "found", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Lock 0 for user 1",
          body:
            "Since `found` is true, node 0 itself is locked for the upgrading user: `locked[0] = 1`, and the call returns true.\n\nOne upgrade did two jobs: it cleared every locked descendant and took the node.",
          pseudoLine: 16,
          codeLine: 30,
          visual: [
            {
              kind: "array",
              label: "tree (parent array)",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 0: "active", 4: "out" },
            },
            { kind: "hash", label: "locked", entries: [{ key: "0", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "return", value: "true" }] },
          ],
        },
        {
          title: "lock(0, 1) → false",
          body:
            "Node 0 is already locked - by user 1 - and `lock` refuses any node that is already locked, even for the same user. That is the last entry of the output sequence.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (parent array)",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "hash", label: "locked", entries: [{ key: "0", value: "1", state: "active" }] },
            { kind: "vars", items: [{ name: "0 in locked?", value: "yes", state: "muted" }] },
            {
              kind: "answer",
              label: "output",
              value: "[null, true, false, true, true, true, false]",
              sub: "one result per operation",
            },
          ],
        },
      ],
    },
    {
      id: "owner-array-subtree-counts",
      name: "Per-node lock state + subtree counts",
      tagline:
        "An owner array gives O(1) lock checks, and a locked-count per subtree lets upgrade prune empty branches.",
      time: "lock/unlock O(depth) · upgrade O(depth + locked nodes)",
      space: "O(n)",
      pseudocode: [
        "owner = [-1] * n                 # per-node lock state",
        "below = [0] * n                  # locked nodes in each subtree",
        "bump(node, d): walk to root, below[node] += d",
        "lock(num, user):",
        "    if owner[num] != -1: return False",
        "    owner[num] = user; bump(num, +1); return True",
        "unlock(num, user):",
        "    if owner[num] != user: return False",
        "    owner[num] = -1; bump(num, -1); return True",
        "upgrade(num, user):",
        "    if num or any ancestor has owner != -1: return False",
        "    if below[num] == 0: return False    # no locked descendant",
        "    stack = [num]",
        "    while stack: pop node",
        "        if below[node] == 0: continue   # prune",
        "        if owner[node] != -1: unlock it, bump(node, -1)",
        "        push children of node",
        "    return lock(num, user)",
      ],
      code: `class LockingTree:
    def __init__(self, parent):
        self.parent = parent
        self.children = [[] for _ in parent]
        for node, p in enumerate(parent):
            if p != -1: self.children[p].append(node)
        self.owner = [-1] * len(parent)    # -1 = unlocked
        self.below = [0] * len(parent)     # locked nodes in subtree

    def _bump(self, node, delta):
        while node != -1:
            self.below[node] += delta
            node = self.parent[node]

    def lock(self, num, user):
        if self.owner[num] != -1: return False
        self.owner[num] = user
        self._bump(num, 1)
        return True

    def unlock(self, num, user):
        if self.owner[num] != user: return False
        self.owner[num] = -1
        self._bump(num, -1)
        return True

    def upgrade(self, num, user):
        node = num
        while node != -1:                 # num and ancestors
            if self.owner[node] != -1: return False
            node = self.parent[node]
        if self.below[num] == 0: return False
        stack = [num]
        while stack:
            node = stack.pop()
            if self.below[node] == 0: continue   # prune empty subtrees
            if self.owner[node] != -1:
                self.owner[node] = -1
                self._bump(node, -1)
            stack.extend(self.children[node])
        return self.lock(num, user)`,
      steps: [
        {
          title: "One slot per node",
          body:
            "Instead of a dict, keep an `owner` array: `owner[v]` is the user id, or -1 when the node is free. A second array `below[v]` counts locked nodes inside v's subtree - that is what will let `upgrade` skip empty branches.\n\nBoth start empty: no node is locked.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            { kind: "array", label: "owner", values: [-1, -1, -1, -1, -1, -1, -1] },
            { kind: "array", label: "below", values: [0, 0, 0, 0, 0, 0, 0] },
          ],
        },
        {
          title: "lock(2, 2): lock + bump",
          body:
            "Locking writes the user into its slot, then walks from 2 to the root incrementing `below`: node 2 and its ancestor 0. Because the count is a running total, it is always exact.\n\n`below[2] = 1` means subtree(2) holds one lock - node 2 itself.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "array", label: "owner", values: [-1, -1, 2, -1, -1, -1, -1], states: { 2: "active" } },
            { kind: "array", label: "below", values: [1, 0, 1, 0, 0, 0, 0], states: { 0: "active", 2: "active" } },
          ],
        },
        {
          title: "unlock(2, 3) → false",
          body:
            "`owner[2]` is 2 but the caller is 3, so the guard rejects the call - no slot and no count changes.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            { kind: "array", label: "owner", values: [-1, -1, 2, -1, -1, -1, -1], states: { 2: "active" } },
            {
              kind: "vars",
              items: [
                { name: "owner[2]", value: "2" },
                { name: "user", value: "3" },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "unlock(2, 2) → true",
          body:
            "The user matches, so the slot resets to -1 and `below` is decremented along the same path: 2 and 0 return to 0.\n\nCounts only ever change by walking to the root, so they stay consistent.",
          pseudoLine: 9,
          codeLine: 24,
          visual: [
            { kind: "array", label: "owner", values: [-1, -1, -1, -1, -1, -1, -1], states: { 2: "found" } },
            { kind: "array", label: "below", values: [0, 0, 0, 0, 0, 0, 0] },
          ],
        },
        {
          title: "lock(4, 5)",
          body:
            "User 5 locks 4: `owner[4] = 5`, and `below` becomes 1 on 4, 1 and 0. Every ancestor now knows its subtree contains a lock.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "array", label: "owner", values: [-1, -1, -1, -1, 5, -1, -1], states: { 4: "active" } },
            { kind: "array", label: "below", values: [1, 1, 0, 0, 1, 0, 0], states: { 0: "active", 1: "active", 4: "active" } },
          ],
        },
        {
          title: "upgrade(0, 1): ancestors clear",
          body:
            "Walk from 0 upward: `owner[0]` is -1 and `parent[0]` is -1, so the ancestor test passes immediately.",
          pseudoLine: 11,
          codeLine: 30,
          visual: [
            {
              kind: "array",
              label: "tree (parent array)",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "array", label: "owner", values: [-1, -1, -1, -1, 5, -1, -1], states: { 0: "active", 4: "found" } },
          ],
        },
        {
          title: "below[0] = 1 → descend",
          body:
            "The O(1) descendant test: `below[0]` is 1, not 0, so some descendant is locked and the DFS starts. Pop 0 and push its children 1 and 2.",
          pseudoLine: 12,
          codeLine: 32,
          visual: [
            { kind: "array", label: "below", values: [1, 1, 0, 0, 1, 0, 0], states: { 0: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "2", state: "active" }, { value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "Prune subtree 2",
          body:
            "Pop 2: `below[2] = 0`, so `continue` skips its children entirely - nodes 5 and 6 are never visited. On a wide tree this is the win: empty branches cost one check, not a full traversal.",
          pseudoLine: 15,
          codeLine: 36,
          visual: [
            {
              kind: "array",
              label: "tree (parent array)",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 0: "visited", 2: "muted", 5: "muted", 6: "muted" },
            },
            { kind: "array", label: "below", values: [1, 1, 0, 0, 1, 0, 0], states: { 2: "muted", 5: "muted", 6: "muted" } },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 4: unlock + bump down",
          body:
            "Pop 1 and push 3 and 4. Pop 4: `owner[4]` is 5, so it is unlocked and `below` is decremented from 4 up to the root - 4, 1 and 0 all drop to 0.\n\nThen 3 is popped, `below[3]` is 0, skipped. The stack is empty.",
          pseudoLine: 16,
          codeLine: 39,
          visual: [
            { kind: "array", label: "owner", values: [-1, -1, -1, -1, -1, -1, -1], states: { 4: "found" } },
            { kind: "array", label: "below", values: [0, 0, 0, 0, 0, 0, 0], states: { 0: "active", 1: "active", 4: "active" } },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
          ],
        },
        {
          title: "Return lock(0, 1) → true",
          body:
            "At least one descendant was unlocked, so the last line simply locks 0 for user 1: `owner[0] = 1` and `below[0]` becomes 1 again.\n\nThe upgrade succeeded, and the whole output sequence is complete.",
          pseudoLine: 18,
          codeLine: 41,
          visual: [
            { kind: "array", label: "owner", values: [1, -1, -1, -1, -1, -1, -1], states: { 0: "found" } },
            { kind: "array", label: "below", values: [1, 0, 0, 0, 0, 0, 0], states: { 0: "active" } },
            {
              kind: "answer",
              label: "output",
              value: "[null, true, false, true, true, true, false]",
              sub: "lock/unlock stay O(depth); upgrade only visits non-empty subtrees",
            },
          ],
        },
      ],
    },
  ],
};
