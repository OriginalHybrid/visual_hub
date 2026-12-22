import type { CellState, Lesson, TreeNodeSpec } from "../../lib/types";

/** The zigzag tree in tree positions, level order: row 1 [1], row 2 [3, 2], row 3 [4, 5, 6, 7], row 4 [15, 14, ..., 8]. */
const zigzagNodes: TreeNodeSpec[] = [
  { label: "1" },
  { label: "3", parent: 0, side: "L" },
  { label: "2", parent: 0, side: "R" },
  { label: "4", parent: 1, side: "L" },
  { label: "5", parent: 1, side: "R" },
  { label: "6", parent: 2, side: "L" },
  { label: "7", parent: 2, side: "R" },
  { label: "15", parent: 3, side: "L" },
  { label: "14", parent: 3, side: "R" },
  { label: "13", parent: 4, side: "L" },
  { label: "12", parent: 4, side: "R" },
  { label: "11", parent: 5, side: "L" },
  { label: "10", parent: 5, side: "R" },
  { label: "9", parent: 6, side: "L" },
  { label: "8", parent: 6, side: "R" },
];

/** The first `count` nodes of `zigzagNodes`, with states keyed by tree position. */
const zigzagAt = (count: number, states: Record<number, CellState> = {}): TreeNodeSpec[] =>
  zigzagNodes.slice(0, count).map((node, i) => ({ ...node, state: states[i] }));

/** One row of the tree, drawn left to right in tree-position order. */
const rowNodes = (labels: number[], states: Record<number, CellState> = {}): TreeNodeSpec[] =>
  labels.map((label, i) => ({ label: String(label), state: states[i] }));

/** The heap with labels 1..9 in level order, states keyed by 0-based heap index. */
const heapNodes = (states: Record<number, CellState> = {}): TreeNodeSpec[] =>
  [1, 2, 3, 4, 5, 6, 7, 8, 9].map((label, i) => ({
    label: String(label),
    ...(i ? { parent: (i - 1) >> 1, side: i % 2 ? ("L" as const) : ("R" as const) } : {}),
    state: states[i],
  }));

export const pathInZigzagLabelledBinaryTree: Lesson = {
  question: 1104,
  statement:
    "In an infinite binary tree every node has two children, and the nodes are labelled row by row: odd-numbered rows run left to right, even-numbered rows run right to left. Given the `label` of a node, return the labels on the path from the root down to that node.",
  example: {
    input: "label = 14",
    output: "[1, 3, 4, 14]",
    explanation: "Row 4 is 15, 14, 13, ..., 8. 14's parent is 4, 4's parent is 3, and 3's parent is the root 1.",
  },
  tags: ["Math", "Tree", "Binary Tree"],
  approaches: [
    {
      id: "build-rows",
      name: "Build the rows",
      tagline: "Generate the zigzag tree level by level, then climb straight up the parent positions.",
      time: "O(label)",
      space: "O(label)",
      pseudocode: [
        "order = [1]                       # labels in tree positions, level by level",
        "while label not in order:",
        "    lo = len(order) + 1           # first label of the next row",
        "    row = list(range(lo, 2 * lo))",
        "    if lo.bit_length() % 2 == 0:   # even row number",
        "        row.reverse()             # even rows run right to left",
        "    order += row",
        "pos = order.index(label)",
        "path = []",
        "while pos:",
        "    path.append(order[pos])",
        "    pos = (pos - 1) // 2           # position of the parent",
        "return [1] + path[::-1]",
      ],
      code: `def path_in_zigzag_tree(label):
    order = [1]
    while label not in order:
        lo = len(order) + 1
        row = list(range(lo, 2 * lo))
        if lo.bit_length() % 2 == 0:
            row.reverse()
        order += row
    pos = order.index(label)
    path = []
    while pos:
        path.append(order[pos])
        pos = (pos - 1) // 2
    return [1] + path[::-1]`,
      steps: [
        {
          title: "Row 1: just the root",
          body:
            "The tree is infinite, so we grow it row by row into `order`, a flat list in **tree positions**: index 0 is the root, indices 1-2 are row 2, 3-6 row 3, and so on.\n\nRow 1 is only the root, so `order = [1]`. The target `label = 14` is not here yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "tree", label: "order (tree positions)", nodes: zigzagAt(1) },
            { kind: "vars", items: [{ name: "label", value: "14" }, { name: "row", value: "1" }] },
          ],
        },
        {
          title: "Row 2: 2..3, reversed",
          body:
            "The next row starts at `lo = len(order) + 1 = 2` and holds labels 2..3. `lo.bit_length()` is 2 - an even row number - so the row is written right to left: `[3, 2]`.\n\nAfter appending, `order = [1, 3, 2]`; 14 is still missing.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "order",
              nodes: zigzagAt(3, { 1: "compare", 2: "compare" }),
              caption: "row 2 sits under the root, reversed: 3 then 2",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2" },
                { name: "lo.bit_length()", value: "2" },
                { name: "reversed", value: "yes", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row 3: 4..7, left to right",
          body:
            "Now `lo = 4` and `lo.bit_length()` is 3 - odd - so row 3 keeps its natural order `[4, 5, 6, 7]`.\n\n`order` grows to `[1, 3, 2, 4, 5, 6, 7]`; 14 is still absent.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "order",
              nodes: zigzagAt(7, { 3: "compare", 4: "compare", 5: "compare", 6: "compare" }),
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4" },
                { name: "lo.bit_length()", value: "3" },
                { name: "reversed", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Row 4: 8..15, reversed - 14 appears",
          body:
            "`lo = 8`, and `bit_length` 4 is even again, so row 4 is `15, 14, 13, ..., 8`. This time the target is inside: 14 sits at position 8 of `order`.\n\nThe `while` condition `14 not in order` finally fails.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "row 4 (tree order)",
              nodes: rowNodes([15, 14, 13, 12, 11, 10, 9, 8], { 1: "found" }),
              pointers: [{ name: "14", node: 1 }],
              caption: "row 4 in position order (positions 7-14); 14 sits at position 8",
            },
            { kind: "vars", items: [{ name: "label in order", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Find 14: position 8",
          body:
            "`order.index(14)` scans the flat list and returns 8 - the position of 14 among all nodes, counting the root as 0.\n\nFrom here only positions matter: in a complete tree the parent of position `p` sits at `(p - 1) // 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "order",
              nodes: zigzagAt(15, { 8: "found" }),
              pointers: [{ name: "pos", node: 8 }],
            },
            { kind: "vars", items: [{ name: "pos", value: "8", state: "found" }] },
          ],
        },
        {
          title: "14's parent is 4",
          body:
            "Position 8 holds 14 - append it to `path`. Its parent position is `(8 - 1) // 2 = 7 // 2 = 3`, and `order[3] = 4`.\n\nThe highlighted edge runs from 14 up to its parent 4.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "parent position", left: "7", op: "//", right: "2", result: "3" },
            {
              kind: "tree",
              label: "order",
              nodes: zigzagAt(15, { 8: "found", 3: "compare" }),
              pointers: [{ name: "pos", node: 3 }],
            },
            { kind: "array", label: "path (bottom-up)", values: [14], states: { 0: "found" } },
          ],
        },
        {
          title: "4's parent is 3",
          body:
            "`path` becomes `[14, 4]`. From position 3: `(3 - 1) // 2 = 1`, and `order[1] = 3`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "tree",
              label: "order",
              nodes: zigzagAt(15, { 8: "found", 3: "found", 1: "compare" }),
              pointers: [{ name: "pos", node: 1 }],
            },
            { kind: "array", label: "path (bottom-up)", values: [14, 4] },
          ],
        },
        {
          title: "3's parent is 1, then pos = 0",
          body:
            "`path = [14, 4, 3]`. From position 1: `(1 - 1) // 2 = 0`, so `pos` becomes 0 and `while pos:` ends.\n\nThe root 1 is never appended - the loop stops before it.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "0", op: "//", right: "2", result: "0" },
            {
              kind: "tree",
              label: "order",
              nodes: zigzagAt(15, { 8: "found", 3: "found", 1: "found", 0: "active" }),
              pointers: [{ name: "pos", node: 0 }],
            },
            { kind: "array", label: "path (bottom-up)", values: [14, 4, 3] },
          ],
        },
        {
          title: "Reverse and add the root",
          body:
            "The path was collected from the node upward, so reverse it and put 1 in front: `[1] + [3, 4, 14]`.\n\nThat is the official example output.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "path (bottom-up)",
              values: [14, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 4, 14]", sub: "root 1 → 3 → 4 → 14" },
          ],
        },
      ],
    },
    {
      id: "normalize",
      name: "Normalize to heap labels",
      tagline: "Translate the zigzag label into plain heap coordinates, climb with // 2, then translate every ancestor back.",
      time: "O(log label)",
      space: "O(log label)",
      pseudocode: [
        "depth = label.bit_length() - 1",
        "if depth % 2 == 1:              # odd depth = reversed row",
        "    label = 2**depth + 2**(depth+1) - 1 - label",
        "normal = []",
        "while label:",
        "    normal.append(label)",
        "    label //= 2",
        "normal.reverse()",
        "return [2**d + 2**(d+1) - 1 - v if d % 2 else v",
        "        for d, v in enumerate(normal)]",
      ],
      code: `def path_in_zigzag_tree(label):
    depth = label.bit_length() - 1
    if depth % 2 == 1:
        label = 2 ** depth + 2 ** (depth + 1) - 1 - label
    normal = []
    while label:
        normal.append(label)
        label //= 2
    normal.reverse()
    return [2 ** d + 2 ** (d + 1) - 1 - v if d % 2 else v
            for d, v in enumerate(normal)]`,
      steps: [
        {
          title: "Find the depth of 14",
          body:
            "`label.bit_length() - 1` is the number of bits below the leading one: `14 = 1110` in binary has 4 bits, so `depth = 3`.\n\nDepth `d` is a whole row, holding labels `2^d .. 2^(d+1) - 1` - here 8..15.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "row 3 (4th row)",
              nodes: rowNodes([15, 14, 13, 12, 11, 10, 9, 8], { 1: "active" }),
              pointers: [{ name: "14", node: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "14 in binary", value: "1110" },
                { name: "bit_length", value: "4" },
                { name: "depth", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Odd depth → the row is reversed",
          body:
            "`depth % 2 == 1` is true, so this row was written right to left: 15 first, 8 last. A normal heap row would run 8..15 left to right - the two orders are mirror images.\n\nThe `if` fires, so the next line undoes the reversal for this label.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "row 3 (4th row)",
              nodes: rowNodes([15, 14, 13, 12, 11, 10, 9, 8], { 1: "compare" }),
              pointers: [{ name: "14", node: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "3" },
                { name: "depth % 2", value: "1" },
                { name: "reversed row", value: "yes", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Mirror 14 inside the row: 9",
          body:
            "Mirroring a row means swapping the ends: `smallest + largest - label`. The row is 8..15, so `8 + 15 - 14 = 9`.\n\n9 is where 14 would sit if row 4 ran left to right - a plain heap label.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "mirror", left: "8 + 15", op: "−", right: "14", result: "9" },
            {
              kind: "tree",
              label: "row 3 (4th row)",
              nodes: rowNodes([15, 14, 13, 12, 11, 10, 9, 8], { 1: "active", 6: "compare" }),
              pointers: [{ name: "14", node: 1 }, { name: "mirror 9", node: 6 }],
            },
          ],
        },
        {
          title: "9 is an ordinary heap node now",
          body:
            "From here the tree is a normal complete binary tree: index `k` (counting from 1) has parent `k // 2`. `normal` starts empty and the `while` loop appends the current label before halving it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "normal heap positions",
              nodes: heapNodes(),
              pointers: [{ name: "label", node: 8 }],
              caption: "the heap shape: a node at label k has parent k // 2",
            },
            { kind: "array", label: "normal", values: [] },
          ],
        },
        {
          title: "Climb: 9 → 4 → 2 → 1",
          body:
            "`9 // 2 = 4`, then `4 // 2 = 2`, then `2 // 2 = 1`, then `1 // 2 = 0` stops the loop.\n\nCollected bottom-up, `normal = [9, 4, 2, 1]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "9", op: "//", right: "2", result: "4" },
            { kind: "array", label: "normal (bottom-up)", values: [9, 4, 2, 1] },
            {
              kind: "tree",
              label: "normal heap positions",
              nodes: heapNodes({ 8: "visited", 3: "visited", 1: "visited", 0: "visited" }),
            },
          ],
        },
        {
          title: "Reverse to root-first",
          body:
            "`normal.reverse()` gives `[1, 2, 4, 9]`: the same four nodes as the zigzag path, but numbered as if every row ran left to right.\n\nNow translate each one back at its own depth.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "normal (root first)",
              values: [1, 2, 4, 9],
              indexLabels: [0, 1, 2, 3],
              caption: "index = depth",
            },
          ],
        },
        {
          title: "Depth 1 is reversed: 2 + 3 − 2 = 3",
          body:
            "Depths 0 and 2 are even rows, so 1 and 4 stay as they are. Depth 1 is a reversed row (2..3), so `2 + 3 - 2 = 3`.\n\nThe second node of the path is 3.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "2 + 3", op: "−", right: "2", result: "3" },
            {
              kind: "array",
              label: "normal (root first)",
              values: [1, 2, 4, 9],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "Depth 3 is reversed: 8 + 15 − 9 = 14",
          body:
            "Depth 3 is reversed too: `8 + 15 - 9 = 14`.\n\nThe translated path is `[1, 3, 4, 14]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "8 + 15", op: "−", right: "9", result: "14" },
            {
              kind: "array",
              label: "normal (root first)",
              values: [1, 2, 4, 9],
              indexLabels: [0, 1, 2, 3],
              states: { 3: "active" },
            },
          ],
        },
        {
          title: "Return [1, 3, 4, 14]",
          body:
            "Each row only needs one mirror formula, applied once on the way up and once per ancestor on the way back.\n\nThe bit_length tells us the depth in O(1), so the whole job is O(log label).",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "path", values: [1, 3, 4, 14], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[1, 3, 4, 14]", sub: "O(log label) time · O(log label) space" },
          ],
        },
      ],
    },
    {
      id: "mirror-halve",
      name: "Mirror, then halve",
      tagline: "At every row reflect the label inside the row and halve it - one formula climbs the whole path.",
      time: "O(log label)",
      space: "O(log label)",
      pseudocode: [
        "path = []",
        "while label:",
        "    path.append(label)",
        "    depth = label.bit_length() - 1",
        "    mirror = 2**depth + 2**(depth+1) - 1 - label",
        "    label = mirror // 2",
        "return path[::-1]",
      ],
      code: `def path_in_zigzag_tree(label):
    path = []
    while label:
        path.append(label)
        depth = label.bit_length() - 1
        mirror = 2 ** depth + 2 ** (depth + 1) - 1 - label
        label = mirror // 2
    return path[::-1]`,
      steps: [
        {
          title: "Collect labels while climbing",
          body:
            "`path = []` and `while label:` keeps looping until the label becomes 0. Starting at 14, the first thing each iteration does is record the current node.\n\nEverything is collected bottom-up: the node first, the root last.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "row 3 (4th row)",
              nodes: rowNodes([15, 14, 13, 12, 11, 10, 9, 8], { 1: "active" }),
              pointers: [{ name: "label", node: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "label", value: "14" },
                { name: "path", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Row 4 spans 8..15",
          body:
            "`label.bit_length() - 1 = 3`, so 14 lives at depth 3, whose labels are `2^3 .. 2^4 - 1` = 8..15.\n\nThose two bounds are all the mirror needs.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "row 3 (4th row)",
              nodes: rowNodes([15, 14, 13, 12, 11, 10, 9, 8], { 1: "active" }),
              pointers: [{ name: "label", node: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "3" },
                { name: "lo", value: "8" },
                { name: "hi", value: "15" },
              ],
            },
          ],
        },
        {
          title: "Mirror: 8 + 15 − 14 = 9",
          body:
            "Reflect 14 inside its row: `8 + 15 - 14 = 9`. In a row drawn left to right, 14 would sit where 9 sits.\n\nWhy care? The parent row runs the opposite way, so the mirrored label is already aligned with it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "mirror", left: "8 + 15", op: "−", right: "14", result: "9" },
            {
              kind: "tree",
              label: "row 3 (4th row)",
              nodes: rowNodes([15, 14, 13, 12, 11, 10, 9, 8], { 1: "active", 6: "compare" }),
              pointers: [{ name: "label", node: 1 }, { name: "mirror", node: 6 }],
            },
          ],
        },
        {
          title: "Halve: 9 // 2 = 4",
          body:
            "In the aligned view the parent is an ordinary heap parent: `9 // 2 = 4`. So `label` becomes 4.\n\nThe path so far is `[14]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "9", op: "//", right: "2", result: "4" },
            {
              kind: "tree",
              label: "row 2 (3rd row)",
              nodes: rowNodes([4, 5, 6, 7], { 0: "active" }),
              pointers: [{ name: "label", node: 0 }],
            },
            { kind: "array", label: "path (bottom-up)", values: [14] },
          ],
        },
        {
          title: "Append 4: path [14, 4]",
          body:
            "The loop starts again with `label = 4`: append it to `path`, then work out its row.\n\n4 is the first label of row 3 (4..7).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "row 2 (3rd row)",
              nodes: rowNodes([4, 5, 6, 7], { 0: "active" }),
              pointers: [{ name: "label", node: 0 }],
            },
            { kind: "array", label: "path (bottom-up)", values: [14, 4] },
          ],
        },
        {
          title: "4 → mirror 7 → halve 3",
          body:
            "Row 3 is 4..7: `4 + 7 - 4 = 7`, then `7 // 2 = 3`.\n\nThe mirror of 4 is 7, the other end of its row, because row 3 is not reversed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "mirror", left: "4 + 7", op: "−", right: "4", result: "7" },
            { kind: "calc", label: "parent", left: "7", op: "//", right: "2", result: "3" },
            {
              kind: "tree",
              label: "row 2 (3rd row)",
              nodes: rowNodes([4, 5, 6, 7], { 0: "active", 3: "compare" }),
              pointers: [{ name: "mirror", node: 3 }],
            },
            { kind: "array", label: "path (bottom-up)", values: [14, 4] },
          ],
        },
        {
          title: "Append 3: path [14, 4, 3]",
          body:
            "Append 3, then mirror it in row 2, which is `[3, 2]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "row 1 (2nd row)",
              nodes: rowNodes([3, 2], { 0: "active" }),
              pointers: [{ name: "label", node: 0 }],
            },
            { kind: "array", label: "path (bottom-up)", values: [14, 4, 3] },
          ],
        },
        {
          title: "3 → mirror 2 → halve 1",
          body:
            "`2 + 3 - 3 = 2`, then `2 // 2 = 1`.\n\nRow 2 is `[3, 2]`, so 3 and 2 are mirrors of each other.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "mirror", left: "2 + 3", op: "−", right: "3", result: "2" },
            { kind: "calc", label: "parent", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "tree",
              label: "row 1 (2nd row)",
              nodes: rowNodes([3, 2], { 0: "active", 1: "compare" }),
              pointers: [{ name: "mirror", node: 1 }],
            },
            { kind: "array", label: "path (bottom-up)", values: [14, 4, 3] },
          ],
        },
        {
          title: "1 → mirror 1 → halve 0, stop",
          body:
            "The last label is the root: row 1 is just `[1]`, so `1 + 1 - 1 = 1` and `1 // 2 = 0`.\n\n`while label:` now fails. `path = [14, 4, 3, 1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "mirror", left: "1 + 1", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "parent", left: "1", op: "//", right: "2", result: "0" },
            { kind: "tree", label: "row 0 (root)", nodes: rowNodes([1], { 0: "active" }) },
            { kind: "array", label: "path (bottom-up)", values: [14, 4, 3, 1] },
          ],
        },
        {
          title: "Reverse: [1, 3, 4, 14]",
          body:
            "`path[::-1]` flips the collected labels into root-to-node order.\n\nEvery label costs O(1) arithmetic and the depth shrinks by one each time, so the loop runs O(log label) times.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path (bottom-up)",
              values: [14, 4, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {kind: "answer", label: "return", value: "[1, 3, 4, 14]", sub: "O(log label) time · O(log label) space" },
          ],
        },
      ],
    },
  ],
};
