import type { CellState, Lesson, TreeNodeSpec } from "../../lib/types";

const COLONY: TreeNodeSpec[] = [
  { label: "0" },
  { label: "1", parent: 0, side: "L" },
  { label: "3", parent: 1 },
  { label: "2", parent: 0, side: "R" },
  { label: "4", parent: 3 },
];

/** The colony tree with per-room states and optional subtree-size tags overlaid. */
const colony = (
  states: Record<number, CellState> = {},
  tags: Record<number, string> = {},
): TreeNodeSpec[] => COLONY.map((node, i) => ({ ...node, state: states[i] ?? node.state, tag: tags[i] ?? node.tag }));

export const countWaysToBuildRoomsInAnAntColony: Lesson = {
  question: 1916,
  statement:
    "The colony is a tree of `n` rooms: `prevRoom[i]` is the room that must be visited before room `i`, and `prevRoom[0] = -1` because room 0 is the queen's room where you start. Return the number of different orders in which you can visit every room exactly once, modulo `10^9 + 7`.",
  example: {
    input: "prevRoom = [-1,0,0,1,2]",
    output: "6",
    explanation:
      "Room 0 comes first, then the fixed orders 1 → 3 and 2 → 4 are interleaved: C(4,2) = 6 valid orders.",
  },
  tags: ["Math", "Tree", "Depth-First Search", "Combinatorics"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Enumerate every ordering of the rooms and keep the ones where each parent comes first.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for order in permutations(range(1, n)):",
        "    seq = (0,) + order",
        "    seen = set()",
        "    ok = True",
        "    for room in seq:",
        "        if room != 0 and prevRoom[room] not in seen:",
        "            ok = False",
        "            break",
        "        seen.add(room)",
        "    if ok: total += 1",
        "return total % MOD",
      ],
      code: `from itertools import permutations

def ways_to_build_rooms(prev_room):
    MOD = 10**9 + 7
    n = len(prev_room)
    total = 0
    for order in permutations(range(1, n)):
        seq = (0,) + order
        seen = set()
        ok = True
        for room in seq:
            if room != 0 and prev_room[room] not in seen:
                ok = False
                break
            seen.add(room)
        if ok:
            total += 1
    return total % MOD`,
      steps: [
        {
          title: "Room 0 first, then 4! orders",
          body:
            "Room 0 has no predecessor, so every valid order starts with it. The other 4 rooms can be arranged in 4! = 24 ways - just try all of them.\n\nA room is allowed only when its parent is already in `seen`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prevRoom",
              values: [-1, 0, 0, 1, 2],
              indexLabels: ["room 0", "room 1", "room 2", "room 3", "room 4"],
            },
            {
              kind: "tree",
              label: "colony tree",
              nodes: colony(),
              caption: "0 → 1, 2 · 1 → 3 · 2 → 4",
            },
            { kind: "vars", items: [{ name: "orders", value: "24" }, { name: "valid", value: "0" }] },
          ],
        },
        {
          title: "(1,2,3,4) → valid",
          body:
            "seq = 0,1,2,3,4. Every room's parent was seen earlier: 1 and 2 after 0, 3 after 1, 4 after 2.\n\nThe counter becomes 1.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "valid", value: "1", state: "found" }] },
          ],
        },
        {
          title: "(1,2,4,3) → valid",
          body:
            "Swap the last two: 4 still comes after 2 and 3 after 1. Another valid order - valid = 2.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [0, 1, 2, 4, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "valid", value: "2", state: "found" }] },
          ],
        },
        {
          title: "(1,3,2,4) → valid",
          body:
            "Here 3 comes immediately after its parent 1, before 2. That is allowed - siblings have no order constraint. valid = 3.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [0, 1, 3, 2, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "valid", value: "3", state: "found" }] },
          ],
        },
        {
          title: "(1,3,4,2) → invalid",
          body:
            "0,1,3,4,2: room 4 needs room 2, but 2 sits at the very end. The check fails at room 4, `ok` becomes False and the loop breaks.\n\nOne violation is enough - this order is not counted.",
          pseudoLine: 7,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "Careful",
            text: "An order is valid only if EVERY room sees its parent earlier in the sequence.",
          },
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [0, 1, 3, 4, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "out" },
              connectors: [{ from: 4, to: 3, label: "2 must come first", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "ok", value: "False" }, { name: "valid", value: "3" }] },
          ],
        },
        {
          title: "(1,4,...) dies at room 4",
          body:
            "Any order beginning 1,4 is rejected immediately: room 4's parent is 2, and 2 has not been visited. `ok = False` and the break skips the rest of that permutation.\n\nSo far 3 of the tried orders were valid.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [0, 1, 4],
              states: { 0: "found", 1: "found", 2: "active" },
              caption: "room 4 needs room 2 first - it has not appeared",
            },
            { kind: "vars", items: [{ name: "ok", value: "False" }, { name: "valid", value: "3" }] },
          ],
        },
        {
          title: "(2,1,3,4) → valid",
          body:
            "Now start from 2: 0,2,1,3,4. Room 3 follows 1 and room 4 follows 2 - all parents are earlier. valid = 4.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [0, 2, 1, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "valid", value: "4", state: "found" }] },
          ],
        },
        {
          title: "(2,1,4,3) → valid",
          body:
            "0,2,1,4,3: 4 follows 2 and 3 follows 1. valid = 5.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [0, 2, 1, 4, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "valid", value: "5", state: "found" }] },
          ],
        },
        {
          title: "(2,4,1,3) → valid",
          body:
            "0,2,4,1,3: the whole left subtree is postponed until after 4. Still valid, because 1 precedes 3. valid = 6.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [0, 2, 4, 1, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "valid", value: "6", state: "found" }] },
          ],
        },
        {
          title: "The remaining 18 fail",
          body:
            "Every other permutation breaks some parent rule - orders starting with 3 or 4 die at once, the rest die later. The final count is 6, matching the expected output.\n\nBut 4! permutations were examined for n = 5; for n = 10^5 this is hopeless.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n! · n) time" }],
        },
      ],
    },
    {
      id: "tree-dp",
      name: "Tree DP with interleavings",
      tagline: "Count orders inside each subtree, then interleave sibling subtrees with binomial coefficients.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "children[v] = rooms whose prevRoom is v",
        "fact[k] = k! mod MOD",
        "def comb(a, b): return a! / (b! (a-b)!)",
        "def dfs(v):                        # returns (ways, subtree size)",
        "    ways, count = 1, 0",
        "    for c in children[v]:",
        "        child_ways, child_count = dfs(c)",
        "        count += child_count",
        "        ways = ways * child_ways * comb(count, child_count)",
        "    return ways, count + 1",
        "return dfs(0)[0]",
      ],
      code: `def ways_to_build_rooms(prev_room):
    MOD = 10**9 + 7
    children = [[] for _ in range(len(prev_room))]
    for i in range(1, len(prev_room)):
        children[prev_room[i]].append(i)

    fact = [1] * (len(prev_room) + 1)
    for k in range(1, len(prev_room) + 1):
        fact[k] = fact[k - 1] * k % MOD

    def comb(a, b):
        return fact[a] * pow(fact[b] * fact[a - b] % MOD, MOD - 2, MOD) % MOD

    def dfs(v):
        ways, count = 1, 0
        for c in children[v]:
            child_ways, child_count = dfs(c)
            count += child_count
            ways = ways * child_ways * comb(count, child_count) % MOD
        return ways, count + 1

    return dfs(0)[0]`,
      steps: [
        {
          title: "Build the children lists",
          body:
            "Turn `prevRoom` into adjacency: room i is a child of `prevRoom[i]`. Room 0 is the root.\n\nFrom here on the answer depends only on the shape of this tree.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prevRoom",
              values: [-1, 0, 0, 1, 2],
              indexLabels: ["room 0", "room 1", "room 2", "room 3", "room 4"],
            },
            {
              kind: "tree",
              label: "colony tree",
              nodes: colony(),
              caption: "0 → 1, 2 · 1 → 3 · 2 → 4",
            },
          ],
        },
        {
          title: "Leaves 3 and 4: (1, 1)",
          body:
            "A leaf has no children: `ways = 1` (one empty order) and `count = 0`, so it returns `(1, 1)` - the 1 is the leaf itself.\n\nBoth dfs(3) and dfs(4) return the same thing.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "returns (1, 1)", state: "returning" },
                { name: "dfs(1)", state: "waiting" },
                { name: "dfs(0)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "ways", value: "1" }, { name: "count", value: "0 → size 1" }] },
          ],
        },
        {
          title: "dfs(1): merge child 3",
          body:
            "The only child is 3, returning `(1, 1)`: `count` becomes 1, and `ways = 1 · 1 · C(1,1) = 1`.\n\n`C(1,1)` is the number of ways to interleave one room into an empty order - exactly 1. Return `(1, 2)`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "ways=1 · C(1,1)", state: "active" },
                { name: "dfs(3)", args: "(1, 1) done", state: "done" },
                { name: "dfs(0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "C(1, 1)", left: "1!", op: "/", right: "1! · 0!", result: "1" },
            { kind: "vars", items: [{ name: "ways", value: "1" }, { name: "count", value: "1 → size 2" }] },
          ],
        },
        {
          title: "dfs(2): merge child 4 → (1, 2)",
          body:
            "Exactly the mirror image: child 4 gives `(1, 1)`, so `ways = C(1,1) = 1` and the subtree size is 2.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "returns (1, 2)", state: "returning" },
                { name: "dfs(4)", args: "(1, 1) done", state: "done" },
                { name: "dfs(0)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "ways", value: "1" }, { name: "count", value: "1 → size 2" }] },
          ],
        },
        {
          title: "dfs(0): merge child 1",
          body:
            "At the root `count` starts at 0. Child 1 contributes 2 rooms with 1 internal order: `count = 2` and `ways = 1 · 1 · C(2,2) = 1`.\n\n`C(2,2)` says all 2 rooms of that subtree are placed - only one way to interleave them with nothing else.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0)", args: "merging child 1", state: "active" },
                { name: "dfs(1)", args: "(1, 2) done", state: "done" },
              ],
            },
            { kind: "calc", label: "C(2, 2)", left: "2!", op: "/", right: "2! · 0!", result: "1" },
            { kind: "vars", items: [{ name: "ways", value: "1" }, { name: "count", value: "2" }] },
          ],
        },
        {
          title: "dfs(0): merge child 2 → C(4,2)",
          body:
            "Child 2 also has 2 rooms and 1 internal order. Now `count` grows to 4, and the key term is `C(4,2) = 6`: choose which 2 of the 4 positions belong to child 2's subtree.\n\n`ways = 1 · 1 · 6 = 6` - every interleaving of the two 2-room blocks is valid.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0)", args: "merging child 2", state: "active" },
                { name: "dfs(2)", args: "(1, 2) done", state: "done" },
              ],
            },
            { kind: "calc", label: "C(4, 2)", left: "4!", op: "/", right: "2! · 2!", result: "6", verdict: "match", verdictText: "6 interleavings" },
            { kind: "vars", items: [{ name: "ways", value: "6", state: "found" }, { name: "count", value: "4 → size 5" }] },
          ],
        },
        {
          title: "Return dfs(0)[0] = 6",
          body:
            "The root returns `(6, 5)` and we keep only the number of orders: 6.\n\nEach node is merged into its parent once and each combination is O(1) after the factorial table - O(n) overall.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "hook-length",
      name: "Subtree sizes + hook-length formula",
      tagline: "A random order respects the tree with probability 1 over the product of subtree sizes, so divide n! by it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "children = adjacency from prevRoom",
        "size = [1] * n",
        "def dfs(v):",
        "    for c in children[v]:",
        "        size[v] += dfs(c)",
        "    return size[v]",
        "dfs(0)",
        "result = n!",
        "for v in range(n):",
        "    result *= inverse(size[v])",
        "return result % MOD",
      ],
      code: `def ways_to_build_rooms(prev_room):
    MOD = 10**9 + 7
    n = len(prev_room)
    children = [[] for _ in range(n)]
    for i in range(1, n):
        children[prev_room[i]].append(i)

    size = [1] * n
    def dfs(v):
        for c in children[v]:
            size[v] += dfs(c)
        return size[v]
    dfs(0)

    result = 1
    for k in range(1, n + 1):
        result = result * k % MOD
        result = result * pow(size[k - 1], MOD - 2, MOD) % MOD
    return result`,
      steps: [
        {
          title: "Build the tree and start sizes at 1",
          body:
            "Same adjacency as before, and `size[v] = 1` initially (the room itself). A post-order pass will add each child's size into its parent.\n\nThis is the hook-length formula for trees: the number of valid orders is `n! / (size[0] · size[1] · ... · size[n-1])`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "colony tree",
              nodes: colony({ 0: "muted", 1: "muted", 2: "muted" }, { 0: "1", 1: "1", 2: "1", 3: "1", 4: "1" }),
              caption: "tag = subtree size, all starting at 1",
            },
          ],
        },
        {
          title: "Leaves 3 and 4 stay at 1",
          body:
            "dfs(3) and dfs(4) have no children, so they return 1 unchanged.\n\nA leaf's subtree contains only itself - size 1.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "colony tree",
              nodes: colony(
                { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found" },
                { 0: "1", 1: "1", 2: "1", 3: "1", 4: "1" },
              ),
              caption: "leaves 3 and 4 return size 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "returns 1", state: "returning" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Rooms 1 and 2 grow to 2",
          body:
            "`size[1] = 1 + size[3] = 2` and `size[2] = 1 + size[4] = 2`.\n\nEach of these subtrees has 2 rooms, and its root must be the first of them in any valid order.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "colony tree",
              nodes: colony(
                { 0: "muted", 1: "active", 2: "active" },
                { 0: "1", 1: "2", 2: "2", 3: "1", 4: "1" },
              ),
              caption: "rooms 1 and 2 grow to size 2",
            },
            { kind: "calc", label: "size[1]", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Root reaches size 5",
          body:
            "`size[0] = 1 + size[1] + size[2] = 1 + 2 + 2 = 5` - the whole colony.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "colony tree",
              nodes: colony({ 0: "active" }, { 0: "5", 1: "2", 2: "2", 3: "1", 4: "1" }),
              caption: "root subtree = all 5 rooms",
            },
            { kind: "calc", left: "1 + 2", op: "+", right: "2", result: "5" },
          ],
        },
        {
          title: "Why divide by the sizes",
          body:
            "Take a random permutation of the 5 rooms. In room 0's subtree of 5, room 0 must come first - probability 1/5. Then inside room 1's subtree of 2, room 1 must come first - probability 1/2, and the same for room 2.\n\nMultiplying: a random order is valid with probability `1/(5·2·2·1·1) = 1/20`, so the count is `5! / 20`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "product of sizes", left: "5 · 2 · 2", op: "·", right: "1 · 1", result: "20" },
            { kind: "vars", items: [{ name: "valid fraction", value: "1 / 20" }] },
          ],
        },
        {
          title: "Numerator: 5! = 120",
          body:
            "The loop multiplies `result` by `k = 1..5`, which builds 5! = 120 - the number of orderings if the tree imposed nothing.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [{ kind: "calc", label: "5!", left: "5·4·3·2", op: "·", right: "1", result: "120" }],
        },
        {
          title: "Divide by 20 → 6",
          body:
            "`120 / 20 = 6`. The code never truly divides: it multiplies by `pow(size, MOD - 2, MOD)`, the modular inverse, so the result stays exact modulo `10^9 + 7`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "120", op: "/", right: "20", result: "6", verdict: "match", verdictText: "6 valid orders" },
            {
              kind: "tree",
              label: "colony tree",
              nodes: colony({}, { 0: "5", 1: "2", 2: "2", 3: "1", 4: "1" }),
              caption: "hook lengths: 5 · 2 · 2 · 1 · 1",
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "One post-order pass for the sizes and one loop for the factorials: O(n) time, O(n) space. Return 6.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "5! / (5·2·2·1·1) = 6" }],
        },
      ],
    },
  ],
};
