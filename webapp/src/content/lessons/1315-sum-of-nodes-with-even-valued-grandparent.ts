import type { Lesson } from "../../lib/types";

const TREE: (string | number)[] = [6, 7, 8, 2, 7, 1, 3, 9, "null", 1, 4, "null", "null", "null", 5];

export const sumOfNodesWithEvenGrandparent: Lesson = {
  question: 1315,
  statement:
    "Given the `root` of a binary tree, return the sum of the values of every node whose grandparent has an even value. A node's grandparent is its parent's parent; nodes without a grandparent never count.",
  example: {
    input: "root = [6,7,8,2,7,1,3,9,null,1,4,null,null,null,5]",
    output: "18",
    explanation:
      "The even root 6 is the grandparent of 2, 7, 1 and 3, and 8 is the grandparent of 5: 2 + 7 + 1 + 3 + 5 = 18.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "parent-map",
      name: "Parent map",
      tagline: "Record every node's parent in one pass, then a grandparent is just parent[parent[node]].",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "parent = {}                     # node -> its parent",
        "queue = deque([root])",
        "while queue:",
        "    node = queue.popleft()",
        "    for child in (node.left, node.right):",
        "        if child:",
        "            parent[child] = node",
        "            queue.append(child)",
        "total = 0",
        "for node, p in parent.items():  # every non-root node",
        "    gp = parent.get(p)         # grandparent or None",
        "    if gp and gp.val % 2 == 0:",
        "        total += node.val",
        "return total",
      ],
      code: `from collections import deque
def sum_even_grandparent(root):
    parent = {}
    queue = deque([root])
    while queue:
        node = queue.popleft()
        for child in (node.left, node.right):
            if child:
                parent[child] = node
                queue.append(child)
    total = 0
    for node, p in parent.items():
        gp = parent.get(p)
        if gp and gp.val % 2 == 0:
            total += node.val
    return total`,
      steps: [
        {
          title: "Every node needs its grandparent",
          body:
            "A grandparent is two links up: `grandparent = parent[parent[node]]`. So the plan is: first record every node's parent with one BFS, then follow two links for each node.\n\nThe tree is stored level by level - the children of index `i` sit at `2i + 1` and `2i + 2`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "active" },
              caption: "index 0 is the root; the small numbers under the cells are indices",
            },
            { kind: "hash", label: "parent", entries: [], emptyHint: "nothing recorded yet" },
            { kind: "vars", items: [{ name: "lookup", value: "parent[parent[node]]" }] },
          ],
        },
        {
          title: "Queue the root, map its children",
          body:
            "Pop 6 from the queue and push its two children. Each child is stored with its parent: `parent[7] = 6` and `parent[8] = 6`.\n\nMap rows are keyed by the child's index, so the two 7s later in the tree will stay distinct.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "active", 2: "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "idx 1", value: "parent 6", state: "new" },
                { key: "idx 2", value: "parent 6", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[7, 8]" }] },
          ],
        },
        {
          title: "Next level: four children",
          body:
            "7 and 8 come off the queue in turn, and their children are mapped: 2 and 7 under the first 7, 1 and 3 under 8.\n\nOne 7 is now a child while another 7 is a parent - indexes keep them apart.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "active", 5: "active", 6: "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "idx 1", value: "parent 6" },
                { key: "idx 2", value: "parent 6" },
                { key: "idx 3", value: "parent 7", state: "new" },
                { key: "idx 4", value: "parent 7", state: "new" },
                { key: "idx 5", value: "parent 8", state: "new" },
                { key: "idx 6", value: "parent 8", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[2, 7, 1, 3]" }] },
          ],
        },
        {
          title: "Deepest level: 9, 1, 4, 5",
          body:
            "The last four non-null nodes get their parents too: 9 under 2, the second 1 and 4 under the second 7, and 5 under 3.\n\nEvery non-root node now has a row - the map is complete.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "active",
                9: "active",
                10: "active",
                14: "active",
              },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "idx 1", value: "parent 6" },
                { key: "idx 2", value: "parent 6" },
                { key: "idx 3", value: "parent 7" },
                { key: "idx 4", value: "parent 7" },
                { key: "idx 5", value: "parent 8" },
                { key: "idx 6", value: "parent 8" },
                { key: "idx 7", value: "parent 2", state: "new" },
                { key: "idx 9", value: "parent 7", state: "new" },
                { key: "idx 10", value: "parent 7", state: "new" },
                { key: "idx 14", value: "parent 3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[9, 1, 4, 5]" }] },
          ],
        },
        {
          title: "Node 2: grandparent 6 is even",
          body:
            "Now the second loop. For the node at index 3 (value 2): its row says parent 7, and the row for index 1 says 6. So the grandparent is 6.\n\n`6 % 2 = 0`, so 2 is added to the total.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 1: "compare", 3: "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "idx 3", value: "parent 7", state: "found" },
                { key: "idx 1", value: "parent 6", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → count node 2",
            },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "Node 7: another child of 6",
          body:
            "Index 4 (value 7) has parent 7 at index 1, whose own parent is 6 - even again. So 7 is added as well: `2 + 7 = 9`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 1: "compare", 4: "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "idx 4", value: "parent 7", state: "found" },
                { key: "idx 1", value: "parent 6", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → count node 7",
            },
            { kind: "vars", items: [{ name: "total", value: "9" }] },
          ],
        },
        {
          title: "1 and 3 share a grandparent",
          body:
            "Index 5 (value 1) and index 6 (value 3) are both children of 8, and 8's parent is 6. Both are even-grandparented: `9 + 1 + 3 = 13`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 2: "compare", 5: "active", 6: "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "idx 5", value: "parent 8", state: "found" },
                { key: "idx 6", value: "parent 8", state: "found" },
                { key: "idx 2", value: "parent 6", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → count nodes 1 and 3",
            },
            { kind: "vars", items: [{ name: "total", value: "13" }] },
          ],
        },
        {
          title: "Grandparent 7 is odd → skip",
          body:
            "Index 7 (value 9) has parent 2, whose parent is 7 - odd. `7 % 2 = 1`, so nothing is added. The second 1 (index 9) and 4 (index 10) sit under the other 7, so they are skipped for the same reason.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 1: "muted", 3: "muted", 7: "active", 9: "muted", 10: "muted" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "idx 7", value: "parent 2", state: "muted" },
                { key: "idx 3", value: "parent 7", state: "muted" },
                { key: "idx 1", value: "parent 6", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "7",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → skip all three",
            },
            { kind: "vars", items: [{ name: "total", value: "13" }] },
          ],
        },
        {
          title: "Node 5: grandparent 8 is even",
          body:
            "Index 14 (value 5) is the right child of 3, and 3's parent is 8. `8 % 2 = 0`, so 5 joins the total: `13 + 5 = 18`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 2: "found", 6: "compare", 14: "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "idx 2", value: "parent 6", state: "found" },
                { key: "idx 6", value: "parent 8", state: "found" },
                { key: "idx 14", value: "parent 3", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "8",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → count node 5",
            },
            { kind: "vars", items: [{ name: "total", value: "18" }] },
          ],
        },
        {
          title: "Map exhausted → return 18",
          body:
            "Every node has been checked once and the two-link lookups cost O(1) each, so the whole solution is linear. The answer is `18`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 14: "found" },
            },
            { kind: "answer", label: "return", value: "18", sub: "2 + 7 + 1 + 3 + 5" },
          ],
        },
      ],
    },
    {
      id: "bfs-carry-ancestors",
      name: "BFS carrying ancestors",
      tagline: "Queue each node together with its parent and grandparent - no map, no second pass.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "queue = deque([(root, None, None)])  # node, parent, grandparent",
        "while queue:",
        "    node, p, gp = queue.popleft()",
        "    if gp is not None and gp % 2 == 0:",
        "        total += node.val",
        "    if node.left:  queue.append((node.left, node.val, p))",
        "    if node.right: queue.append((node.right, node.val, p))",
        "return total",
      ],
      code: `from collections import deque
def sum_even_grandparent(root):
    total = 0
    queue = deque([(root, None, None)])
    while queue:
        node, p, gp = queue.popleft()
        if gp is not None and gp % 2 == 0:
            total += node.val
        if node.left:
            queue.append((node.left, node.val, p))
        if node.right:
            queue.append((node.right, node.val, p))
    return total`,
      steps: [
        {
          title: "Start with the root alone",
          body:
            "Instead of storing parents in a map, every queue entry carries its own history: `(node, parent, grandparent)`. The root has neither ancestor, so both are `None`.\n\n`total` starts at 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "queue (front → back)",
              entries: [{ key: "q[0]", value: "(6, None, None)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pop 6: no grandparent → skip",
          body:
            "`gp` is `None`, so the parity check is skipped and 6 adds nothing. Its children are queued with 6 as their parent: `(7, 6, None)` and `(8, 6, None)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "active", 1: "compare", 2: "compare" },
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(7, 6, None)", state: "new" },
                { key: "q[1]", value: "(8, 6, None)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "gp", value: "None" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pop 7: grandparent still None",
          body:
            "The first 7 is a child of the root, so its grandparent field is still `None` - nothing added. Queue its children with 7 as parent: `(2, 7, 6)` and `(7, 7, 6)`.\n\nNotice how 6 now appears as the grandparent for the next level.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "active", 3: "compare", 4: "compare" },
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(2, 7, 6)", state: "new" },
                { key: "q[1]", value: "(7, 7, 6)", state: "new" },
                { key: "q[2]", value: "(8, 6, None)" },
              ],
            },
            { kind: "vars", items: [{ name: "gp", value: "None" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pop 8: no grandparent yet",
          body:
            "8 also has grandparent `None`, so it adds nothing. Its children 1 and 3 are queued with 8 as parent and 6 as grandparent: `(1, 8, 6)` and `(3, 8, 6)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "visited", 2: "active", 5: "compare", 6: "compare" },
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(2, 7, 6)" },
                { key: "q[1]", value: "(7, 7, 6)" },
                { key: "q[2]", value: "(1, 8, 6)", state: "new" },
                { key: "q[3]", value: "(3, 8, 6)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "gp", value: "None" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pop 2: gp 6 even → add 2",
          body:
            "The first node with a real grandparent. `gp = 6`, and `6 % 2 = 0`, so `total += 2`.\n\nIts child 9 is queued as `(9, 2, 7)` - parent 2, grandparent 7.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 1: "compare", 3: "active" },
            },
            {
              kind: "calc",
              left: "6",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → add 2",
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(7, 7, 6)" },
                { key: "q[1]", value: "(1, 8, 6)" },
                { key: "q[2]", value: "(3, 8, 6)" },
                { key: "q[3]", value: "(9, 2, 7)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "Pop 7: gp 6 even → add 7",
          body:
            "The second 7 also has grandparent 6, so it is counted: `total = 2 + 7 = 9`.\n\nIts children 1 and 4 are queued with grandparent 7.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 1: "compare", 4: "active" },
            },
            {
              kind: "calc",
              left: "6",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → add 7",
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(1, 8, 6)" },
                { key: "q[1]", value: "(3, 8, 6)" },
                { key: "q[2]", value: "(9, 2, 7)" },
                { key: "q[3]", value: "(1, 7, 7)", state: "new" },
                { key: "q[4]", value: "(4, 7, 7)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "9" }] },
          ],
        },
        {
          title: "Pop 1: gp 6 even → add 1",
          body:
            "The 1 at index 5 has parent 8 and grandparent 6 - even, so `total = 10`. It is a leaf, so the queue only shrinks.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 2: "compare", 5: "active" },
            },
            {
              kind: "calc",
              left: "6",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → add 1",
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(3, 8, 6)" },
                { key: "q[1]", value: "(9, 2, 7)" },
                { key: "q[2]", value: "(1, 7, 7)" },
                { key: "q[3]", value: "(4, 7, 7)" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "10" }] },
          ],
        },
        {
          title: "Pop 3: gp 6 even → add 3",
          body:
            "3's grandparent is 6 as well, so `total = 13`. Its right child 5 is queued as `(5, 3, 8)`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 2: "compare", 6: "active", 14: "compare" },
            },
            {
              kind: "calc",
              left: "6",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → add 3",
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(9, 2, 7)" },
                { key: "q[1]", value: "(1, 7, 7)" },
                { key: "q[2]", value: "(4, 7, 7)" },
                { key: "q[3]", value: "(5, 3, 8)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "13" }] },
          ],
        },
        {
          title: "9, 1, 4: gp 7 odd → skip",
          body:
            "The next three entries all have grandparent 7. `7 % 2 = 1`, so none of them is added - 9, the second 1 and 4 all fail the same parity test.\n\nOnly `(5, 3, 8)` is left in the queue.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 1: "muted", 7: "active", 9: "muted", 10: "muted" },
            },
            {
              kind: "hash",
              label: "grandparents in the queue",
              entries: [
                { key: "9", value: "gp 7", state: "muted" },
                { key: "1", value: "gp 7", state: "muted" },
                { key: "4", value: "gp 7", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "7",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → skip all three",
            },
            { kind: "vars", items: [{ name: "total", value: "13" }] },
          ],
        },
        {
          title: "Pop 5: gp 8 even → add 5",
          body:
            "The last entry: 5 has grandparent 8. `8 % 2 = 0`, so `total = 13 + 5 = 18`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 2: "found", 6: "compare", 14: "active" },
            },
            {
              kind: "calc",
              left: "8",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → add 5",
            },
            { kind: "hash", label: "queue after", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "total", value: "18" }] },
          ],
        },
        {
          title: "Queue empty → return 18",
          body:
            "Every node was visited exactly once and each carried only two extra values, so the work is linear in the number of nodes.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "18", sub: "O(n) time · O(n) queue space" }],
        },
      ],
    },
    {
      id: "dfs-carry-ancestors",
      name: "DFS carrying ancestors",
      tagline: "Recurse with (parent, grandparent) parameters and let the call stack hold the history.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def dfs(node, parent, grandparent):",
        "    if node is None: return 0",
        "    keep = node.val if grandparent is even else 0",
        "    left  = dfs(node.left,  node.val, parent)",
        "    right = dfs(node.right, node.val, parent)",
        "    return keep + left + right",
        "return dfs(root, None, None)",
      ],
      code: `def sum_even_grandparent(root):
    def dfs(node, parent, grandparent):
        if node is None:
            return 0
        keep = node.val if grandparent is not None and grandparent % 2 == 0 else 0
        left = dfs(node.left, node.val, parent)
        right = dfs(node.right, node.val, parent)
        return keep + left + right
    return dfs(root, None, None)`,
      steps: [
        {
          title: "dfs(6): no grandparent at the root",
          body:
            "The recursive helper receives the parent and grandparent as plain numbers. At the root both are `None`, so `keep = 0`.\n\nThen it descends left with `(node.left, node.val, parent)` - the current value becomes the next parent, and the old parent becomes the next grandparent.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(6)", args: "p=None, gp=None", state: "active" }],
            },
            { kind: "vars", items: [{ name: "keep", value: "0" }] },
          ],
        },
        {
          title: "dfs(7): grandparent still None",
          body:
            "The first 7 is a child of the root: `p = 6`, `gp = None`. Nothing can be counted yet, so `keep = 0`, and the call goes left again with `(2, 7, 6)`. The root's frame waits on the stack.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", args: "p=6, gp=None", state: "active" },
                { name: "dfs(6)", args: "p=None, gp=None", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "keep", value: "0" }] },
          ],
        },
        {
          title: "dfs(2): gp = 6 is even → keep 2",
          body:
            "Now `gp = 6`. `6 % 2 = 0`, so this node's value is kept: `keep = 2`. The call continues into the left child with `(9, 2, 7)` - 2 is the parent, 7 the grandparent.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 1: "compare", 3: "active", 7: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "p=7, gp=6", state: "active" },
                { name: "dfs(7)", args: "p=6, gp=None", state: "waiting" },
                { name: "dfs(6)", args: "p=None, gp=None", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → keep 2",
            },
          ],
        },
        {
          title: "dfs(9): gp = 7 is odd → keep 0",
          body:
            "9 is a leaf: `p = 2`, `gp = 7`. `7 % 2 = 1`, so `keep = 0`, and both child calls hit the base case `node is None` and return 0.\n\nThe frame returns 0 to its caller.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 3: "compare", 7: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(9)", args: "p=2, gp=7", state: "returning" },
                { name: "dfs(2)", args: "p=7, gp=6", state: "waiting" },
                { name: "dfs(7)", args: "p=6, gp=None", state: "waiting" },
                { name: "dfs(6)", args: "p=None, gp=None", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "7",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → keep 0",
            },
          ],
        },
        {
          title: "Back in dfs(2): 2 + 0 + 0 = 2",
          body:
            "The left call returned 0 and the right child is `None`, also 0. So `dfs(2)` returns `keep + left + right = 2`.\n\nThat 2 travels up as the left result of `dfs(7)`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 3: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "p=7, gp=6", state: "returning" },
                { name: "dfs(7)", args: "p=6, gp=None", state: "waiting" },
                { name: "dfs(6)", args: "p=None, gp=None", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "return",
              left: "2 + 0",
              op: "+",
              right: "0",
              result: "2",
              verdict: "match",
              verdictText: "dfs(2) = 2",
            },
          ],
        },
        {
          title: "dfs(7 right): gp = 6 → keep 7",
          body:
            "Back in the first `dfs(7)`, the right child is the second 7 with `p = 7`, `gp = 6` - even, so `keep = 7`. Its own children see grandparent 7 (odd) and contribute 0 each.\n\nSo this subtree returns 7.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 1: "compare", 4: "active", 9: "muted", 10: "muted" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", args: "p=7, gp=6", state: "active" },
                { name: "dfs(7)", args: "p=6, gp=None", state: "waiting" },
                { name: "dfs(6)", args: "p=None, gp=None", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → keep 7",
            },
          ],
        },
        {
          title: "dfs(7 root-left) returns 0 + 2 + 7 = 9",
          body:
            "The first 7 combines its own `keep = 0` with the left result 2 and the right result 7: `9`.\n\nThat is the entire contribution of the root's left subtree.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 1: "found", 3: "found", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", args: "p=6, gp=None", state: "returning" },
                { name: "dfs(6)", args: "p=None, gp=None", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "return",
              left: "0 + 2",
              op: "+",
              right: "7",
              result: "9",
              verdict: "match",
              verdictText: "left subtree = 9",
            },
          ],
        },
        {
          title: "Right side: dfs(8) keeps 0, dfs(1) keeps 1",
          body:
            "`dfs(8)` sees `gp = None`, so it keeps 0, then descends to 1 with `p = 8, gp = 6`. That 1 is even-grandparented and is a leaf: it returns 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 2: "compare", 5: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "p=8, gp=6", state: "returning" },
                { name: "dfs(8)", args: "p=6, gp=None", state: "waiting" },
                { name: "dfs(6)", args: "p=None, gp=None", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → keep 1",
            },
          ],
        },
        {
          title: "dfs(3) keeps 3, then dfs(5) keeps 5",
          body:
            "The next child of 8 is 3 with `gp = 6`, so `keep = 3`. Its right child 5 gets `p = 3, gp = 8` - even again, so 5 is kept too.\n\n`dfs(3)` returns `3 + 0 + 5 = 8`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 2: "compare", 6: "active", 14: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "p=3, gp=8", state: "returning" },
                { name: "dfs(3)", args: "p=8, gp=6", state: "waiting" },
                { name: "dfs(8)", args: "p=6, gp=None", state: "waiting" },
                { name: "dfs(6)", args: "p=None, gp=None", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "8",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → keep 5",
            },
          ],
        },
        {
          title: "Root combines both sides: 0 + 9 + 9 = 18",
          body:
            "`dfs(8)` returns `0 + 1 + 8 = 9`, exactly like the left side. The root adds `keep = 0`, left 9 and right 9 for the final answer.\n\nOnly one path is alive at a time, so the stack holds at most `h` frames - that is the O(h) space.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 3: "found", 4: "found", 5: "found", 6: "found", 14: "found" },
            },
            {
              kind: "calc",
              label: "return",
              left: "0 + 9",
              op: "+",
              right: "9",
              result: "18",
              verdict: "match",
              verdictText: "dfs(6) = 18",
            },
            { kind: "answer", label: "return", value: "18", sub: "O(n) time · O(h) stack space" },
          ],
        },
      ],
    },
  ],
};
