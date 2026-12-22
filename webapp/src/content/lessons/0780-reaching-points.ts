import type { Lesson } from "../../lib/types";

export const reachingPoints: Lesson = {
  question: 780,
  statement:
    "A move takes a point `(x, y)` to either `(x + y, y)` or `(x, y + x)`. Given the start point `(sx, sy)` and a target `(tx, ty)`, return `true` if the target can be reached by any sequence of moves.",
  example: {
    input: "sx = 1, sy = 1, tx = 3, ty = 5",
    output: "true",
    explanation: "(1,1) → (1,2) → (3,2) → (3,5).",
  },
  tags: ["Math", "Recursion", "Memoization"],
  approaches: [
    {
      id: "forward-dfs",
      name: "Forward search (DFS)",
      tagline: "Try both moves from the start, prune anything past the target, remember dead points.",
      time: "O(tx · ty)",
      space: "O(tx · ty)",
      pseudocode: [
        "dfs(x, y):",
        "    if (x, y) == (tx, ty): return True",
        "    if x > tx or y > ty or (x, y) in seen: return False",
        "    seen.add((x, y))",
        "    return dfs(x+y, y) or dfs(x, y+x)",
        "return dfs(sx, sy)",
      ],
      code: `def reaching_points(sx, sy, tx, ty):
    seen = set()
    def dfs(x, y):
        if (x, y) == (tx, ty):
            return True
        if x > tx or y > ty or (x, y) in seen:
            return False
        seen.add((x, y))
        return dfs(x + y, y) or dfs(x, y + x)
    return dfs(sx, sy)`,
      steps: [
        {
          title: "dfs(1, 1): not the target",
          body:
            "From a point `(x, y)` there are up to two children: `(x + y, y)` and `(x, y + x)`. Depth-first search dives into the first child completely before trying the second.\n\nAt `(1, 1)` the target check fails and the point is inside the bounds, so it joins `seen` and expands.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "(1, 1)", state: "active" }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing explored yet" },
            { kind: "vars", items: [{ name: "target", value: "(3, 5)" }] },
          ],
        },
        {
          title: "Compute both moves from (1, 1)",
          body:
            "`x + y = 1 + 1 = 2`, so the children are `(2, 1)` and `(1, 2)`.\n\n`dfs(x + y, y)` is evaluated first, so `(2, 1)` goes on the stack - the second child waits inside the pending `or`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "x + y", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(2, 1)", state: "active" },
                { name: "dfs", args: "(1, 1)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "(1, 1)", value: "explored", state: "new" }] },
          ],
        },
        {
          title: "(2, 1) → (3, 1) → (4, 1) pruned",
          body:
            "Inside `(2, 1)`: `2 + 1 = 3` gives `(3, 1)`. Inside that: `3 + 1 = 4` gives `(4, 1)` - but `4 > tx = 3`, so the call returns False without exploring below.\n\nThe bound check is what keeps the search finite.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(4, 1) → x > tx", state: "returning" },
                { name: "dfs", args: "(3, 1)", state: "waiting" },
                { name: "dfs", args: "(2, 1)", state: "waiting" },
                { name: "dfs", args: "(1, 1)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1, 1)", value: "explored" },
                { key: "(2, 1)", value: "explored" },
                { key: "(3, 1)", value: "explored", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "tx", value: "3" },
                { name: "child", value: "pruned", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(3, 1)'s other child (3, 4) dies",
          body:
            "`1 + 3 = 4`, so the second child of `(3, 1)` is `(3, 4)`. Its own children `(7, 4)` and `(3, 7)` both overshoot the target, so the whole subtree returns False.\n\n`(2, 1)`'s first branch is now fully dead.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(3, 4) → children pruned", state: "returning" },
                { name: "dfs", args: "(3, 1)", state: "waiting" },
                { name: "dfs", args: "(2, 1)", state: "waiting" },
                { name: "dfs", args: "(1, 1)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1, 1)", value: "explored" },
                { key: "(2, 1)", value: "explored" },
                { key: "(3, 1)", value: "explored" },
                { key: "(3, 4)", value: "explored", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(2, 1)'s second child (2, 3) also dies",
          body:
            "`2 + 1 = 3` → `(2, 3)`. Its children `(5, 3)` and `(2, 5)` are in range, but every child of theirs overshoots. Six points explored, no target.\n\nSo `dfs(2, 1)` returns False and the root finally tries its other move.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(2, 5) → dead end", state: "returning" },
                { name: "dfs", args: "(2, 3)", state: "waiting" },
                { name: "dfs", args: "(2, 1)", state: "waiting" },
                { name: "dfs", args: "(1, 1)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1, 1)", value: "explored" },
                { key: "(2, 1)", value: "explored" },
                { key: "(3, 1)", value: "explored" },
                { key: "(3, 4)", value: "explored" },
                { key: "(2, 3)", value: "explored", state: "new" },
                { key: "(2, 5)", value: "explored", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root's second move: (1, 2)",
          body:
            "The pending `or` now runs `dfs(1, 2)`. Compute its children: `1 + 2 = 3`, so they are `(3, 2)` and `(1, 3)`.\n\n`(3, 2)` is entered first - and its x coordinate already equals `tx`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "x + y", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(3, 2)", state: "active" },
                { name: "dfs", args: "(1, 2)", state: "waiting" },
                { name: "dfs", args: "(1, 1)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1, 1)", value: "explored" },
                { key: "(2, 1)", value: "explored" },
                { key: "(3, 1)", value: "explored" },
                { key: "(3, 4)", value: "explored" },
                { key: "(2, 3)", value: "explored" },
                { key: "(2, 5)", value: "explored" },
                { key: "(1, 2)", value: "explored", state: "new" },
                { key: "(3, 2)", value: "explored", state: "new" },
              ],
            },
          ],
        },
        {
          title: "From (3, 2): (5, 2) pruned, (3, 5) found",
          body:
            "`3 + 2 = 5` gives `(5, 2)` - pruned because `5 > tx = 3`. The second child is `(3, 2 + 3) = (3, 5)` - exactly the target.\n\nOne branch wasted, the other hit.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "x + y", left: "3", op: "+", right: "2", result: "5" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(3, 5) = target", state: "active" },
                { name: "dfs", args: "(3, 2)", state: "waiting" },
                { name: "dfs", args: "(1, 2)", state: "waiting" },
                { name: "dfs", args: "(1, 1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "`(3, 5) == (tx, ty)` → return True, and the `or` chain passes it all the way up.\n\nEight points were explored for a target this tiny. The next approach starts at the target instead.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "(3, 5) → True", state: "returning" }],
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "(1,1) → (1,2) → (3,2) → (3,5)",
            },
          ],
        },
      ],
    },
    {
      id: "subtract-back",
      name: "Walk backwards, one subtraction at a time",
      tagline: "From the target, undo the last move. Every point has exactly one parent, so the path back is forced.",
      time: "O(tx + ty)",
      space: "O(1)",
      pseudocode: [
        "while (tx, ty) != (sx, sy):",
        "    if tx < sx or ty < sy: return False",
        "    if tx > ty: tx -= ty",
        "    else: ty -= tx",
        "return True",
      ],
      code: `def reaching_points(sx, sy, tx, ty):
    while tx != sx or ty != sy:
        if tx < sx or ty < sy:
            return False
        if tx > ty:
            tx -= ty
        else:
            ty -= tx
    return True`,
      steps: [
        {
          title: "Undo the last move instead",
          body:
            "Forward search branches; backwards it never does. The last move into `(3, 5)` was either `(3, 5 - 3)` or `(3 - 5, 5)`.\n\nCompute both candidates: `5 - 3 = 2` is a valid point, `3 - 5 = -2` is impossible - coordinates stay positive. So the parent of `(3, 5)` is uniquely `(3, 2)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              label: "candidate 1: undo +x",
              left: "3",
              op: "−",
              right: "5",
              result: "−2",
              verdict: "too-small",
              verdictText: "negative - impossible",
            },
            {
              kind: "calc",
              label: "candidate 2: undo +y",
              left: "5",
              op: "−",
              right: "3",
              result: "2",
              verdict: "match",
              verdictText: "valid parent (3, 2)",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "(1, 1)" },
                { name: "target", value: "(3, 5)" },
              ],
            },
          ],
        },
        {
          title: "ty > tx: 5 − 3 = 2 → (3, 2)",
          body:
            "Since `ty = 5 > tx = 3`, the last move added `tx` to `ty`. Subtract: `ty = 5 - 3 = 2`.\n\nThe point becomes `(3, 2)`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "3", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "tx", value: "3" },
                { name: "ty", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "tx > ty: 3 − 2 = 1 → (1, 2)",
          body:
            "Now `tx = 3 > ty = 2`, so the last move added `ty` to `tx`: `tx = 3 - 2 = 1`.\n\nPoint: `(1, 2)`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "tx", value: "1", state: "active" },
                { name: "ty", value: "2" },
              ],
            },
          ],
        },
        {
          title: "ty > tx: 2 − 1 = 1 → (1, 1)",
          body:
            "`2 - 1 = 1`, so `ty` becomes 1 and the point is `(1, 1)` - the start.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "tx", value: "1" },
                { name: "ty", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Equals the start → return True",
          body:
            "The loop condition `(tx, ty) != (sx, sy)` is now false, so the loop ends and returns True.\n\nThe second example `(1, 1) → (2, 2)` fails here: `2 - 2 = 0` turns it into `(2, 0)`, and `0 < sy` returns False.",
          pseudoLine: 5,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why this can be slow",
            text: "Each iteration removes only one multiple. From (1, 1) to (1, 10^9) the y coordinate shrinks by 1 per step - a billion iterations for a target one modulo away.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(tx, ty)", value: "(1, 1)" },
                { name: "(sx, sy)", value: "(1, 1)" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "3 subtractions backwards" },
          ],
        },
      ],
    },
    {
      id: "modulo-workback",
      name: "Modulo work-back",
      tagline: "Skip the repeated subtractions: one remainder replaces dozens of steps.",
      time: "O(log max(tx, ty))",
      space: "O(1)",
      pseudocode: [
        "while tx >= sx and ty >= sy:",
        "    if tx < ty: swap both pairs      # work on the larger coordinate",
        "    if ty > sy: tx %= ty            # many subtractions at once",
        "    else: return (tx - sx) % ty == 0",
        "return False",
      ],
      code: `def reaching_points(sx, sy, tx, ty):
    while tx >= sx and ty >= sy:
        if tx < ty:
            sx, sy = sy, sx
            tx, ty = ty, tx
        if ty > sy:
            tx %= ty
        else:
            return (tx - sx) % ty == 0
    return False`,
      steps: [
        {
          title: "Target (3, 5) sits above the start",
          body:
            "The loop runs while **both** target coordinates are at least the start's. At `(3, 5)` with start `(1, 1)` we are inside.\n\nThe plan: always shrink the larger coordinate, and use one modulo instead of many subtractions.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "sx", value: "1" },
                { name: "sy", value: "1" },
                { name: "tx", value: "3" },
                { name: "ty", value: "5" },
              ],
            },
          ],
        },
        {
          title: "tx < ty → swap the pairs",
          body:
            "`3 < 5`, so y is the larger coordinate. Instead of writing two mirrored branches, the code swaps both pairs - the problem is perfectly symmetric in x and y, so nothing changes.\n\nNow the point is `(5, 3)` against start `(1, 1)` (the start swap is invisible here because `sx = sy = 1`).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "swap needed?", left: "3", op: "<", right: "5", result: "True" },
            {
              kind: "vars",
              label: "after swap",
              items: [
                { name: "tx", value: "5", state: "active" },
                { name: "ty", value: "3", state: "active" },
                { name: "sx", value: "1" },
                { name: "sy", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Guard: ty = 3 > sy = 1",
          body:
            "Before taking a remainder, check the other coordinate: `ty = 3` is still bigger than its start `sy = 1`, so `tx` can be reduced and `ty` will still have room to shrink later.\n\nIf `ty` had already reached `sy`, subtracting from `tx` could jump below `sx` - then only an exact-multiple check decides.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [{ kind: "calc", left: "3", op: ">", right: "1", result: "True" }],
        },
        {
          title: "5 % 3 = 2 → tx = 2",
          body:
            "One remainder replaces every subtraction: `5 % 3 = 2`, so `tx` becomes 2 and the point is `(2, 3)` - the same as `(3, 2)` from the subtraction approach, with the axes swapped.\n\nHere it saved one subtraction; when one coordinate dwarfs the other it saves thousands.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "5", op: "%", right: "3", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "tx", value: "2", state: "active" },
                { name: "ty", value: "3" },
              ],
            },
          ],
        },
        {
          title: "tx < ty → swap to (3, 2)",
          body:
            "`2 < 3`, so swap again: the point becomes `(3, 2)`.\n\nWe always reduce the larger coordinate.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "swap needed?", left: "2", op: "<", right: "3", result: "True" },
            {
              kind: "vars",
              label: "after swap",
              items: [
                { name: "tx", value: "3" },
                { name: "ty", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Guard: ty = 2 > sy = 1",
          body:
            "`2 > 1` again - the smaller coordinate still has room, so another remainder is safe.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [{ kind: "calc", left: "2", op: ">", right: "1", result: "True" }],
        },
        {
          title: "3 % 2 = 1 → tx = 1",
          body:
            "`3 % 2 = 1`, so the point becomes `(1, 2)` - `tx` already equals `sx`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3", op: "%", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "tx", value: "1", state: "active" },
                { name: "ty", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Swap again → (2, 1)",
          body:
            "`1 < 2`, so swap once more: `(2, 1)`. Now `ty = 1` equals `sy` - the smaller coordinate has no room left.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "swap needed?", left: "1", op: "<", right: "2", result: "True" },
            {
              kind: "vars",
              label: "after swap",
              items: [
                { name: "tx", value: "2" },
                { name: "ty", value: "1" },
              ],
            },
          ],
        },
        {
          title: "ty == sy → check divisibility",
          body:
            "The guard `ty > sy` fails, so `tx` can no longer be reduced by whole multiples of `ty`. Instead, check whether `tx` sits an exact multiple of `ty` away from `sx`: compute `2 - 1 = 1`, then `1 % 1 = 0`.\n\nZero remainder → the start lies on this line.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "tx − sx", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "calc",
              label: "(tx − sx) % ty",
              left: "1",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → reachable",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The divisibility check passes, so the function returns True - as the example expects. For `(1, 1) → (2, 2)`: `2 % 2 = 0`, the loop exits and returns False.\n\nEach modulo removes an entire multiple, so the coordinates shrink like Euclid's gcd - at most log steps, even for `(1, 10^9)`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [{ name: "result", value: "True", state: "found" }],
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "O(log max(tx, ty))",
            },
          ],
        },
      ],
    },
  ],
};
