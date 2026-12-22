import type { Lesson } from "../../lib/types";

export const moveSubTreeOfNAryTree: Lesson = {
  question: 1516,
  statement:
    "Given the `root` of an N-ary tree with unique values and two different nodes `p` and `q`, move the subtree rooted at `p` so it becomes the last child of `q`. If `p` is already a direct child of `q`, change nothing. When `q` lies inside `p`'s subtree, cutting `p` away would disconnect the tree, so `q` must be reattached in `p`'s old place.",
  example: {
    input: "root = [1,null,2,3,null,4,5,null,6,null,7,8], p = 2, q = 7",
    output: "[1,null,7,3,null,2,null,6,null,4,5,null,null,8]",
    explanation:
      "q = 7 is inside p = 2's subtree. 7 takes 2's place under 1, 2 becomes 7's child, and 4 keeps only child 8.",
  },
  tags: ["Tree", "Depth-First Search", "N-ary Tree"],
  approaches: [
    {
      id: "parent-map",
      name: "Parent map + climb",
      tagline: "Record every node's parent once, then walk up from q to see whether p is an ancestor.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "parent = {root: None}",
        "stack = [root]",
        "while stack:",
        "    node = stack.pop()",
        "    for child in node.children:",
        "        parent[child] = node",
        "        stack.append(child)",
        "if parent[p] is q: return root",
        "is_ancestor, x = False, q",
        "while x is not None and not is_ancestor:",
        "    is_ancestor = parent[x] is p",
        "    x = parent[x]",
        "q.children.append(p)",
        "if is_ancestor:",
        "    parent[q].children.remove(q)",
        "    if p is root: root = q",
        "    else: parent[p].children[parent[p].children.index(p)] = q",
        "else:",
        "    parent[p].children.remove(p)",
        "return root",
      ],
      code: `def move_sub_tree(root, p, q):
    parent = {root: None}
    stack = [root]
    while stack:
        node = stack.pop()
        for child in node.children:
            parent[child] = node
            stack.append(child)
    if parent[p] is q:
        return root
    is_ancestor, x = False, q
    while x is not None and not is_ancestor:
        is_ancestor = parent[x] is p
        x = parent[x]
    q.children.append(p)
    if is_ancestor:
        parent[q].children.remove(q)
        if p is root:
            root = q
        else:
            pp = parent[p]
            pp.children[pp.children.index(p)] = q
    else:
        parent[p].children.remove(p)
    return root`,
      steps: [
        {
          title: "Start the parent map at the root",
          body:
            "Every reconnection in this problem is an edge edit, so first learn who each node's parent is. Seed the map with the root: `parent[1] = None` - nothing is above it.\n\nThe stack holds nodes whose children still have to be recorded.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 0: "active" },
              pointers: [
                { name: "p", index: 1 },
                { name: "q", index: 6, tone: "mint" },
              ],
              caption: "small label under a node = its parent",
            },
            { kind: "hash", label: "parent", entries: [{ key: "1", value: "None", state: "new" }] },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 1, record its children",
          body:
            "Pop `1`, then for each child write `parent[child] = 1` and push it. So `parent[2] = 1` and `parent[3] = 1`, and the stack becomes `[2, 3]`.\n\nNothing is decided yet - this pass only records relationships.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 0: "visited", 1: "active", 2: "active" },
              pointers: [
                { name: "p", index: 1 },
                { name: "q", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "1", value: "None", state: "muted" },
                { key: "2", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Finish the walk",
          body:
            "Keep popping and pushing until the stack is empty. The finished map also has `4, 5 → 2`, `6 → 3` and `7, 8 → 4`.\n\nEach node was pushed and popped exactly once, so this pass is O(n).",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why a map?",
            text: "The reconnection needs the parent of p and the parent of q - the map answers both in O(1), and walking up from q becomes trivial.",
          },
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: {
                0: "visited",
                1: "active",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "compare",
                7: "visited",
              },
              pointers: [
                { name: "p", index: 1 },
                { name: "q", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "1", value: "None" },
                { key: "2", value: "1", state: "active" },
                { key: "3", value: "1" },
                { key: "4", value: "2" },
                { key: "5", value: "2" },
                { key: "6", value: "3" },
                { key: "7", value: "4", state: "active" },
                { key: "8", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Is p already a child of q?",
          body:
            "Read `parent[p] = parent[2] = 1` and compare it with `q = 7`. They differ, so p is not already a direct child of q - no early return.\n\nIf they were equal, the tree already satisfies the request and we would stop right here.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 1: "active", 6: "compare" },
              pointers: [
                { name: "p", index: 1 },
                { name: "q", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "2", value: "1", state: "active" },
                { key: "7", value: "4", state: "active" },
              ],
              emptyHint: "only the two rows that matter",
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "2" },
                { name: "q", value: "7" },
                { name: "parent[p]", value: "1" },
                { name: "parent[p] is q?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Climb: is 7's parent p?",
          body:
            "To test whether q lives inside p's subtree, walk **up** from q. Start `x = q = 7`; the map says `parent[7] = 4`. Compare with p: `4 is not 2`.\n\nSo we have not passed p yet - climb one more level.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 3: "visited", 6: "active" },
              pointers: [
                { name: "p", index: 1 },
                { name: "x", index: 6, tone: "mint" },
              ],
            },
            { kind: "hash", label: "parent", entries: [{ key: "7", value: "4", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "x", value: "7" },
                { name: "parent[x]", value: "4" },
                { name: "is p?", value: "False", state: "muted" },
                { name: "is_ancestor", value: "False" },
              ],
            },
          ],
        },
        {
          title: "x = parent[7] = 4",
          body:
            "The comparison failed, so execute the loop update: `x = parent[x]` moves `x` from 7 to 4.\n\nNow repeat the test with the new x.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 3: "active", 6: "visited" },
              pointers: [
                { name: "p", index: 1 },
                { name: "x", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4", state: "new" },
                { name: "is_ancestor", value: "False" },
              ],
            },
          ],
        },
        {
          title: "4's parent is p → stop",
          body:
            "`parent[4] = 2` and `p = 2`, so `is_ancestor = True`. The while condition now fails and the climb ends.\n\nThis flag is what prevents a disconnected tree: q has to be re-hung, not simply cut off.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 1: "found", 3: "active", 6: "visited" },
              pointers: [
                { name: "p", index: 1, tone: "mint" },
                { name: "x", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "7", value: "4", state: "muted" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "parent[x] is p",
              left: "2",
              op: "=",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "is_ancestor = True",
            },
          ],
        },
        {
          title: "Append p as q's last child",
          body:
            "Whatever the case, p must end up as the **last** child of q: `q.children.append(p)` turns 7's children from `[]` into `[2]`.\n\nAt this instant the structure is not even a tree - 7 is below 2 and 2 is now below 7. The next lines dismantle the old links.",
          pseudoLine: 13,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "Temporary cycle",
            text: "Appending first and removing later is exactly why the order of the edits matters. Never render this intermediate state as the answer.",
          },
          visual: [
            {
              kind: "list",
              label: "7.children",
              nodes: [2],
              states: { 0: "found" },
              pointers: [{ name: "appended last", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "before", value: "[]", state: "muted" },
                { name: "after", value: "[2]", state: "new" },
                { name: "is_ancestor", value: "True" },
              ],
            },
          ],
        },
        {
          title: "is_ancestor → detach q from 4",
          body:
            "Because q sits inside p's subtree, removing p first would strand q. Instead detach q from its own parent: `4.children` goes from `[7, 8]` to `[8]`.\n\nIn the other branch - q not inside p - this line is skipped and we just remove p from its parent.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "4.children",
              nodes: [7, 8],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "q", index: 0, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "parent[q]", value: "4" },
                { name: "action", value: "remove 7 from 4.children", state: "new" },
                { name: "4.children now", value: "[8]" },
              ],
            },
          ],
        },
        {
          title: "q replaces p under 1",
          body:
            "Now put q where p was: `1.children` changes from `[2, 3]` to `[7, 3]`. Every node has exactly one parent again, so the tree is reconnected.\n\np is not the root, so `root` stays 1 - line 19 would only run when `p is root`.",
          pseudoLine: 17,
          codeLine: 22,
          visual: [
            {
              kind: "list",
              label: "1.children",
              nodes: [7, 3],
              states: { 0: "found", 1: "visited" },
            },
            {
              kind: "array",
              label: "N-ary tree after the rewiring",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "7", "1", "2", "2", "3", "1", "4"],
              states: { 0: "visited", 1: "found", 6: "found", 3: "visited" },
              caption: "parent labels updated: 7 → 1 and 2 → 7",
            },
            {
              kind: "vars",
              items: [
                { name: "root", value: "1" },
                { name: "p is root?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the root",
          body:
            "The final tree is `1 → [7, 3]`, `7 → [2]`, `2 → [4, 5]`, `3 → [6]`, `4 → [8]`. Return the root node `1` - the judge serializes it back to level order.\n\nEvery node was visited once for the map and the climb used at most h parent hops, so the total is O(n) time.",
          pseudoLine: 20,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "final tree",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "7", "1", "2", "2", "3", "1", "4"],
              states: { 1: "found", 6: "found", 3: "visited", 7: "visited" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,null,7,3,null,2,null,6,null,4,5,null,null,8]",
              sub: "root = node 1 · O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "recursive-one-pass",
      name: "Recursive one pass",
      tagline: "A single DFS records the parents of p and q and flags whether p is above q.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "parent, is_ancestor = {}, False",
        "def find(node, par, p_above):",
        "    if node is p or node is q:",
        "        parent[node] = par",
        "        if len(parent) == 2: is_ancestor = p_above",
        "    for child in node.children:",
        "        find(child, node, p_above or node is p)",
        "find(root, None, False)",
        "if parent[p] is q: return root",
        "q.children.append(p)",
        "if not is_ancestor: parent[p].children.remove(p)",
        "else:",
        "    parent[q].children.remove(q)",
        "    if p is root: root = q",
        "    else: parent[p].children[parent[p].children.index(p)] = q",
        "return root",
      ],
      code: `def move_sub_tree(root, p, q):
    parent, is_ancestor = {}, False
    def find(node, par, p_above):
        nonlocal is_ancestor
        if node is p or node is q:
            parent[node] = par
            if len(parent) == 2:
                is_ancestor = p_above
        for child in node.children:
            find(child, node, p_above or node is p)
    find(root, None, False)
    if parent[p] is q:
        return root
    q.children.append(p)
    if not is_ancestor:
        parent[p].children.remove(p)
    else:
        parent[q].children.remove(q)
        if p is root:
            root = q
        else:
            pp = parent[p]
            pp.children[pp.children.index(p)] = q
    return root`,
      steps: [
        {
          title: "One walk, two facts",
          body:
            "This version searches only for p and q, and answers two questions in the same DFS: where is each node's parent, and is q below p?\n\n`p_above` carries one bit down the recursion - have we already passed p on this path?",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 1: "active", 6: "compare" },
              pointers: [
                { name: "p", index: 1 },
                { name: "q", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "find(1)", args: "par=None · p_above=False", state: "active" }],
            },
          ],
        },
        {
          title: "find(1): neither p nor q",
          body:
            "Node 1 is neither p nor q, so nothing is recorded. Its children are visited with `p_above = False` - p has not been seen on this path.\n\nCall order follows the children list, so `find(2, 1, False)` runs first.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "p", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find(2)", args: "par=1 · p_above=False", state: "active" },
                { name: "find(1)", args: "par=None · p_above=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "find(2): it's p → parent[2] = 1",
          body:
            "Node 2 **is** p, so store `parent[2] = 1`. Only one of the two nodes is known, so `is_ancestor` is not decided yet.\n\nThe map will grow to exactly two rows - one for p, one for q.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "p", index: 1 }],
            },
            { kind: "hash", label: "parent", entries: [{ key: "2", value: "1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find(2)", args: "par=1 · p_above=False", state: "active" },
                { name: "find(1)", args: "par=None · p_above=False", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "len(parent)", value: "1" }] },
          ],
        },
        {
          title: "Descend with p_above = True",
          body:
            "For 2's children we pass `p_above or node is p` = `False or True` = True. Both `find(4, 2, True)` and `find(5, 2, True)` inherit the knowledge that p is above them.\n\nAnything discovered below this point with `p_above` True is inside p's subtree.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 2: "visited", 3: "active", 4: "active" },
              pointers: [{ name: "node", index: 1, tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find(4)", args: "par=2 · p_above=True", state: "active" },
                { name: "find(2)", args: "par=1 · p_above=False", state: "waiting" },
                { name: "find(1)", args: "par=None · p_above=False", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2" },
                { name: "p_above for children", value: "False or True = True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "find(4) → find(7), p_above stays True",
          body:
            "4 is neither p nor q, so it simply recurses. Its children 7 and 8 are called with `p_above = True or False = True`.\n\n7 is visited first.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 3: "visited", 6: "active", 7: "visited" },
              pointers: [{ name: "node", index: 3, tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find(7)", args: "par=4 · p_above=True", state: "active" },
                { name: "find(4)", args: "par=2 · p_above=True", state: "waiting" },
                { name: "find(2)", args: "par=1 · p_above=False", state: "waiting" },
                { name: "find(1)", args: "par=None · p_above=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "find(7): it's q → is_ancestor = True",
          body:
            "Node 7 is q, so `parent[7] = 4` and the map now holds both nodes. We set `is_ancestor = p_above`, which is True - q was reached while p was above it.\n\nThat single flag settles the tricky case without a second search.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 1: "visited", 6: "found" },
              pointers: [{ name: "q", index: 6, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "2", value: "1", state: "muted" },
                { key: "7", value: "4", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(parent)", value: "2", state: "new" },
                { name: "p_above at q", value: "True" },
                { name: "is_ancestor", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unwind: is p already q's child?",
          body:
            "All calls return. `parent[p] = 1` is not `q = 7`, so no early return - proceed to rewire.\n\nFrom here the tail is identical to the parent-map approach.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "2", value: "1", state: "active" },
                { key: "7", value: "4", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "2" },
                { name: "q", value: "7" },
                { name: "parent[p] is q?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Append p as q's last child",
          body:
            "`q.children.append(p)` makes 7's children `[2]`. p is now the last child of q, as the problem demands.\n\nThe old edges still exist, so the structure is temporarily cyclic.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "7.children",
              nodes: [2],
              states: { 0: "found" },
              pointers: [{ name: "appended last", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "before", value: "[]", state: "muted" },
                { name: "after", value: "[2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "is_ancestor → detach q from 4",
          body:
            "Because q was found inside p's subtree, detach q from its parent: `4.children` goes from `[7, 8]` to `[8]`.\n\nIf q were not inside p, we would instead run `parent[p].children.remove(p)` on line 16.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "4.children",
              nodes: [7, 8],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "q", index: 0, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "parent[q]", value: "4" },
                { name: "action", value: "remove 7 from 4.children", state: "new" },
                { name: "4.children now", value: "[8]" },
              ],
            },
          ],
        },
        {
          title: "q replaces p under 1",
          body:
            "Replace p with q in p's parent's children: `1.children` becomes `[7, 3]`. The tree is connected again.\n\nLine 20 (`root = q`) is skipped because p is not the root here.",
          pseudoLine: 15,
          codeLine: 23,
          visual: [
            {
              kind: "list",
              label: "1.children",
              nodes: [7, 3],
              states: { 0: "found", 1: "visited" },
            },
            {
              kind: "array",
              label: "N-ary tree after the rewiring",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "7", "1", "2", "2", "3", "1", "4"],
              states: { 0: "visited", 1: "found", 6: "found", 3: "visited" },
              caption: "parent labels updated: 7 → 1 and 2 → 7",
            },
          ],
        },
        {
          title: "Return the root",
          body:
            "The recursive DFS touched each node once and used the call stack as its only extra memory: O(n) time, O(h) space.\n\nThat is the classic trade-off - elegant, but a 1000-node chain would need 1000 nested calls.",
          pseudoLine: 16,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "final tree",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "7", "1", "2", "2", "3", "1", "4"],
              states: { 1: "found", 6: "found", 3: "visited", 7: "visited" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,null,7,3,null,2,null,6,null,4,5,null,null,8]",
              sub: "root = node 1 · O(n) time · O(h) space on the call stack",
            },
          ],
        },
      ],
    },
    {
      id: "iterative-one-pass",
      name: "Iterative one pass",
      tagline: "The same single DFS with an explicit stack of (node, parent, p_above) frames - no recursion limit.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "parent, is_ancestor = {}, False",
        "stack = [(root, None, False)]",
        "while stack:",
        "    node, par, p_above = stack.pop()",
        "    if node is p or node is q:",
        "        parent[node] = par",
        "        if len(parent) == 2:",
        "            is_ancestor = p_above",
        "            break",
        "    for child in reversed(node.children):",
        "        stack.append((child, node, p_above or node is p))",
        "if parent[p] is q: return root",
        "q.children.append(p)",
        "if not is_ancestor: parent[p].children.remove(p)",
        "else:",
        "    parent[q].children.remove(q)",
        "    if p is root: root = q",
        "    else: parent[p].children[parent[p].children.index(p)] = q",
        "return root",
      ],
      code: `def move_sub_tree(root, p, q):
    parent, is_ancestor = {}, False
    stack = [(root, None, False)]
    while stack:
        node, par, p_above = stack.pop()
        if node is p or node is q:
            parent[node] = par
            if len(parent) == 2:
                is_ancestor = p_above
                break
        for child in reversed(node.children):
            stack.append((child, node, p_above or node is p))
    if parent[p] is q:
        return root
    q.children.append(p)
    if not is_ancestor:
        parent[p].children.remove(p)
    else:
        parent[q].children.remove(q)
        if p is root:
            root = q
        else:
            pp = parent[p]
            pp.children[pp.children.index(p)] = q
    return root`,
      steps: [
        {
          title: "Pack a frame: node, parent, p_above",
          body:
            "The recursion becomes an explicit stack. Every entry is `(node, parent, p_above)` - the same three pieces a recursive call kept in its parameters, but now the stack lives in a list we control.\n\nStart with the root: `(1, None, False)`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 0: "active" },
              pointers: [
                { name: "p", index: 1 },
                { name: "q", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "stack",
              label: "stack · bottom → top",
              items: [{ value: "(1, None, False)", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 1, push 3 then 2",
          body:
            "Pop `(1, None, False)`. It is neither p nor q, so queue its children. `reversed` is the trick that keeps left-to-right order on a LIFO stack: push 3 first, then 2, so 2 pops first.\n\nStack: `[(3, 1, False), (2, 1, False)]`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 0: "visited", 1: "active", 2: "active" },
              pointers: [{ name: "p", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack · bottom → top",
              items: [{ value: "(3, 1, False)" }, { value: "(2, 1, False)", state: "active" }],
              topLabel: "top → popped next",
            },
          ],
        },
        {
          title: "Pop 2 = p → parent[2] = 1",
          body:
            "Pop `(2, 1, False)`. Node 2 is p, so record `parent[2] = 1`. Only one node is known so far, so no flag is set and the loop continues.\n\nThen 2's children are queued with `p_above = True`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 1: "active" },
              pointers: [{ name: "p", index: 1 }],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [{ key: "2", value: "1", state: "new" }],
            },
            {
              kind: "stack",
              label: "stack · bottom → top",
              items: [{ value: "(3, 1, False)" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "len(parent)", value: "1" }] },
          ],
        },
        {
          title: "Queue 2's children with p_above=True",
          body:
            "`p_above or node is p` = `False or True` = True for every child of 2. So the pushed frames are `(5, 2, True)` and `(4, 2, True)` - in that order, so 4 is on top.\n\nFrom now on, any hit with `p_above` True is inside p's subtree.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 2: "visited", 3: "active", 4: "active" },
              pointers: [{ name: "node", index: 1, tone: "mint" }],
            },
            {
              kind: "stack",
              label: "stack · bottom → top",
              items: [
                { value: "(3, 1, False)" },
                { value: "(5, 2, True)" },
                { value: "(4, 2, True)", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [{ name: "p_above for children", value: "False or True = True", state: "new" }],
            },
          ],
        },
        {
          title: "Pop 4, queue 8 then 7",
          body:
            "4 is neither p nor q. Push its children in reverse: `(8, 4, True)` then `(7, 4, True)`, so 7 is popped next.\n\n`p_above` is already True and `4 is not p`, so it stays True.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 3: "visited", 6: "active", 7: "visited" },
              pointers: [{ name: "node", index: 3, tone: "mint" }],
            },
            {
              kind: "stack",
              label: "stack · bottom → top",
              items: [
                { value: "(3, 1, False)" },
                { value: "(5, 2, True)" },
                { value: "(8, 4, True)" },
                { value: "(7, 4, True)", state: "active" },
              ],
              topLabel: "top → popped next",
            },
          ],
        },
        {
          title: "Pop 7 = q → break",
          body:
            "7 is q, so `parent[7] = 4` and the map holds both nodes. `is_ancestor = p_above` is True, and `break` abandons the rest of the stack - there is nothing left to learn.\n\nEverything still on the stack is discarded.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "N-ary tree · level order",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "1", "1", "2", "2", "3", "4", "4"],
              states: { 1: "visited", 6: "found" },
              pointers: [{ name: "q", index: 6, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "2", value: "1", state: "muted" },
                { key: "7", value: "4", state: "found" },
              ],
            },
            {
              kind: "stack",
              label: "stack · discarded after break",
              items: [
                { value: "(3, 1, False)", state: "muted" },
                { value: "(5, 2, True)", state: "muted" },
                { value: "(8, 4, True)", state: "muted" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Is p already q's child?",
          body:
            "`parent[p] = 1` and `q = 7` differ, so we do not return early. The reconnection phase starts.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "2", value: "1", state: "active" },
                { key: "7", value: "4", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "2" },
                { name: "q", value: "7" },
                { name: "parent[p] is q?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Append p as q's last child",
          body:
            "`q.children.append(p)` makes 7's children `[2]`. The old edges are still present, so the graph is temporarily cyclic.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "7.children",
              nodes: [2],
              states: { 0: "found" },
              pointers: [{ name: "appended last", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "is_ancestor → detach q from 4",
          body:
            "Since q was discovered inside p's subtree, remove q from its parent: `4.children` becomes `[8]`.\n\nOtherwise the code would remove p from its parent instead.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "list",
              label: "4.children",
              nodes: [7, 8],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "q", index: 0, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "parent[q]", value: "4" },
                { name: "4.children now", value: "[8]" },
              ],
            },
          ],
        },
        {
          title: "q replaces p under 1",
          body:
            "Swap p for q in p's parent's children list: `1.children` becomes `[7, 3]`. Every node has one parent again.\n\n`root = q` on line 21 is skipped because p is not the root.",
          pseudoLine: 18,
          codeLine: 24,
          visual: [
            {
              kind: "list",
              label: "1.children",
              nodes: [7, 3],
              states: { 0: "found", 1: "visited" },
            },
            {
              kind: "array",
              label: "N-ary tree after the rewiring",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "7", "1", "2", "2", "3", "1", "4"],
              states: { 0: "visited", 1: "found", 6: "found", 3: "visited" },
              caption: "parent labels updated: 7 → 1 and 2 → 7",
            },
          ],
        },
        {
          title: "Return the root",
          body:
            "Same result, same O(n) time and O(h) space - but the stack is a plain list, so a 1000-deep tree cannot overflow Python's recursion limit.\n\nThat robustness is why this is the optimal version.",
          pseudoLine: 19,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "final tree",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["root", "7", "1", "2", "2", "3", "1", "4"],
              states: { 1: "found", 6: "found", 3: "visited", 7: "visited" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,null,7,3,null,2,null,6,null,4,5,null,null,8]",
              sub: "root = node 1 · O(n) time · O(h) space · no recursion limit",
            },
          ],
        },
      ],
    },
  ],
};
