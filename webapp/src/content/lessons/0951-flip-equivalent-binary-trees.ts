import type { CellState, Lesson, TreeNodeSpec } from "../../lib/types";

/** root1 = [1, 2, 3, 4, 5, 6, null, null, null, 7, 8], drawn as a tree. */
const root1Nodes: TreeNodeSpec[] = [
  { label: "1" },
  { label: "2", parent: 0, side: "L" },
  { label: "3", parent: 0, side: "R" },
  { label: "4", parent: 1, side: "L" },
  { label: "5", parent: 1, side: "R" },
  { label: "6", parent: 2, side: "L" },
  { label: "7", parent: 4, side: "L" },
  { label: "8", parent: 4, side: "R" },
];

/** root2 = [1, 3, 2, null, 6, 4, 5, null, null, null, null, 8, 7], drawn as a tree. */
const root2Nodes: TreeNodeSpec[] = [
  { label: "1" },
  { label: "3", parent: 0, side: "L" },
  { label: "2", parent: 0, side: "R" },
  { label: "6", parent: 1, side: "R" },
  { label: "4", parent: 2, side: "L" },
  { label: "5", parent: 2, side: "R" },
  { label: "8", parent: 5, side: "L" },
  { label: "7", parent: 5, side: "R" },
];

/** A tree widget: node states keyed by node index, plus optional pointers and caption. */
const tree = (
  nodes: TreeNodeSpec[],
  label: string,
  states: Record<number, CellState> = {},
  pointers?: { name: string; node: number }[],
  caption?: string,
) => ({
  kind: "tree" as const,
  label,
  nodes: nodes.map((node, i) => (states[i] ? { ...node, state: states[i] } : node)),
  ...(pointers ? { pointers } : {}),
  ...(caption ? { caption } : {}),
});

export const flipEquivalentBinaryTrees: Lesson = {
  question: 951,
  statement:
    "Given the roots of two binary trees `root1` and `root2`, return `true` if they are flip equivalent. A flip swaps a node's left and right children, and you may flip any nodes any number of times. Two trees are flip equivalent if some sequence of flips turns one into the other.",
  example: {
    input:
      "root1 = [1,2,3,4,5,6,null,null,null,7,8]\nroot2 = [1,3,2,null,6,4,5,null,null,null,null,8,7]",
    output: "true",
    explanation: "Flipping the nodes with values 1, 3 and 5 in root2 makes it identical to root1.",
  },
  tags: ["Tree", "Binary Tree", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "normalize-signature",
      name: "Normalize + compare",
      tagline: "Flips reorder children freely, so sort every node's children into a fixed order and compare the two signatures.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def signature(node, out):",
        "    if node is empty: append \"#\"; return",
        "    append node.val",
        "    kids = [left, right] sorted by value (empty first)",
        "    signature(kids[0], out)",
        "    signature(kids[1], out)",
        "flip_equiv: return signature(root1) == signature(root2)",
      ],
      code: `def flip_equiv(root1, root2):
    return signature(root1, []) == signature(root2, [])
def signature(node, out):
    if not node:
        out.append("#")
        return out
    out.append(node.val)
    kids = sorted([node.left, node.right], key=lambda k: -1 if k is None else k.val)
    signature(kids[0], out)
    signature(kids[1], out)
    return out`,
      steps: [
        {
          title: "Normalize instead of searching",
          body:
            "A flip swaps a node's two children, and any node may be flipped any number of times - so two trees are flip-equivalent exactly when children can be reordered freely at every node.\n\nThat suggests a canonical form: always write children in a fixed order (empty first, then smaller value) and serialize the tree. Equivalent trees produce identical signatures.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            tree(root1Nodes, "root1", {}, undefined, "same tree as [1, 2, 3, 4, 5, 6, null, null, null, 7, 8]"),
            tree(root2Nodes, "root2", {}, undefined, "same tree as [1, 3, 2, null, 6, 4, 5, null, null, null, null, 8, 7]"),
            {
              kind: "vars",
              items: [{ name: "canonical order", value: "empty first, then smaller value" }],
            },
          ],
        },
        {
          title: "root1: write 1 first",
          body:
            "Pre-order walk of root1: node `1` (the root) is appended, then its two subtrees are walked. The root is the first token of the signature.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            tree(root1Nodes, "root1", { 0: "active" }, [{ name: "node", node: 0 }]),
            {
              kind: "vars",
              items: [{ name: "signature", value: "1 …" }],
            },
          ],
        },
        {
          title: "root1: children 2, 3 already sorted",
          body:
            "At node 1 the children are `2` (left) and `3` (right); 2 < 3, so the order is kept. Deeper: node 2 has `4, 5` and node 5 has `7, 8` - both already sorted.\n\nroot1 grows as `1 2 4 # # 5 7 # # 8 # #`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            tree(
              root1Nodes,
              "root1",
              { 0: "visited", 1: "active", 2: "compare", 3: "active", 4: "compare", 6: "active", 7: "compare" },
              undefined,
              "every pair is compared before it is written",
            ),
            {
              kind: "vars",
              items: [
                { name: "2's kids", value: "4 < 5 → keep" },
                { name: "5's kids", value: "7 < 8 → keep" },
              ],
            },
          ],
        },
        {
          title: "root2: children 3, 2 → 2 first",
          body:
            "Now root2. Its root is also 1, but the children are `3` (left) and `2` (right). Sorted, `2` comes first - exactly the order root1 used.\n\nThis is the flip, done on paper: no node was touched, the children were simply written in a fixed order.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            tree(root2Nodes, "root2", { 0: "visited", 1: "compare", 2: "active" }, [{ name: "node", node: 0 }]),
            {
              kind: "calc",
              label: "sort the children",
              left: "3",
              op: "vs",
              right: "2",
              result: "2, 3",
              verdictText: "smaller value is written first",
            },
          ],
        },
        {
          title: "root2: 5's children 8, 7 → 7 first",
          body:
            "Deeper in root2, node 5 has children `8` (left) and `7` (right). Sorted: `7` then `8`, matching root1's `7, 8`.\n\nEvery out-of-order pair gets normalized the same way.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            tree(root2Nodes, "root2", { 5: "visited", 6: "compare", 7: "active" }, [{ name: "node 5", node: 5 }]),
            {
              kind: "vars",
              items: [
                { name: "children", value: "8, 7" },
                { name: "written", value: "7, 8", state: "found" },
              ],
            },
          ],
        },
        {
          title: "root2: node 3 has one child",
          body:
            "Node 3 has a right child `6` and no left child. Empty sorts first, so the signature writes `#` before `6`.\n\nroot1's node 3 is in the same situation (only child 6), and root1 also writes `3 # 6 # #`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            tree(root2Nodes, "root2", { 1: "visited", 3: "active" }, [{ name: "node 3", node: 1 }]),
            {
              kind: "vars",
              items: [
                { name: "children", value: "None, 6" },
                { name: "written", value: "#, 6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Signatures identical → True",
          body:
            "root1: `1 2 4 # # 5 7 # # 8 # # 3 # 6 # #`\nroot2: `1 2 4 # # 5 7 # # 8 # # 3 # 6 # #`\n\nSame sequence, so the two trees are flip equivalent. Each node is walked once per tree: `O(n)` time, `O(n)` space for the output.",
          pseudoLine: 7,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "signature(root1)",
              values: [1, 2, 4, "#", "#", 5, 7, "#", "#", 8, "#", "#", 3, "#", 6, "#", "#"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "signature(root2)",
              values: [1, 2, 4, "#", "#", 5, 7, "#", "#", 8, "#", "#", 3, "#", 6, "#", "#"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "same canonical signature" },
          ],
        },
      ],
    },
    {
      id: "level-pairing",
      name: "Level-order pairing",
      tagline: "Keep a queue of node pairs; at each pair, line the children up by value before pushing them.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "q = deque holding the pair (root1, root2)",
        "while q:",
        "    a, b = pop the front pair",
        "    if both are empty: continue",
        "    if one is empty or a.val != b.val: return False",
        "    if match(a.left, b.left):",
        "        push the straight pairs",
        "    else:",
        "        push the crossed pairs",
        "return True",
      ],
      code: `def flip_equiv(root1, root2):
    q = deque([(root1, root2)])
    while q:
        a, b = q.popleft()
        if a is None and b is None:
            continue
        if a is None or b is None or a.val != b.val:
            return False
        if match(a.left, b.left):
            q.extend([(a.left, b.left), (a.right, b.right)])
        else:
            q.extend([(a.left, b.right), (a.right, b.left)])
    return True
def match(x, y):
    return (x is None and y is None) or (x and y and x.val == y.val)`,
      steps: [
        {
          title: "Queue the root pair (1, 1)",
          body:
            "Iterative version: a queue of node **pairs** that are supposed to match. Start with the two roots.\n\nEach pop checks one pair; a pair that survives decides how its children are paired and pushes them.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            tree(root1Nodes, "root1", { 0: "active" }),
            tree(root2Nodes, "root2", { 0: "active" }),
            {
              kind: "array",
              label: "q (pairs, front on the left)",
              values: ["(1, 1)"],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop (1, 1) and compare the values",
          body:
            "The front pair is `(1, 1)`: neither side is empty and `1 = 1`, so the early `return False` is not taken.\n\nThe pair leaves the queue and we move on to its children.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: "[]", state: "muted" },
                { name: "a", value: "1", state: "active" },
                { name: "b", value: "1", state: "active" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "values agree - keep going",
            },
          ],
        },
        {
          title: "Left children: 2 vs 3 → no match",
          body:
            "Before choosing an orientation, compute the left children: `a.left = 2` in root1 and `b.left = 3` in root2. They are different nodes, so the straight pairing is wrong here.\n\n`match(2, 3)` is False → take the `else` branch.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            tree(root1Nodes, "root1", { 0: "visited", 1: "active" }, [{ name: "a.left", node: 1 }]),
            tree(root2Nodes, "root2", { 0: "visited", 1: "active" }, [{ name: "b.left", node: 1 }]),
            {
              kind: "calc",
              label: "match(a.left, b.left)",
              left: "2",
              op: "==",
              right: "3",
              result: "False",
              verdictText: "different nodes",
            },
          ],
        },
        {
          title: "Push the crossed pairs",
          body:
            "Since the left children disagree, root2's children must be treated as swapped: push `(a.left, b.right) = (2, 2)` and `(a.right, b.left) = (3, 3)`.\n\nBoth go to the back of the queue, in that order.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "q (front on the left)",
              values: ["(2, 2)", "(3, 3)"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "push 1", value: "(2, 2)", state: "new" },
                { name: "push 2", value: "(3, 3)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (2, 2): 4 = 4 → straight",
          body:
            "The front pair is `(2, 2)` - values agree. Now compare left children: `a.left = 4` in root1 and `b.left = 4` in root2. They match, so this time the straight pairs are pushed.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            tree(root1Nodes, "root1", { 1: "visited", 3: "active", 4: "compare" }, [{ name: "a.left", node: 3 }]),
            tree(root2Nodes, "root2", { 2: "visited", 4: "active" }, [{ name: "b.left", node: 4 }]),
            {
              kind: "calc",
              label: "match(a.left, b.left)",
              left: "4",
              op: "==",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "same value",
            },
          ],
        },
        {
          title: "Push (4, 4) and (5, 5)",
          body:
            "Straight pairing: `(a.left, b.left) = (4, 4)` and `(a.right, b.right) = (5, 5)`.\n\nThe queue now holds `[(3, 3), (4, 4), (5, 5)]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "q (front on the left)",
              values: ["(3, 3)", "(4, 4)", "(5, 5)"],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "pushed", value: "(4, 4), (5, 5)", state: "new" }],
            },
          ],
        },
        {
          title: "Pop (3, 3): left child 6 vs none",
          body:
            "Next pair `(3, 3)`: values agree. Left children: root1's 3 has `6`, root2's 3 has nothing.\n\n`match(6, None)` is False → crossed again.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            tree(root1Nodes, "root1", { 2: "visited", 5: "active" }, [{ name: "a.left", node: 5 }]),
            tree(root2Nodes, "root2", { 1: "visited" }, undefined, "node 3 has no left child"),
            {
              kind: "calc",
              label: "match(a.left, b.left)",
              left: "6",
              op: "==",
              right: "None",
              result: "False",
              verdictText: "one side missing",
            },
          ],
        },
        {
          title: "Push (6, 6) and (None, None)",
          body:
            "Crossed: `(a.left, b.right) = (6, 6)` and `(a.right, b.left) = (None, None)`.\n\nQueue: `[(4, 4), (5, 5), (6, 6), (None, None)]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "q (front on the left)",
              values: ["(4, 4)", "(5, 5)", "(6, 6)", "(None, None)"],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Queue drains → True",
          body:
            "The rest is routine: `(4, 4)` are leaves, `(5, 5)` pairs left children `7` vs `8` - mismatch - so it pushes the crossed `(7, 7)` and `(8, 8)`, `(6, 6)` are leaves and `(None, None)` is skipped. Every pair agreed on values, so the loop ends and we return True.\n\nEach node pair enters the queue at most once: `O(n)` time, `O(n)` space.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "q (last pairs)",
              values: ["(7, 7)", "(8, 8)"],
              states: { 0: "muted", 1: "muted" },
              caption: "the final leaf pairs - they match and push nothing",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "recursive-flip-check",
      name: "Recursive flip check",
      tagline: "One call per node pair: try the straight orientation, then the crossed one, and trust recursion on the children.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "flip(a, b):",
        "    if both are empty: return True",
        "    if one is empty or a.val != b.val: return False",
        "    straight = flip(a.left, b.left) and flip(a.right, b.right)",
        "    crossed  = flip(a.left, b.right) and flip(a.right, b.left)",
        "    return straight or crossed",
      ],
      code: `def flip_equiv(a, b):
    if not a and not b:
        return True
    if not a or not b or a.val != b.val:
        return False
    straight = flip_equiv(a.left, b.left) and flip_equiv(a.right, b.right)
    crossed = flip_equiv(a.left, b.right) and flip_equiv(a.right, b.left)
    return straight or crossed`,
      steps: [
        {
          title: "flip(1, 1): the base cases pass",
          body:
            "Every call first checks the easy exits: both empty → True; one empty or different values → False. Here both nodes exist and `1 = 1`, so neither exit fires.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            tree(root1Nodes, "root1", { 0: "active" }),
            tree(root2Nodes, "root2", { 0: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "flip(1, 1)", state: "active" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "values agree",
            },
          ],
        },
        {
          title: "Compute the child pairs first",
          body:
            "Before trying anything, read the children: root1's 1 has `(2, 3)`; root2's 1 has `(3, 2)`.\n\nThe **straight** orientation pairs them left-with-left, right-with-right: `(2, 3)` and `(3, 2)`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            tree(root1Nodes, "root1", { 0: "visited", 1: "active", 2: "compare" }, [
              { name: "left", node: 1 },
              { name: "right", node: 2 },
            ]),
            tree(root2Nodes, "root2", { 0: "visited", 1: "active", 2: "compare" }, [
              { name: "left", node: 1 },
              { name: "right", node: 2 },
            ]),
            {
              kind: "vars",
              items: [
                { name: "straight left", value: "(2, 3)" },
                { name: "straight right", value: "(3, 2)" },
              ],
            },
          ],
        },
        {
          title: "Straight: flip(2, 3) → False",
          body:
            "The first straight call compares 2 with 3: both exist, but `2 != 3` → False. Because of `and`, the second call is skipped and `straight` is already False.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            tree(root1Nodes, "root1", { 1: "active" }, [{ name: "a", node: 1 }]),
            tree(root2Nodes, "root2", { 1: "active" }, [{ name: "b", node: 1 }]),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "flip(2, 3)", state: "active" },
                { name: "flip(1, 1)", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "3",
              result: "False",
              verdictText: "different values",
            },
          ],
        },
        {
          title: "Try crossed: (2, 2) and (3, 3)",
          body:
            "The crossed orientation pairs root1's left with root2's right and root1's right with root2's left: `2 ↔ 2` and `3 ↔ 3`.\n\nCompute both pairs before matching them - that is what the next two steps do.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            tree(root1Nodes, "root1", { 1: "active", 2: "compare" }, [
              { name: "left", node: 1 },
              { name: "right", node: 2 },
            ]),
            tree(root2Nodes, "root2", { 1: "compare", 2: "active" }, [
              { name: "right", node: 2 },
              { name: "left", node: 1 },
            ]),
            {
              kind: "vars",
              items: [
                { name: "crossed 1", value: "(2, 2)" },
                { name: "crossed 2", value: "(3, 3)" },
              ],
            },
          ],
        },
        {
          title: "flip(2, 2): children (4, 5) and (4, 5)",
          body:
            "Values `2 = 2` pass the base check. Its children: root1's 2 has `(4, 5)`; root2's 2 has `(4, 5)`.\n\nThe straight pairing lines up, so recurse into `flip(4, 4)` and `flip(5, 5)`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            tree(root1Nodes, "root1", { 1: "visited", 3: "active", 4: "compare" }),
            tree(root2Nodes, "root2", { 2: "visited", 4: "active", 5: "compare" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "flip(2, 2)", state: "active" },
                { name: "flip(1, 1)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a's kids", value: "4, 5" },
                { name: "b's kids", value: "4, 5" },
              ],
            },
          ],
        },
        {
          title: "flip(4, 4): both children empty",
          body:
            "Node 4 is a leaf in both trees. Its children pair `(None, None)` hits the first base case and returns True.\n\n`flip(2, 2)` needs `flip(4, 4) and flip(5, 5)` - the first half is True.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "flip(4, 4)", args: "both leaves", state: "returning" },
                { name: "flip(2, 2)", state: "waiting" },
                { name: "flip(1, 1)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "4.left, 4.right", value: "None, None → True", state: "found" }],
            },
          ],
        },
        {
          title: "flip(5, 5): children (7, 8) vs (8, 7)",
          body:
            "Values `5 = 5`. Straight would pair `(7, 8)` with `(8, 7)`: compute the first pair, `7 ↔ 8` - different values, so straight fails immediately.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            tree(root1Nodes, "root1", { 4: "visited", 6: "active", 7: "compare" }),
            tree(root2Nodes, "root2", { 5: "visited", 6: "compare", 7: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "flip(5, 5)", state: "active" },
                { name: "flip(2, 2)", state: "waiting" },
                { name: "flip(1, 1)", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "7",
              op: "==",
              right: "8",
              result: "False",
              verdictText: "straight pairing fails",
            },
          ],
        },
        {
          title: "Crossed at 5: (7, 7) and (8, 8)",
          body:
            "The other orientation: `7 ↔ 7` and `8 ↔ 8`, both leaves → both True. So `flip(5, 5)` returns True and therefore `flip(2, 2)` is True as well.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            tree(root2Nodes, "root2", { 5: "visited", 6: "active", 7: "active" }),
            {
              kind: "calc",
              label: "crossed",
              left: "8, 7",
              op: "↔",
              right: "7, 8",
              result: "True",
              verdict: "match",
              verdictText: "7 = 7 and 8 = 8",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "flip(5, 5)", args: "returns True", state: "returning" },
                { name: "flip(2, 2)", state: "waiting" },
                { name: "flip(1, 1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "flip(3, 3): children (6, -) vs (-, 6)",
          body:
            "Back to the root's crossed branch: `flip(3, 3)`. Compute the children first: root1's 3 has `(6, None)` (a left child, no right); root2's 3 has `(None, 6)` (no left child, right child 6).",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            tree(root1Nodes, "root1", { 2: "visited", 5: "active" }),
            tree(root2Nodes, "root2", { 1: "visited", 3: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "flip(3, 3)", state: "active" },
                { name: "flip(1, 1)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a's kids", value: "6, None" },
                { name: "b's kids", value: "None, 6" },
              ],
            },
          ],
        },
        {
          title: "Straight fails, crossed succeeds",
          body:
            "Straight: `flip(6, None)` - one side empty → False.\n\nCrossed: `flip(6, 6)` and `flip(None, None)` → True and True → True. So `flip(3, 3)` is True.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "straight",
              left: "6",
              op: "==",
              right: "None",
              result: "False",
              verdictText: "one side missing",
            },
            {
              kind: "calc",
              label: "crossed",
              left: "6, None",
              op: "↔",
              right: "6, None",
              result: "True",
              verdict: "match",
              verdictText: "6 = 6 and None = None",
            },
            {
              kind: "vars",
              items: [
                { name: "straight", value: "False", state: "muted" },
                { name: "crossed", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "A root-level True → return True",
          body:
            "At the root, `crossed` is `flip(2, 2) and flip(3, 3)` = True and True = True, so `return straight or crossed` returns True: root2 can be flipped into root1.\n\nEvery node pair is visited once - `O(n)` time, `O(h)` stack space.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [{ name: "flip(1, 1)", args: "False or True = True", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
