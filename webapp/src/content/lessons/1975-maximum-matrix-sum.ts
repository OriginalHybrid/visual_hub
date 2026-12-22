import type { Lesson } from "../../lib/types";

export const maximumMatrixSum: Lesson = {
  question: 1975,
  statement:
    "You are given an `n x n` matrix. In one operation you may pick two adjacent cells and multiply both by -1, as many times as you like. Return the maximum possible sum of the matrix elements.",
  example: {
    input: "matrix = [[1,-1],[-1,1]]",
    output: "4",
    explanation: "Flip the two -1 cells (in two operations) so every cell becomes 1: 1 + 1 + 1 + 1 = 4.",
  },
  tags: ["Array", "Math", "Matrix", "Greedy"],
  approaches: [
    {
      id: "brute-force-search",
      name: "Search every reachable state",
      tagline: "An operation only changes signs, so explore every sign pattern you can reach and keep the best sum.",
      time: "O(2^(n²)) states",
      space: "O(2^(n²))",
      pseudocode: [
        "state = which cells are negative",
        "pairs = every pair of adjacent cells",
        "seen, stack, best = {state}, [state], sum(matrix)",
        "while stack:",
        "    state = stack.pop()",
        "    best = max(best, signed sum of state)",
        "    for i, j in pairs:",
        "        nxt = state with signs i and j flipped",
        "        if nxt is new: push it",
        "return best",
      ],
      code: `def max_matrix_sum(matrix):
    n = len(matrix)
    vals = [x for row in matrix for x in row]
    start = tuple(x < 0 for x in vals)
    pairs = [(r * n + c, r * n + c + 1) for r in range(n) for c in range(n - 1)]
    pairs += [(r * n + c, (r + 1) * n + c) for r in range(n - 1) for c in range(n)]
    seen, stack, best = {start}, [start], sum(vals)
    while stack:
        state = stack.pop()
        best = max(best, sum(-v if neg else v for v, neg in zip(vals, state)))
        for i, j in pairs:
            nxt = list(state)
            nxt[i], nxt[j] = not nxt[i], not nxt[j]
            if tuple(nxt) not in seen:
                seen.add(tuple(nxt))
                stack.append(tuple(nxt))
    return best`,
      steps: [
        {
          title: "Flatten the matrix and record signs",
          body:
            "Reading row by row gives `vals = [1, -1, -1, 1]`. A state is simply which of those cells are negative - here `(+, −, −, +)`.\n\nEvery operation toggles exactly two signs, so the whole search space is a set of sign patterns, not new numbers.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, -1],
                [-1, 1],
              ],
              states: { "0,1": "active", "1,0": "active" },
              caption: "two negative cells",
            },
            {
              kind: "vars",
              items: [
                { name: "vals", value: "[1, -1, -1, 1]" },
                { name: "start", value: "(+, −, −, +)" },
              ],
            },
          ],
        },
        {
          title: "Seed the search: best = 0",
          body:
            "The stack starts with the initial state, and `best` starts at the current sum: `1 - 1 - 1 + 1 = 0`. Every state we score later must beat this.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, -1],
                [-1, 1],
              ],
              states: { "0,1": "active", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "stack", value: "[(+, −, −, +)]" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pop a state and score it",
          body:
            "Take the top of the stack, apply its signs to `vals`, and keep the larger of `best` and the score. The start state scores 0, so `best` stays 0.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "scored state",
              rows: [
                [1, -1],
                [-1, 1],
              ],
              states: { "0,1": "active", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "score", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Flip an adjacent pair",
          body:
            "For every adjacent pair `(i, j)` build `nxt` by toggling both signs. Flipping the top row turns `[[1,-1],[-1,1]]` into `[[-1,1],[-1,1]]` - still a sum of 0.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "after flipping (0,0) and (0,1)",
              rows: [
                [-1, 1],
                [-1, 1],
              ],
              states: { "0,0": "compare", "0,1": "compare" },
            },
            {
              kind: "calc",
              label: "sum of the new state",
              left: "−1",
              op: "+",
              right: "1 − 1 + 1",
              result: "0",
            },
          ],
        },
        {
          title: "Push unseen states until none are left",
          body:
            "`nxt` was never seen, so it is added to `seen` and pushed. From it, flipping the left column reaches `[[1,1],[1,1]]` - all positive, sum 4, a new best.\n\nFor a 2×2 matrix there are only 8 reachable sign patterns (half of 16, because the parity of negatives never changes).",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "best state",
              rows: [
                [1, 1],
                [1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "8 sign patterns" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Stack empty → return 4",
          body:
            "Every reachable state has been scored and none beats 4, so the exhaustive search returns `4`.\n\nIt is correct by construction, but the state space doubles with every extra cell - the next approaches exploit structure instead of searching.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1],
                [1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "maximum sum over all reachable states" },
          ],
        },
      ],
    },
    {
      id: "greedy-flips",
      name: "Greedy flips with a min-heap",
      tagline: "Flipping the two smallest values is profitable while their sum is negative - so keep doing it.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "heap = all matrix values",
        "while len(heap) > 1 and heap[0] + heap[1] < 0:",
        "    a, b = the two smallest values",
        "    push -a and -b back",
        "return sum(heap)",
      ],
      code: `import heapq
def max_matrix_sum(matrix):
    heap = [x for row in matrix for x in row]
    heapq.heapify(heap)
    while len(heap) > 1 and heap[0] + heap[1] < 0:
        a, b = heapq.heappop(heap), heapq.heappop(heap)
        heapq.heappush(heap, -a)
        heapq.heappush(heap, -b)
    return sum(heap)`,
      steps: [
        {
          title: "Put every value in a min-heap",
          body:
            "The heap gives the two smallest values in O(log n) at any moment: here `[-1, -1, 1, 1]`.\n\nWhy care about the smallest? Flipping two values `a, b` changes the total by `-2·(a + b)`, which is largest when `a + b` is as small as possible.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, -1],
                [-1, 1],
              ],
              states: { "0,1": "active", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [{ name: "heap", value: "[-1, -1, 1, 1]" }],
            },
          ],
        },
        {
          title: "Two smallest: -1 + -1 = -2",
          body:
            "Compute their sum first: `-1 + -1 = -2`, which is negative - the loop condition holds.\n\nWhat would flipping them gain? The total changes by `-2 · (a + b) = -2 · -2 = +4`, so it is worth doing.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "heap[0]", value: "-1" },
                { name: "heap[1]", value: "-1" },
              ],
            },
            {
              kind: "calc",
              left: "−1",
              op: "+",
              right: "−1",
              result: "−2",
              verdict: "too-small",
              verdictText: "negative → flipping helps",
            },
            {
              kind: "calc",
              label: "change in sum = −2·(a + b)",
              left: "−2",
              op: "×",
              right: "(−1 + −1)",
              result: "4",
              verdict: "match",
              verdictText: "the sum grows by 4",
            },
          ],
        },
        {
          title: "Pop the two smallest",
          body:
            "Remove both values from the heap. The remaining heap is `[1, 1]` - they will come back as positives.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "-1" },
                { name: "b", value: "-1" },
                { name: "heap", value: "[1, 1]" },
              ],
            },
          ],
        },
        {
          title: "Push their opposites: 1 and 1",
          body:
            "`-a` and `-b` are pushed back, so the heap becomes `[1, 1, 1, 1]`. In the matrix that means the two negative cells are now positive.\n\nNote: the two cells were diagonal, but the grid is connected - any even set of cells can be flipped with a sequence of operations, here two of them.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1],
                [1, 1],
              ],
              states: { "0,1": "found", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [{ name: "heap", value: "[1, 1, 1, 1]" }],
            },
            {
              kind: "calc",
              label: "new sum",
              left: "0",
              op: "+",
              right: "4",
              result: "4",
              verdict: "match",
              verdictText: "the gain we predicted",
            },
          ],
        },
        {
          title: "Check again: 1 + 1 = 2 ≥ 0",
          body:
            "The two smallest are now both 1. Their sum is positive, flipping them would **lower** the total, so the loop stops.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [{ name: "heap", value: "[1, 1, 1, 1]" }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Return the sum: 4",
          body:
            "Add the heap up: `1 + 1 + 1 + 1 = 4`.\n\nThe loop can only stop when at most one negative is left, and that one is the smallest magnitude - so this greedy result is already optimal.",
          pseudoLine: 5,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why greedily flipping the smallest works",
            text: "Flips never change magnitudes. The final sum is (sum of magnitudes) minus twice the magnitude of any value left negative, so leaving the smallest one negative is the best you can do.",
          },
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1],
                [1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n² log n)" },
          ],
        },
      ],
    },
    {
      id: "parity-of-negatives",
      name: "Parity of negatives",
      tagline: "Each operation flips two signs, so only the parity of the negative count matters - count it.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "abs_total = sum of |x| over all cells",
        "min_abs = smallest |x| in the matrix",
        "neg_count = number of negative cells",
        "if neg_count is even:",
        "    return abs_total",
        "return abs_total - 2 * min_abs",
      ],
      code: `def max_matrix_sum(matrix):
    vals = [x for row in matrix for x in row]
    abs_total = sum(abs(x) for x in vals)
    min_abs = min(abs(x) for x in vals)
    neg_count = sum(x < 0 for x in vals)
    if neg_count % 2 == 0:
        return abs_total
    return abs_total - 2 * min_abs`,
      steps: [
        {
          title: "Every operation only flips signs",
          body:
            "Multiplying two cells by -1 never changes their magnitude, so `|x|` per cell is fixed forever. The best sum we could ever get is `abs_total = 1 + 1 + 1 + 1 = 4`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, -1],
                [-1, 1],
              ],
            },
            { kind: "vars", items: [{ name: "abs_total", value: "4" }] },
          ],
        },
        {
          title: "Remember the smallest magnitude",
          body:
            "Also track `min_abs = 1`. If some cell must stay negative at the end, this is the cheapest one to sacrifice.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, -1],
                [-1, 1],
              ],
              states: { "0,0": "compare", "0,1": "compare", "1,0": "compare", "1,1": "compare" },
              caption: "every cell has magnitude 1",
            },
            { kind: "vars", items: [{ name: "min_abs", value: "1" }] },
          ],
        },
        {
          title: "Count the negatives: 2",
          body:
            "Two cells are negative. Each operation toggles exactly two signs, so the **parity** of this count never changes - it is the only invariant of the process.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, -1],
                [-1, 1],
              ],
              states: { "0,1": "active", "1,0": "active" },
            },
            { kind: "vars", items: [{ name: "neg_count", value: "2" }] },
          ],
        },
        {
          title: "Even count → all can turn positive",
          body:
            "On a connected grid any even set of cells can be flipped, so two negatives can both become positive: flip (0,1) with (0,0), then (0,0) with (1,0). The `if` takes the even branch.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "after two operations",
              rows: [
                [1, 1],
                [1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "neg_count % 2", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Return abs_total = 4",
          body:
            "`return abs_total` gives `4`.\n\nIf the count had been odd, one cell would have to stay negative - the smallest magnitude - and the answer would be `abs_total - 2 * min_abs` instead.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "The odd case in one line",
            text: "Odd negatives: keep the smallest |x| negative and make everything else positive → abs_total - 2·min_abs. Even negatives: abs_total.",
          },
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 1],
                [1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
