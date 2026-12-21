import type { Lesson } from "../../lib/types";

export const combinationSumIII: Lesson = {
  question: 216,
  statement:
    "Find all valid combinations of `k` numbers that sum up to `n`, using only the numbers 1 through 9 and each number at most once. Return every such combination without duplicates.",
  example: {
    input: "k = 3, n = 7",
    output: "[[1, 2, 4]]",
    explanation: "1 + 2 + 4 = 7, and no other 3 distinct digits from 1..9 sum to 7.",
  },
  tags: ["Array", "Backtracking"],
  approaches: [
    {
      id: "all-k-subsets",
      name: "All k-subsets",
      tagline: "Enumerate every 3-of-9 subset and keep the ones that sum to n.",
      time: "O(C(9,k) · k)",
      space: "O(C(9,k) · k)",
      pseudocode: [
        "result = []",
        "for combo in combinations(1..9, k):",
        "    if sum(combo) == n:",
        "        result.append(combo)",
        "return result",
      ],
      code: `from itertools import combinations

def combination_sum3(k, n):
    result = []
    for combo in combinations(range(1, 10), k):
        if sum(combo) == n:
            result.append(list(combo))
    return result`,
      steps: [
        {
          title: "Every size-k subset is a candidate",
          body:
            "The problem allows any `k` distinct digits from 1..9, so the most literal solution is to enumerate all of them: `combinations(range(1, 10), k)`.\n\nFor `k = 3` that is `C(9,3) = 84` tuples - small enough to check each sum.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "n", value: "7" },
                { name: "candidates", value: "C(9,3) = 84" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "First combo: 1 + 2 + 3 = 6",
          body:
            "The tuples come in lexicographic order. The first is `(1, 2, 3)`: compute its sum before deciding anything - `1 + 2 + 3 = 6`.\n\n`6` is not `n = 7`, so it is skipped.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "combo", index: 0 }],
            },
            { kind: "calc", label: "sum(1, 2, 3)", left: "1 + 2", op: "+", right: "3", result: "6", verdict: "too-small", verdictText: "6 ≠ n = 7 → skip" },
          ],
        },
        {
          title: "Next: 1 + 2 + 4 = 7 ✓",
          body:
            "The next tuple replaces the last digit: `(1, 2, 4)`. Its sum is `1 + 2 + 4 = 7`, exactly `n`, so it is appended to the result.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active", 1: "active", 3: "active" },
              pointers: [{ name: "combo", index: 3 }],
            },
            { kind: "calc", label: "sum(1, 2, 4)", left: "1 + 2", op: "+", right: "4", result: "7", verdict: "match", verdictText: "equals n = 7 → keep" },
            { kind: "matrix", label: "result", rows: [[1, 2, 4]], caption: "one combination so far" },
          ],
        },
        {
          title: "Next: 1 + 2 + 5 = 8",
          body:
            "The tuple `(1, 2, 5)` overshoots: `1 + 2 + 5 = 8 > 7`. The check is the same every time - only the digits change.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active", 1: "active", 4: "active" },
              pointers: [{ name: "combo", index: 4 }],
            },
            { kind: "calc", label: "sum(1, 2, 5)", left: "1 + 2", op: "+", right: "5", result: "8", verdict: "too-big", verdictText: "8 > n = 7 → skip" },
          ],
        },
        {
          title: "The rest can only be larger",
          body:
            "After `(1, 2, 5)` every remaining tuple sums to at least 8: with prefix `(1, 2)` the digits only grow, `(1, 3, 4) = 8`, and once the first digit is 2 the minimum is `2 + 3 + 4 = 9`.\n\nBut the loop does not know that - it still checks all 84 tuples. That wasted work is what backtracking removes.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "remaining candidates",
              rows: [
                ["(1, 3, 4)", "sum 8"],
                ["(2, 3, 4)", "sum 9"],
                ["(2, 4, 5)", "sum 11"],
              ],
              caption: "every later tuple is at least 8 > 7",
            },
            { kind: "vars", items: [{ name: "checked", value: "84 tuples" }, { name: "matches", value: "1" }] },
          ],
        },
        {
          title: "Return [[1, 2, 4]]",
          body: "The scan ends with exactly one valid combination in `result`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "[[1, 2, 4]]", sub: "O(C(9,k) · k) time · every subset checked" }],
        },
      ],
    },
    {
      id: "backtracking",
      name: "Backtracking with pruning",
      tagline: "Build combinations in increasing order and cut a branch the moment it cannot fit.",
      time: "O(k · C(9,k)) worst case, far less with pruning",
      space: "O(k) recursion depth",
      pseudocode: [
        "result = []",
        "backtrack(start=1, need=k, remain=n, path=[])",
        "    if need == 0:",
        "        if remain == 0: result.append(path)",
        "        return",
        "    for num in start..9:",
        "        if num > remain: break      # bigger nums only overshoot",
        "        path.append(num)            # choose",
        "        backtrack(num+1, need-1, remain-num)",
        "        path.pop()                  # un-choose",
        "return result",
      ],
      code: `def combination_sum3(k, n):
    result = []

    def backtrack(start, need, remain, path):
        if need == 0:
            if remain == 0:
                result.append(path[:])
            return
        for num in range(start, 10):
            if num > remain:
                break
            path.append(num)
            backtrack(num + 1, need - 1, remain - num, path)
            path.pop()

    backtrack(1, k, n, [])
    return result`,
      steps: [
        {
          title: "Call backtrack(1, 3, 7, [])",
          body:
            "Instead of generating whole tuples, grow one combination digit by digit. The state is four values: the next `start`, how many numbers are still `need`ed, the `remain`ing sum, and the current `path`.\n\nEvery call frame keeps its own copy of that state on the call stack.",
          pseudoLine: 2,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
            },
            { kind: "vars", items: [{ name: "need", value: "3" }, { name: "remain", value: "7" }, { name: "path", value: "[]" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack(start=1)", args: "need=3, remain=7, path=[]", state: "active" }] },
          ],
        },
        {
          title: "Choose 1 → need 2, remain 6",
          body:
            "Try the smallest allowed number, `1`: append it to `path` and recurse with `start = 2`, one fewer number needed, and `1` subtracted from the sum.\n\nCompute the new state: `7 - 1 = 6` left to fill with 2 more numbers.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "visited" },
            },
            { kind: "calc", label: "remain − num", left: "7", op: "−", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "need", value: "2" }, { name: "path", value: "[1]" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(start=2)", args: "need=2, remain=6, path=[1]", state: "active" },
                { name: "backtrack(start=1)", args: "need=3, remain=7, path=[]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Choose 2 → need 1, remain 4",
          body:
            "Deeper: `start = 2`, so try `2`. `6 - 2 = 4` remains, with 1 number still needed.\n\nThree frames are now stacked, each paused at its own loop position.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "calc", label: "remain − num", left: "6", op: "−", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "need", value: "1" }, { name: "path", value: "[1, 2]" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(start=3)", args: "need=1, remain=4, path=[1, 2]", state: "active" },
                { name: "backtrack(start=2)", args: "need=2, remain=6, path=[1]", state: "waiting" },
                { name: "backtrack(start=1)", args: "need=3, remain=7, path=[]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Choose 3 → need 0, remain 1: dead end",
          body:
            "Try `3`: the path becomes `[1, 2, 3]` and `need` hits 0. The base case runs - but `remain` is `1`, not 0, so the path is discarded.\n\nCheck the sum to see it: `1 + 2 + 3 = 6 ≠ 7`. The frame returns without appending.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", label: "sum so far", left: "1 + 2", op: "+", right: "3", result: "6", verdict: "too-small", verdictText: "6 ≠ n = 7 → discard" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(start=4)", args: "need=0, remain=1, path=[1, 2, 3]", state: "returning" },
                { name: "backtrack(start=3)", args: "need=1, remain=4, path=[1, 2]", state: "waiting" },
                { name: "backtrack(start=2)", args: "need=2, remain=6, path=[1]", state: "waiting" },
                { name: "backtrack(start=1)", args: "need=3, remain=7, path=[]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Pop 3, choose 4 → save [1, 2, 4]",
          body:
            "The un-choose step removes `3`, the loop advances, and `4` is appended instead. Now `need = 0` and `remain = 0`: the base case appends a copy of the path to `result`.\n\n`1 + 2 + 4 = 7` - the only combination that works.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "active" },
            },
            { kind: "calc", label: "sum so far", left: "1 + 2", op: "+", right: "4", result: "7", verdict: "match", verdictText: "equals n = 7 → keep" },
            { kind: "matrix", label: "result", rows: [[1, 2, 4]] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(start=5)", args: "need=0, remain=0, path=[1, 2, 4]", state: "returning" },
                { name: "backtrack(start=3)", args: "need=1, remain=4, path=[1, 2]", state: "waiting" },
                { name: "backtrack(start=2)", args: "need=2, remain=6, path=[1]", state: "waiting" },
                { name: "backtrack(start=1)", args: "need=3, remain=7, path=[]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Pop 4; next is 5 > remain 4 → break",
          body:
            "Back in the frame with `remain = 4`, the next candidate is `5`. Before recursing, compare: `5 > 4` - even one number of 5 cannot fit inside the 4 that is left.\n\nSince numbers only increase, every later candidate fails too: `break` ends the loop.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "muted", 4: "compare" },
              pointers: [{ name: "num", index: 4 }],
            },
            { kind: "calc", label: "num > remain", left: "5", op: ">", right: "4", result: "True", verdict: "too-big", verdictText: "5 already overshoots → break" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(start=3)", args: "need=1, remain=4, path=[1, 2]", state: "active" },
                { name: "backtrack(start=2)", args: "need=2, remain=6, path=[1]", state: "waiting" },
                { name: "backtrack(start=1)", args: "need=3, remain=7, path=[]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back up: [1, 3], next 4 > 3 → break",
          body:
            "The `[1, 2]` branch is finished, so the `[1]` frame advances to `3`. Recurse: `remain = 6 - 3 = 3`, `need = 1`. The very first candidate, `4`, already exceeds 3 → break immediately.\n\nThis whole subtree dies after one comparison.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "visited", 1: "muted", 2: "visited", 3: "compare" },
              pointers: [{ name: "num", index: 3 }],
            },
            { kind: "calc", label: "num > remain", left: "4", op: ">", right: "3", result: "True", verdict: "too-big", verdictText: "4 > 3 → break" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(start=4)", args: "need=1, remain=3, path=[1, 3]", state: "active" },
                { name: "backtrack(start=2)", args: "need=2, remain=6, path=[1]", state: "waiting" },
                { name: "backtrack(start=1)", args: "need=3, remain=7, path=[]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Top level: [2, 3], next 4 > 2 → break",
          body:
            "Back at the root, `1` is exhausted and the loop tries `2`: `remain = 5`, `need = 2`. Then `3`: `remain = 2`, `need = 1`. Candidate `4 > 2` → break again.\n\nEvery remaining root choice starts even larger, so the recursion unwinds quickly.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "A tighter bound",
            text: "The reference solution also breaks when even the smallest possible picks overshoot: start * need + need * (need - 1) / 2 > remain. That prunes branches like [2] before recursing into them.",
          },
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "num", index: 3 }],
            },
            { kind: "calc", label: "num > remain", left: "4", op: ">", right: "2", result: "True", verdict: "too-big", verdictText: "4 > 2 → break" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(start=4)", args: "need=1, remain=2, path=[2, 3]", state: "active" },
                { name: "backtrack(start=3)", args: "need=2, remain=5, path=[2]", state: "waiting" },
                { name: "backtrack(start=1)", args: "need=3, remain=7, path=[]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "All branches explored → return",
          body:
            "The root frame finishes and returns `result` with the single valid combination. Each branch was cut as soon as its remaining sum could not be met, so far fewer than 84 paths were explored.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "result", rows: [[1, 2, 4]], caption: "the only valid combination" },
            { kind: "answer", label: "return", value: "[[1, 2, 4]]", sub: "O(k) recursion depth · output-sensitive" },
          ],
        },
      ],
    },
  ],
};
