import type { Lesson } from "../../lib/types";

export const maximumNumberOfAchievableTransferRequests: Lesson = {
  question: 1601,
  statement:
    "There are `n` buildings numbered `0` to `n - 1`, and `requests[i] = [from_i, to_i]` asks to move one employee from building `from_i` to building `to_i`. A request is achievable only if every building ends up with exactly the number of employees it started with. Return the maximum number of achievable requests.",
  example: {
    input: "n = 5, requests = [[0,1],[1,0],[0,1],[1,2],[2,0],[3,4]]",
    output: "5",
    explanation:
      "Granting requests 0-4 keeps every building balanced; request [3,4] cannot be added.",
  },
  tags: ["Array", "Backtracking", "Bit Manipulation", "Enumeration"],
  approaches: [
    {
      id: "all-subsets",
      name: "Enumerate every subset",
      tagline: "A request is in or out - try all 2^r in/out patterns and keep the largest balanced one.",
      time: "O(2^r · (r + n))",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for mask in 0 .. 2^r - 1:",
        "    change = [0] * n; count = 0",
        "    for i, (u, v) in enumerate(requests):",
        "        if mask has bit i:",
        "            change[u] -= 1; change[v] += 1",
        "            count += 1",
        "    if count > best and all change == 0:",
        "        best = count",
        "return best",
      ],
      code: `def maximum_requests(n, requests):
    best = 0
    for mask in range(1 << len(requests)):
        change = [0] * n
        count = 0
        for i, (u, v) in enumerate(requests):
            if mask & (1 << i):
                change[u] -= 1
                change[v] += 1
                count += 1
        if count > best and all(c == 0 for c in change):
            best = count
    return best`,
      steps: [
        {
          title: "Every subset is a bitmask",
          body:
            "With `r = 6` requests, a subset is just a 6-bit mask: bit `i` set means request `i` is granted. That gives `2^6 = 64` masks to check.\n\nFor each mask we rebuild `change`, the net employees per building: `-1` when a request leaves a building, `+1` when one arrives. A mask is achievable exactly when every entry ends at 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              caption: "requests[i] = [from, to]",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "r", value: "6" },
                { name: "masks", value: "2^6 = 64" },
              ],
            },
          ],
        },
        {
          title: "Mask 000001: request 0 alone",
          body:
            "Start with the smallest non-empty mask. Bit 0 is set, so only `[0, 1]` is granted: reset `change` to five zeros, then apply it - one employee leaves building 0 and one arrives at building 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "change",
              items: [
                { name: "change[0]", value: "-1", state: "active" },
                { name: "change[1]", value: "+1", state: "active" },
                { name: "change[2]", value: "0", state: "muted" },
                { name: "change[3]", value: "0", state: "muted" },
                { name: "change[4]", value: "0", state: "muted" },
              ],
            },
            { kind: "calc", label: "building 0", left: "0", op: "−", right: "1", result: "-1" },
            { kind: "calc", label: "building 1", left: "0", op: "+", right: "1", result: "+1" },
          ],
        },
        {
          title: "Not all zero → mask rejected",
          body:
            "`change = [-1, +1, 0, 0, 0]` has two non-zero entries: the employee who left building 0 never came back. `all(c == 0 ...)` is false, so `best` stays 0.\n\nA mask only counts when every departure is matched by an arrival.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "change",
              items: [
                { name: "change[0]", value: "-1", state: "active" },
                { name: "change[1]", value: "+1", state: "active" },
                { name: "change[2]", value: "0", state: "muted" },
                { name: "change[3]", value: "0", state: "muted" },
                { name: "change[4]", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Mask 011111: apply request 0",
          body:
            "Now take the five-request mask `011111`. Bits 0-4 are set, so requests 0-4 are granted and only `[3, 4]` is skipped.\n\nApplying `[0, 1]` again gives building 0 `-1` and building 1 `+1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "change",
              items: [
                { name: "change[0]", value: "-1", state: "active" },
                { name: "change[1]", value: "+1", state: "active" },
                { name: "change[2]", value: "0", state: "muted" },
                { name: "change[3]", value: "0", state: "muted" },
                { name: "change[4]", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Request 1 cancels request 0",
          body:
            "Request `[1, 0]` sends one employee the other way: `change[1]` drops from `+1` to 0 and `change[0]` rises from `-1` to 0.\n\nBoth updates are plain arithmetic - nothing is decided yet.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active", 4: "active", 5: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "change[0]", left: "-1", op: "+", right: "1", result: "0" },
            { kind: "calc", label: "change[1]", left: "+1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Requests 2-4 close a cycle",
          body:
            "`[0, 1]` pushes building 0 to `-1` and building 1 to `+1`; `[1, 2]` moves that `+1` from 1 to 2; `[2, 0]` finally sends it home to 0.\n\nEvery building is back at 0 - and `count` reached 5.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active", 5: "muted" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 2, to: 0, label: "2 → 0 closes it", tone: "mint" }],
            },
            {
              kind: "vars",
              label: "change",
              items: [
                { name: "change[0]", value: "0", state: "found" },
                { name: "change[1]", value: "0", state: "found" },
                { name: "change[2]", value: "0", state: "found" },
                { name: "change[3]", value: "0", state: "found" },
                { name: "change[4]", value: "0", state: "found" },
              ],
            },
            { kind: "calc", label: "change[2]", left: "+1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "All zero → best = 5",
          body:
            "The check on the previous line passes, so `best = count = 5`.\n\nCan anything beat it? Only a mask with all six requests would - and that is the next mask to inspect.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "5" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Mask 111111 adds [3,4] → fails",
          body:
            "The only mask with six requests takes everything. Requests 0-4 still balance, and `[3, 4]` moves one employee from 3 to 4: `change[3] = -1`, `change[4] = +1`.\n\nNot all zero, so this mask is rejected and `best` stays 5.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              label: "change",
              items: [
                { name: "change[0]", value: "0", state: "muted" },
                { name: "change[1]", value: "0", state: "muted" },
                { name: "change[2]", value: "0", state: "muted" },
                { name: "change[3]", value: "-1", state: "active" },
                { name: "change[4]", value: "+1", state: "active" },
              ],
            },
            { kind: "calc", label: "building 3", left: "0", op: "−", right: "1", result: "-1" },
            { kind: "calc", label: "building 4", left: "0", op: "+", right: "1", result: "+1" },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "All 64 masks have been checked and no six-request mask balances, so the maximum stays 5. Brute force is correct - it just pays for a full recount of every subset.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "64 masks, at most 6 requests each",
            },
          ],
        },
      ],
    },
    {
      id: "largest-k-first",
      name: "Largest k first, early return",
      tagline: "Ask “can k requests be balanced?” from k = r downwards and stop at the first yes.",
      time: "O(2^r · (r + n)) worst case",
      space: "O(n + r)",
      pseudocode: [
        "for k from r down to 1:",
        "    for combo in combinations(range(r), k):",
        "        change = [0] * n",
        "        for i in combo:",
        "            change[requests[i][0]] -= 1",
        "            change[requests[i][1]] += 1",
        "        if all change == 0:",
        "            return k",
        "return 0",
      ],
      code: `from itertools import combinations

def maximum_requests(n, requests):
    for k in range(len(requests), 0, -1):
        for combo in combinations(range(len(requests)), k):
            change = [0] * n
            for i in combo:
                change[requests[i][0]] -= 1
                change[requests[i][1]] += 1
            if all(c == 0 for c in change):
                return k
    return 0`,
      steps: [
        {
          title: "Ask for the largest k first",
          body:
            "Flip the question: instead of scoring every subset, ask “is there a balanced subset of size `k`?” - and start at `k = 6`, the largest possible. If one exists, it is immediately the answer.\n\n`combinations(range(6), 6)` yields exactly one candidate: all six requests.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "6" },
                { name: "candidates", value: "C(6,6) = 1" },
              ],
            },
          ],
        },
        {
          title: "Test all six requests",
          body:
            "Apply each request in the combination: `change[from] -= 1`, `change[to] += 1`. Requests 0-4 already cancel out; request 5 `[3, 4]` leaves building 3 at `-1` and building 4 at `+1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              label: "change",
              items: [
                { name: "change[0]", value: "0", state: "muted" },
                { name: "change[1]", value: "0", state: "muted" },
                { name: "change[2]", value: "0", state: "muted" },
                { name: "change[3]", value: "-1", state: "active" },
                { name: "change[4]", value: "+1", state: "active" },
              ],
            },
            { kind: "calc", label: "building 3", left: "0", op: "−", right: "1", result: "-1" },
          ],
        },
        {
          title: "Not balanced → k = 6 fails",
          body:
            "`change` is not all zero, so this combination is discarded. There is no other six-request subset, so k = 6 is impossible and the loop drops to k = 5.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "6", state: "muted" },
                { name: "balanced", value: "none", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "balanced subsets of size 6",
              entries: [],
              emptyHint: "no combination works",
            },
          ],
        },
        {
          title: "k = 5: six combinations",
          body:
            "Now `C(6,5) = 6` combinations are possible, each leaving exactly one request out.\n\nThe first one is `(0, 1, 2, 3, 4)` - precisely the five requests that cancelled in the brute-force run.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "muted" },
              window: { from: 0, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "candidates", value: "C(6,5) = 6" },
              ],
            },
          ],
        },
        {
          title: "Compute the balance for (0-4)",
          body:
            "Apply requests 0-4: `[0, 1]` and `[1, 0]` cancel; `[1, 2]` then `[2, 0]` close a cycle back at 0.\n\nNet result: every building has 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active", 5: "muted" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "vars",
              label: "change",
              items: [
                { name: "change[0]", value: "0", state: "found" },
                { name: "change[1]", value: "0", state: "found" },
                { name: "change[2]", value: "0", state: "found" },
                { name: "change[3]", value: "0", state: "found" },
                { name: "change[4]", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Check: all zero",
          body:
            "`all(c == 0 for c in change)` is true - this combination is a valid set of transfers. The remaining five combinations of size 5 are never even built.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "balanced subsets of size 5",
              entries: [{ key: "(0, 1, 2, 3, 4)", value: "balanced", state: "found" }],
            },
          ],
        },
        {
          title: "Return k = 5",
          body:
            "`return k` stops everything: no smaller k is tried. The worst case is still exponential, but whenever the optimum is close to `r` this finishes almost immediately.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "first k that balances, counted down from 6",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-prune",
      name: "DFS with pruning",
      tagline: "Take or skip each request, undo on the way back, and cut any branch that cannot beat the best so far.",
      time: "O(2^r · n) worst case, far less with pruning",
      space: "O(n + r)",
      pseudocode: [
        "best = 0; change = [0] * n",
        "def dfs(i, count):",
        "    if i == r:",
        "        if all change == 0: best = max(best, count)",
        "        return",
        "    if count + (r - i) <= best:",
        "        return                    # cannot beat best",
        "    change[u] -= 1; change[v] += 1    # take",
        "    dfs(i + 1, count + 1)",
        "    change[u] += 1; change[v] -= 1    # undo",
        "    dfs(i + 1, count)                 # skip",
        "dfs(0, 0)",
        "return best",
      ],
      code: `def maximum_requests(n, requests):
    r = len(requests)
    change, best = [0] * n, 0

    def dfs(i, count):
        nonlocal best
        if i == r:
            if all(c == 0 for c in change):
                best = max(best, count)
            return
        if count + r - i <= best:
            return
        u, v = requests[i]
        change[u] -= 1
        change[v] += 1
        dfs(i + 1, count + 1)
        change[u] += 1
        change[v] -= 1
        dfs(i + 1, count)

    dfs(0, 0)
    return best`,
      steps: [
        {
          title: "Start: dfs(0, 0)",
          body:
            "The search tree decides requests one at a time: at depth `i`, either **take** request `i` or **skip** it. `change` is mutated in place and undone when a branch returns.\n\n`best` remembers the largest balanced count seen so far - it is `nonlocal` because the inner function writes it.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i = 0, count = 0", state: "active" }],
            },
            {
              kind: "vars",
              label: "change",
              items: [
                { name: "change[0]", value: "0" },
                { name: "change[1]", value: "0" },
                { name: "change[2]", value: "0" },
                { name: "change[3]", value: "0" },
                { name: "change[4]", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Take request 0: 0 → 1",
          body:
            "First branch: take `[0, 1]`. Building 0 loses one employee (`0 - 1 = -1`) and building 1 gains one (`0 + 1 = +1`), then we recurse with `count + 1`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i = 1, count = 1", state: "active" },
                { name: "dfs", args: "i = 0, count = 0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              label: "change",
              items: [
                { name: "change[0]", value: "-1", state: "active" },
                { name: "change[1]", value: "+1", state: "active" },
                { name: "change[2]", value: "0" },
                { name: "change[3]", value: "0" },
                { name: "change[4]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Take request 1: it cancels",
          body:
            "`[1, 0]` sends the employee back: `change[1]` goes `+1 → 0` and `change[0]` goes `-1 → 0`. Recurse again - `count` is now 2.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "visited", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i = 2, count = 2", state: "active" },
                { name: "dfs", args: "i = 1, count = 1", state: "waiting" },
                { name: "dfs", args: "i = 0, count = 0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "change[1]", left: "+1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Take request 2: 0 → 1 again",
          body:
            "`[0, 1]` once more: `change[0] = -1`, `change[1] = +1`. The path has taken three requests and the call stack is now four frames deep.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i = 3, count = 3", state: "active" },
                { name: "dfs", args: "i = 2, count = 2", state: "waiting" },
                { name: "dfs", args: "i = 1, count = 1", state: "waiting" },
                { name: "dfs", args: "i = 0, count = 0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              label: "change",
              items: [
                { name: "change[0]", value: "-1", state: "active" },
                { name: "change[1]", value: "+1", state: "active" },
                { name: "change[2]", value: "0" },
                { name: "change[3]", value: "0" },
                { name: "change[4]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Take request 3: 1 → 2",
          body:
            "`[1, 2]` empties building 1 (`+1 - 1 = 0`) and fills building 2 (`0 + 1 = +1`). The imbalance simply walks along the chain.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i = 4, count = 4", state: "active" },
                { name: "dfs", args: "i = 3, count = 3", state: "waiting" },
                { name: "dfs", args: "i = 2, count = 2", state: "waiting" },
                { name: "dfs", args: "i = 1, count = 1", state: "waiting" },
                { name: "dfs", args: "i = 0, count = 0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "change[2]", left: "0", op: "+", right: "1", result: "+1" },
          ],
        },
        {
          title: "Take request 4: 2 → 0 closes it",
          body:
            "`[2, 0]` empties building 2 and returns the employee to building 0: every entry of `change` is 0 again with `count = 5`, so we recurse into `dfs(5, 5)`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active", 5: "muted" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i = 5, count = 5", state: "active" },
                { name: "dfs", args: "i = 4, count = 4", state: "waiting" },
                { name: "dfs", args: "i = 3, count = 3", state: "waiting" },
                { name: "dfs", args: "i = 2, count = 2", state: "waiting" },
                { name: "dfs", args: "i = 1, count = 1", state: "waiting" },
                { name: "dfs", args: "i = 0, count = 0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "change[0]", left: "-1", op: "+", right: "1", result: "0" },
          ],
        },
        {
          title: "Can we beat best? Bound says yes",
          body:
            "At `dfs(5, 5)` one request remains, so even taking everything gives at most `5 + 1 = 6`. `best` is still 0, so `6 > 0` and the branch continues.\n\nThis bound is the whole reason the search is fast later.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "optimistic maximum",
              left: "count 5",
              op: "+",
              right: "left 1",
              result: "6",
              verdict: "match",
              verdictText: "6 > best 0 → keep searching",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i = 5, count = 5", state: "active" },
                { name: "dfs", args: "i = 4, count = 4", state: "waiting" },
                { name: "dfs", args: "i = 3, count = 3", state: "waiting" },
                { name: "dfs", args: "i = 2, count = 2", state: "waiting" },
                { name: "dfs", args: "i = 1, count = 1", state: "waiting" },
                { name: "dfs", args: "i = 0, count = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take [3,4] → leaf is unbalanced",
          body:
            "Taking the last request moves one employee from 3 to 4: `change[3] = -1`, `change[4] = +1`. That reaches `dfs(6, 6)`, a leaf.\n\nAt the leaf the check `all(c == 0)` fails, so `best` is not updated.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "requests",
              values: ["0→1", "1→0", "0→1", "1→2", "2→0", "3→4"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              label: "change",
              items: [
                { name: "change[0]", value: "0", state: "muted" },
                { name: "change[1]", value: "0", state: "muted" },
                { name: "change[2]", value: "0", state: "muted" },
                { name: "change[3]", value: "-1", state: "active" },
                { name: "change[4]", value: "+1", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack (leaf)",
              frames: [
                { name: "dfs", args: "i = 6, count = 6 · unbalanced", state: "returning" },
                { name: "dfs", args: "i = 5, count = 5", state: "waiting" },
                { name: "dfs", args: "i = 4, count = 4", state: "waiting" },
                { name: "dfs", args: "i = 3, count = 3", state: "waiting" },
                { name: "dfs", args: "i = 2, count = 2", state: "waiting" },
                { name: "dfs", args: "i = 1, count = 1", state: "waiting" },
                { name: "dfs", args: "i = 0, count = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Skip [3,4] → leaf is balanced",
          body:
            "Undo the take (`change[3] += 1`, `change[4] -= 1`), then branch the other way: skip request 5 and call `dfs(6, 5)`.\n\nThe leaf sees `all(change == 0)`, so `best = max(0, 5) = 5`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack (leaf)",
              frames: [
                { name: "dfs", args: "i = 6, count = 5 · balanced", state: "returning" },
                { name: "dfs", args: "i = 5, count = 5", state: "waiting" },
                { name: "dfs", args: "i = 4, count = 4", state: "waiting" },
                { name: "dfs", args: "i = 3, count = 3", state: "waiting" },
                { name: "dfs", args: "i = 2, count = 2", state: "waiting" },
                { name: "dfs", args: "i = 1, count = 1", state: "waiting" },
                { name: "dfs", args: "i = 0, count = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Back up: bound prunes the branch",
          body:
            "Back in `dfs(4, 4)`, the skip branch calls `dfs(5, 4)`. Now the optimistic maximum is `4 + 1 = 5`, which is **not greater** than `best = 5` - there is no way to improve from here.\n\nSo the call returns immediately: no request is even looked at. Every other pending branch gets the same treatment.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "optimistic maximum",
              left: "count 4",
              op: "+",
              right: "left 1",
              result: "5",
              verdict: "too-small",
              verdictText: "5 ≤ best 5 → prune",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i = 5, count = 4 · pruned", state: "returning" },
                { name: "dfs", args: "i = 4, count = 4", state: "waiting" },
                { name: "dfs", args: "i = 3, count = 3", state: "waiting" },
                { name: "dfs", args: "i = 2, count = 2", state: "waiting" },
                { name: "dfs", args: "i = 1, count = 1", state: "waiting" },
                { name: "dfs", args: "i = 0, count = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "No branch can beat 5, so the search collapses quickly and `best = 5` is returned. The pruning bound keeps the exponential tree from being fully explored.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "DFS + pruning · O(n + r) space",
            },
          ],
        },
      ],
    },
  ],
};
