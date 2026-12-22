import type { Lesson } from "../../lib/types";

export const subtreeRemovalGameWithFibonacciTree: Lesson = {
  question: 2005,
  statement:
    "A **Fibonacci** tree is built by `order(n)`: `order(0)` is empty, `order(1)` is a single node, and `order(n)` is a root whose left subtree is `order(n - 2)` and right subtree is `order(n - 1)`. Alice and Bob take turns removing any node together with its subtree, and the player forced to delete the root loses. Given `n`, return `true` if Alice wins under optimal play.",
  example: {
    input: "n = 3",
    output: "true",
    explanation:
      "Alice removes the leaf 1 hanging under node 2; Bob takes one of the two remaining nodes, Alice takes the other, and Bob is forced to delete the root.",
  },
  tags: ["Math", "Dynamic Programming", "Tree", "Binary Tree", "Game Theory"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute-force minimax",
      tagline: "Play out every legal removal with memoization - correct, but exponential in n.",
      time: "Exponential",
      space: "Exponential",
      pseudocode: [
        "order(n): root with children order(n-2), order(n-1)",
        "removals(t): every tree left after deleting one node + its subtree",
        "win(forest):",
        "    for each component t and each rest in removals(t):",
        "        if win(forest with t replaced by rest) is losing: return True",
        "    return False        # nothing left to remove: the root must go",
        "return win(children of order(n))",
      ],
      code: `from functools import lru_cache
def order(n):
    if n == 0: return None
    if n == 1: return ()
    return tuple(t for t in (order(n - 2), order(n - 1)) if t is not None)
def removals(t):
    yield None                          # deleting t's root kills the component
    for i, kid in enumerate(t):
        for rest in removals(kid):
            yield t[:i] + ((rest,) if rest is not None else ()) + t[i + 1:]
@lru_cache(maxsize=None)
def win(forest):
    for i, t in enumerate(forest):
        for rest in removals(t):
            nxt = forest[:i] + ((rest,) if rest is not None else ()) + forest[i + 1:]
            if not win(nxt):
                return True
    return False                        # no move: the root must be deleted
def find_game_winner(n):
    return win(order(n))`,
      steps: [
        {
          title: "Build order(3)",
          body:
            "A Fibonacci tree is recursive: `order(3)` is a root (3) with `order(1)` on the left - a single node - and `order(2)` on the right, itself a root (2) with an empty left side and one node on the right.\n\nRemoving the root loses immediately, so nobody does it on purpose: the real game runs on the 3 other nodes.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "order(3)",
              values: [3, 1, 2, "·", "·", "·", 1],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 2, to: 6 },
              ],
              caption: "level order - children of i sit at 2i+1 and 2i+2; · marks a missing node",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "playable nodes", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Alice's three possible removals",
          body:
            "A move deletes a node **and everything under it**. Alice can remove the left 1 (one node), the right 1 (one node), or node 2 (two nodes: itself and its child).\n\nThe solver has no heuristic yet - it simply tries all three.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "order(3)",
              values: [3, 1, 2, "·", "·", "·", 1],
              states: { 0: "muted", 1: "active", 2: "active", 6: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 2, to: 6 },
              ],
              caption: "the three highlighted nodes are the only removable ones",
            },
            {
              kind: "hash",
              label: "removals",
              entries: [
                { key: "1 (left)", value: "1 node" },
                { key: "1 (right)", value: "1 node" },
                { key: "2", value: "2 nodes", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Try removing 2",
          body:
            "Deleting node 2 also deletes the 1 below it. Count what stays: 3 playable nodes − 2 = 1.\n\nThat lone node is exactly what Bob wants to see.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "after removing 2",
              values: [3, 1, 2, "·", "·", "·", 1],
              states: { 1: "found", 2: "out", 6: "out" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 2, to: 6 },
              ],
              caption: "node 2 and its child are gone; the left 1 remains",
            },
            {
              kind: "calc",
              label: "playable nodes left",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
            },
          ],
        },
        {
          title: "Bob takes it → Alice loses",
          body:
            "Bob removes the last node, the forest is empty, and on Alice's turn nothing is left but the root - which loses immediately. The search returns False for this branch.\n\nSo removing 2 was a blunder; Alice needs a different first move.",
          pseudoLine: 6,
          codeLine: 18,
          note: {
            kind: "warn",
            title: "Bigger move, worse outcome",
            text: "Removing a 2-node subtree looks strong, but it leaves Bob a single easy move. Minimax judges moves by their result, not their size.",
          },
          visual: [
            {
              kind: "array",
              label: "after Bob's reply",
              values: [3, 1, 2, "·", "·", "·", 1],
              states: { 0: "active", 1: "out", 2: "out", 6: "out" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 2, to: 6 },
              ],
              caption: "only the root is left - and deleting it loses",
            },
            {
              kind: "vars",
              items: [
                { name: "forest", value: "empty" },
                { name: "win(forest)", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Retry: remove a leaf",
          body:
            "Backtrack and remove the left leaf 1 instead: 3 − 1 = 2 nodes remain - node 2 and the other 1.\n\nNow it is Bob who faces a 2-node position.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "after removing the left 1",
              values: [3, 1, 2, "·", "·", "·", 1],
              states: { 1: "out", 2: "compare", 6: "compare" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 2, to: 6 },
              ],
              caption: "two nodes still in play",
            },
            {
              kind: "calc",
              label: "playable nodes left",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
            },
          ],
        },
        {
          title: "Bob has no safe reply",
          body:
            "If Bob removes 2, Alice removes 1; if Bob removes 1, Alice removes 2. Either way the forest is empty right before Bob's turn, so Bob must delete the root.\n\nThe search proves this by checking every reply: one of Alice's moves leads only to positions where Bob loses, so `win` returns True.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "order(3)",
              values: [3, 1, 2, "·", "·", "·", 1],
              states: { 1: "found", 2: "compare", 6: "compare" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 2, to: 6 },
              ],
              caption: "the two nodes Bob can still remove",
            },
            {
              kind: "hash",
              label: "Bob's replies",
              entries: [
                { key: "Bob: 2", value: "Alice: 1 → empty" },
                { key: "Bob: 1", value: "Alice: 2 → empty" },
              ],
            },
          ],
        },
        {
          title: "Return true",
          body:
            "`win(order(3))` is True, so `find_game_winner(3)` returns `true` - matching the example.\n\nThe search is correct for any n, but the number of positions explodes; the next approach replaces it with one Grundy number per order.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "Alice has a winning first move",
            },
          ],
        },
      ],
    },
    {
      id: "grundy-dp",
      name: "Grundy numbers",
      tagline: "Every subtree is some order(k), so one Grundy value per order decides everything.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "g = [0, 1]                  # empty tree, single node",
        "for k in 2..n:",
        "    g.append((g[k-1] xor g[k-2]) + 1)",
        "if n == 1: return False     # no children: the root must go",
        "return (g[n-1] xor g[n-2]) != 0",
      ],
      code: `def find_game_winner(n):
    g = [0, 1]                    # g[0] empty tree, g[1] single node
    for k in range(2, n + 1):
        g.append((g[k - 1] ^ g[k - 2]) + 1)
    if n == 1:
        return False
    return (g[n - 1] ^ g[n - 2]) != 0`,
      steps: [
        {
          title: "One value per order",
          body:
            "Every subtree of a Fibonacci tree is itself some `order(k)`: the root's children are `order(n-2)` and `order(n-1)`. So one **Grundy number** `g[k]` per order is enough.\n\nA Grundy number names a position: 0 means the player to move loses, and independent positions combine by xor.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "order(3)",
              values: [3, 1, 2, "·", "·", "·", 1],
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 2, to: 6 },
              ],
              caption: "every subtree is again some order(k)",
            },
            {
              kind: "vars",
              items: [
                { name: "keep", value: "g[0..n]" },
                { name: "combine", value: "xor" },
              ],
            },
          ],
        },
        {
          title: "Base cases: g[0] = 0, g[1] = 1",
          body:
            "`order(0)` is the empty tree - no moves, so `g[0] = 0`.\n\n`order(1)` is one node: its only move deletes it and leaves nothing, so the reachable values are {0} and `g[1] = mex{0} = 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "g by order",
              values: [0, 1],
              states: { 0: "found", 1: "found" },
              caption: "g[0] empty tree · g[1] single node",
            },
          ],
        },
        {
          title: "g[2]: xor the branches, then add 1",
          body:
            "`order(2)` is a root with `order(0)` (worth 0) on the left and `order(1)` (worth 1) on the right. First the xor of the branches: 1 ⊕ 0 = 1.\n\nThen one more for the root: g[2] = 1 + 1 = 2.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why +1?",
            text: "Deleting the node itself is one move to 0, and every move inside a branch keeps the node. The options reach every value below the branch-xor S and can never reach S + 1, so the mex is exactly S + 1.",
          },
          visual: [
            {
              kind: "array",
              label: "g by order",
              values: [0, 1, 2],
              states: { 2: "active" },
            },
            { kind: "calc", label: "g[1] ⊕ g[0]", left: "1", op: "⊕", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "g[2]", value: "1 + 1 = 2", state: "new" }] },
          ],
        },
        {
          title: "g[3]: 2 ⊕ 1 = 3, so g[3] = 4",
          body:
            "`order(3)` has branches `order(1)` = 1 and `order(2)` = 2. Compute the xor first: 2 ⊕ 1 = 3.\n\nAdd the root: g[3] = 3 + 1 = 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "g by order",
              values: [0, 1, 2, 4],
              states: { 3: "active" },
            },
            { kind: "calc", label: "g[2] ⊕ g[1]", left: "2", op: "⊕", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "g[3]", value: "3 + 1 = 4", state: "new" }] },
          ],
        },
        {
          title: "Alice's real position: the forest",
          body:
            "Alice never touches the root until she is forced, so she starts on the forest under it: `order(1)` + `order(2)`, worth 1 ⊕ 2 = 3. Nonzero means the first player wins.\n\nNote 3 is exactly g[3] − 1: the forest xor is always g[n] − 1, so Alice loses exactly when g[n] = 1. For n = 1 the forest is empty, hence the early False.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "g by order",
              values: [0, 1, 2, 4],
              states: { 1: "compare", 2: "compare", 3: "found" },
            },
            { kind: "calc", label: "nim for n = 3", left: "1", op: "⊕", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "nim ≠ 0", value: "Alice wins", state: "found" }] },
          ],
        },
        {
          title: "Return true",
          body:
            "For n = 3 the xor is 3 ≠ 0, so `find_game_winner(3)` returns `true`.\n\nThe DP is O(n) and the values stay tiny - the last approach exploits that.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "nim = 3 ≠ 0 · O(n) time",
            },
          ],
        },
      ],
    },
    {
      id: "period-6",
      name: "Period-6 pattern",
      tagline: "The only losing orders are n ≡ 1 (mod 6) - one modulo check replaces the whole DP.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "# losing orders are exactly the ones with g[n] == 1",
        "g = DP table      # 0, 1, 2, 4, 7, 4, 4, 1, 6, 8, 15, ...",
        "# g[k] == 1 exactly when k % 6 == 1",
        "return n % 6 != 1",
      ],
      code: `def find_game_winner(n):
    # g(k) == 1 exactly when k % 6 == 1: the only losing orders
    return n % 6 != 1`,
      steps: [
        {
          title: "Only g = 1 matters",
          body:
            "Alice wins iff the forest xor is nonzero, and g[n] is that xor plus one. So losing orders are exactly the ones with `g[n] = 1`.\n\nThe question becomes: when is g[n] = 1?",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "g by order",
              values: [0, 1, 2, 4],
              states: { 1: "active" },
              caption: "1 is the only value that means a loss",
            },
            {
              kind: "vars",
              items: [
                { name: "nim", value: "g[n] − 1" },
                { name: "Alice loses iff", value: "g[n] = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Extend the table to 7",
          body:
            "Keep applying the recurrence: g[4] = (4 ⊕ 2) + 1 = 7, g[5] = (7 ⊕ 4) + 1 = 4, g[6] = (4 ⊕ 7) + 1 = 4, g[7] = (4 ⊕ 4) + 1 = 1.\n\nThe numbers stay small - and the last one is the losing value.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "g by order",
              values: [0, 1, 2, 4, 7, 4, 4, 1],
              states: { 7: "active" },
              caption: "each new value is (previous ⊕ the one before) + 1",
            },
          ],
        },
        {
          title: "n = 7: compute 4 ⊕ 4",
          body:
            "For n = 7 the forest is `order(5)` + `order(6)`, worth 4 ⊕ 4.\n\nCompute it: 4 ⊕ 4 = 0.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "g by order",
              values: [0, 1, 2, 4, 7, 4, 4, 1],
              states: { 5: "compare", 6: "compare", 7: "found" },
              caption: "the forest of order(7) is order(5) + order(6)",
            },
            { kind: "calc", label: "nim for n = 7", left: "4", op: "⊕", right: "4", result: "0" },
          ],
        },
        {
          title: "Zero means Bob wins",
          body:
            "A zero nim-value is a loss for the player to move, so n = 7 is a Bob win - even though the tree has 33 nodes.\n\nSo the answer is not simply “n > 1”: 7 is the first real trap.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "warn",
            title: "Big tree, losing position",
            text: "n = 7 looks harmless, but its two branches are worth the same, so their xor cancels. Alice has no winning first move.",
          },
          visual: [
            {
              kind: "calc",
              label: "nim for n = 7",
              left: "4",
              op: "⊕",
              right: "4",
              result: "0",
            },
            {
              kind: "vars",
              items: [
                { name: "xor = 0", value: "Bob wins", state: "muted" },
                { name: "n = 7", value: "7 % 6 = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "The 1s sit every 6 orders",
          body:
            "Group the values in rows of 6: the second column is always 1, every other entry is at least 2.\n\nEach block has the shape ..., x, x, 1 - the two equal values force 0 and then 1 - so g[n] = 1 exactly when n ≡ 1 (mod 6).",
          pseudoLine: 3,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "g by order, rows of 6",
              rows: [
                [0, 1, 2, 4, 7, 4],
                [4, 1, 6, 8, 15, 8],
                [8, 1, 10, 12, 7, 12],
                [12, 1, 14, 16, 31, 16],
              ],
              states: {
                "0,1": "found",
                "1,1": "found",
                "2,1": "found",
                "3,1": "found",
              },
              caption: "row k = orders 6k..6k+5; column 1 (n ≡ 1 mod 6) is always 1",
            },
          ],
        },
        {
          title: "One modulo check",
          body:
            "n = 3: 3 % 6 = 3 ≠ 1, so Alice wins.\n\nThe whole game - any n up to 100 - is decided by that single comparison.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "n % 6", left: "3", op: "%", right: "6", result: "3" },
            { kind: "vars", items: [{ name: "3 ≠ 1", value: "Alice wins", state: "found" }] },
          ],
        },
        {
          title: "Return true",
          body:
            "`find_game_winner(3)` returns `true` in constant time; no tree is ever built.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "3 % 6 = 3 ≠ 1 · O(1) time",
            },
          ],
        },
      ],
    },
  ],
};
