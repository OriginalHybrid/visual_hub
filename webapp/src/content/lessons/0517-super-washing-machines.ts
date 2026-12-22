import type { Lesson } from "../../lib/types";

export const superWashingMachines: Lesson = {
  question: 517,
  statement:
    "You have `n` super washing machines on a line, each holding some dresses. In one move you may choose any set of machines and pass one dress from each chosen machine to an adjacent machine, all at the same time. Given `machines`, return the minimum number of moves to make every machine hold the same number of dresses, or `-1` if that is impossible.",
  example: {
    input: "machines = [1,0,5]",
    output: "3",
    explanation:
      "Machine 2 sends one dress left per move for 3 moves, and machine 1 forwards one of them to machine 0. Everyone ends with 2.",
  },
  tags: ["Array", "Greedy", "Prefix Sum"],
  approaches: [
    {
      id: "bfs",
      name: "BFS over arrangements",
      tagline:
        "Search every reachable arrangement level by level - the first level where all machines match is the minimum.",
      time: "Exponential - visits every arrangement",
      space: "O(S) for the S visited arrangements",
      pseudocode: [
        "if total % n != 0: return -1",
        "target = total // n",
        "level, seen, moves = [start], {start}, 0",
        "while level:",
        "    if any state in level equals target everywhere: return moves",
        "    next_level = []",
        "    for state in level:",
        "        for plan of sends (-1, 0, +1) per machine:",
        "            skip plan if a sender is empty or off the line",
        "            child = state after the simultaneous sends",
        "            if child not in seen: add to seen and next_level",
        "    level, moves = next_level, moves + 1",
        "return -1",
      ],
      code: `from itertools import product

def find_min_moves(machines):
    n = len(machines)
    if sum(machines) % n:
        return -1
    target = sum(machines) // n
    start = tuple(machines)
    level, seen, moves = [start], {start}, 0
    while level:
        for state in level:
            if all(x == target for x in state):
                return moves
        next_level = []
        for state in level:
            for plan in product((-1, 0, 1), repeat=n):
                child = list(state)
                for i, d in enumerate(plan):
                    j = i + d
                    if d and (state[i] == 0 or not 0 <= j < n):
                        break
                    if d:
                        child[i] -= 1
                        child[j] += 1
                else:
                    child = tuple(child)
                    if child not in seen:
                        seen.add(child)
                        next_level.append(child)
        level, moves = next_level, moves + 1
    return -1`,
      steps: [
        {
          title: "Can the dresses split evenly?",
          body:
            "Every move only relocates dresses, so the total 1 + 0 + 5 = 6 never changes. An equal split needs the total to be divisible by the number of machines - 6 % 3 = 0, so it is possible.\n\nIf the remainder were not 0, no sequence of moves could ever equalize the machines and the answer would be -1.",
          pseudoLine: 1,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "Not every input is possible",
            text:
              "machines = [1,5,5,3,4] holds 18 dresses for 5 machines: 18 % 5 = 3, so there is no equal split and the correct answer is -1.",
          },
          visual: [
            {
              kind: "array",
              label: "machines",
              values: [1, 0, 5],
              caption: "n = 3 machines",
            },
            {
              kind: "calc",
              label: "total % n",
              left: "6",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "divisible → an answer exists",
            },
          ],
        },
        {
          title: "Target = 6 // 3 = 2",
          body:
            "The quotient is the number of dresses every machine must end with. From here on the search is only trying to reach [2,2,2].",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "machines",
              values: [1, 0, 5],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "6",
              op: "÷",
              right: "3",
              result: "2",
              verdict: "match",
              verdictText: "target = 2",
            },
            { kind: "vars", items: [{ name: "target", value: "2" }] },
          ],
        },
        {
          title: "Level 0: is [1,0,5] finished?",
          body:
            "BFS keeps `level` = every arrangement reachable in exactly `moves` moves, plus a `seen` set so no arrangement is visited twice. Level 0 contains only the input.\n\nCompare every cell with target 2: 1 ≠ 2, so this state is not finished - expand the level.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "machines",
              values: [1, 0, 5],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "moves", value: "0" },
                { name: "target", value: "2" },
                { name: "all == target?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Expand: every legal send at once",
          body:
            "A plan assigns each machine -1 (send left), 0 (keep) or +1 (send right). A plan is legal only if every sender actually holds a dress and stays on the line.\n\nFrom [1,0,5] three plans are legal: machine 0 → 1 gives [0,1,5], machine 2 → 1 gives [1,1,4], and both at once gives [0,2,4]. Machine 1 is empty, so it cannot send anywhere.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "machines",
              values: [1, 0, 5],
              states: { 0: "active", 2: "active" },
            },
            { kind: "array", label: "child: 0 → 1", values: [0, 1, 5], states: { 0: "out", 1: "found" } },
            { kind: "array", label: "child: 2 → 1", values: [1, 1, 4], states: { 1: "found", 2: "out" } },
            { kind: "array", label: "child: both", values: [0, 2, 4], states: { 0: "out", 1: "found", 2: "out" } },
          ],
        },
        {
          title: "Level 1: none of the three is [2,2,2]",
          body:
            "Check each child against the target: [0,1,5], [1,1,4] and [0,2,4] all differ from [2,2,2]. So the whole level is expanded into level 2.\n\nChecking level by level is what guarantees that the first level containing [2,2,2] is the minimum.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "array", label: "level 1", values: [1, 1, 4], states: { 0: "compare", 1: "compare", 2: "compare" } },
            { kind: "array", label: "level 1", values: [0, 2, 4], states: { 0: "compare", 1: "compare", 2: "compare" } },
            { kind: "array", label: "level 1", values: [0, 1, 5], states: { 0: "compare", 1: "compare", 2: "compare" } },
            { kind: "vars", items: [{ name: "moves", value: "1" }] },
          ],
        },
        {
          title: "One move, two machines: [1,1,4] → [2,1,3]",
          body:
            "From [1,1,4] take the plan machine 1 → 0 together with machine 2 → 1. Machine 1 gives a dress to machine 0 while receiving one from machine 2 - both happen in the same move.\n\nThe middle cell computes to 1 − 1 + 1 = 1, so the child is [2,1,3]. This simultaneity is exactly why a naive search that moves a single dress per step would overcount.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "array", label: "before", values: [1, 1, 4], states: { 1: "active", 2: "active" } },
            { kind: "calc", label: "middle machine", left: "1 − 1", op: "+", right: "1", result: "1" },
            { kind: "array", label: "after (one move)", values: [2, 1, 3], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Level 3 contains [2,2,2] → return 3",
          body:
            "At level 2 we have [2,1,3]; machine 2 sends one dress left and the state becomes [2,2,2]. BFS returns the current level count, 3.\n\nFor real inputs the arrangement graph explodes - the next approaches compute 3 directly instead of searching for it.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "machines",
              values: [2, 2, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "minimum moves" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search on moves",
      tagline:
        "Guess a number of moves k, check the forced flows against capacity, and binary search the smallest feasible k.",
      time: "O(n log(total))",
      space: "O(n)",
      pseudocode: [
        "if total % n != 0: return -1",
        "target = total // n",
        "balance, run, surplus = [], 0, 0",
        "for m in machines:",
        "    run += m - target",
        "    balance.append(run)",
        "    surplus = max(surplus, m - target)",
        "feasible(k) = surplus <= k and every |balance| <= k",
        "lo, hi = 0, total",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if feasible(mid): hi = mid",
        "    else: lo = mid + 1",
        "return lo",
      ],
      code: `def find_min_moves(machines):
    n = len(machines)
    total = sum(machines)
    if total % n:
        return -1
    target = total // n
    bal, run, surplus = [], 0, 0
    for m in machines:
        run += m - target
        bal.append(run)
        surplus = max(surplus, m - target)

    def feasible(k):
        return surplus <= k and all(abs(x) <= k for x in bal)

    lo, hi = 0, total
    while lo < hi:
        mid = (lo + hi) // 2
        if feasible(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "Target first: 6 // 3 = 2",
          body:
            "Same setup: 6 % 3 = 0, so every machine must end with 2 dresses. The running `balance` after machine i is the net number of dresses that must cross the boundary to its right - positive means rightward, negative leftward.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "array", label: "machines", values: [1, 0, 5] },
            { kind: "calc", left: "6", op: "÷", right: "3", result: "2", verdict: "match", verdictText: "target = 2" },
            { kind: "vars", items: [{ name: "target", value: "2" }] },
          ],
        },
        {
          title: "Walk left to right: balance = −1, −3, 0",
          body:
            "Start `run = 0` and add `m − target` at every machine:\n\n• machine 0: 1 − 2 = −1\n• machine 1: −1 + (0 − 2) = −3\n• machine 2: −3 + (5 − 2) = 0\n\nThe last balance is always 0 - all dresses are accounted for.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "machines", values: [1, 0, 5], states: { 0: "visited", 1: "visited", 2: "active" } },
            { kind: "calc", label: "machine 0", left: "1", op: "−", right: "2", result: "−1" },
            { kind: "calc", label: "machine 1", left: "−1", op: "+", right: "(0 − 2)", result: "−3" },
            { kind: "calc", label: "machine 2", left: "−3", op: "+", right: "(5 − 2)", result: "0" },
            { kind: "array", label: "balance after each machine", values: [-1, -3, 0], states: { 1: "active" } },
          ],
        },
        {
          title: "Biggest surplus: max(−1, −2, 3) = 3",
          body:
            "A machine with m > target must send m − target dresses away, at most one per move. The surpluses are −1, −2 and 3, so machine 2 alone forces at least 3 moves.\n\n`surplus` stores only that maximum - it is the second lower bound on the answer.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "machines", values: [1, 0, 5], states: { 2: "active" } },
            { kind: "vars", items: [
              { name: "m − target", value: "−1, −2, 3" },
              { name: "surplus", value: "3", state: "found" },
            ] },
          ],
        },
        {
          title: "k = 3: both bounds fit → feasible",
          body:
            "`feasible(k)` asks whether k moves can be enough: every boundary needs |balance| ≤ k crossings and every surplus needs ≤ k sends. With lo = 0 and hi = 6 the first guess is mid = 3.\n\nCompute the bounds first: max |balance| = 3 and surplus = 3. Both are ≤ 3, so 3 moves are feasible and hi moves down to 3.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "array", label: "balance", values: [-1, -3, 0], states: { 0: "compare", 1: "compare", 2: "compare" } },
            { kind: "vars", items: [
              { name: "mid", value: "3" },
              { name: "max |balance|", value: "3" },
              { name: "surplus", value: "3" },
              { name: "3 ≤ 3?", value: "yes → feasible", state: "found" },
              { name: "hi", value: "3", state: "new" },
            ] },
          ],
        },
        {
          title: "k = 1: |−3| = 3 > 1 → infeasible",
          body:
            "Now lo = 0 and hi = 3, so mid = 1. Boundary 1 alone needs 3 crossings, and 3 > 1 - one move cannot finish the job.\n\nThe search discards k ≤ 1 and sets lo = 2.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            { kind: "array", label: "balance", values: [-1, -3, 0], states: { 1: "compare" } },
            { kind: "vars", items: [
              { name: "mid", value: "1" },
              { name: "|balance|", value: "3" },
              { name: "3 ≤ 1?", value: "no → infeasible", state: "muted" },
              { name: "lo", value: "2", state: "new" },
            ] },
          ],
        },
        {
          title: "k = 2: still 3 > 2 → lo = 3",
          body:
            "lo = 2 and hi = 3 give mid = 2. The bound 3 still exceeds 2, so k = 2 is impossible too and lo becomes 3.\n\nNow lo = hi = 3 - the search is done.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            { kind: "vars", items: [
              { name: "mid", value: "2" },
              { name: "3 ≤ 2?", value: "no → infeasible", state: "muted" },
              { name: "lo = hi", value: "3", state: "found" },
            ] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The smallest feasible k is 3. Binary search needed only 3 checks - but notice the final k was simply the maximum of the two lower bounds, which is exactly what the next approach computes in one pass.",
          pseudoLine: 14,
          codeLine: 23,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n log(total)) time · 3 feasibility checks" },
          ],
        },
      ],
    },
    {
      id: "prefix-balance",
      name: "Prefix balance flow",
      tagline:
        "One left-to-right pass: the running surplus is the flow across each boundary, and the answer is the largest flow or surplus.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(machines)",
        "if total % n != 0: return -1",
        "target = total // n",
        "moves, balance = 0, 0",
        "for m in machines:",
        "    balance += m - target",
        "    moves = max(moves, abs(balance), m - target)",
        "return moves",
      ],
      code: `def find_min_moves(machines):
    n = len(machines)
    total = sum(machines)
    if total % n:
        return -1
    target = total // n
    moves, balance = 0, 0
    for m in machines:
        balance += m - target
        moves = max(moves, balance, -balance, m - target)
    return moves`,
      steps: [
        {
          title: "Every machine needs 2",
          body:
            "6 dresses over 3 machines: 6 % 3 = 0, so target = 2. (machines = [1,5,5,3,4] would stop here: 18 % 5 = 3, no equal split, answer −1.)\n\nThe running `balance` is the net number of dresses that must cross each boundary.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "machines", values: [1, 0, 5] },
            { kind: "calc", left: "6", op: "÷", right: "3", result: "2", verdict: "match", verdictText: "target = 2" },
            { kind: "vars", items: [{ name: "target", value: "2" }] },
          ],
        },
        {
          title: "Machine 0: balance = 1 − 2 = −1",
          body:
            "Add m − target to the running balance: 0 + (1 − 2) = −1.\n\nNegative means machine 0 is one dress short, so one dress must cross boundary 0 from right to left.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "machines", values: [1, 0, 5], states: { 0: "active" } },
            { kind: "calc", left: "1", op: "−", right: "2", result: "−1" },
            { kind: "vars", items: [{ name: "balance", value: "−1", state: "new" }] },
          ],
        },
        {
          title: "One crossing → moves = 1",
          body:
            "At most one dress crosses a boundary per move, so |−1| = 1 forces at least 1 move. The surplus m − target = −1 adds nothing.\n\nmoves = max(0, |−1|, −1) = 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [
              { name: "|balance|", value: "1" },
              { name: "m − target", value: "−1" },
              { name: "moves", value: "1", state: "found" },
            ] },
          ],
        },
        {
          title: "Machine 1: balance = −1 + (0 − 2) = −3",
          body:
            "First compute the local change: 0 − 2 = −2. Then add it to the running balance: −1 + (−2) = −3.\n\nBoundary 1 now needs 3 dresses to cross leftward - the deficit has grown.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "machines", values: [1, 0, 5], states: { 0: "visited", 1: "active" } },
            { kind: "calc", label: "m − target", left: "0", op: "−", right: "2", result: "−2" },
            { kind: "calc", label: "balance", left: "−1", op: "+", right: "(−2)", result: "−3" },
            { kind: "vars", items: [{ name: "balance", value: "−3", state: "new" }] },
          ],
        },
        {
          title: "Three crossings → moves = 3",
          body:
            "moves = max(1, |−3|, −2) = 3. The boundary between machines 1 and 2 must carry 3 dresses, one per move.\n\nThis is already the final answer - but the scan continues to make sure nothing bigger appears.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [
              { name: "|balance|", value: "3" },
              { name: "m − target", value: "−2" },
              { name: "moves", value: "3", state: "found" },
            ] },
          ],
        },
        {
          title: "Machine 2: balance = −3 + (5 − 2) = 0",
          body:
            "Local change: 5 − 2 = 3. Then −3 + 3 = 0 - the last balance always returns to 0 because the total surplus equals the total deficit.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "machines", values: [1, 0, 5], states: { 0: "visited", 1: "visited", 2: "active" } },
            { kind: "calc", label: "m − target", left: "5", op: "−", right: "2", result: "3" },
            { kind: "calc", label: "balance", left: "−3", op: "+", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "balance", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Surplus bound: max(3, |0|, 3) = 3",
          body:
            "Machine 2 holds 3 extra dresses and can only send one per move, so it also needs 3 moves. moves = max(3, 0, 3) stays 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "machines", values: [1, 0, 5], states: { 2: "active" } },
            { kind: "vars", items: [
              { name: "m − target", value: "3" },
              { name: "|balance|", value: "0" },
              { name: "moves", value: "3", state: "found" },
            ] },
          ],
        },
        {
          title: "Return 3",
          body:
            "One left-to-right pass, O(n) time and O(1) extra space: the answer is the largest boundary flow or machine surplus ever seen.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
