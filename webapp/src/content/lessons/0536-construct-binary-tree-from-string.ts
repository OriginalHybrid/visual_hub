import type { Lesson } from "../../lib/types";

const S = "4(2(3)(1))(6(5))";
const CHARS = S.split("");

export const constructBinaryTreeFromString: Lesson = {
  question: 536,
  statement:
    "Given a string `s` that encodes a binary tree, build the tree and return its root. An integer is a node value, and every pair of parentheses wraps one child subtree: the first pair is the left child, the second is the right. A node with a single child always has it as the left child.",
  example: {
    input: 's = "4(2(3)(1))(6(5))"',
    output: "[4,2,6,3,1,5]",
    explanation: "Level order: 4 has children 2 and 6; 2 has 3 and 1; 6 has the single left child 5.",
  },
  tags: ["String", "Stack", "Tree", "Depth-First Search"],
  approaches: [
    {
      id: "split-groups",
      name: "Split child groups, recurse",
      tagline: "Cut the string into the number and its top-level (...) groups, then recurse on each group.",
      time: "O(n·h) worst case",
      space: "O(h)",
      pseudocode: [
        "def str2tree(s):",
        '    if s == "": return None',
        '    i = end of the leading number      # optional "-" then digits',
        "    root = TreeNode(int(s[:i]))",
        '    groups = top-level "(...)" pieces after i',
        "    if groups: root.left = str2tree(groups[0])",
        "    if len(groups) == 2: root.right = str2tree(groups[1])",
        "    return root",
      ],
      code: `def str2tree(s):
    if not s:
        return None
    i = 1 if s[0] == "-" else 0
    while i < len(s) and s[i].isdigit():
        i += 1
    root = TreeNode(int(s[:i]))
    groups, depth, start = [], 0, i
    for j in range(i, len(s)):
        if s[j] == "(":
            depth += 1
            if depth == 1:
                start = j + 1
        else:
            depth -= 1
            if depth == 0:
                groups.append(s[start:j])
    if groups:
        root.left = str2tree(groups[0])
    if len(groups) > 1:
        root.right = str2tree(groups[1])
    return root`,
      steps: [
        {
          title: "Read the encoding shape",
          body:
            'A node is a number followed by up to two parenthesized children: `4(2(3)(1))(6(5))` is 4 with left subtree `2(3)(1)` and right subtree `6(5)`.\n\nInside `2(3)(1)`: node 2 with children 3 and 1. Inside `6(5)`: node 6 with a single child 5 - a lone child is always the left one.',
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              caption: "16 characters - every '(' opens a child subtree and its matching ')' closes it",
            },
            {
              kind: "array",
              label: "the tree it encodes (level order)",
              values: [4, 2, 6, 3, 1, 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              caption: "4 | 2 6 | 3 1 5 - 2's children are 3 and 1, 6's only child is 5 (left)",
            },
          ],
        },
        {
          title: "Read the leading number",
          body:
            "Start at index 0 and walk while the characters are digits: `s[0] = '4'` is a digit, `s[1] = '('` is not, so the number ends at index 1: `int(s[0:1]) = 4`.\n\nThere is no minus sign here - for a negative value the scan would start one index later.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
              caption: "the digit scan stops at the first non-digit",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "s[:i]", value: '"4"' },
              ],
            },
          ],
        },
        {
          title: "Create the root node",
          body:
            "`root = TreeNode(int(s[:1]))` - the first number is 4, the root of the whole tree.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "root", value: "TreeNode(4)", state: "new" }] },
            {
              kind: "hash",
              label: "tree so far",
              entries: [{ key: "4", value: "no children yet", state: "new" }],
            },
          ],
        },
        {
          title: "Cut the top-level groups",
          body:
            'Scan from index 1 keeping a parenthesis depth. At index 1 depth becomes 1 and the content starts at 2; depth returns to 0 at index 9, so the first group is `s[2:9] = "2(3)(1)"`.\n\nThe scan continues: the second group opens at 10 and closes at 15, giving `s[11:15] = "6(5)"`. Two groups means two children.',
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 1: "active", 9: "found", 10: "active", 15: "found" },
              window: { from: 2, to: 8 },
              caption: "window = first group's content · depth hits 0 exactly at 9 and 15",
            },
            {
              kind: "array",
              label: "groups",
              values: ["2(3)(1)", "6(5)"],
              states: { 0: "found", 1: "found" },
              caption: "first group → left child, second → right child",
            },
          ],
        },
        {
          title: "Recurse into the left group",
          body:
            '`groups[0] = "2(3)(1)"` becomes the left child. The same procedure runs on it: node 2, then groups "3" and "1", which become 2\'s left and right children.\n\nThe left subtree is 2 with children 3 and 1.',
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "str2tree", args: '"2(3)(1)"', state: "active" },
                { name: "str2tree", args: S, state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "tree so far",
              entries: [
                { key: "4", value: "left 2, right ?" },
                { key: "2", value: "left 3, right 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Recurse into the right group",
          body:
            '`groups[1] = "6(5)"` becomes the right child: node 6 with one group, "5". A single group is always the left child, so `6.left = 5` and 6 has no right child.',
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "str2tree", args: '"6(5)"', state: "active" },
                { name: "str2tree", args: S, state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "tree so far",
              entries: [
                { key: "4", value: "left 2, right 6" },
                { key: "2", value: "left 3, right 1" },
                { key: "6", value: "left 5, right -", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the root",
          body:
            "Every recursive call returns its own subtree root, so `str2tree` returns 4, the root of the assembled tree.\n\nLevel order reads 4, then 2 and 6, then 3, 1 and 5: `[4,2,6,3,1,5]`.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "result (level order)",
              values: [4, 2, 6, 3, 1, 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              caption: "4 | 2 6 | 3 1 5",
            },
            { kind: "answer", label: "return", value: "[4,2,6,3,1,5]", sub: "root 4" },
          ],
        },
      ],
    },
    {
      id: "recursive-index",
      name: "Recursive parse with an index",
      tagline: "One pass with a shared index: read a number, then try '(' for left, then '(' for right.",
      time: "O(n)",
      space: "O(h) call stack",
      pseudocode: [
        "def parse(i):                  # returns (node, next index)",
        "    start = i",
        '    if s[i] == "-": i += 1',
        "    while i < len(s) and s[i] is a digit: i += 1",
        "    node = TreeNode(int(s[start:i]))",
        '    if i < len(s) and s[i] == "(":',
        "        node.left, i = parse(i + 1); i += 1",
        '    if i < len(s) and s[i] == "(":',
        "        node.right, i = parse(i + 1); i += 1",
        "    return node, i",
        "return parse(0)[0] if s else None",
      ],
      code: `def str2tree(s):
    def parse(i):
        start = i
        if s[i] == "-":
            i += 1
        while i < len(s) and s[i].isdigit():
            i += 1
        node = TreeNode(int(s[start:i]))
        if i < len(s) and s[i] == "(":
            node.left, i = parse(i + 1)
            i += 1
        if i < len(s) and s[i] == "(":
            node.right, i = parse(i + 1)
            i += 1
        return node, i

    return parse(0)[0] if s else None`,
      steps: [
        {
          title: "parse(0): scan the first number",
          body:
            "Work directly on the string with an index - no slicing. `start = 0`, then walk while the characters are digits: `'4'` at index 0, stop at `'('` at index 1.\n\n`i` is now 1, exactly where the number ends.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "parse", args: "i=0", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Node 4 is built",
          body:
            "`node = TreeNode(int(s[0:1])) = TreeNode(4)`. The slice `s[start:i]` is exactly the digits we scanned.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "parse", args: "i=0", state: "active" }],
            },
            {
              kind: "hash",
              label: "built nodes",
              entries: [{ key: "4", value: "no children yet", state: "new" }],
            },
          ],
        },
        {
          title: "s[1] is '(' → parse the left child",
          body:
            "Compute the condition first: `i = 1 < len(s)` and `s[1] = '('` → True. Only then does `parse(i + 1) = parse(2)` run.\n\nA new frame is pushed; the frame for 0 waits until the child returns.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i=2", state: "active" },
                { name: "parse", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "parse(2): scan '2' → i = 3",
          body:
            "Inside the new frame `start = 2`; `'2'` is a digit and `'('` at index 3 is not, so the scan stops at `i = 3`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 1: "out", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i=2", state: "active" },
                { name: "parse", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Node 2 is built",
          body:
            "`TreeNode(int(s[2:3])) = TreeNode(2)`. The tree now has 4 at the root and 2 waiting to be linked as its left child.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i=2", state: "active" },
                { name: "parse", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "built nodes",
              entries: [
                { key: "4", value: "left ?, right ?" },
                { key: "2", value: "no children yet", state: "new" },
              ],
            },
          ],
        },
        {
          title: "s[3] is '(' → parse(4)",
          body:
            "The condition `s[3] = '('` is True again, so the left child call `parse(4)` starts. Three frames are now stacked.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i=4", state: "active" },
                { name: "parse", args: "i=2", state: "waiting" },
                { name: "parse", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaf 3 returns (3, 5)",
          body:
            "In `parse(4)`: `start = 4`, `'3'` is a digit, `')'` at 5 stops the scan → `i = 5`, node 3. Now `s[5] = ')'`, not `'('`, so both child checks fail and it returns `(node, i) = (3, 5)`.\n\nBack in `parse(2)`, the left call is done: `node.left, i = (3, 5)`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 3: "out", 4: "visited", 5: "compare" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i=2", state: "active" },
                { name: "parse", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "built nodes",
              entries: [
                { key: "4", value: "left ?, right ?" },
                { key: "2", value: "left 3, right ?", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 5 + 1 = 6, s[6] is '('",
          body:
            "The left child is attached, so `i += 1` moves past its closing `)`: `i = 5 + 1 = 6`.\n\nNow the second check runs: `s[6] = '('` → True, so the right child `parse(7)` starts.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 5: "out", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", label: "i after +1", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i=7", state: "active" },
                { name: "parse", args: "i=2", state: "waiting" },
                { name: "parse", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 returns, then 2 returns (2, 9)",
          body:
            "`parse(7)` reads `'1'` (i = 8), sees `')'`, and returns `(1, 8)`. In `parse(2)`: `i = 8 + 1 = 9`; `s[9] = ')'` fails the check, so `parse(2)` returns `(2, 9)`.\n\nThe whole left subtree of 4 is finished.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 6: "out", 7: "visited", 8: "out", 9: "compare" },
              pointers: [{ name: "i", index: 9 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i=2", state: "returning" },
                { name: "parse", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "built nodes",
              entries: [
                { key: "4", value: "left 2, right ?" },
                { key: "2", value: "left 3, right 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Back in parse(0): i = 9 + 1 = 10",
          body:
            "The left call returned `i = 9`, so `i += 1` makes it 10. First compute that, then check: `s[10] = '('` → the right child `parse(11)` starts.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 9: "out", 10: "active" },
              pointers: [{ name: "i", index: 10 }],
            },
            { kind: "calc", label: "i after +1", left: "9", op: "+", right: "1", result: "10" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i=11", state: "active" },
                { name: "parse", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "6 is built with left child 5",
          body:
            "`parse(11)` reads 6 (i = 12), sees `'('`, and calls `parse(13)`; that call reads 5 (i = 14) and returns `(5, 14)`. Back in 6's frame: `i = 15`, `s[15] = ')'` → returns `(6, 15)`.\n\nSo the right subtree is 6 with the single left child 5.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 11: "visited", 12: "out", 13: "visited", 14: "out", 15: "compare" },
              pointers: [{ name: "i", index: 15 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i=11", state: "returning" },
                { name: "parse", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "built nodes",
              entries: [
                { key: "4", value: "left 2, right 6" },
                { key: "6", value: "left 5, right ?", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the root 4",
          body:
            "`parse(0)`: `i = 15 + 1 = 16` is out of bounds, both checks fail, and it returns `(4, 16)`. `str2tree` keeps only the node: 4.\n\nLevel order: `[4,2,6,3,1,5]`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "result (level order)",
              values: [4, 2, 6, 3, 1, 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              caption: "4 | 2 6 | 3 1 5",
            },
            { kind: "answer", label: "return", value: "[4,2,6,3,1,5]", sub: "root 4 · O(n) time, O(h) stack" },
          ],
        },
      ],
    },
    {
      id: "stack-parse",
      name: "Stack parse",
      tagline: "One left-to-right pass: push each node, attach it to the stack top, pop on every ')'.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "stack = []",
        "i = 0",
        "while i < len(s):",
        '    if s[i] == ")": stack.pop(); i += 1; continue',
        '    if s[i] == "(": i += 1',
        "    start = i",
        '    if s[i] == "-": i += 1',
        "    while i < len(s) and s[i] is a digit: i += 1",
        "    node = TreeNode(int(s[start:i]))",
        "    if stack and stack[-1].left is None:",
        "        stack[-1].left = node",
        "    elif stack:",
        "        stack[-1].right = node",
        "    stack.append(node)",
        "return stack[0] if stack else None",
      ],
      code: `def str2tree(s):
    stack, i = [], 0
    while i < len(s):
        if s[i] == ")":
            stack.pop()
            i += 1
            continue
        if s[i] == "(":
            i += 1
        start = i
        if s[i] == "-":
            i += 1
        while i < len(s) and s[i].isdigit():
            i += 1
        node = TreeNode(int(s[start:i]))
        if stack and stack[-1].left is None:
            stack[-1].left = node
        elif stack:
            stack[-1].right = node
        stack.append(node)
    return stack[0] if stack else None`,
      steps: [
        {
          title: "Read 4 and push it",
          body:
            "The stack holds the node currently being built, with its parent right below it. At `i = 0` the digit scan reads `'4'` and stops at `'('` (i = 1): `node = TreeNode(4)`.\n\nThe stack is empty - no parent - so the node is simply pushed: `[4]`.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "4", state: "active" }], topLabel: "top" },
            {
              kind: "hash",
              label: "tree so far",
              entries: [{ key: "4", value: "no children yet" }],
            },
          ],
        },
        {
          title: "Read 2, attach as 4's left",
          body:
            "`s[1] = '('` is skipped (`i = 2`), then the digit scan reads `'2'` and stops at `'('` (i = 3): `node = TreeNode(2)`.\n\nBefore pushing, look at the stack top, 4: its left child is still empty → attach 2 there. Then push 2.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 1: "out", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "tree so far",
              entries: [{ key: "4", value: "left 2, right ?", state: "new" }],
            },
          ],
        },
        {
          title: "Read 3, attach as 2's left",
          body:
            "Skip `'('` at 3, scan `'3'` → i = 5. Stack top is 2 and `2.left` is empty → attach 3 as 2's left child, then push 3.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 3: "out", 4: "visited", 5: "compare" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: "2" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "tree so far",
              entries: [
                { key: "4", value: "left 2, right ?" },
                { key: "2", value: "left 3, right ?", state: "new" },
              ],
            },
          ],
        },
        {
          title: "')' at 5 → pop 3",
          body:
            "A closing parenthesis means the subtree that started right after its `'('` is complete. Pop 3 and move on: `i = 6`.\n\nThe stack is back to `[4, 2]` - 2 is on top again.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 5: "active", 6: "compare" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: "2", state: "compare" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Read 1: left taken → right",
          body:
            "Skip `'('` at 6, scan `'1'` → i = 8. Stack top is 2, but `2.left` is already 3 (not empty), so the `elif` attaches 1 as **2's right child**. Push 1.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 6: "out", 7: "visited", 8: "compare" },
              pointers: [{ name: "i", index: 8 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: "2" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "tree so far",
              entries: [
                { key: "4", value: "left 2, right ?" },
                { key: "2", value: "left 3, right 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Two closers pop 1 and 2",
          body:
            "At index 8 `')'` pops 1, then at index 9 `')'` pops 2. The whole left subtree of 4 is closed and the stack is back to `[4]`, with `i = 10`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 8: "active", 9: "active", 10: "compare" },
              pointers: [{ name: "i", index: 10 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "4", state: "compare" }], topLabel: "top" },
          ],
        },
        {
          title: "Read 6: left taken → right",
          body:
            "Skip `'('` at 10, scan `'6'` → i = 12. Stack top is 4 and `4.left` is already 2, so 6 is attached as **4's right child**. Push 6.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 10: "out", 11: "visited", 12: "compare" },
              pointers: [{ name: "i", index: 12 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: "6", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "tree so far",
              entries: [{ key: "4", value: "left 2, right 6", state: "new" }],
            },
          ],
        },
        {
          title: "Read 5, attach as 6's left",
          body:
            "Skip `'('` at 12, scan `'5'` → i = 14. Stack top is 6 and `6.left` is empty → attach 5 as 6's left child. Push 5.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 12: "out", 13: "visited", 14: "compare" },
              pointers: [{ name: "i", index: 14 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: "6" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "tree so far",
              entries: [
                { key: "4", value: "left 2, right 6" },
                { key: "6", value: "left 5, right ?", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Two closers pop 5 and 6",
          body:
            "`')'` at 14 pops 5 and `')'` at 15 pops 6. The stack is `[4]` again and `i = 16` ends the loop.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 14: "active", 15: "active" },
              pointers: [{ name: "i", index: 15 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "4", state: "compare" }], topLabel: "top" },
          ],
        },
        {
          title: "Return stack[0] = 4",
          body:
            "The loop is over and only the root remains: `stack[0] = 4`.\n\nNo recursion, so a 100,000-deep skewed tree cannot overflow the Python call stack - that is what makes this version the most robust.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "result (level order)",
              values: [4, 2, 6, 3, 1, 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              caption: "4 | 2 6 | 3 1 5",
            },
            { kind: "answer", label: "return", value: "[4,2,6,3,1,5]", sub: "root 4 · iterative, no recursion limit" },
          ],
        },
      ],
    },
  ],
};
