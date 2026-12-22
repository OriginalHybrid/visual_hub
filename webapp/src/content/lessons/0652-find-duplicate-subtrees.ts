import type { Lesson } from "../../lib/types";

export const findDuplicateSubtrees: Lesson = {
  question: 652,
  statement:
    "Given the `root` of a binary tree, return all duplicate subtrees: for every kind of subtree that appears at least twice, return the root node of one occurrence (any one). Two subtrees are duplicates when they have the same structure and the same node values.",
  example: {
    input: "root = [1,2,3,4,null,2,4,null,null,4]",
    output: "[[2,4],[4]]",
    explanation:
      "The subtree 2 → 4 appears twice (under 1 and under 3), and the leaf 4 appears three times. Any order is accepted.",
  },
  tags: ["Hash Table", "Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "serialize-and-count",
      name: "Serialize + linear count",
      tagline: "Give every subtree a string, then count equal strings with a plain scan.",
      time: "O(n²)",
      space: "O(n·h)",
      pseudocode: [
        "def serialize(node):",
        '    if node is None: return "#"',
        '    return serialize(left) + "," + val + "," + serialize(right)',
        "def walk(node):                  # postorder",
        "    walk(node.left); walk(node.right)",
        "    entries.append((serialize(node), node))",
        "walk(root)",
        "serials = [s for s, _ in entries]",
        "for i, s in enumerate(serials):",
        "    if serials.count(s) > 1 and s not in serials[:i]:",
        "        result.append(entries[i][1])",
        "return result",
      ],
      code: `def find_duplicate_subtrees(root):
    entries = []

    def serialize(node):
        if not node:
            return "#"
        return serialize(node.left) + "," + str(node.val) + "," + serialize(node.right)

    def walk(node):
        if not node:
            return
        walk(node.left)
        walk(node.right)
        entries.append((serialize(node), node))

    walk(root)
    serials = [s for s, _ in entries]
    result = []
    for i, s in enumerate(serials):
        if serials.count(s) > 1 and s not in serials[:i]:
            result.append(entries[i][1])
    return result`,
      steps: [
        {
          title: "Every subtree gets a string",
          body:
            "A subtree is fully described by its shape and its values. Serialize it: `#` for an empty child, otherwise `left,val,right` - so two subtrees are duplicates exactly when their strings are equal.\n\nThe walk is postorder, so both children are serialized before their parent and the parent can reuse their strings.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 0: "active" },
              caption: "∅ = missing child · small labels are paths from the root",
            },
            { kind: "vars", items: [{ name: "entries", value: "[]" }] },
          ],
        },
        {
          title: "First leaf: 4",
          body:
            "Postorder reaches the 4 at `L.L` first - it has no children. Both sides serialize to `#`, so its key is `4(#,#)`.\n\nOne `(key, node)` entry is stored. Nothing is counted yet; the list just grows.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "4" },
                { name: "left", value: "#" },
                { name: "right", value: "#" },
                { name: "key", value: "4(#,#)", state: "new" },
              ],
            },
            { kind: "array", label: "serials", values: ["4(#,#)"], states: { 0: "active" } },
          ],
        },
        {
          title: "Node 2 reuses the child key",
          body:
            "Back at the 2 on `L`: its left child already returned `4(#,#)` and its right child is empty → `#`. Glue them: `2(4(#,#),#)`.\n\nThe list now holds two strings - still no comparison has happened.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 1: "active", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4(#,#)" },
                { name: "node.val", value: "2" },
                { name: "right", value: "#" },
                { name: "key", value: "2(4(#,#),#)", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "serials",
              values: ["4(#,#)", "2(4(#,#),#)"],
              states: { 0: "muted", 1: "active" },
            },
          ],
        },
        {
          title: "Walk done: seven strings",
          body:
            "The full postorder is `L.L, L, R.L.L, R.L, R.R, R, root`. Look at the repeats: `4(#,#)` appears three times and `2(4(#,#),#)` twice.\n\nBut nothing has been counted yet. The second half of the algorithm scans this list for each entry.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 5: "visited", 6: "visited", 9: "visited" },
            },
            {
              kind: "array",
              label: "serials",
              values: [
                "4(#,#)",
                "2(4(#,#),#)",
                "4(#,#)",
                "2(4(#,#),#)",
                "4(#,#)",
                "3(2(4(#,#),#),4(#,#))",
                "1(2(4(#,#),#),3(2(4(#,#),#),4(#,#)))",
              ],
              indexLabels: ["L.L", "L", "R.L.L", "R.L", "R.R", "R", "root"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare", 5: "muted", 6: "muted" },
              caption: "repeated strings are highlighted",
            },
          ],
        },
        {
          title: "Count 4(#,#): three copies",
          body:
            "`serials.count(\"4(#,#)\")` scans the whole list → 3. It is more than 1, and this is the first occurrence (`s not in serials[:0]` is always true), so the node stored with it is reported.\n\nLater copies of the same string are skipped by the `not in serials[:i]` check - each shape is reported once.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "serials",
              values: [
                "4(#,#)",
                "2(4(#,#),#)",
                "4(#,#)",
                "2(4(#,#),#)",
                "4(#,#)",
                "3(2(4(#,#),#),4(#,#))",
                "1(2(4(#,#),#),3(2(4(#,#),#),4(#,#)))",
              ],
              indexLabels: ["L.L", "L", "R.L.L", "R.L", "R.R", "R", "root"],
              states: { 0: "active", 2: "compare", 4: "compare", 1: "muted", 5: "muted", 6: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "s", value: "4(#,#)" },
                { name: "serials.count(s)", value: "3", state: "found" },
              ],
            },
            { kind: "array", label: "result (nodes)", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "Count 2(4(#,#),#): two copies",
          body:
            "At index 1 the same scan gives 2 - the string sits at indexes 1 and 3. The first occurrence reports the 2 at `L`.\n\nThe remaining strings `3(...)` and the root key appear exactly once, so they will be skipped.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "serials",
              values: [
                "4(#,#)",
                "2(4(#,#),#)",
                "4(#,#)",
                "2(4(#,#),#)",
                "4(#,#)",
                "3(2(4(#,#),#),4(#,#))",
                "1(2(4(#,#),#),3(2(4(#,#),#),4(#,#)))",
              ],
              indexLabels: ["L.L", "L", "R.L.L", "R.L", "R.R", "R", "root"],
              states: { 1: "active", 3: "compare", 0: "muted", 2: "muted", 4: "muted", 5: "muted", 6: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "s", value: "2(4(#,#),#)" },
                { name: "serials.count(s)", value: "2", state: "found" },
              ],
            },
            { kind: "array", label: "result (nodes)", values: [4, 2], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Singletons are skipped",
          body:
            "For the unique keys the count is 1, so no node is reported. The scan compared every string with every other one - that is the O(n²) part, and the reason this version is only the warm-up.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "s", value: "3(2(4(#,#),#),4(#,#))" },
                { name: "serials.count(s)", value: "1", state: "muted" },
                { name: "decision", value: "skip", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "[[2,4],[4]]", sub: "one node per duplicated shape · order may differ" },
          ],
        },
      ],
    },
    {
      id: "serialize-hash",
      name: "Serialize + hash map",
      tagline: "Build each key once during a postorder walk and keep a running count in a dictionary.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def serialize(node):",
        '    if node is None: return "#"',
        "    left  = serialize(node.left)      # children first",
        "    right = serialize(node.right)",
        '    key = val + "(" + left + "," + right + ")"',
        "    count[key] += 1",
        "    if count[key] == 2: result.append(node)",
        "    return key",
        "serialize(root)",
        "return result",
      ],
      code: `def find_duplicate_subtrees(root):
    count = {}
    result = []

    def serialize(node):
        if not node:
            return "#"
        left = serialize(node.left)
        right = serialize(node.right)
        key = str(node.val) + "(" + left + "," + right + ")"
        count[key] = count.get(key, 0) + 1
        if count[key] == 2:
            result.append(node)
        return key

    serialize(root)
    return result`,
      steps: [
        {
          title: "Children first: serialize(1)",
          body:
            "The key of a node is built from its children's keys - so `serialize` must go all the way down before it can build anything.\n\nThe dictionary `count` will map each key to how many nodes produced it.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 0: "active" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "serialize", args: "node=1 (root)", state: "active" }] },
            { kind: "hash", label: "count", entries: [], emptyHint: "no keys yet" },
          ],
        },
        {
          title: "Dive left: serialize(2)",
          body:
            "Line 8 asks for the left child first: `serialize(1.left)` pushes a frame for 2 while 1 waits.\n\nNothing has been counted yet - we are still descending.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "serialize", args: "node=2 (L)", state: "active" },
                { name: "serialize", args: "node=1 (root)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "no keys yet" },
          ],
        },
        {
          title: "Dive again: serialize(4)",
          body:
            "Same move from 2: its left child is 4. Three frames are stacked now, and 4 is a leaf - the first node that can build a key.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 0: "visited", 1: "visited", 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "serialize", args: "node=4 (L.L)", state: "active" },
                { name: "serialize", args: "node=2 (L)", state: "waiting" },
                { name: "serialize", args: "node=1 (root)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "no keys yet" },
          ],
        },
        {
          title: "Leaf 4 → key 4(#,#), count 1",
          body:
            "At 4 both children are `None`, so `left = right = \"#\"`. Glue them with the value: `4(#,#)`.\n\nThis key is new, so `count` gets its first entry with value 1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "#" },
                { name: "node.val", value: "4" },
                { name: "right", value: "#" },
                { name: "key", value: "4(#,#)", state: "new" },
              ],
            },
            { kind: "hash", label: "count", entries: [{ key: "4(#,#)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Node 2 → key 2(4(#,#),#)",
          body:
            "Back in frame 2: `left` is the key 4 just returned, `right` is `#` (no right child). Key: `2(4(#,#),#)`.\n\nAgain a new key → count 1. Two different keys are stored now.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 3: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "serialize", args: "node=2 (L)", state: "active" },
                { name: "serialize", args: "node=1 (root)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "4(#,#)", value: "1" },
                { key: "2(4(#,#),#)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Next 4 leaf: count 1 → 2 → append",
          body:
            "Postorder moves into the right side of 3. The leaf at `R.L.L` serializes to the same `4(#,#)` as before, so the key is already in the map with count 1.\n\nCompute the new count first: 1 + 1 = 2. The condition `count[key] == 2` fires and the node is appended to `result`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 0: "visited", 1: "visited", 3: "visited", 9: "active" },
            },
            { kind: "calc", label: "count[key] = 1 + 1", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "equals 2 → append" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "4(#,#)", value: "2", state: "found" },
                { key: "2(4(#,#),#)", value: "1" },
              ],
            },
            { kind: "array", label: "result (nodes)", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "Node 2 at R.L: count 2 → append",
          body:
            "The 2 at `R.L` builds `2(4(#,#),#)` - identical to the earlier 2, because its left child is the same 4 leaf. Count 1 + 1 = 2 → append.\n\nBoth duplicated shapes are now in `result`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 0: "visited", 1: "visited", 9: "visited", 5: "active" },
            },
            { kind: "calc", label: "count[key] = 1 + 1", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "equals 2 → append" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "4(#,#)", value: "2" },
                { key: "2(4(#,#),#)", value: "2", state: "found" },
              ],
            },
            { kind: "array", label: "result (nodes)", values: [4, 2], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Third 4 leaf: count 3, no append",
          body:
            "The leaf at `R.R` is another `4(#,#)`. The count becomes 3, and `count[key] == 2` is now False - this shape was already reported once.\n\nThat guard is what keeps the answer free of repeats.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 9: "visited", 6: "active" },
            },
            { kind: "calc", label: "count[key] = 2 + 1", left: "2", op: "+", right: "1", result: "3", verdictText: "3 ≠ 2 → skip" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "4(#,#)", value: "3", state: "found" },
                { key: "2(4(#,#),#)", value: "2" },
              ],
            },
            { kind: "array", label: "result (nodes)", values: [4, 2], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Node 3 and root: new keys",
          body:
            "Node 3 glues `2(4(#,#),#)` and `4(#,#)` into `3(2(4(#,#),#),4(#,#))`; the root glues the two big keys into its own. Both are unique → count 1, no appends.\n\nEvery node was serialized exactly once.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 2: "visited", 0: "active" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "4(#,#)", value: "3" },
                { key: "2(4(#,#),#)", value: "2" },
                { key: "3(2(4(#,#),#),4(#,#))", value: "1", state: "new" },
                { key: "1(2(4(#,#),#),3(2(4(#,#),#),4(#,#)))", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return both duplicates",
          body:
            "`result` holds one node per duplicated shape: the 4 (also the child of `2 → 4`) and the 2 whose left child is 4.\n\nEach node is serialized once and each key is looked up once → O(n) time.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "count (final)",
              entries: [
                { key: "4(#,#)", value: "3", state: "found" },
                { key: "2(4(#,#),#)", value: "2", state: "found" },
                { key: "3(2(4(#,#),#),4(#,#))", value: "1" },
                { key: "1(2(4(#,#),#),3(2(4(#,#),#),4(#,#)))", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "[[2,4],[4]]", sub: "O(n) time · O(n) space · order may differ" },
          ],
        },
      ],
    },
    {
      id: "interned-ids",
      name: "Interned IDs",
      tagline: "Replace every distinct shape by a small integer id: the table never stores long strings.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def intern(node):",
        "    if node is None: return -1        # empty subtree = one shared id",
        "    left  = intern(node.left)",
        "    right = intern(node.right)",
        "    key = (val, left, right)          # shape = value + child ids",
        "    if key is new: ids[key] = next id",
        "    node_id = ids[key]",
        "    count[node_id] += 1",
        "    if count[node_id] == 2: result.append(node)",
        "    return node_id",
        "intern(root); return result",
      ],
      code: `def find_duplicate_subtrees(root):
    ids, count, result = {}, {}, []

    def intern(node):
        if not node:
            return -1
        left = intern(node.left)
        right = intern(node.right)
        key = (node.val, left, right)
        if key not in ids:
            ids[key] = len(ids)
        node_id = ids[key]
        count[node_id] = count.get(node_id, 0) + 1
        if count[node_id] == 2:
            result.append(node)
        return node_id

    intern(root)
    return result`,
      steps: [
        {
          title: "Same shape → same id",
          body:
            "Instead of long strings, give every distinct subtree shape an integer id. A shape is the tuple `(val, left_id, right_id)`, and `-1` is the single id shared by every empty child.\n\n`ids` maps tuples to ids; `count` counts how many nodes share an id.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 0: "active" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "intern", args: "node=1 (root)", state: "active" }] },
            { kind: "hash", label: "ids", entries: [], emptyHint: "no shapes yet" },
            { kind: "hash", label: "count", entries: [], emptyHint: "no ids yet" },
          ],
        },
        {
          title: "Leaf 4: key (4, -1, -1) is new",
          body:
            "The leftmost leaf has no children, so `left = right = -1`. Compute the key: `(4, -1, -1)`.\n\nIt is not in `ids`, so it gets the next id, 0. Then `count[0]` becomes 1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "-1" },
                { name: "right", value: "-1" },
                { name: "key", value: "(4, -1, -1)", state: "new" },
              ],
            },
            { kind: "hash", label: "ids", entries: [{ key: "(4, -1, -1)", value: "0", state: "new" }] },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Node 2: key (2, 0, -1) → id 1",
          body:
            "The 2 at `L` has left child id 0 (the 4) and no right child (-1): key `(2, 0, -1)`.\n\nNew tuple → id 1. Its count starts at 1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 3: "visited", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "-1" },
                { name: "key", value: "(2, 0, -1)", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "ids",
              entries: [
                { key: "(4, -1, -1)", value: "0" },
                { key: "(2, 0, -1)", value: "1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Next 4 leaf: id 0 → count 2 → append",
          body:
            "The leaf at `R.L.L` produces `(4, -1, -1)` again. The tuple is already in `ids` → id 0, no new entry.\n\nCount 0 goes 1 → 2, so the node is appended to `result`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 0: "visited", 1: "visited", 9: "active" },
            },
            { kind: "calc", label: "count[0] = 1 + 1", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "equals 2 → append" },
            { kind: "hash", label: "ids", entries: [{ key: "(4, -1, -1)", value: "0", state: "found" }] },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "2", state: "found" }] },
            { kind: "array", label: "result (nodes)", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "Node 2 again: id 1 → count 2 → append",
          body:
            "Same story: `(2, 0, -1)` → id 1, count 1 → 2 → append. The tuple encodes the whole shape, so equal tuples really mean duplicate subtrees.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 9: "visited", 5: "active" },
            },
            { kind: "calc", label: "count[1] = 1 + 1", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "equals 2 → append" },
            { kind: "hash", label: "ids", entries: [{ key: "(2, 0, -1)", value: "1", state: "found" }] },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "2", state: "found" }] },
            { kind: "array", label: "result (nodes)", values: [4, 2], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Third 4 leaf: count 3, no append",
          body:
            "`(4, -1, -1)` → id 0 again, but the count becomes 3 - only the transition to exactly 2 appends.\n\nEach shape is reported once.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 5: "visited", 6: "active" },
            },
            { kind: "calc", label: "count[0] = 2 + 1", left: "2", op: "+", right: "1", result: "3", verdictText: "3 ≠ 2 → skip" },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "3", state: "found" }] },
            { kind: "array", label: "result (nodes)", values: [4, 2], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Node 3 and root get ids 2 and 3",
          body:
            "`(3, 1, 0)` is new → id 2. Then the root: left id 1, right id 2 → `(1, 1, 2)` → id 3.\n\nBoth counts are 1 - nothing new to report.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "∅", 2, 4, "∅", "∅", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R", "L.L.L", "L.L.R", "R.L.L"],
              states: { 2: "visited", 0: "active" },
            },
            {
              kind: "hash",
              label: "ids",
              entries: [
                { key: "(4, -1, -1)", value: "0" },
                { key: "(2, 0, -1)", value: "1" },
                { key: "(3, 1, 0)", value: "2", state: "new" },
                { key: "(1, 1, 2)", value: "3", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "3" },
                { key: "1", value: "2" },
                { key: "2", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return both duplicates",
          body:
            "Same answer as the string version, but the table stores small integers: at most n tuples and n ids, so space stays O(n) even for a very skewed tree.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "[[2,4],[4]]", sub: "O(n) time · O(n) space in ids · order may differ" },
          ],
        },
      ],
    },
  ],
};
