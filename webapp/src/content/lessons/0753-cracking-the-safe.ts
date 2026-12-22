import type { Lesson } from "../../lib/types";

export const crackingTheSafe: Lesson = {
  question: 753,
  statement:
    "There is a safe protected by a password of `n` digits, each from `0` to `k-1`. You type digits one at a time and the safe checks only the last `n` digits. Return any sequence guaranteed to open it - a de Bruijn sequence, where every possible `n`-digit password appears as a window.",
  example: {
    input: "n = 2, k = 2",
    output: '"01100"',
    explanation: 'The 4 passwords are 00, 01, 10 and 11 - all appear as windows of "01100" (any valid sequence is accepted).',
  },
  tags: ["Depth-First Search", "Graph", "Eulerian Circuit", "Backtracking"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking DFS",
      tagline: "Walk the de Bruijn graph and undo any branch that dead-ends.",
      time: "O(k^n · n) typical",
      space: "O(k^n)",
      pseudocode: [
        "seen, path = set(), []",
        "def dfs(node):",
        "    if len(seen) == k ** n: return True",
        "    for d in range(k):",
        "        edge = node + str(d)",
        "        if edge in seen: continue",
        "        seen.add(edge); path.append(str(d))",
        "        if dfs(edge[1:]): return True",
        "        path.pop(); seen.remove(edge)      # dead end: undo",
        "    return False",
        'dfs("0" * (n - 1))',
        'return "0" * (n - 1) + "".join(path)',
      ],
      code: `def crack_safe(n, k):
    seen, path = set(), []

    def dfs(node):
        if len(seen) == k ** n:
            return True
        for d in range(k):
            edge = node + str(d)
            if edge in seen:
                continue
            seen.add(edge)
            path.append(str(d))
            if dfs(edge[1:]):
                return True
            path.pop()
            seen.remove(edge)
        return False

    dfs("0" * (n - 1))
    return "0" * (n - 1) + "".join(path)`,
      steps: [
        {
          title: "Start: prefix 0, nothing seen",
          body:
            "With `n = 2` the safe checks the last two digits, so there are `k^n = 2^2 = 4` windows to cover: `00, 01, 10, 11`. The search keeps a current **node** (the last `n-1` digits, here `0`), a set of windows already produced, and a path of appended digits.\n\nThis first approach is a literal DFS: try digits in order, and whenever a branch dead-ends, undo it and try the next digit.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "windows to cover",
              values: ["00", "01", "10", "11"],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no windows yet" },
            { kind: "stack", label: "path", items: [], topLabel: "last" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "k", value: "2" },
                { name: "total", value: "2² = 4" },
              ],
            },
          ],
        },
        {
          title: "Node 0 · build 0 + 0",
          body:
            "The next window is the current node plus the tried digit: `0 + 0 = 00`. Compute it first - then look it up in `seen`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "windows to cover",
              values: ["00", "01", "10", "11"],
              states: { 0: "compare" },
            },
            { kind: "calc", label: "edge = node + str(d)", left: "0", op: "+", right: "0", result: "00" },
            { kind: "hash", label: "seen", entries: [], emptyHint: "00 not found" },
            { kind: "vars", items: [{ name: "node", value: "0" }, { name: "d", value: "0" }] },
          ],
        },
        {
          title: "00 is new → consume it",
          body:
            "`00` is not in `seen`, so mark it and append the digit: `seen = {00}`, `path = [0]`. The walk descends into node `0` - the tail of `00`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "windows to cover",
              values: ["00", "01", "10", "11"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "00", value: "✓", state: "new" }] },
            { kind: "stack", label: "path", items: [{ value: "0" }], topLabel: "last" },
            { kind: "vars", items: [{ name: "covered", value: "1 / 4" }] },
          ],
        },
        {
          title: "At node 0: 00 blocked, build 01",
          body:
            "From node `0`, digit 0 rebuilds `00` - already seen, skip. Digit 1 gives `0 + 1 = 01`: compute it, then check `seen` - miss.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "windows to cover",
              values: ["00", "01", "10", "11"],
              states: { 0: "visited", 1: "compare" },
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "00", verdictText: "already seen → skip" },
            { kind: "calc", left: "0", op: "+", right: "1", result: "01", verdictText: "not seen" },
            { kind: "hash", label: "seen", entries: [{ key: "00", value: "✓", state: "found" }] },
            { kind: "vars", items: [{ name: "d", value: "1" }, { name: "lookup", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "Consume 01 → path 01",
          body:
            "Mark `01` and append `1`. The walk moves to node `1` - two windows covered, two to go.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "windows to cover",
              values: ["00", "01", "10", "11"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "00", value: "✓" },
                { key: "01", value: "✓", state: "new" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "0" }, { value: "1" }], topLabel: "last" },
            { kind: "vars", items: [{ name: "covered", value: "2 / 4" }] },
          ],
        },
        {
          title: "Node 1 · build 1 + 0",
          body:
            "From node `1` try digit 0: `1 + 0 = 10`. Check `seen` - not there, so the edge is usable.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "windows to cover",
              values: ["00", "01", "10", "11"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "10" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "00", value: "✓" },
                { key: "01", value: "✓" },
              ],
              emptyHint: "10 not found",
            },
            { kind: "vars", items: [{ name: "node", value: "1" }, { name: "d", value: "0" }] },
          ],
        },
        {
          title: "Consume 10 → path 010",
          body: "Mark `10`, append `0`, descend into node `0`. Three windows covered.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "windows to cover",
              values: ["00", "01", "10", "11"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "00", value: "✓" },
                { key: "01", value: "✓" },
                { key: "10", value: "✓", state: "new" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "0" }, { value: "1" }, { value: "0" }], topLabel: "last" },
            { kind: "vars", items: [{ name: "covered", value: "3 / 4" }] },
          ],
        },
        {
          title: "Dead end at node 0",
          body:
            "At node `0` both outgoing windows are already used: `00` and `01` are both in `seen`. The for-loop runs out of digits, so this call returns `False` - this branch cannot finish the sequence.\n\nNo digit was appended by this call; it simply reports failure to its parent.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "windows to cover",
              values: ["00", "01", "10", "11"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "00", verdictText: "seen → skip" },
            { kind: "calc", left: "0", op: "+", right: "1", result: "01", verdictText: "seen → skip" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=0", state: "returning" },
                { name: "dfs", args: "node=1", state: "waiting" },
                { name: "dfs", args: "node=0", state: "waiting" },
                { name: "dfs", args: "node=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "moves left", value: "0 → return False", state: "muted" }] },
          ],
        },
        {
          title: "Undo: pop 0, remove 10",
          body:
            "The parent call sees the failure and undoes the last choice: `path.pop()` removes `0` and `seen.remove(10)` frees the window. Back at node `1` with `path = [0, 1]`.\n\nThis undo is exactly what a plain greedy walk is missing.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "windows to cover",
              values: ["00", "01", "10", "11"],
              states: { 0: "visited", 1: "visited", 2: "out" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "00", value: "✓" },
                { key: "01", value: "✓" },
                { key: "10", value: "removed", state: "muted" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "0" }, { value: "1" }], topLabel: "last" },
            { kind: "vars", items: [{ name: "seen size", value: "2" }, { name: "path", value: "01" }] },
          ],
        },
        {
          title: "Retry at node 1 · build 1 + 1",
          body:
            "The loop at node `1` continues with digit 1: `1 + 1 = 11`. It is not in `seen`, so consume it: `path = [0, 1, 1]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "windows to cover",
              values: ["00", "01", "10", "11"],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "11" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "00", value: "✓" },
                { key: "01", value: "✓" },
                { key: "11", value: "✓", state: "new" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "0" }, { value: "1" }, { value: "1" }], topLabel: "last" },
            { kind: "vars", items: [{ name: "covered", value: "3 / 4" }] },
          ],
        },
        {
          title: "Take 10 again → all covered",
          body:
            "Now at node `1` digit 0 rebuilds `10` - and it was removed from `seen`, so it is available again: `path = [0, 1, 1, 0]` and all 4 windows are covered. The base case `len(seen) == k ** n` returns `True`, and every waiting frame passes it up without undoing.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "windows to cover",
              values: ["00", "01", "10", "11"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "10", verdict: "match", verdictText: "all 4 windows covered" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "00", value: "✓" },
                { key: "01", value: "✓" },
                { key: "10", value: "✓", state: "new" },
                { key: "11", value: "✓" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "0" }, { value: "1" }, { value: "1" }, { value: "0" }], topLabel: "last" },
          ],
        },
        {
          title: "Return 0 + 0110 = 00110",
          body:
            "The initial prefix `0` plus the path digits gives `00110`. Every 2-digit window appears: `00, 01, 11, 10` - the safe must open.\n\nThis is a valid answer, but the search wasted work undoing `10`. The next approach never backtracks.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "returned sequence",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: '"00110"', sub: "valid - all 4 windows appear" },
          ],
        },
      ],
    },
    {
      id: "greedy-prefer-max",
      name: "Greedy prefer-max walk",
      tagline: "Always take the largest digit that creates a new window - never look back.",
      time: "O(k^n)",
      space: "O(k^n)",
      pseudocode: [
        "total, M = k ** n, k ** (n - 1)",
        "seen, result, window = set(), [str(0)] * (n - 1), 0",
        "while len(seen) < total:",
        "    for d in range(k - 1, -1, -1):        # prefer the largest digit",
        "        nxt = window * k + d",
        "        if nxt not in seen:",
        "            seen.add(nxt); result.append(str(d))",
        "            window = nxt % M",
        "            break",
        'return "".join(result)',
      ],
      code: `def crack_safe(n, k):
    total, M = k ** n, k ** (n - 1)
    seen = set()
    result = [str(0)] * (n - 1)
    window = 0
    while len(seen) < total:
        for d in range(k - 1, -1, -1):
            nxt = window * k + d
            if nxt not in seen:
                seen.add(nxt)
                result.append(str(d))
                window = nxt % M
                break
    return "".join(result)`,
      steps: [
        {
          title: "Rolling window, prefer the largest digit",
          body:
            "Instead of full `n`-digit strings, keep `window`: the integer value of the last `n-1` digits. Appending digit `d` creates `nxt = window * k + d` - one multiply and one add, no slicing.\n\nFor `n = 2, k = 2`: `total = 4` windows to cover, `M = 2`, and the walk starts at `window = 0` with result `0`. Digits are tried from `k-1` down to `0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "total", left: "2", op: "^", right: "2", result: "4" },
            { kind: "calc", label: "M = k^(n-1)", left: "2", op: "^", right: "1", result: "2" },
            { kind: "hash", label: "seen windows", entries: [], emptyHint: "none yet" },
            { kind: "vars", items: [{ name: "result", value: "0" }, { name: "window", value: "0" }] },
          ],
        },
        {
          title: "d = 1 · compute 0×2+1",
          body:
            "The preferred digit is the largest, `d = 1`. Compute the candidate window: `0 * 2 + 1 = 1`. Then look it up - `seen` is empty, so it is new.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "0", op: "× 2 +", right: "1", result: "1" },
            { kind: "hash", label: "seen windows", entries: [], emptyHint: "1 not found → take it" },
            { kind: "vars", items: [{ name: "d", value: "1" }] },
          ],
        },
        {
          title: "Take 1 → result 01",
          body:
            "Record the window, append the digit, and slide: `window = 1 % 2 = 1`. The window is now the last `n-1 = 1` digits, `1`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "result", chars: true, values: ["0", "1"], states: { 1: "active" } },
            { kind: "hash", label: "seen windows", entries: [{ key: "1", value: "✓", state: "new" }] },
            { kind: "calc", label: "slide window", left: "1", op: "%", right: "2", result: "1" },
          ],
        },
        {
          title: "d = 1 · 1×2+1 = 3 is new",
          body:
            "Next preferred digit is 1 again: `1 * 2 + 1 = 3`, still unseen. Record `3`, append `1` → result `011`, and slide: `3 % 2 = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "result", chars: true, values: ["0", "1", "1"], states: { 2: "active" } },
            { kind: "calc", left: "1", op: "× 2 +", right: "1", result: "3" },
            {
              kind: "hash",
              label: "seen windows",
              entries: [
                { key: "1", value: "✓" },
                { key: "3", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", label: "slide window", left: "3", op: "%", right: "2", result: "1" },
          ],
        },
        {
          title: "d = 1 → 1×2+1 = 3 already seen",
          body:
            "Compute `1 * 2 + 1 = 3`, then look it up: it is in `seen`. Skip this digit and try the next smaller one.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "× 2 +", right: "1", result: "3", verdictText: "already seen → skip" },
            {
              kind: "hash",
              label: "seen windows",
              entries: [
                { key: "1", value: "✓" },
                { key: "3", value: "✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "d", value: "1", state: "muted" }] },
          ],
        },
        {
          title: "d = 0 · 1×2+0 = 2 is new",
          body:
            "Try `d = 0`: `1 * 2 + 0 = 2`, unseen. Record it, append `0` → result `0110`, and slide: `2 % 2 = 0`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "result", chars: true, values: ["0", "1", "1", "0"], states: { 3: "active" } },
            { kind: "calc", left: "1", op: "× 2 +", right: "0", result: "2" },
            {
              kind: "hash",
              label: "seen windows",
              entries: [
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", label: "slide window", left: "2", op: "%", right: "2", result: "0" },
          ],
        },
        {
          title: "d = 1 → 0×2+1 = 1 already seen",
          body: "Compute `0 * 2 + 1 = 1` - it is in `seen`, skip it.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "0", op: "× 2 +", right: "1", result: "1", verdictText: "already seen → skip" },
            {
              kind: "hash",
              label: "seen windows",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "3", value: "✓" },
                { key: "2", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "d = 0 · 0×2+0 = 0 completes the set",
          body:
            "Last digit: `0 * 2 + 0 = 0`, unseen → record it and append `0`. Now `len(seen) = 4 = total`, so the while loop ends.\n\nThe de Bruijn graph is Eulerian, and the prefer-max order is guaranteed to finish without getting stuck - that is why no backtracking is needed.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "result", chars: true, values: ["0", "1", "1", "0", "0"], states: { 4: "active" } },
            { kind: "calc", left: "0", op: "× 2 +", right: "0", result: "0", verdict: "match", verdictText: "4th window → done" },
            {
              kind: "hash",
              label: "seen windows",
              entries: [
                { key: "0", value: "✓", state: "new" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "len(seen)", value: "4" }, { name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 01100",
          body:
            "Every window appears exactly once in `01100` - the same canonical answer LeetCode shows for `n = 2, k = 2`. Each digit was appended once, so the walk is `O(k^n)`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "returned sequence",
              chars: true,
              values: ["0", "1", "1", "0", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: '"01100"', sub: "O(k^n) time · O(k^n) space" },
          ],
        },
      ],
    },
    {
      id: "hierholzer",
      name: "Hierholzer (Eulerian circuit)",
      tagline: "Walk until stuck, record edges on the way back - dead ends splice the cycles together.",
      time: "O(n · k^n)",
      space: "O(k^n)",
      pseudocode: [
        "seen, path = set(), []",
        "def dfs(node):",
        "    for d in range(k):",
        "        edge = node + str(d)",
        "        if edge in seen: continue",
        "        seen.add(edge)",
        "        dfs(edge[1:])",
        "        path.append(str(d))      # post-order: after the recursion",
        'dfs("0" * (n - 1))',
        'return "".join(path) + "0" * (n - 1)',
      ],
      code: `def crack_safe(n, k):
    seen = set()
    path = []

    def dfs(node):
        for d in range(k):
            edge = node + str(d)
            if edge in seen:
                continue
            seen.add(edge)
            dfs(edge[1:])
            path.append(str(d))

    dfs("0" * (n - 1))
    return "".join(path) + "0" * (n - 1)`,
      steps: [
        {
          title: "The de Bruijn graph",
          body:
            "Vertices are the `n-1 = 1`-digit strings `0` and `1`. Each `n`-digit window is an **edge** from its first `n-1` digits to its last: `00` and `01` leave vertex `0`; `10` and `11` leave vertex `1`.\n\nEvery vertex has as many edges in as out (`k = 2` each), so the graph has an Eulerian circuit - a closed walk using every edge exactly once. Its edge digits spell the safe password.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "outgoing edges per vertex",
              entries: [
                { key: "0", value: "00, 01" },
                { key: "1", value: "10, 11" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "vertices", value: "2" },
                { name: "edges", value: "4" },
                { name: "in = out", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "dfs(0) · take edge 00",
          body:
            "From node `0` try digit 0: edge `0 + 0 = 00`, unseen → mark it and recurse into node `0`.\n\nUnlike the backtracking approach there is no undo: a consumed edge stays consumed.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "0", result: "00" },
            { kind: "hash", label: "seen edges", entries: [{ key: "00", value: "✓", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=0", state: "active" },
                { name: "dfs", args: "node=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At node 0 · 00 taken, take 01",
          body:
            "Inside the new call, digit 0 rebuilds `00` - consumed, skip. Digit 1 gives `0 + 1 = 01`: new → consume and descend into node `1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "0", result: "00", verdictText: "seen → skip" },
            { kind: "calc", left: "0", op: "+", right: "1", result: "01", verdictText: "new → take" },
            {
              kind: "hash",
              label: "seen edges",
              entries: [
                { key: "00", value: "✓" },
                { key: "01", value: "✓", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=1", state: "active" },
                { name: "dfs", args: "node=0", state: "waiting" },
                { name: "dfs", args: "node=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At node 1 · take 10",
          body: "From node `1`, digit 0: `1 + 0 = 10` - new → consume and descend into node `0`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "0", result: "10" },
            {
              kind: "hash",
              label: "seen edges",
              entries: [
                { key: "00", value: "✓" },
                { key: "01", value: "✓" },
                { key: "10", value: "✓", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=0", state: "active" },
                { name: "dfs", args: "node=1", state: "waiting" },
                { name: "dfs", args: "node=0", state: "waiting" },
                { name: "dfs", args: "node=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Stuck → append 0 for edge 10",
          body:
            "At node `0` both `00` and `01` are consumed, so the loop ends immediately and the call returns. Only now - after the recursion - does the parent append the digit of the edge it took: `path.append(0)` for edge `10`.\n\nThe dead end did not fail the search; it just closed a cycle.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "0", result: "00", verdictText: "seen" },
            { kind: "calc", left: "0", op: "+", right: "1", result: "01", verdictText: "seen" },
            { kind: "stack", label: "path (post-order)", items: [{ value: "0", state: "active" }], topLabel: "newest" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=0", state: "returning" },
                { name: "dfs", args: "node=1", state: "waiting" },
                { name: "dfs", args: "node=0", state: "waiting" },
                { name: "dfs", args: "node=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at node 1 · take 11, append 1",
          body:
            "The call that consumed `10` continues its loop: digit 1 gives `11`, new → consume and descend into node `1`. That call finds nothing and returns, so append `1`: `path = [0, 1]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "11" },
            { kind: "stack", label: "path (post-order)", items: [{ value: "0" }, { value: "1", state: "active" }], topLabel: "newest" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=1", state: "returning" },
                { name: "dfs", args: "node=1", state: "waiting" },
                { name: "dfs", args: "node=0", state: "waiting" },
                { name: "dfs", args: "node=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: append 1, then 0",
          body:
            "Two frames remain: the `01` call appends `1`, then the root `00` call appends `0`. The path becomes `[0, 1, 1, 0]` = `0110`.\n\nPost-order records digits as the recursion unwinds, which splices the cycles into one Eulerian circuit.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "path (post-order)",
              items: [{ value: "0" }, { value: "1" }, { value: "1" }, { value: "0", state: "active" }],
              topLabel: "newest",
            },
            {
              kind: "hash",
              label: "seen edges",
              entries: [
                { key: "00", value: "✓" },
                { key: "01", value: "✓" },
                { key: "10", value: "✓" },
                { key: "11", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "edges used", value: "4 / 4", state: "found" }] },
          ],
        },
        {
          title: "Return 0110 + 0 = 01100",
          body:
            "The sequence is the recorded digits followed by the `n-1` starting digits: `0110 + 0 = 01100`. Every edge was used exactly once, so every 2-digit password appears exactly once.\n\nNo lookahead, no undo, each edge visited once - this is the optimal construction.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "returned sequence",
              chars: true,
              values: ["0", "1", "1", "0", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: '"01100"', sub: "Eulerian circuit of the de Bruijn graph" },
          ],
        },
      ],
    },
  ],
};
