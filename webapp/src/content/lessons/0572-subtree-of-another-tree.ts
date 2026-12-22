import type { Lesson } from "../../lib/types";

export const subtreeOfAnotherTree: Lesson = {
  question: 572,
  statement:
    "Given the roots of two binary trees `root` and `subRoot`, return true if `subRoot` is a subtree of `root`: some node of `root` has exactly the same structure and values as `subRoot`, including all descendants. Return false otherwise.",
  example: {
    input: "root = [3,4,5,1,2], subRoot = [4,1,2]",
    output: "true",
    explanation: "Node 4 in root has children 1 and 2 - exactly subRoot.",
  },
  tags: ["Tree", "Depth-First Search", "String Matching", "Binary Tree"],
  approaches: [
    {
      id: "match-every-node",
      name: "Match at every node",
      tagline: "Try each node of root as the top of the subtree and compare both trees fully.",
      time: "O(m·n)",
      space: "O(h)",
      pseudocode: [
        "def same(a, b):",
        "    if a is None and b is None: return True",
        "    if a is None or b is None: return False",
        "    return a.val == b.val and same(a.left, b.left) and same(a.right, b.right)",
        "def has_subtree(node, sub):",
        "    if node is None: return False",
        "    if same(node, sub): return True",
        "    return has_subtree(node.left, sub) or has_subtree(node.right, sub)",
        "return has_subtree(root, sub_root)",
      ],
      code: `def is_subtree(root, sub_root):
    def same(a, b):
        if not a and not b:
            return True
        if not a or not b:
            return False
        return (a.val == b.val
                and same(a.left, b.left)
                and same(a.right, b.right))

    def has_subtree(node, sub):
        if not node:
            return False
        return (same(node, sub)
                or has_subtree(node.left, sub)
                or has_subtree(node.right, sub))

    return has_subtree(root, sub_root)`,
      steps: [
        {
          title: "Two nested questions",
          body:
            "`same(a, b)` answers the strict question: are these two trees identical in shape and values? `has_subtree(node, sub)` answers the loose one: does `sub` appear anywhere at or below `node`?\n\nEvery node of `root` is a candidate, so `has_subtree` calls `same` and, on failure, recurses into both children.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "root",
              values: [3, 4, 5, 1, 2],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active" },
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            {
              kind: "array",
              label: "subRoot",
              values: [4, 1, 2],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "has_subtree(3, 4)", state: "active" }],
            },
          ],
        },
        {
          title: "Candidate 3 vs 4 → mismatch",
          body:
            "Start at the root. `same(3, 4)` compares values first: `3 == 4` is false, so it returns false without looking at children.\n\nThat kills the root as a candidate; `has_subtree` must try its children.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "root",
              values: [3, 4, 5, 1, 2],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "subRoot",
              values: [4, 1, 2],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "3", op: "==", right: "4", result: "False" },
          ],
        },
        {
          title: "Descend left: try node 4",
          body:
            "`same` failed at 3, so the `or` chain moves to `has_subtree(node.left, sub)` - node 4. This is the whole search: one failed candidate, then the next.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "root",
              values: [3, 4, 5, 1, 2],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "array",
              label: "subRoot",
              values: [4, 1, 2],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "has_subtree(4, 4)", state: "active" },
                { name: "has_subtree(3, 4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "4 == 4 → compare children",
          body:
            "Now `same(4, sub)` gets past the value check: `4 == 4`. That does not settle it - identical roots are not enough. Both left children and both right children must match too.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "root",
              values: [3, 4, 5, 1, 2],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 1: "active", 3: "compare", 4: "compare" },
            },
            {
              kind: "array",
              label: "subRoot",
              values: [4, 1, 2],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active", 1: "compare", 2: "compare" },
            },
            {
              kind: "calc",
              left: "4",
              op: "==",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "values match → check children",
            },
          ],
        },
        {
          title: "Left pair: same(1, 1) → true",
          body:
            "Left children are both 1 → equal; both have no children, so the recursive calls hit `same(None, None)` which returns true. The left side is identical.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "root",
              values: [3, 4, 5, 1, 2],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 3: "active" },
            },
            {
              kind: "array",
              label: "subRoot",
              values: [4, 1, 2],
              indexLabels: ["root", "L", "R"],
              states: { 1: "active" },
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "both are leaves",
            },
          ],
        },
        {
          title: "Right pair: same(2, 2) → true",
          body:
            "Right children are both 2, again both leaves: `2 == 2` and two `same(None, None)` calls return true.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "root",
              values: [3, 4, 5, 1, 2],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 4: "active" },
            },
            {
              kind: "array",
              label: "subRoot",
              values: [4, 1, 2],
              indexLabels: ["root", "L", "R"],
              states: { 2: "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "both are leaves",
            },
          ],
        },
        {
          title: "All matched → return true",
          body:
            "`same(4, sub)` = true and true and true → true, so `has_subtree` returns true immediately. The answer is true.\n\nThe cost: in the worst case (a big root, no match) every node of root runs a full comparison of sub - O(m·n).",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "root",
              values: [3, 4, 5, 1, 2],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 1: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "node 4 matches subRoot" },
          ],
        },
      ],
    },
    {
      id: "serialize-substring",
      name: "Serialize + substring",
      tagline: "Turn both trees into preorder strings with null markers, then just search for one inside the other.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "def serialize(node):",
        '    if node is None: return "#,"',
        '    return str(node.val) + "," + serialize(node.left) + serialize(node.right)',
        'sub_s = "," + serialize(sub_root)',
        'root_s = "," + serialize(root)',
        "return sub_s in root_s",
      ],
      code: `def is_subtree(root, sub_root):
    def serialize(node):
        if not node:
            return "#,"
        return (str(node.val) + ","
                + serialize(node.left)
                + serialize(node.right))

    sub_s = "," + serialize(sub_root)
    root_s = "," + serialize(root)
    return sub_s in root_s`,
      steps: [
        {
          title: "Preorder with null markers",
          body:
            "Serializing a tree as preorder tokens - value, then left, then right, with `#` for every missing child - captures shape and values exactly. Then subRoot is a subtree iff its string is a **contiguous block** of root's string.\n\nSeparators matter twice: without commas 1 and 12 would blur together, and one leading comma on each full string stops `4` from matching inside `14`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "root",
              values: [3, 4, 5, 1, 2],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "subRoot",
              values: [4, 1, 2],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "subRoot → 4,1,#,#,2,#,#,",
          body:
            "Walk subRoot: write 4, then its left (1, then # # for its children), then its right (2, then # #). Every token ends with a comma, and the full string gets one leading comma: `,4,1,#,#,2,#,#,`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sub_s tokens",
              values: ["4", "1", "#", "#", "2", "#", "#"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
              caption: "tokens shown without their trailing commas",
            },
            { kind: "vars", items: [{ name: "sub_s", value: ",4,1,#,#,2,#,#," }] },
          ],
        },
        {
          title: "root → ,3,4,...,5,#,#,",
          body:
            "The same walk on root: 3, then the whole left subtree `4,1,#,#,2,#,#,`, then 5 with two Nones. The subRoot block is already visible inside it - token positions 1 to 7.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "root_s tokens",
              values: ["3", "4", "1", "#", "#", "2", "#", "#", "5", "#", "#"],
              window: { from: 1, to: 7 },
              caption: "the string is ,3,4,1,#,#,2,#,#,5,#,#,",
            },
            { kind: "vars", items: [{ name: "root_s", value: ",3,4,1,#,#,2,#,#,5,#,#," }] },
          ],
        },
        {
          title: "Search: sub_s in root_s",
          body:
            "Python's `in` slides the 7-token block along the 11-token string. At offset 1 every token lines up: 4 = 4, 1 = 1, # = #, # = #, 2 = 2, # = #, # = #.\n\nOne mismatch anywhere would move the block on; here all seven agree.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "root_s tokens",
              values: ["3", "4", "1", "#", "#", "2", "#", "#", "5", "#", "#"],
              window: { from: 1, to: 7 },
              states: { 0: "muted", 1: "compare", 2: "compare", 3: "compare", 4: "compare", 5: "compare", 6: "compare", 7: "compare" },
            },
            {
              kind: "calc",
              left: "sub_s",
              op: "in",
              right: "root_s",
              result: "True",
              verdict: "match",
              verdictText: "found at token offset 1",
            },
          ],
        },
        {
          title: "Contrast: one extra child → false",
          body:
            "With root = [3,4,5,1,2,null,null,null,null,0], node 2 gains a left child 0, so root's tokens read `2,0,#,#,#,`. The block `4,1,#,#,2,#,#,` no longer appears → false.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "root_s tokens (contrast)",
              values: ["3", "4", "1", "#", "#", "2", "0", "#", "#", "#", "5", "#", "#"],
              states: { 5: "active", 6: "compare" },
              caption: "after 2 comes 0, not # - the block breaks",
            },
            { kind: "calc", left: "sub_s", op: "in", right: "root_s", result: "False" },
          ],
        },
        {
          title: "Return true",
          body:
            "A block match means some node's subtree serializes identically - node 4 here - so the answer is true.\n\nThe catch: building both strings costs O(m + n), but substring search can degrade to O(m·n) in the worst case.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(m + n) average · O(m + n) space" },
          ],
        },
      ],
    },
    {
      id: "subtree-ids",
      name: "Subtree IDs",
      tagline: "Give every subtree a canonical id from (value, left id, right id) - equal trees get equal ids.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "ids = {}                  # (value, left id, right id) -> unique id",
        "def code(node, seen):",
        "    if node is None: return 0",
        "    left = code(node.left, seen)",
        "    right = code(node.right, seen)",
        "    key = (node.val, left, right)",
        "    ids.setdefault(key, len(ids) + 1)",
        "    seen.append(ids[key])",
        "    return ids[key]",
        "target = code(sub_root, [])",
        "seen = []",
        "code(root, seen)",
        "return target in seen",
      ],
      code: `def is_subtree(root, sub_root):
    ids = {}

    def code(node, seen):
        if not node:
            return 0
        left = code(node.left, seen)
        right = code(node.right, seen)
        key = (node.val, left, right)
        if key not in ids:
            ids[key] = len(ids) + 1
        seen.append(ids[key])
        return ids[key]

    target = code(sub_root, [])
    seen = []
    code(root, seen)
    return target in seen`,
      steps: [
        {
          title: "Fingerprint every subtree",
          body:
            "A subtree's identity is fully determined by `(value, left id, right id)`. Give each distinct triple a unique integer id - equal subtrees then get equal ids. `None` is id 0.\n\nBuild the ids bottom-up: children finish before their parent's key is assembled.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "ids", entries: [], emptyHint: "empty - None is id 0" },
            { kind: "vars", items: [{ name: "None", value: "0" }] },
          ],
        },
        {
          title: "subRoot leaves: 1 and 2",
          body:
            "Post-order on subRoot: leaf 1 → key `(1,0,0)`, new → id 1. Leaf 2 → `(2,0,0)`, new → id 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "subRoot",
              values: [4, 1, 2],
              indexLabels: ["root", "L", "R"],
              states: { 1: "active" },
            },
            {
              kind: "hash",
              label: "ids",
              entries: [
                { key: "(1,0,0)", value: "1", state: "new" },
                { key: "(2,0,0)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "subRoot root: (4,1,2) → id 3",
          body:
            "Node 4 combines the two ids: `(4, 1, 2)`. New triple → id 3. This id is the `target`: subRoot's fingerprint.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "subRoot",
              values: [4, 1, 2],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "ids",
              entries: [
                { key: "(1,0,0)", value: "1" },
                { key: "(2,0,0)", value: "2" },
                { key: "(4,1,2)", value: "3", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "target", value: "3", state: "found" }] },
          ],
        },
        {
          title: "root leaves reuse ids 1 and 2",
          body:
            "Now walk root the same way. Leaf 1 gives `(1,0,0)` - already known → id 1, no new entry. Leaf 2 → id 2.\n\nEach id is appended to `seen` as it is computed.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "root",
              values: [3, 4, 5, 1, 2],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 3: "active", 4: "active" },
            },
            {
              kind: "hash",
              label: "ids",
              entries: [
                { key: "(1,0,0)", value: "1", state: "found" },
                { key: "(2,0,0)", value: "2", state: "found" },
                { key: "(4,1,2)", value: "3" },
              ],
            },
            { kind: "vars", items: [{ name: "seen", value: "[1, 2]" }] },
          ],
        },
        {
          title: "Node 4: (4,1,2) → 3 = target",
          body:
            "Node 4's children are 1 and 2 → key `(4,1,2)` → the dictionary already has it → id 3. Compare with the target: `3 == 3` → match found.\n\nThe code keeps walking (it could stop early, but does not need to).",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "root",
              values: [3, 4, 5, 1, 2],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 1: "active", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "ids",
              entries: [{ key: "(4,1,2)", value: "3", state: "found" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "subtree found",
            },
            { kind: "vars", items: [{ name: "seen", value: "[1, 2, 3]" }] },
          ],
        },
        {
          title: "Node 5 → id 4; root 3 → id 5",
          body:
            "Node 5 is a new leaf: `(5,0,0)` → id 4. The root combines `(3, 3, 4)` → id 5.\n\n`seen` is now [1, 2, 3, 4, 5] - every subtree id in root.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "ids",
              entries: [
                { key: "(5,0,0)", value: "4", state: "new" },
                { key: "(3,3,4)", value: "5", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "seen", value: "[1, 2, 3, 4, 5]" }] },
          ],
        },
        {
          title: "3 in seen → return true",
          body:
            "The target fingerprint 3 was seen among root's subtrees, so subRoot really is a subtree. Return true.\n\nWith the extra child 0, node 2's key gains a left id, so node 4's key is no longer `(4,1,2)` - never 3 → false.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "ids (final)",
              entries: [
                { key: "(1,0,0)", value: "1" },
                { key: "(2,0,0)", value: "2" },
                { key: "(4,1,2)", value: "3" },
                { key: "(5,0,0)", value: "4" },
                { key: "(3,3,4)", value: "5" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(m + n) time · O(m + n) space" },
          ],
        },
      ],
    },
  ],
};
