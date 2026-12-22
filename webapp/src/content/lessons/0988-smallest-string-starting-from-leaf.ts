import type { Lesson } from "../../lib/types";

const treeValues = ["a", "b", "c", "d", "e", "d", "e"];

export const smallestStringStartingFromLeaf: Lesson = {
  question: 988,
  statement:
    "Given the `root` of a binary tree where every node stores a digit `0..25`, return the lexicographically smallest string that starts at a leaf and ends at the root. Digit `0` maps to `'a'`, `1` to `'b'`, and so on up to `25` → `'z'`.",
  example: {
    input: "root = [0,1,2,3,4,3,4]",
    output: '"dba"',
    explanation: "The four leaf-to-root paths spell dba, eba, dca and eca - dba is the smallest.",
  },
  tags: ["String", "Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-all",
      name: "Collect every path",
      tagline: "Walk the tree, store the reversed path at every leaf, then take the smallest.",
      time: "O(n + l·h)",
      space: "O(l·h)",
      pseudocode: [
        "found = []",
        "walk(node, path):",
        "    if node is None: return",
        "    path.append(letter(node.val))",
        "    if node is a leaf:",
        "        found.append(reverse(path))",
        "    walk(node.left, path)",
        "    walk(node.right, path)",
        "    path.pop()",
        "walk(root, [])",
        "return min(found)",
      ],
      code: `def smallest_from_leaf(root):
    found = []
    def walk(node, path):
        if not node:
            return
        path.append(chr(97 + node.val))
        if not node.left and not node.right:
            found.append("".join(reversed(path)))
        walk(node.left, path)
        walk(node.right, path)
        path.pop()
    walk(root, [])
    return min(found)`,
      steps: [
        {
          title: "Start: empty path, empty list",
          body:
            "`walk` carries the current `path` (root → node). At every leaf it appends the **reversed** path to `found`; the smallest string is picked only at the very end.\n\nNothing has been visited yet and `found` is empty.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              caption: "children of index i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(a)", args: "path = []", state: "active" }],
            },
            { kind: "hash", label: "found", entries: [], emptyHint: "no leaf strings yet" },
          ],
        },
        {
          title: "Enter 'a' at the root",
          body:
            "`chr(97 + 0)` is `'a'`, pushed onto the path: `path = [a]`. The root has two children, so the leaf test fails and the walk continues.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 0: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(a)", args: "path = [a]", state: "active" }],
            },
            { kind: "array", label: "path", chars: true, values: ["a"], states: { 0: "active" } },
          ],
        },
        {
          title: "Descend left into 'b'",
          body:
            "`1 → 'b'` and the left child is visited first, so `path = [a, b]`.\n\n`b` still has children (`d` and `e`), so no leaf string is produced yet.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 0: "visited", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "left", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(a)", args: "waiting on left", state: "waiting" },
                { name: "walk(b)", args: "path = [a, b]", state: "active" },
              ],
            },
            { kind: "array", label: "path", chars: true, values: ["a", "b"], states: { 1: "active" } },
          ],
        },
        {
          title: "Reach 'd' - a leaf",
          body:
            "`3 → 'd'`, so `path = [a, b, d]`. This node has no children at all, so the leaf branch fires - now, and only now, is the path read backwards.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 0: "visited", 1: "visited", 3: "active" },
              connectors: [{ from: 1, to: 3, label: "left", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(a)", state: "waiting" },
                { name: "walk(b)", state: "waiting" },
                { name: "walk(d)", args: "path = [a, b, d]", state: "active" },
              ],
            },
            { kind: "array", label: "path", chars: true, values: ["a", "b", "d"], states: { 2: "active" } },
          ],
        },
        {
          title: "Reverse the path: dba",
          body:
            '`path` runs root → leaf (`a, b, d`). Reversing it gives the leaf → root string `d, b, a` = `"dba"`, which is appended to `found`.\n\nNo comparison happens here - this version keeps every candidate.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "leaf → root",
              chars: true,
              values: ["d", "b", "a"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "found",
              entries: [{ key: '"dba"', value: "from a→b→d", state: "new" }],
            },
          ],
        },
        {
          title: "Pop 'd', return to 'b'",
          body:
            "The left subtree of `b` is finished, so `path.pop()` removes `d`: `path = [a, b]` again and the walk is back inside `b`'s frame.\n\nNext it tries the right child.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 0: "visited", 1: "active", 3: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(a)", state: "waiting" },
                { name: "walk(b)", args: "path = [a, b]", state: "active" },
              ],
            },
            { kind: "array", label: "path", chars: true, values: ["a", "b"], states: { 1: "active" } },
          ],
        },
        {
          title: "Right child 'e' is a leaf too",
          body:
            '`4 → \'e\'`, `path = [a, b, e]`, and `e` has no children. Reversed: `"eba"`, appended to `found`.\n\nNow `found = ["dba", "eba"]` - both are kept, even though `eba` is already larger.',
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 0: "visited", 1: "visited", 3: "visited", 4: "active" },
              connectors: [{ from: 1, to: 4, label: "right", tone: "amber" }],
            },
            {
              kind: "array",
              label: "leaf → root",
              chars: true,
              values: ["e", "b", "a"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: '"dba"', value: "kept", state: "muted" },
                { key: '"eba"', value: "from a→b→e", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The right subtree adds dca and eca",
          body:
            'Back at `a`, the right child `c` is walked exactly the same way. Its leaves are `d` and `e`, producing `"dca"` and `"eca"`.\n\nAll four leaf strings are collected - none was compared during the walk.',
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
              },
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: '"dba"', value: "a→b→d" },
                { key: '"eba"', value: "a→b→e" },
                { key: '"dca"', value: "a→c→d", state: "new" },
                { key: '"eca"', value: "a→c→e", state: "new" },
              ],
            },
          ],
        },
        {
          title: "min(found) = dba",
          body:
            'Compare the four strings: `"dba" < "dca"` (b < c), `"dca" < "eba"` (d < e) and `"eba" < "eca"` (b < c). The winner is `"dba"`.',
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: '"dba"', value: "smallest", state: "found" },
                { key: '"dca"', value: "larger", state: "muted" },
                { key: '"eba"', value: "larger", state: "muted" },
                { key: '"eca"', value: "larger", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: '"dba"', sub: "smallest leaf-to-root string" },
          ],
        },
      ],
    },
    {
      id: "prepend-on-descent",
      name: "Prepend on descent",
      tagline: "Build leaf → root directly while walking down - no reversal, but one new string per node.",
      time: "O(n·h)",
      space: "O(h²)",
      pseudocode: [
        'best = "~"',
        'stack = [(root, "")]',
        "while stack:",
        "    node, above = stack.pop()",
        "    if node is None: continue",
        "    here = letter(node.val) + above",
        "    if node is a leaf: best = min(best, here)",
        "    else: push (right, here); push (left, here)",
        "return best",
      ],
      code: `def smallest_from_leaf(root):
    best = "~"
    stack = [(root, "")]
    while stack:
        node, above = stack.pop()
        if not node:
            continue
        here = chr(97 + node.val) + above
        if not node.left and not node.right:
            best = min(best, here)
        else:
            stack.append((node.right, here))
            stack.append((node.left, here))
    return best`,
      steps: [
        {
          title: "Stack holds (node, string above)",
          body:
            "Instead of a path list, each stack entry carries the string from that node's **parent** up to the root. Start with the root and an empty `above`.\n\n`best` begins at the sentinel `'~'`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              caption: "children of index i sit at 2i+1 and 2i+2",
            },
            { kind: "stack", label: "stack", items: [{ value: '(a, "")' }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: '"~"' }] },
          ],
        },
        {
          title: 'Pop a: here = a + "" = a',
          body:
            '`here = chr(97 + 0) + above = "a"`. The node has children, so push them - right first, then left, so the left child is popped next.\n\nStack: `(b, "a")` on top, then `(c, "a")`.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 0: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: '(b, "a")' }, { value: '(c, "a")' }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "here", value: '"a"' }] },
          ],
        },
        {
          title: 'Pop b: here = b + a = ba',
          body:
            '`"b" + "a" = "ba"` - that is `b` → root already. Push its children: `(e, "ba")` first, then `(d, "ba")` on top.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 0: "visited", 1: "visited" },
              connectors: [{ from: 0, to: 1, label: "left", tone: "muted" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: '(d, "ba")' }, { value: '(e, "ba")' }, { value: '(c, "a")' }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "here", value: '"ba"' }] },
          ],
        },
        {
          title: "Pop d: here = d + ba = dba",
          body:
            '`d` is a leaf, so `here` is already the full leaf → root string: `"dba"`. No reversal is needed - the string was built in the right direction while descending.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 3: "active" },
              connectors: [{ from: 1, to: 3, label: "left", tone: "amber" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: '(e, "ba")' }, { value: '(c, "a")' }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "here", value: '"dba"' }] },
          ],
        },
        {
          title: "min(~, dba) → best = dba",
          body: 'The first real candidate always wins against the sentinel: `best = "dba"`.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "here", value: '"dba"', state: "active" },
                { name: "best", value: '"dba"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop e: eba → keep dba",
          body:
            '`"e" + "ba" = "eba"`. Compare: `e` > `d`, so `eba` loses and `best` is unchanged.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 4: "active" },
              connectors: [{ from: 1, to: 4, label: "right", tone: "amber" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: '(c, "a")' }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "here", value: '"eba"', state: "muted" },
                { name: "best", value: '"dba"', state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Pop c: here = ca',
          body: '`"c" + "a" = "ca"`; push `(e, "ca")` then `(d, "ca")`.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 2: "active" },
              connectors: [{ from: 0, to: 2, label: "right", tone: "amber" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: '(d, "ca")' }, { value: '(e, "ca")' }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "here", value: '"ca"' }] },
          ],
        },
        {
          title: "Pop d then e: dca, eca",
          body:
            '`"d" + "ca" = "dca"` and `"e" + "ca" = "eca"`. `dca` vs `dba`: same `d`, then `c > b`, so it loses; `eca` starts with `e` and loses too.\n\nThe stack is now empty.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [],
              topLabel: "empty",
            },
            {
              kind: "vars",
              items: [
                { name: "dca vs dba", value: "c > b → keep", state: "muted" },
                { name: "eca vs dba", value: "e > d → keep", state: "muted" },
                { name: "best", value: '"dba"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = dba",
          body:
            'All nodes are processed and `best` is `"dba"`. Each node is pushed once and popped once - O(n) pops - and no path is ever reversed.',
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: '"dba"', sub: "one string per stack entry" },
          ],
        },
      ],
    },
    {
      id: "dfs-path",
      name: "DFS path + compare",
      tagline: "Keep one path, compare at each leaf, and remember only the smallest string.",
      time: "O(n + l·h)",
      space: "O(h)",
      pseudocode: [
        'best = "~"',
        "dfs(node, path):",
        "    if node is None: return",
        "    path.append(letter(node.val))",
        "    if node is a leaf:",
        "        candidate = reverse(path)",
        "        if candidate < best: best = candidate",
        "    dfs(node.left, path)",
        "    dfs(node.right, path)",
        "    path.pop()",
        "dfs(root, [])",
        "return best",
      ],
      code: `def smallest_from_leaf(root):
    best = "~"
    def dfs(node, path):
        nonlocal best
        if not node:
            return
        path.append(chr(97 + node.val))
        if not node.left and not node.right:
            candidate = "".join(reversed(path))
            if candidate < best:
                best = candidate
        dfs(node.left, path)
        dfs(node.right, path)
        path.pop()
    dfs(root, [])
    return best`,
      steps: [
        {
          title: "best starts at '~'",
          body:
            "`'~'` (ASCII 126) is larger than any lowercase string, so the very first leaf always beats it. `path` starts empty and the DFS is about to enter the root.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              caption: "children of index i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(a)", args: "path = []", state: "active" }],
            },
            { kind: "vars", items: [{ name: "best", value: '"~"' }] },
          ],
        },
        {
          title: "Enter 'a'",
          body:
            "`0 → 'a'` is pushed: `path = [a]`. `a` has children, so the DFS recurses instead of comparing.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 0: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(a)", args: "path = [a]", state: "active" }],
            },
            { kind: "array", label: "path", chars: true, values: ["a"], states: { 0: "active" } },
          ],
        },
        {
          title: "Left first, into 'b'",
          body:
            "`1 → 'b'`: `path = [a, b]`.\n\nThe DFS always finishes the left subtree before touching the right one.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 0: "visited", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "left", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(a)", state: "waiting" },
                { name: "dfs(b)", args: "path = [a, b]", state: "active" },
              ],
            },
            { kind: "array", label: "path", chars: true, values: ["a", "b"], states: { 1: "active" } },
          ],
        },
        {
          title: "'d' has no children → a leaf",
          body:
            "`3 → 'd'`, so `path = [a, b, d]`. Both children are `None`, so the leaf check passes and the candidate is built.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 0: "visited", 1: "visited", 3: "active" },
              connectors: [{ from: 1, to: 3, label: "left", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(a)", state: "waiting" },
                { name: "dfs(b)", state: "waiting" },
                { name: "dfs(d)", args: "path = [a, b, d]", state: "active" },
              ],
            },
            { kind: "array", label: "path", chars: true, values: ["a", "b", "d"], states: { 2: "active" } },
          ],
        },
        {
          title: "Reverse the path: dba",
          body:
            'Root → leaf is `a, b, d`; the answer direction is leaf → root, so reverse: `"dba"`.\n\nThis is the computation - the comparison comes next.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "candidate", chars: true, values: ["d", "b", "a"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: '"dba"' },
                { name: "best", value: '"~"' },
              ],
            },
          ],
        },
        {
          title: "dba < ~ → best = dba",
          body:
            '`"dba"` is smaller than the sentinel (any real string is), so `best` is replaced.\n\nFrom now on every other leaf must beat `"dba"`.',
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "candidate", value: '"dba"', state: "active" },
                { name: "best (before)", value: '"~"', state: "muted" },
                { name: "best (after)", value: '"dba"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop 'd' - back to 'b'",
          body:
            "`d` is exhausted, so `path.pop()` removes it: `path = [a, b]`. Control returns to `b`'s frame, which now explores its right child.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 0: "visited", 1: "active", 3: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(a)", state: "waiting" },
                { name: "dfs(b)", args: "path = [a, b]", state: "active" },
              ],
            },
            { kind: "array", label: "path", chars: true, values: ["a", "b"], states: { 1: "active" } },
          ],
        },
        {
          title: "Right child 'e'",
          body:
            "`4 → 'e'`, `path = [a, b, e]`. It is a leaf, so the reverse step runs again.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: { 0: "visited", 1: "visited", 3: "visited", 4: "active" },
              connectors: [{ from: 1, to: 4, label: "right", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(a)", state: "waiting" },
                { name: "dfs(b)", state: "waiting" },
                { name: "dfs(e)", args: "path = [a, b, e]", state: "active" },
              ],
            },
            { kind: "array", label: "path", chars: true, values: ["a", "b", "e"], states: { 2: "active" } },
          ],
        },
        {
          title: "Reverse: eba",
          body: '`e, b, a` reversed is `"eba"`. Now it can be compared with the current best.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "candidate", chars: true, values: ["e", "b", "a"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: '"eba"' },
                { name: "best", value: '"dba"' },
              ],
            },
          ],
        },
        {
          title: "eba > dba → keep dba",
          body:
            'The first characters decide: `e` vs `d`, and `e > d`, so `"eba"` is larger. The `if` fails and `best` stays `"dba"`.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "candidate", value: '"eba"', state: "muted" },
                { name: "best", value: '"dba"', state: "found" },
                { name: "verdict", value: "e > d → keep", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Right subtree: dca and eca",
          body:
            'The same walk over `c`\'s subtree yields `"dca"` and `"eca"`. `dca` shares the first letter with `dba` but `c > b`, and `eca` starts with `e` - neither beats `"dba"`.',
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              chars: true,
              values: treeValues,
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
              },
            },
            {
              kind: "hash",
              label: "leaves seen",
              entries: [
                { key: '"dba"', value: "best", state: "found" },
                { key: '"eba"', value: "larger", state: "muted" },
                { key: '"dca"', value: "larger", state: "muted" },
                { key: '"eca"', value: "larger", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return best = dba",
          body:
            "The recursion unwinds to the root and returns `best`. Every node was visited once; only the leaves paid for a reversal and a comparison.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return", value: '"dba"', sub: "O(h) space on the call stack" },
          ],
        },
      ],
    },
  ],
};
