import type { Lesson } from "../../lib/types";

export const constructTreePreorderPostorder: Lesson = {
  question: 889,
  statement:
    "Given the `preorder` and `postorder` traversals of a binary tree with unique values, reconstruct and return the tree. The tree is guaranteed to be full (every node has 0 or 2 children), so these two traversals determine it uniquely.",
  example: {
    input: "preorder = [1,2,4,5,3,6,7], postorder = [4,5,2,6,7,3,1]",
    output: "[1,2,3,4,5,6,7]",
    explanation: "Level order of the rebuilt tree: root 1 has children 2 and 3; 2 has 4 and 5; 3 has 6 and 7.",
  },
  tags: ["Array", "Hash Table", "Tree", "Binary Tree", "Depth-First Search"],
  approaches: [
    {
      id: "recursive-slicing",
      name: "Recursive slicing",
      tagline: "Take the root from preorder, find where the left subtree ends in postorder, and slice both arrays for the two calls.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "if not pre: return None",
        "root = TreeNode(pre[0])",
        "if len(pre) == 1: return root",
        "left_size = post.index(pre[1]) + 1",
        "root.left = build(pre[1:1+left_size], post[:left_size])",
        "root.right = build(pre[1+left_size:], post[left_size:-1])",
        "return root",
      ],
      code: `def build(pre, post):
    if not pre:
        return None
    root = TreeNode(pre[0])
    if len(pre) == 1:
        return root
    left_size = post.index(pre[1]) + 1
    root.left = build(pre[1:1 + left_size], post[:left_size])
    root.right = build(pre[1 + left_size:], post[left_size:-1])
    return root`,
      steps: [
        {
          title: "Root is pre[0] = 1",
          body:
            "Preorder visits a node before its children; postorder visits it after them. So the first preorder value - and the last postorder value - must be the root: both point at 1.\n\nEvery call of `build` starts by taking this root.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [1, 2, 4, 5, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            {
              kind: "array",
              label: "postorder",
              values: [4, 5, 2, 6, 7, 3, 1],
              states: { 6: "active" },
              pointers: [{ name: "root", index: 6, tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build(pre, post)", args: "pre 7 · post 7", state: "active" }],
            },
          ],
        },
        {
          title: "pre[1] = 2 → post index 2",
          body:
            "Where does the left subtree end? In preorder the very next value, `pre[1] = 2`, is the root of the left subtree. In postorder the left subtree finishes just before 2 is visited - so 2's position marks its end.\n\nScan postorder: 2 sits at index 2, so the left subtree has `2 + 1 = 3` nodes.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [1, 2, 4, 5, 3, 6, 7],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "pre[1]", index: 1 }],
            },
            {
              kind: "array",
              label: "postorder",
              values: [4, 5, 2, 6, 7, 3, 1],
              states: { 2: "found" },
              pointers: [{ name: "idx(2)", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "left_size", left: "post.index(2)", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Left part: pre[1:4], post[:3]",
          body:
            "With `left_size = 3`, the left subtree gets the next 3 preorder values and the first 3 postorder values: `pre[1:4] = [2,4,5]` and `post[0:3] = [4,5,2]`.\n\nSanity check: both slices describe the same 3 nodes.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [1, 2, 4, 5, 3, 6, 7],
              states: { 0: "out", 4: "out", 5: "out", 6: "out" },
              window: { from: 1, to: 3 },
            },
            {
              kind: "array",
              label: "postorder",
              values: [4, 5, 2, 6, 7, 3, 1],
              states: { 3: "out", 4: "out", 5: "out", 6: "out" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "left call", value: "build([2,4,5], [4,5,2])" }] },
          ],
        },
        {
          title: "Right part: pre[4:], post[3:-1]",
          body:
            "Everything left over belongs to the right subtree: `pre[4:7] = [3,6,7]` and `post[3:6] = [6,7,3]` - the final postorder value is the root, so it is excluded.\n\nBoth slices always have the same length.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [1, 2, 4, 5, 3, 6, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              window: { from: 4, to: 6 },
            },
            {
              kind: "array",
              label: "postorder",
              values: [4, 5, 2, 6, 7, 3, 1],
              states: { 0: "out", 1: "out", 2: "out", 6: "out" },
              window: { from: 3, to: 5 },
            },
            { kind: "vars", items: [{ name: "right call", value: "build([3,6,7], [6,7,3])" }] },
          ],
        },
        {
          title: "Recurse left: root 2, left_size = 1",
          body:
            "Calling `build([2,4,5], [4,5,2])`: the root is 2. Now `pre[1] = 4`, and 4 sits at index 0 of this postorder slice → `left_size = 0 + 1 = 1`.\n\nSo 2's left subtree is just [4] and its right subtree is [5].",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(left)", args: "pre [2,4,5] · post [4,5,2]", state: "active" },
                { name: "build(pre, post)", state: "waiting" },
              ],
            },
            { kind: "array", label: "pre (left call)", values: [2, 4, 5] },
            {
              kind: "array",
              label: "post (left call)",
              values: [4, 5, 2],
              states: { 0: "compare" },
              pointers: [{ name: "idx(4)", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "left_size", left: "post.index(4)", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Single value → return the leaf",
          body:
            "`build([4], [4])`: root 4, and `len(pre) == 1` → return immediately, no children. The same happens for 5.\n\nThe left subtree is complete: 2 with leaves 4 and 5.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build([4], [4])", args: "len == 1", state: "returning" }],
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "4", parent: 1, side: "L", state: "found" },
                { label: "5", parent: 1, side: "R", state: "found" },
              ],
              caption: "2 has leaves 4 and 5",
            },
          ],
        },
        {
          title: "Recurse right: root 3, left_size = 1",
          body:
            "Calling `build([3,6,7], [6,7,3])`: root 3, and `pre[1] = 6` sits at index 0 of [6,7,3] → `left_size = 0 + 1 = 1`.\n\nBoth children are single values, so 6 and 7 become the leaves of 3.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build(right)", args: "pre [3,6,7] · post [6,7,3]", state: "active" }],
            },
            { kind: "array", label: "pre (right call)", values: [3, 6, 7] },
            {
              kind: "array",
              label: "post (right call)",
              values: [6, 7, 3],
              states: { 0: "compare" },
              pointers: [{ name: "idx(6)", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "left_size", left: "post.index(6)", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Return the finished root 1",
          body:
            "Both recursive calls have returned, so the root returns too and the tree is complete.\n\nBut slicing copies arrays at every level - on a skewed tree that is O(n²) work and memory. The next approach avoids the copies.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the finished tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "visited" },
                { label: "6", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "visited" },
              ],
            },
            { kind: "answer", label: "return", value: "[1,2,3,4,5,6,7]", sub: "level order · O(n²) time" },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Stack of open nodes",
      tagline: "Preorder opens nodes, postorder closes them: attach each new node under the top of the stack, popping everything already finished.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "stack = [TreeNode(pre[0])]",
        "j = 0",
        "for i in 1..len(pre)-1:",
        "    node = TreeNode(pre[i])",
        "    while stack[-1].val == post[j]:",
        "        stack.pop()",
        "        j += 1",
        "    if stack[-1].left is None:",
        "        stack[-1].left = node",
        "    else:",
        "        stack[-1].right = node",
        "    stack.append(node)",
        "return stack[0]",
      ],
      code: `def construct(pre, post):
    stack = [TreeNode(pre[0])]
    j = 0
    for i in range(1, len(pre)):
        node = TreeNode(pre[i])
        while stack[-1].val == post[j]:
            stack.pop()
            j += 1
        if not stack[-1].left:
            stack[-1].left = node
        else:
            stack[-1].right = node
        stack.append(node)
    return stack[0]`,
      steps: [
        {
          title: "Open the root, j = 0",
          body:
            "Think of preorder as *opening* nodes and postorder as *closing* them. The stack holds nodes that are open but not finished, and `j` counts how many postorder entries have been closed.\n\nStart with the root on the stack and `j = 0`: the next node expected to close is `post[0] = 4`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [1, 2, 4, 5, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            {
              kind: "array",
              label: "postorder",
              values: [4, 5, 2, 6, 7, 3, 1],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 1: top 1 vs post[0] = 4",
          body:
            "The next preorder node is 2. Before attaching it, check whether the current top is already finished: is `stack[-1] = 1` equal to `post[j] = 4`?\n\nNo - so the while loop does not run and 1 stays open.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [1, 2, 4, 5, 3, 6, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "postorder",
              values: [4, 5, 2, 6, 7, 3, 1],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "stack[-1]", value: "1" },
                { name: "post[j]", value: "4" },
                { name: "equal?", value: "no → no pop" },
              ],
            },
          ],
        },
        {
          title: "Attach 2 as left child",
          body:
            "1 has no left child yet, so `stack[-1].left = 2`. Then push 2 - it is now the newest open node.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "found" },
              ],
              caption: "1 ← left 2",
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "2", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 2: attach 4 left of 2",
          body:
            "`node = 4`. Compare the top 2 with `post[0] = 4` - not equal, no pop. 2 has no left child yet, so `2.left = 4`, and 4 is pushed.\n\nAttaching always goes to the top of the stack - the most recently opened node.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "4", parent: 1, side: "L", state: "found" },
              ],
              caption: "2 ← left 4",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "i = 3: top 4 == post[0] → pop",
          body:
            "`node = 5`. Now `stack[-1] = 4` equals `post[j] = post[0] = 4`: the subtree rooted at 4 is complete, so pop it and advance `j` to 1.\n\nNext check: top 2 vs `post[1] = 5` - not equal, stop popping.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "4", parent: 1, side: "L", state: "visited" },
              ],
            },
            {
              kind: "array",
              label: "postorder",
              values: [4, 5, 2, 6, 7, 3, 1],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "j (after pop)", index: 1, tone: "mint" }],
            },
            { kind: "stack", label: "stack after pop", items: [{ value: "1" }, { value: "2", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "4" },
                { name: "j", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Attach 5 as right child",
          body:
            "No more pops, so attach 5. 2's left child already exists (4), therefore 5 goes to the right: `stack[-1].right = 5`. Push 5.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R", state: "found" },
              ],
              caption: "2 ← right 5",
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "2" }, { value: "5", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 4: pop 5 and 2",
          body:
            "`node = 3`. Top is 5 and `post[1] = 5` → pop, `j = 2`. New top is 2 and `post[2] = 2` → pop again, `j = 3`. New top is 1, but `post[3] = 6` - stop.\n\nTwo finished subtrees were closed in one while loop.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "postorder",
              values: [4, 5, 2, 6, 7, 3, 1],
              states: { 1: "found", 2: "found", 3: "compare" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            { kind: "stack", label: "stack after pops", items: [{ value: "1", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "5, 2" },
                { name: "j", value: "3", state: "found" },
                { name: "next", value: "1 vs post[3] = 6 → stop" },
              ],
            },
          ],
        },
        {
          title: "Attach 3 as right child of 1",
          body:
            "1's left child is 2, so 3 becomes the right child: `1.right = 3`. Push 3.\n\nThe root's two children are now known - 3 remains open to receive its own children.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              caption: "1 ← right 3",
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "3", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 5: attach 6 left of 3",
          body:
            "`node = 6`. Top 3 vs `post[3] = 6` - not equal. 3 has no left child → `3.left = 6`, push 6.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "found" },
              ],
              caption: "3 ← left 6",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "3" }, { value: "6", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "i = 6: top 6 == post[3] → pop",
          body:
            "`node = 7`. Top 6 equals `post[3] = 6` → pop, `j = 4`. New top 3 vs `post[4] = 7` - not equal, stop.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "postorder",
              values: [4, 5, 2, 6, 7, 3, 1],
              states: { 3: "found", 4: "compare" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            { kind: "stack", label: "stack after pop", items: [{ value: "1" }, { value: "3", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "popped", value: "6" }, { name: "j", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Attach 7 as right child of 3",
          body:
            "3's left child is 6, so 7 goes right: `3.right = 7`. Push 7.\n\nThat was the last preorder node - the loop ends.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the finished tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
              caption: "3 ← right 7",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "3" }, { value: "7", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Return stack[0] = 1",
          body:
            "After the loop the stack still holds unfinished nodes, but the root was pushed first and never popped - it is at the bottom, `stack[0]`.\n\nReturn it: the whole tree hangs below. Every node was pushed and popped at most once: O(n) time, O(h) stack space.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "1", state: "found" }, { value: "3" }, { value: "7" }],
              topLabel: "root is at the bottom",
            },
            { kind: "answer", label: "return", value: "[1,2,3,4,5,6,7]", sub: "level order · O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "index-map-bounds",
      name: "Index map + bounds",
      tagline: "Same split logic as slicing, but pass four integer bounds around one shared array and look up postorder positions in a map.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "post_index = {val: i for i, val in enumerate(post)}",
        "def build(pre_s, pre_e, post_s, post_e):",
        "    if pre_s >= pre_e: return None",
        "    root = TreeNode(pre[pre_s])",
        "    if pre_e - pre_s == 1: return root",
        "    left_size = post_index[pre[pre_s + 1]] - post_s + 1",
        "    root.left = build(pre_s + 1, pre_s + 1 + left_size, post_s, post_s + left_size)",
        "    root.right = build(pre_s + 1 + left_size, pre_e, post_s + left_size, post_e - 1)",
        "    return root",
        "return build(0, len(pre), 0, len(post))",
      ],
      code: `def construct(pre, post):
    post_index = {val: i for i, val in enumerate(post)}
    def build(pre_s, pre_e, post_s, post_e):
        if pre_s >= pre_e:
            return None
        root = TreeNode(pre[pre_s])
        if pre_e - pre_s == 1:
            return root
        left_size = post_index[pre[pre_s + 1]] - post_s + 1
        root.left = build(pre_s + 1, pre_s + 1 + left_size, post_s, post_s + left_size)
        root.right = build(pre_s + 1 + left_size, pre_e, post_s + left_size, post_e - 1)
        return root
    return build(0, len(pre), 0, len(post))`,
      steps: [
        {
          title: "Map value → postorder index",
          body:
            "Slicing copied arrays; bounds share one array and only move four integers. The only thing lookups need is where each value sits in postorder.\n\nBuild `post_index` once: 4→0, 5→1, 2→2, 6→3, 7→4, 3→5, 1→6.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "post_index",
              entries: [
                { key: "4", value: "0" },
                { key: "5", value: "1" },
                { key: "2", value: "2" },
                { key: "6", value: "3" },
                { key: "7", value: "4" },
                { key: "3", value: "5" },
                { key: "1", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Open build(0, 7, 0, 7)",
          body:
            "The first call covers everything: preorder `[0, 7)` and postorder `[0, 7)`. The root is `pre[pre_s] = pre[0] = 1` - no slicing, just an index.\n\nThe size is `7 − 0 = 7 > 1`, so this is not a leaf.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build(0, 7, 0, 7)", state: "active" }],
            },
            {
              kind: "array",
              label: "preorder",
              values: [1, 2, 4, 5, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "pre_s", index: 0 }],
            },
            {
              kind: "array",
              label: "postorder",
              values: [4, 5, 2, 6, 7, 3, 1],
              pointers: [{ name: "post_s", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "pre_s..pre_e", value: "0..7" },
                { name: "post_s..post_e", value: "0..7" },
                { name: "size", value: "7" },
              ],
            },
          ],
        },
        {
          title: "left_size = idx[2] − 0 + 1 = 3",
          body:
            "The left subtree's root is `pre[pre_s + 1] = 2`. Its postorder index is 2, and the left subtree starts at `post_s = 0`, so its size is `2 − 0 + 1 = 3`.\n\nLookup and subtraction happen before any recursion.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "post_index",
              entries: [
                { key: "4", value: "0" },
                { key: "5", value: "1" },
                { key: "2", value: "2", state: "found" },
                { key: "6", value: "3" },
                { key: "7", value: "4" },
                { key: "3", value: "5" },
                { key: "1", value: "6" },
              ],
            },
            { kind: "calc", label: "left_size", left: "idx[2] − 0", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "left_size", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Left call: pre[1..4), post[0..3)",
          body:
            "Left bounds: `pre_s + 1 = 1` to `1 + 3 = 4`, and `post_s = 0` to `0 + 3 = 3`.\n\nHighlighted: preorder [2,4,5] and postorder [4,5,2] - the same split as before, with no copies.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [1, 2, 4, 5, 3, 6, 7],
              states: { 0: "out", 4: "out", 5: "out", 6: "out" },
              window: { from: 1, to: 3 },
            },
            {
              kind: "array",
              label: "postorder",
              values: [4, 5, 2, 6, 7, 3, 1],
              states: { 3: "out", 4: "out", 5: "out", 6: "out" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "pre", value: "1..4" },
                { name: "post", value: "0..3" },
              ],
            },
          ],
        },
        {
          title: "Right call: pre[4..7), post[3..6)",
          body:
            "Right bounds: `pre 4..7` and `post 3..6` - the postorder end drops the root at `post_e − 1 = 6`.\n\nHighlighted: preorder [3,6,7] and postorder [6,7,3].",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [1, 2, 4, 5, 3, 6, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              window: { from: 4, to: 6 },
            },
            {
              kind: "array",
              label: "postorder",
              values: [4, 5, 2, 6, 7, 3, 1],
              states: { 0: "out", 1: "out", 2: "out", 6: "out" },
              window: { from: 3, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "pre", value: "4..7" },
                { name: "post", value: "3..6" },
              ],
            },
          ],
        },
        {
          title: "Inside left: root 2, left_size = 1",
          body:
            "The left call `build(1, 4, 0, 3)` picks `root = pre[1] = 2`. Its left child's root is `pre[2] = 4`, at post index 0 → `left_size = 0 − 0 + 1 = 1`.\n\nSo 2's left is the single node 4 and its right is 5.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(1, 4, 0, 3)", state: "active" },
                { name: "build(0, 7, 0, 7)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "post_index",
              entries: [
                { key: "4", value: "0", state: "found" },
                { key: "5", value: "1" },
                { key: "2", value: "2" },
                { key: "6", value: "3" },
                { key: "7", value: "4" },
                { key: "3", value: "5" },
                { key: "1", value: "6" },
              ],
            },
            { kind: "calc", label: "left_size", left: "idx[4] − 0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Size-1 ranges return leaves",
          body:
            "For `build(2, 3, 0, 1)` we have `pre_e − pre_s = 1` → return the node immediately, no children. Same for `build(3, 4, 1, 2)`, which is 5.\n\n4 and 5 are now the leaves of 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(2, 3, 0, 1)", args: "size 1 → 4", state: "returning" },
                { name: "build(3, 4, 1, 2)", args: "size 1 → 5", state: "returning" },
                { name: "build(1, 4, 0, 3)", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "4", parent: 1, side: "L", state: "found" },
                { label: "5", parent: 1, side: "R", state: "found" },
              ],
              caption: "2 has leaves 4 and 5",
            },
          ],
        },
        {
          title: "Inside right: root 3, left_size = idx[6] − 3 + 1 = 1",
          body:
            "The right call `build(4, 7, 3, 6)` picks `root = pre[4] = 3`. Its left child's root is `pre[5] = 6`, at post index 3 → `left_size = 3 − 3 + 1 = 1`.\n\nSo 6 and 7 become the leaves of 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(4, 7, 3, 6)", state: "active" },
                { name: "build(0, 7, 0, 7)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "post_index",
              entries: [
                { key: "4", value: "0" },
                { key: "5", value: "1" },
                { key: "2", value: "2" },
                { key: "6", value: "3", state: "found" },
                { key: "7", value: "4" },
                { key: "3", value: "5" },
                { key: "1", value: "6" },
              ],
            },
            { kind: "calc", label: "left_size", left: "idx[6] − 3", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Return the root",
          body:
            "Every range was consumed exactly: n nodes, each with O(1) index arithmetic and one dictionary lookup - O(n) time.\n\nThe map costs O(n) memory, while the stack approach needed only O(h). Both are optimal in time; pick by memory profile.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the finished tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "visited" },
                { label: "6", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "visited" },
              ],
            },
            { kind: "answer", label: "return", value: "[1,2,3,4,5,6,7]", sub: "level order · O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
