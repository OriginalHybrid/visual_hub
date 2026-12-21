import type { Lesson } from "../../lib/types";

export const combinationSum: Lesson = {
  question: 39,
  statement:
    "Given an array of distinct integers `candidates` and an integer `target`, return all unique combinations of candidates that sum to `target`. You may use the same candidate any number of times, and the order of the chosen numbers does not matter.",
  example: {
    input: "candidates = [2, 3, 6, 7], target = 7",
    output: "[[2, 2, 3], [7]]",
    explanation: "2 + 2 + 3 = 7 and 7 = 7; no other unique combination works.",
  },
  tags: ["Array", "Backtracking"],
  approaches: [
    {
      id: "all-sequences",
      name: "All sequences, then dedupe",
      tagline: "Try every order of every combination, keep the sums that hit the target, and let a set remove duplicates.",
      time: "O(k · nᵏ)",
      space: "O(k · nᵏ)",
      pseudocode: [
        "found = set()",
        "walk(path, total):",
        "    if total == target:",
        "        found.add(sorted(path)); return",
        "    for c in candidates:",
        "        if total + c <= target:",
        "            walk(path + [c], total + c)",
        "walk([], 0)",
        "return list(found)",
      ],
      code: `def combination_sum(candidates, target):
    found = set()

    def walk(path, total):
        if total == target:
            found.add(tuple(sorted(path)))
            return
        for c in candidates:
            if total + c <= target:
                walk(path + [c], total + c)

    walk([], 0)
    return [list(combo) for combo in found]`,
      steps: [
        {
          title: "Every order is allowed",
          body:
            "The most literal solution: at every node try every candidate, as long as the running total stays ≤ the target. Nothing stops us from picking 2 then 3, or 3 then 2 - order is free.\n\nA set at the end removes the duplicates that freedom creates.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk", args: "path = [], total = 0", state: "active" }],
            },
            { kind: "vars", items: [{ name: "target", value: "7" }] },
          ],
        },
        {
          title: "0 + 2 = 2 fits → recurse",
          body:
            "Compute the new total before deciding anything: `total + c = 0 + 2 = 2`. Since 2 ≤ 7, extend the path and call `walk([2], 2)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "too-small",
              verdictText: "2 ≤ 7 → keep going",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "path = [2], total = 2", state: "active" },
                { name: "walk", args: "path = [], total = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 + 2 = 4 fits → recurse",
          body:
            "Inside `walk([2], 2)` the first candidate is 2 again: `2 + 2 = 4 ≤ 7`, so the path becomes `[2, 2]` with total 4.\n\nReuse is automatic here - the loop always starts from the first candidate.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "too-small", verdictText: "4 ≤ 7" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "path = [2, 2], total = 4", state: "active" },
                { name: "walk", args: "path = [2], total = 2", state: "waiting" },
                { name: "walk", args: "path = [], total = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "4 + 6 = 10 → prune",
          body:
            "At total 4 the loop reaches `c = 6`: `4 + 6 = 10` exceeds 7, so this branch is skipped entirely - no call, no deeper work.\n\nThis guard is the only pruning in this version.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 2: "compare" },
              pointers: [{ name: "c", index: 2 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "6",
              result: "10",
              verdict: "too-big",
              verdictText: "10 > 7 → skip this branch",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "path = [2, 2], total = 4", state: "active" },
                { name: "walk", args: "path = [2], total = 2", state: "waiting" },
                { name: "walk", args: "path = [], total = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "4 + 3 = 7 → recurse",
          body:
            "Next is `c = 3`: `4 + 3 = 7`, exactly the target, so the path extends to `[2, 2, 3]` and one more call starts.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 1: "active" },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "3",
              result: "7",
              verdict: "match",
              verdictText: "equals target → recurse",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "path = [2, 2, 3], total = 7", state: "active" },
                { name: "walk", args: "path = [2, 2], total = 4", state: "waiting" },
                { name: "walk", args: "path = [2], total = 2", state: "waiting" },
                { name: "walk", args: "path = [], total = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Total hit → record (2, 2, 3)",
          body:
            "In the new frame `total == target`, so the path is normalized - `tuple(sorted(path))` - and added to the set. Sorting is what collapses `[2, 2, 3]`, `[2, 3, 2]` and `[3, 2, 2]` into one entry.\n\nThen the call returns and the search backtracks.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "path = [2, 2, 3], total = 7", state: "returning" },
                { name: "walk", args: "path = [2, 2], total = 4", state: "active" },
                { name: "walk", args: "path = [2], total = 2", state: "waiting" },
                { name: "walk", args: "path = [], total = 0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "found",
              entries: [{ key: "(2, 2, 3)", value: "✓", state: "new" }],
            },
          ],
        },
        {
          title: "Root also tries 7 → record (7)",
          body:
            "After the whole 2-subtree, the root loop reaches `c = 7`: `0 + 7 = 7` hits the target, and `(7)` joins the set.\n\nThe set now holds both combinations.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "7",
              result: "7",
              verdict: "match",
              verdictText: "equals target → recurse and record",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "path = [7], total = 7", state: "returning" },
                { name: "walk", args: "path = [], total = 0", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "(2, 2, 3)", value: "✓" },
                { key: "(7)", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return both combinations",
          body:
            "The walk is exhausted and the set is converted back to lists. Two unique combinations - though the search discovered `[2, 2, 3]` in three different orders along the way.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "found (final)",
              entries: [
                { key: "(2, 2, 3)", value: "✓" },
                { key: "(7)", value: "✓" },
              ],
            },
            { kind: "answer", label: "return", value: "[[2, 2, 3], [7]]", sub: "duplicates removed by the set" },
          ],
        },
      ],
    },
    {
      id: "backtracking-start",
      name: "Backtracking with start index",
      tagline: "Choose candidates left to right: recurse from the same index (reuse allowed), then undo the choice.",
      time: "O(k · nᵏ)",
      space: "O(k)",
      pseudocode: [
        "result = []",
        "backtrack(start, path, remaining):",
        "    if remaining == 0:",
        "        result.append(path); return",
        "    for i from start to len(candidates) - 1:",
        "        c = candidates[i]",
        "        if c <= remaining:",
        "            path.push(c)",
        "            backtrack(i, path, remaining - c)",
        "            path.pop()",
        "backtrack(0, [], target)",
        "return result",
      ],
      code: `def combination_sum(candidates, target):
    result = []

    def backtrack(start, path, remaining):
        if remaining == 0:
            result.append(list(path))
            return
        for i in range(start, len(candidates)):
            c = candidates[i]
            if c <= remaining:
                path.append(c)
                backtrack(i, path, remaining - c)
                path.pop()

    backtrack(0, [], target)
    return result`,
      steps: [
        {
          title: "backtrack(0, [], 7)",
          body:
            "The standard fix for duplicate orders: pass a `start` index and only choose candidates at or after it. A combination is now built strictly left to right.\n\nBecause the same index can be reused (we recurse with `i`, not `i + 1`), repeats like `[2, 2, 3]` are still possible.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "active" }],
            },
            { kind: "vars", items: [{ name: "remaining", value: "7" }] },
          ],
        },
        {
          title: "2 ≤ 7 → push 2",
          body:
            "`c = candidates[0] = 2` and `2 ≤ 7`, so append it to `path` and recurse with `remaining - c = 5`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "remaining 7 − 2 = 5",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 0, path = [2], remaining = 5", state: "active" },
                { name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Reuse 2: 2 ≤ 5 → push",
          body:
            "The recursive call starts at the same index 0, so 2 is available again: `2 ≤ 5` → path `[2, 2]`, remaining 3.\n\nPassing `i` instead of `i + 1` is the entire \"unlimited use\" rule.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "remaining 5 − 2 = 3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 0, path = [2, 2], remaining = 3", state: "active" },
                { name: "backtrack", args: "start = 0, path = [2], remaining = 5", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Again 2: 2 ≤ 3 → push",
          body: "`2 ≤ 3` → path `[2, 2, 2]`, remaining 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "remaining 3 − 2 = 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 0, path = [2, 2, 2], remaining = 1", state: "active" },
                { name: "backtrack", args: "start = 0, path = [2, 2], remaining = 3", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [2], remaining = 5", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 > 1 → dead end, pop",
          body:
            "In the new frame `remaining = 1`. The loop checks every candidate: the smallest is 2 and `2 > 1`, so nothing fits. The call returns, `path.pop()` removes the 2, and the parent loop advances to `i = 1`.\n\nBacktracking is just this: undo the choice and try the next one.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "too-big",
              verdictText: "no candidate fits → pop and move on",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 0, path = [2, 2], remaining = 3", state: "active" },
                { name: "backtrack", args: "start = 0, path = [2], remaining = 5", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 ≤ 3 → push 3",
          body: "Now `i = 1`, `c = 3`: `3 ≤ 3` → path `[2, 2, 3]`, remaining 0.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "≤",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "remaining 3 − 3 = 0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 1, path = [2, 2, 3], remaining = 0", state: "active" },
                { name: "backtrack", args: "start = 0, path = [2, 2], remaining = 3", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [2], remaining = 5", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "remaining == 0 → record",
          body:
            "The base case: `[2, 2, 3]` sums to exactly 7, so a copy is appended to `result`. Then the call returns and the pops unwind.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 1, path = [2, 2, 3], remaining = 0", state: "returning" },
                { name: "backtrack", args: "start = 0, path = [2, 2], remaining = 3", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [2], remaining = 5", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "waiting" },
              ],
            },
            { kind: "hash", label: "result", entries: [{ key: "[2, 2, 3]", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Root reaches 7: 7 ≤ 7",
          body:
            "Skipping ahead over the 3 and 6 branches (they dead-end before reaching 7 exactly): at `i = 3`, `c = 7 ≤ 7` → recurse with remaining 0 and record `[7]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "7",
              op: "≤",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "remaining 7 − 7 = 0 → record",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 3, path = [7], remaining = 0", state: "returning" },
                { name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "[2, 2, 3]", value: "✓" },
                { key: "[7]", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the combinations",
          body:
            "`result` holds every unique combination - each found exactly once, because the start index forbids reordering.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "[[2, 2, 3], [7]]", sub: "each combination built left to right" }],
        },
      ],
    },
    {
      id: "sorted-pruned-backtracking",
      name: "Sorted + break on overflow",
      tagline: "Sort once, then stop the loop at the first candidate that is too big - every later one is bigger too.",
      time: "O(k · nᵏ)",
      space: "O(k)",
      pseudocode: [
        "result = []",
        "candidates.sort()",
        "backtrack(start, path, remaining):",
        "    if remaining == 0:",
        "        result.append(path); return",
        "    for i from start to len(candidates) - 1:",
        "        if candidates[i] > remaining: break",
        "        path.push(candidates[i])",
        "        backtrack(i, path, remaining - candidates[i])",
        "        path.pop()",
        "backtrack(0, [], target)",
        "return result",
      ],
      code: `def combination_sum(candidates, target):
    result = []
    candidates.sort()

    def backtrack(start, path, remaining):
        if remaining == 0:
            result.append(list(path))
            return
        for i in range(start, len(candidates)):
            if candidates[i] > remaining:
                break
            path.append(candidates[i])
            backtrack(i, path, remaining - candidates[i])
            path.pop()

    backtrack(0, [], target)
    return result`,
      steps: [
        {
          title: "Sort first: [2, 3, 6, 7]",
          body:
            "Sorting costs O(n log n) once, but it makes the loop order predictable: values only grow as `i` grows.\n\nThat is the precondition for `break` - if `candidates[i]` is too big, every later candidate is at least as big.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "break vs continue",
            text: "With sorted input the first overflow ends the whole loop; with unsorted input you could only skip that one candidate.",
          },
          visual: [
            {
              kind: "array",
              label: "candidates (sorted)",
              values: [2, 3, 6, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
          ],
        },
        {
          title: "backtrack(0, [], 7)",
          body:
            "Same signature as before - `start`, `path`, `remaining` - but now the loop can stop early.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "active" }],
            },
          ],
        },
        {
          title: "2 ≤ 7 → push",
          body:
            "Check `candidates[0] = 2 > remaining = 7`? No - so no break, and we push 2 with remaining 5.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "2", op: "≤", right: "7", result: "True", verdict: "match", verdictText: "no break → push" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 0, path = [2], remaining = 5", state: "active" },
                { name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Reuse 2: 2 ≤ 5 → push",
          body: "`2 ≤ 5` → path `[2, 2]`, remaining 3.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "2", op: "≤", right: "5", result: "True", verdict: "match", verdictText: "no break → push" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 0, path = [2, 2], remaining = 3", state: "active" },
                { name: "backtrack", args: "start = 0, path = [2], remaining = 5", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Again 2: 2 ≤ 3 → push",
          body: "`2 ≤ 3` → path `[2, 2, 2]`, remaining 1.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "2", op: "≤", right: "3", result: "True", verdict: "match", verdictText: "no break → push" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 0, path = [2, 2, 2], remaining = 1", state: "active" },
                { name: "backtrack", args: "start = 0, path = [2, 2], remaining = 3", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [2], remaining = 5", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 > 1 → break",
          body:
            "In the deepest frame `remaining = 1` and the loop begins again at `i = 0`: `candidates[0] = 2 > 1` → `break`.\n\nCompare with the unsorted version: there we had to test 3, 6 and 7 as well. Sorted order proves they cannot fit, so one comparison ends the loop.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "too-big",
              verdictText: "every later candidate is bigger → break",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 0, path = [2, 2, 2], remaining = 1", state: "active" },
                { name: "backtrack", args: "start = 0, path = [2, 2], remaining = 3", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [2], remaining = 5", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 ≤ 3 → push, remaining 0",
          body:
            "Back in `[2, 2]` with `i = 1`: `3 ≤ 3` → push → remaining 0 → `[2, 2, 3]` is recorded.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "3", op: "≤", right: "3", result: "True", verdict: "match", verdictText: "remaining 3 − 3 = 0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 1, path = [2, 2, 3], remaining = 0", state: "returning" },
                { name: "backtrack", args: "start = 0, path = [2, 2], remaining = 3", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [2], remaining = 5", state: "waiting" },
                { name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "waiting" },
              ],
            },
            { kind: "hash", label: "result", entries: [{ key: "[2, 2, 3]", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Root: 7 ≤ 7 → record [7]",
          body:
            "At the root the loop also tries 3 and 6 - both dead-end - then `i = 3`: `7 ≤ 7` → remaining 0 → `[7]` is recorded.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 6, 7],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "7", op: "≤", right: "7", result: "True", verdict: "match", verdictText: "remaining 0 → record" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 3, path = [7], remaining = 0", state: "returning" },
                { name: "backtrack", args: "start = 0, path = [], remaining = 7", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "[2, 2, 3]", value: "✓" },
                { key: "[7]", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the combinations",
          body:
            "Same answer as before, reached with fewer wasted branches: once a candidate overflows, the rest of the sorted suffix is abandoned in one step.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "[[2, 2, 3], [7]]", sub: "sorted order makes break safe" },
          ],
        },
      ],
    },
  ],
};
