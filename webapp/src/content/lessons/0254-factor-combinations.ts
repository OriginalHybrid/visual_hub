import type { Lesson } from "../../lib/types";

export const factorCombinations: Lesson = {
  question: 254,
  statement:
    "Given an integer `n`, return all possible combinations of its factors where every factor is greater than 1 and their product equals `n`. A combination must contain at least two factors, the order of factors inside a combination does not matter, and the answer may be returned in any order.",
  example: {
    input: "n = 12",
    output: "[[2, 6], [3, 4], [2, 2, 3]]",
    explanation: "2 · 6 = 12, 3 · 4 = 12 and 2 · 2 · 3 = 12 - no other factorizations exist.",
  },
  tags: ["Backtracking", "Math", "Recursion"],
  approaches: [
    {
      id: "all-orders-set",
      name: "Every order, then dedupe",
      tagline: "Append any factor that still fits the product, then let a set collapse the reordered duplicates.",
      time: "O(n^log₂ n) worst case",
      space: "O(P + log n)",
      pseudocode: [
        "found = set()",
        "walk(path, product):",
        "    if product == n and len(path) > 1:",
        "        found.add(tuple(sorted(path)))",
        "    for f in 2..n:",
        "        if product * f <= n and n % f == 0:",
        "            walk(path + [f], product * f)",
        "walk([], 1)",
        "return list(found)",
      ],
      code: `def get_factors(n):
    found = set()

    def walk(path, product):
        if product == n and len(path) > 1:
            found.add(tuple(sorted(path)))
        for f in range(2, n + 1):
            if n % f == 0 and product * f <= n:
                walk(path + [f], product * f)

    walk([], 1)
    return [list(c) for c in found]`,
      steps: [
        {
          title: "Any order is allowed",
          body:
            "The most literal solution: keep appending factors greater than 1 while the running product stays ≤ n. Nothing forbids 2 then 6, or 6 then 2 - order is free, so the same combination will be discovered many times.\n\nA set at the end - keyed by the **sorted** tuple - collapses those duplicates.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "12" }, { name: "product", value: "1" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk", args: "path = [], product = 1", state: "active" }],
            },
            { kind: "hash", label: "found", entries: [], emptyHint: "nothing recorded yet" },
          ],
        },
        {
          title: "1 × 2 = 2 fits → recurse",
          body:
            "At the root, `f = 2`: compute the new product first - `product * f = 1 * 2 = 2` - and check it against n. `2 ≤ 12` and `12 % 2 == 0`, so the branch is taken and `walk([2], 2)` starts.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "2", result: "2", verdict: "too-small", verdictText: "2 ≤ 12 → push 2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "path = [2], product = 2", state: "active" },
                { name: "walk", args: "path = [], product = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 × 2 = 4 fits → recurse",
          body:
            "Inside `walk([2], 2)` the loop starts again at `f = 2`: `2 * 2 = 4 ≤ 12`, so the path becomes `[2, 2]` with product 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "too-small", verdictText: "4 ≤ 12 → push 2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "path = [2, 2], product = 4", state: "active" },
                { name: "walk", args: "path = [2], product = 2", state: "waiting" },
                { name: "walk", args: "path = [], product = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "4 × 3 = 12 → record (2, 2, 3)",
          body:
            "The next factor is 3: `4 * 3 = 12`, exactly n, so the path extends to `[2, 2, 3]`. The new frame sees `product == n`, sorts the path and adds it to the set.\n\nThen it returns and the search backtracks to try other factors.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "3", result: "12", verdict: "match", verdictText: "product == n → record" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "path = [2, 2, 3], product = 12", state: "returning" },
                { name: "walk", args: "path = [2, 2], product = 4", state: "active" },
                { name: "walk", args: "path = [2], product = 2", state: "waiting" },
                { name: "walk", args: "path = [], product = 1", state: "waiting" },
              ],
            },
            { kind: "hash", label: "found", entries: [{ key: "(2, 2, 3)", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Back in [2]: 2 × 3 = 6 → recurse",
          body:
            "After the `[2, 2]` subtree is exhausted, the loop in `walk([2], 2)` continues with `f = 3`: `2 * 3 = 6 ≤ 12` → `walk([2, 3], 6)`.\n\nFrom there `f = 2` gives `6 * 2 = 12` and the path `[2, 3, 2]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "3", result: "6", verdict: "too-small", verdictText: "6 ≤ 12 → push 3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "path = [2, 3], product = 6", state: "active" },
                { name: "walk", args: "path = [2], product = 2", state: "waiting" },
                { name: "walk", args: "path = [], product = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Duplicate: (2, 2, 3) again",
          body:
            "`[2, 3, 2]` multiplies to 12 as well, but `tuple(sorted(path))` is `(2, 2, 3)` - already in the set. The set ignores it.\n\nThis is exactly the waste the next approaches remove: the same combination is rebuilt once per ordering.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "path = [2, 3, 2], product = 12", state: "returning" },
                { name: "walk", args: "path = [2, 3], product = 6", state: "active" },
                { name: "walk", args: "path = [2], product = 2", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "found",
              entries: [{ key: "(2, 2, 3)", value: "already there", state: "muted" }],
            },
          ],
        },
        {
          title: "[2] tries 6: 2 × 6 = 12 → record (2, 6)",
          body:
            "Back in `walk([2], 2)` with `f = 6`: `2 * 6 = 12` → `walk([2, 6], 12)` records `(2, 6)`.\n\nLater the same pair appears as `[6, 2]` and is deduped the same way.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "6", result: "12", verdict: "match", verdictText: "record sorted path" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "path = [2, 6], product = 12", state: "returning" },
                { name: "walk", args: "path = [2], product = 2", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "(2, 2, 3)", value: "✓" },
                { key: "(2, 6)", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root tries 3: 3 × 4 = 12 → record (3, 4)",
          body:
            "The root's `f = 3` branch reaches `walk([3], 3)`, where `f = 4` gives `3 * 4 = 12` → `(3, 4)` is recorded. The `f = 4` branch at the root rediscovers `[4, 3]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "4", result: "12", verdict: "match", verdictText: "record sorted path" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "path = [3, 4], product = 12", state: "returning" },
                { name: "walk", args: "path = [3], product = 3", state: "active" },
                { name: "walk", args: "path = [], product = 1", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "(2, 2, 3)", value: "✓" },
                { key: "(2, 6)", value: "✓" },
                { key: "(3, 4)", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the set",
          body:
            "The walk is exhausted and the set is converted back to lists: three combinations. Order is arbitrary because the set has none - LeetCode accepts any order.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "found (final)",
              entries: [
                { key: "(2, 2, 3)", value: "✓" },
                { key: "(2, 6)", value: "✓" },
                { key: "(3, 4)", value: "✓" },
              ],
            },
            { kind: "answer", label: "return", value: "[[2, 6], [3, 4], [2, 2, 3]]", sub: "deduplicated - any order accepted" },
          ],
        },
      ],
    },
    {
      id: "backtracking-nondecreasing",
      name: "Backtracking, factors non-decreasing",
      tagline: "Only pick factors at or after the last one, so each combination is built exactly once - no set needed.",
      time: "O(n · search nodes)",
      space: "O(log n)",
      pseudocode: [
        "result = []",
        "backtrack(start, path, remaining):",
        "    if remaining == 1 and len(path) > 1:",
        "        result.append(path)",
        "        return",
        "    for f in range(start, remaining + 1):",
        "        if remaining % f == 0:",
        "            path.append(f)",
        "            backtrack(f, path, remaining // f)",
        "            path.pop()",
        "backtrack(2, [], n)",
        "return result",
      ],
      code: `def get_factors(n):
    result = []

    def backtrack(start, path, remaining):
        if remaining == 1 and len(path) > 1:
            result.append(list(path))
            return
        for f in range(start, remaining + 1):
            if remaining % f == 0:
                path.append(f)
                backtrack(f, path, remaining // f)
                path.pop()

    backtrack(2, [], n)
    return result`,
      steps: [
        {
          title: "Enforce non-decreasing factors",
          body:
            "Fix the duplicate problem at the source: pass a `start` index and only choose factors ≥ the last chosen one. `[2, 2, 3]` can be built, `[2, 3, 2]` cannot.\n\nA path is recorded when `remaining` hits 1 - and only if it holds at least two factors.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "active" }],
            },
            { kind: "vars", items: [{ name: "remaining", value: "12" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "12 % 2 = 0 → push 2, recurse on 6",
          body:
            "The loop starts at `start = 2`. Compute the divisibility first: `12 % 2 = 0` - so 2 is a factor, equivalently `2 × 6 = 12`. Append it and recurse on `remaining // f = 6`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "12", op: "%", right: "2", result: "0", verdict: "match", verdictText: "2 × 6 = 12 → recurse on 6" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 2, path = [2], remaining = 6", state: "active" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "6 % 2 = 0 → push another 2",
          body:
            "Inside, `start` is still 2 (we passed `f`, not `f + 1` - repeats are allowed). `6 % 2 = 0`, and `2 × 3 = 6`, so push 2 and recurse on 3.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "6", op: "%", right: "2", result: "0", verdict: "match", verdictText: "2 × 3 = 6 → recurse on 3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 2, path = [2, 2], remaining = 3", state: "active" },
                { name: "backtrack", args: "start = 2, path = [2], remaining = 6", state: "waiting" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 % 2 = 1 → skip",
          body:
            "In the deepest frame `remaining = 3` and the loop starts at `f = 2`: `3 % 2 = 1`, 2 does not divide 3, so no branch is taken for it.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "%", right: "2", result: "1", verdictText: "not a factor → skip f = 2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 2, path = [2, 2], remaining = 3", state: "active" },
                { name: "backtrack", args: "start = 2, path = [2], remaining = 6", state: "waiting" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 % 3 = 0 → push 3",
          body:
            "Next `f = 3`: `3 % 3 = 0` and `3 × 1 = 3`, so push 3 and recurse with `remaining = 1`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "3", op: "%", right: "3", result: "0", verdict: "match", verdictText: "3 × 1 = 3 → recurse on 1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 3, path = [2, 2, 3], remaining = 1", state: "active" },
                { name: "backtrack", args: "start = 2, path = [2, 2], remaining = 3", state: "waiting" },
                { name: "backtrack", args: "start = 2, path = [2], remaining = 6", state: "waiting" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "remaining == 1 → record [2, 2, 3]",
          body:
            "The base case fires: `remaining == 1` and the path has 3 factors, so `[2, 2, 3]` is appended to `result`. Then the frame returns and `path.pop()` unwinds the 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 3, path = [2, 2, 3], remaining = 1", state: "returning" },
                { name: "backtrack", args: "start = 2, path = [2, 2], remaining = 3", state: "waiting" },
                { name: "backtrack", args: "start = 2, path = [2], remaining = 6", state: "waiting" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "waiting" },
              ],
            },
            { kind: "hash", label: "result", entries: [{ key: "[2, 2, 3]", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "6 % 3 = 0 → [2, 3], dead end",
          body:
            "Back in `[2]` with `remaining = 6`, `f` advances to 3: `6 % 3 = 0` → `[2, 3]` with `remaining = 2`. But the next frame starts at 3 and `range(3, 3)` is empty - nothing can extend it, so it pops and returns.\n\nA recursive call that can never record anything: wasteful.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "6", op: "%", right: "3", result: "0", verdictText: "3 × 2 = 6 → recurse on 2, but start 3 > 2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 3, path = [2, 3], remaining = 2", state: "returning" },
                { name: "backtrack", args: "start = 2, path = [2], remaining = 6", state: "active" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "6 % 6 = 0 → record [2, 6]",
          body:
            "Next `f = 6`: `6 % 6 = 0`, `6 × 1 = 6` → path `[2, 6]`, `remaining = 1` → recorded.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "6", op: "%", right: "6", result: "0", verdict: "match", verdictText: "6 × 1 = 6 → recurse on 1 → record" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 6, path = [2, 6], remaining = 1", state: "returning" },
                { name: "backtrack", args: "start = 2, path = [2], remaining = 6", state: "active" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "[2, 2, 3]", value: "✓" },
                { key: "[2, 6]", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root f = 3 → record [3, 4]",
          body:
            "Back at the root: `f = 3`, `12 % 3 = 0` → `[3]` with `remaining = 4`. Then `f` starts at 3: 3 does not divide 4, but 4 does → `[3, 4]`, `remaining = 1` → recorded.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "12", op: "%", right: "3", result: "0", verdictText: "3 × 4 = 12 → [3] then f = 4" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 4, path = [3, 4], remaining = 1", state: "returning" },
                { name: "backtrack", args: "start = 3, path = [3], remaining = 4", state: "waiting" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "[2, 2, 3]", value: "✓" },
                { key: "[2, 6]", value: "✓" },
                { key: "[3, 4]", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "f = 12: single factor is not recorded",
          body:
            "The root loop also reaches `f = 12`: `12 % 12 = 0` → path `[12]`, `remaining = 1`. The base case checks `len(path) > 1` - a lone factor is not a combination - so nothing is recorded.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "12", op: "%", right: "12", result: "0", verdictText: "12 × 1 = 12, but the path has one factor" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 12, path = [12], remaining = 1", state: "returning" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return the combinations",
          body:
            "No set was needed: non-decreasing order makes every combination appear exactly once. The loop, however, still walks all the way up to `remaining` - the last approach cuts that short.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "result (final)",
              entries: [
                { key: "[2, 2, 3]", value: "✓" },
                { key: "[2, 6]", value: "✓" },
                { key: "[3, 4]", value: "✓" },
              ],
            },
            { kind: "answer", label: "return", value: "[[2, 6], [3, 4], [2, 2, 3]]", sub: "each combination built exactly once" },
          ],
        },
      ],
    },
    {
      id: "sqrt-bounded-backtracking",
      name: "Backtracking up to √remaining",
      tagline: "Stop the loop at √remaining: past it the partner is smaller and was already recorded the other way round.",
      time: "O(√n · search nodes)",
      space: "O(log n)",
      pseudocode: [
        "result = []",
        "backtrack(start, path, remaining):",
        "    f = start",
        "    while f * f <= remaining:",
        "        if remaining % f == 0:",
        "            path.append(f)",
        "            result.append(path + [remaining // f])",
        "            backtrack(f, path, remaining // f)",
        "            path.pop()",
        "        f += 1",
        "backtrack(2, [], n)",
        "return result",
      ],
      code: `def get_factors(n):
    result = []

    def backtrack(start, path, remaining):
        f = start
        while f * f <= remaining:
            if remaining % f == 0:
                path.append(f)
                result.append(path + [remaining // f])
                backtrack(f, path, remaining // f)
                path.pop()
            f += 1

    backtrack(2, [], n)
    return result`,
      steps: [
        {
          title: "Only the smaller half matters",
          body:
            "Every factorization has a smallest factor `f` with `f ≤ remaining // f`, i.e. `f ≤ √remaining`. Once `f` passes √remaining, its partner is smaller than `f` - and that pair was already recorded with the smaller factor first.\n\nSo the loop can stop at `f * f > remaining`, and the partner is recorded directly instead of recursing into it.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "active" }],
            },
            { kind: "vars", items: [{ name: "√12", value: "≈ 3.46" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "f = 2: 2 × 2 = 4 ≤ 12 → loop runs",
          body:
            "Before doing anything, check the loop condition: `f * f = 2 * 2 = 4`, and `4 ≤ 12` - so `f = 2` can still be the smaller half of a pair.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "too-small", verdictText: "4 ≤ 12 → enter the loop" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "active" }],
            },
          ],
        },
        {
          title: "12 % 2 = 0 → record [2, 6]",
          body:
            "Now test divisibility: `12 % 2 = 0`, i.e. `2 × 6 = 12`. Push 2 and append `path + [6]` directly - no recursive call is needed to record the pair.\n\nThen still recurse on 6, because `[2, ...]` may factor further.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "6", result: "12", verdict: "match", verdictText: "record [2, 6] and recurse on 6" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 2, path = [2], remaining = 6", state: "active" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "waiting" },
              ],
            },
            { kind: "hash", label: "result", entries: [{ key: "[2, 6]", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Inner: 2 × 3 = 6 → record [2, 2, 3]",
          body:
            "In the new frame `2 * 2 = 4 ≤ 6`, so the loop runs; `6 % 2 = 0` → `2 × 3 = 6`. Push 2, record `[2, 2, 3]`, recurse on 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "3", result: "6", verdict: "match", verdictText: "record [2, 2, 3] and recurse on 3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 2, path = [2, 2], remaining = 3", state: "active" },
                { name: "backtrack", args: "start = 2, path = [2], remaining = 6", state: "waiting" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "[2, 6]", value: "✓" },
                { key: "[2, 2, 3]", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2 × 2 = 4 > 3 → stop",
          body:
            "In the deepest frame `remaining = 3`: `2 * 2 = 4 > 3`, so the while loop never runs and the frame returns immediately.\n\nNo wasted call - compare with the previous approach, which recursed into this frame and found nothing.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "too-big", verdictText: "4 > 3 → no smaller half exists" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 2, path = [2, 2], remaining = 3", state: "returning" },
                { name: "backtrack", args: "start = 2, path = [2], remaining = 6", state: "waiting" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in 6: 3 × 3 = 9 > 6 → stop",
          body:
            "After popping, `f` becomes 3 in the `remaining = 6` frame: `3 * 3 = 9 > 6` → loop ends.\n\nThe dead-end `[2, 3]` recursion from the previous approach never happens: the bound proves 3 cannot be the smaller half.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdict: "too-big", verdictText: "9 > 6 → skip f = 3 entirely" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 2, path = [2], remaining = 6", state: "active" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root f = 3 → record [3, 4]",
          body:
            "Back at the root: `3 * 3 = 9 ≤ 12` → loop runs; `12 % 3 = 0` → `3 × 4 = 12` → record `[3, 4]` and recurse on 4.\n\nThat inner call starts at `f = 3`: `3 * 3 = 9 > 4` → returns at once.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "4", result: "12", verdict: "match", verdictText: "record [3, 4] and recurse on 4" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 3, path = [3], remaining = 4", state: "active" },
                { name: "backtrack", args: "start = 2, path = [], remaining = 12", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "[2, 6]", value: "✓" },
                { key: "[2, 2, 3]", value: "✓" },
                { key: "[3, 4]", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "f = 4: 4 × 4 = 16 > 12 → return",
          body:
            "The last check: `4 * 4 = 16 > 12` → the root loop ends. Every factor was tried only up to √12, and the partner was recorded without a call - the answer is complete.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "4", result: "16", verdict: "too-big", verdictText: "16 > 12 → stop" },
            { kind: "answer", label: "return", value: "[[2, 6], [3, 4], [2, 2, 3]]", sub: "O(√n) loop bound · O(log n) depth" },
          ],
        },
      ],
    },
  ],
};
