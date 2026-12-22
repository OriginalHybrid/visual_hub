import type { Lesson } from "../../lib/types";

export const splitArrayIntoFibonacci: Lesson = {
  question: 842,
  statement:
    "Given a string of digits `num`, split it into a Fibonacci-like sequence of at least three numbers: every number is a non-negative 32-bit integer with no leading zeros (except `0` itself), every digit of `num` is used in order, and each number after the first two is the sum of the two before it. Return any valid split, or `[]` if none exists.",
  example: {
    input: 'num = "123456579"',
    output: "[123, 456, 579]",
    explanation: "123 + 456 = 579, and the three parts concatenate back to the whole string.",
  },
  tags: ["String", "Backtracking"],
  approaches: [
    {
      id: "every-split",
      name: "Every split, then validate",
      tagline: "Cut the digits at every possible set of positions and keep the first split that is Fibonacci.",
      time: "O(n · 2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "for cuts in 2 .. n-1:",
        "    for positions in combinations(1 .. n-1, cuts):",
        "        bounds = (0,) + positions + (n,)",
        "        parts = slices of num between bounds",
        "        if any part has a leading zero: continue",
        "        values = [int(p) for p in parts]",
        "        if any value > 2**31 - 1: continue",
        "        if all values[k] == values[k-1] + values[k-2]:",
        "            return values",
        "return []",
      ],
      code: `from itertools import combinations

def split_into_fibonacci(num):
    n = len(num)
    for cuts in range(2, n):
        for positions in combinations(range(1, n), cuts):
            bounds = (0,) + positions + (n,)
            parts = [num[bounds[k]:bounds[k + 1]] for k in range(cuts + 1)]
            if any(len(p) > 1 and p[0] == '0' for p in parts):
                continue
            values = [int(p) for p in parts]
            if any(v > 2**31 - 1 for v in values):
                continue
            if all(values[k] == values[k-1] + values[k-2] for k in range(2, len(values))):
                return values
    return []`,
      steps: [
        {
          title: "Start with the fewest cuts: 2",
          body:
            "A split is just a set of cut positions between digits. With `n = 9` there are 8 possible cut spots, so 2⁸ = 256 subsets - and the outer loop starts with the smallest count that can still be Fibonacci: `cuts = 2`, meaning exactly 3 parts.\n\n`combinations` walks the cut pairs in order: (1,2), (1,3), ..., (3,6), ... - C(8,2) = 28 pairs before any 4-part split is tried.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "cuts", value: "2" },
                { name: "pairs to try", value: "28" },
              ],
            },
          ],
        },
        {
          title: "Cuts (1, 2): 1 | 2 | 3456579",
          body:
            "`bounds = (0, 1, 2, 9)` slices the digits into `1`, `2` and `3456579`. No part starts with a zero and none exceeds 2³¹−1, so both guards pass and we reach the Fibonacci test.\n\nCheck the first triple: `1 + 2 = 3`, but the third part is 3456579 - reject.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "parts", values: ["1", "2", "3456579"], states: { 0: "visited", 1: "visited", 2: "compare" } },
            { kind: "calc", label: "Fibonacci check", left: "1", op: "+", right: "2", result: "3", verdict: "too-small", verdictText: "3 ≠ 3456579 → reject" },
          ],
        },
        {
          title: "Cuts (1, 3): 1 | 23 | 456579",
          body:
            "The second cut slides one right: `1`, `23`, `456579`. Same test - `1 + 23 = 24`, still nowhere near the long tail.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "parts", values: ["1", "23", "456579"], states: { 0: "visited", 1: "visited", 2: "compare" } },
            { kind: "calc", label: "Fibonacci check", left: "1", op: "+", right: "23", result: "24", verdict: "too-small", verdictText: "24 ≠ 456579 → reject" },
          ],
        },
        {
          title: "Cuts (1, 4): 1 | 234 | 56789",
          body:
            "One more: `1 + 234 = 235` against 56789. The pattern is clear - while the first part is a single digit, the sum of the first two can never reach the tail.\n\nEvery failing pattern still costs a full slice and check, which is why this version is exponential.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "array", label: "parts", values: ["1", "234", "56789"], states: { 0: "visited", 1: "visited", 2: "compare" } },
            { kind: "calc", label: "Fibonacci check", left: "1", op: "+", right: "234", result: "235", verdict: "too-small", verdictText: "235 ≠ 56789 → reject" },
            { kind: "vars", items: [{ name: "patterns rejected", value: "3" }, { name: "patterns left", value: "244" }] },
          ],
        },
        {
          title: "Cuts (3, 6): 123 | 456 | 579",
          body:
            "Eventually the first cut reaches 3 and the second reaches 6: `123`, `456`, `579`.\n\nNow `123 + 456 = 579` - the third part is exactly the sum, so this split is Fibonacci.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "parts", values: ["123", "456", "579"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "calc", label: "Fibonacci check", left: "123", op: "+", right: "456", result: "579", verdict: "match", verdictText: "579 == 579 ✓" },
          ],
        },
        {
          title: "Return the first valid split",
          body:
            "The function returns immediately on the first hit: `[123, 456, 579]`. If the loops finished with no hit, the final line would return `[]` instead.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "[123, 456, 579]", sub: "123 + 456 = 579" }],
        },
      ],
    },
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Build the sequence number by number; prune as soon as the next piece is too small or too big, and undo on dead ends.",
      time: "O(2ⁿ) worst case",
      space: "O(n)",
      pseudocode: [
        "parts = []",
        "def backtrack(start):",
        "    if start == len(num): return len(parts) >= 3",
        "    for end in start+1 .. len(num):",
        "        value = int(num[start:end])",
        "        if leading zero or value > 2**31 - 1: break",
        "        if len(parts) >= 2:",
        "            need = parts[-2] + parts[-1]",
        "            if value < need: continue",
        "            if value > need: break",
        "        parts.append(value)",
        "        if backtrack(end): return True",
        "        parts.pop()",
        "    return False",
        "return parts if backtrack(0) else []",
      ],
      code: `def split_into_fibonacci(num):
    parts = []

    def backtrack(start):
        if start == len(num):
            return len(parts) >= 3
        for end in range(start + 1, len(num) + 1):
            value = int(num[start:end])
            if end - start > 1 and num[start] == '0' or value > 2**31 - 1:
                break
            if len(parts) >= 2:
                need = parts[-2] + parts[-1]
                if value < need:
                    continue
                if value > need:
                    break
            parts.append(value)
            if backtrack(end):
                return True
            parts.pop()
        return False

    return parts if backtrack(0) else []`,
      steps: [
        {
          title: 'First piece: "1"',
          body:
            "Backtracking builds the sequence one number at a time. At `start = 0` the shortest piece is `num[0:1] = 1` - no leading zero, no overflow, and no sum rule yet (fewer than two parts) - so push it and recurse.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 1 · parts = [1]", state: "active" },
                { name: "backtrack", args: "start = 0 · parts = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'Second piece: "2"',
          body:
            "`start = 1`: the piece `2` gives value 2. Still fewer than two parts, so push it - the seed pair `[1, 2]` is ready and the next choice is the first one that must obey the sum rule.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "start", index: 1 }],
              window: { from: 1, to: 1 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 2 · parts = [1, 2]", state: "active" },
                { name: "backtrack", args: "start = 1 · parts = [1]", state: "waiting" },
                { name: "backtrack", args: "start = 0 · parts = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Third piece: 1 + 2 = 3 → accept",
          body:
            "Now `len(parts) >= 2`, so the next piece must satisfy the rule. Compute first: `need = parts[-2] + parts[-1] = 1 + 2 = 3`.\n\nThe candidate is `num[2:3] = 3`, exactly `need` - push it and descend.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "start", index: 2 }],
              window: { from: 2, to: 2 },
            },
            { kind: "calc", label: "need = parts[-2] + parts[-1]", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "3 == need → accept" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 3 · parts = [1, 2, 3]", state: "active" },
                { name: "backtrack", args: "start = 2 · parts = [1, 2]", state: "waiting" },
                { name: "backtrack", args: "start = 1 · parts = [1]", state: "waiting" },
                { name: "backtrack", args: "start = 0 · parts = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Next piece 4 < 5 → try longer",
          body:
            "From `parts = [1, 2, 3]` at `start = 3`: `need = 2 + 3 = 5`, and the shortest piece is `4`. Since 4 < 5 this piece is neither valid nor hopeless - a longer piece might still reach 5 - so continue with the next `end`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "start", index: 3 }],
              window: { from: 3, to: 3 },
            },
            { kind: "calc", label: "need = 2 + 3", left: "2", op: "+", right: "3", result: "5", verdict: "too-small", verdictText: "4 < 5 → longer piece" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 3 · parts = [1, 2, 3]", state: "active" },
                { name: "backtrack", args: "start = 2 · parts = [1, 2]", state: "waiting" },
                { name: "backtrack", args: "start = 1 · parts = [1]", state: "waiting" },
                { name: "backtrack", args: "start = 0 · parts = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "45 > 5 → prune and pop",
          body:
            "The next piece is `45` → 45. `need` is still 5 and 45 > 5: longer pieces only get bigger, so break out of the loop entirely.\n\nThe frame returns False and `parts.pop()` removes 3 - that is the backtrack.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "compare" },
              pointers: [{ name: "start", index: 3 }],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", label: "need = 2 + 3", left: "2", op: "+", right: "3", result: "5", verdict: "too-big", verdictText: "45 > 5 → break" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 3 · parts = [1, 2, 3]", state: "returning" },
                { name: "backtrack", args: "start = 2 · parts = [1, 2]", state: "active" },
                { name: "backtrack", args: "start = 1 · parts = [1]", state: "waiting" },
                { name: "backtrack", args: "start = 0 · parts = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "34 > 3 → pop 2",
          body:
            "Back in `[1, 2]` with `start = 3` again, the piece grows to `34` → 34 against `need = 1 + 2 = 3`. One comparison kills the branch: 34 > 3 → break → pop 2.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "compare" },
              pointers: [{ name: "start", index: 3 }],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", label: "need = 1 + 2", left: "1", op: "+", right: "2", result: "3", verdict: "too-big", verdictText: "34 > 3 → break" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 3 · parts = [1, 2]", state: "returning" },
                { name: "backtrack", args: "start = 1 · parts = [1]", state: "active" },
                { name: "backtrack", args: "start = 0 · parts = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'Back at [1]: "23" is pruned too',
          body:
            "The frame with `parts = [1]` advances to `23` - pushed, because one part has no sum rule. Its child then needs `1 + 23 = 24`, but 4 is smaller and 45 is already bigger than 24 → break, pop 23.\n\nWith every continuation pruned, the first number 1 is dead.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "compare" },
              pointers: [{ name: "start", index: 3 }],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", label: "need = 1 + 23", left: "1", op: "+", right: "23", result: "24", verdict: "too-big", verdictText: "45 > 24 → break" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 3 · parts = [1, 23]", state: "returning" },
                { name: "backtrack", args: "start = 1 · parts = [1]", state: "active" },
                { name: "backtrack", args: "start = 0 · parts = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root: 123 + 456 = 579 → accept",
          body:
            "The first number grows to `123`. Its children `[123, 4]` and `[123, 45]` die (their next pieces would need 127 and 168), then `456` is pushed.\n\nFrom `[123, 456]` the next piece must be `123 + 456 = 579` - and the remaining digits are exactly `579`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "active", 7: "active", 8: "active" },
              pointers: [{ name: "start", index: 6 }],
              window: { from: 6, to: 8 },
            },
            { kind: "calc", label: "need = 123 + 456", left: "123", op: "+", right: "456", result: "579", verdict: "match", verdictText: "579 == need → accept" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 9 · parts = [123, 456, 579]", state: "active" },
                { name: "backtrack", args: "start = 6 · parts = [123, 456]", state: "waiting" },
                { name: "backtrack", args: "start = 3 · parts = [123]", state: "waiting" },
                { name: "backtrack", args: "start = 0 · parts = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "start == 9 → return True",
          body:
            "The new frame sees `start == len(num)` and 3 parts → returns True. True propagates through every caller, so no `pop` runs and the final line hands back `[123, 456, 579]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "start = 9 · parts = [123, 456, 579]", state: "returning" },
                { name: "backtrack", args: "start = 6 · parts = [123, 456]", state: "waiting" },
                { name: "backtrack", args: "start = 3 · parts = [123]", state: "waiting" },
                { name: "backtrack", args: "start = 0 · parts = []", state: "waiting" },
              ],
            },
            { kind: "answer", label: "return", value: "[123, 456, 579]", sub: "found by backtracking" },
          ],
        },
      ],
    },
    {
      id: "first-pair-greedy",
      name: "First pair + greedy match",
      tagline: "Try every place for the first two numbers; after that the sequence is forced, so just match the digits.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "for i in 0 .. n-3:",
        "    if i > 0 and num[0] == '0': break",
        "    a = int(num[:i+1])",
        "    for j in i+1 .. n-2:",
        "        if j > i+1 and num[i+1] == '0': break",
        "        b = int(num[i+1:j+1])",
        "        fib, k = [a, b], j+1",
        "        while k < n:",
        "            c = fib[-2] + fib[-1]",
        "            if c > 2**31 - 1 or num[k:] does not start with str(c): break",
        "            fib.append(c)",
        "            k += len(str(c))",
        "        if k == n and len(fib) >= 3: return fib",
        "return []",
      ],
      code: `def split_into_fibonacci(num):
    n = len(num)
    for i in range(n - 2):
        if i > 0 and num[0] == '0':
            break
        a = int(num[:i + 1])
        for j in range(i + 1, n - 1):
            if j > i + 1 and num[i + 1] == '0':
                break
            b = int(num[i + 1:j + 1])
            fib, k = [a, b], j + 1
            while k < n:
                c = fib[-2] + fib[-1]
                if c > 2**31 - 1 or not num.startswith(str(c), k):
                    break
                fib.append(c)
                k += len(str(c))
            if k == n and len(fib) >= 3:
                return fib
    return []`,
      steps: [
        {
          title: "First number: a = 1",
          body:
            "Once the first two numbers are fixed, everything else is forced - each next number is their sum. So the algorithm only tries pairs of cut points.\n\n`i = 0`: the first number is the single digit 1 → `a = 1`.",
          pseudoLine: 3,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Leading zero rule",
            text: 'If num starts with "0", only i = 0 is allowed: the first number must be 0 itself, never "01". That is how "011235" still splits into [0, 1, 1, 2, 3, 5] - 0+1=1, 1+1=2, 1+2=3, 2+3=5.',
          },
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "a", value: "1" }] },
          ],
        },
        {
          title: "Second number: b = 2",
          body:
            "`j = 1`: the second number is `num[1:2] = 2` → `b = 2`. Seed `fib = [1, 2]` and let `k` point right after `b`, at digit 2.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1 }, { name: "k", index: 2, tone: "mint" }],
              window: { from: 1, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "2" },
                { name: "fib", value: "[1, 2]" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Next must be 1 + 2 = 3",
          body:
            "Compute `c = fib[-2] + fib[-1] = 1 + 2 = 3`, then test the digits at `k = 2`: does `num` start with `3` there? `num[2] = 3` → yes. Append 3 and advance `k` by 1 → 3.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "k", index: 2, tone: "mint" }],
              window: { from: 2, to: 2 },
            },
            { kind: "calc", label: "next number", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: 'num[2:] starts with "3"' },
            { kind: "vars", items: [{ name: "fib", value: "[1, 2, 3]", state: "new" }, { name: "k", value: "3" }] },
          ],
        },
        {
          title: "2 + 3 = 5, but the digits say 4",
          body:
            "`k = 3`: compute `c = 2 + 3 = 5`, then test the prefix. `num[3:] = 456579` does not start with 5 → break.\n\nThe seed pair (i, j) = (0, 1) is dead; the loops move on.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "k", index: 3, tone: "mint" }],
              window: { from: 3, to: 3 },
            },
            { kind: "calc", label: "next number", left: "2", op: "+", right: "3", result: "5", verdict: "too-big", verdictText: 'expected "5", found "4" → break' },
          ],
        },
        {
          title: "j = 2: b = 23, c = 24",
          body:
            "The second cut slides right: `b = int(num[1:3]) = 23`. Now `c = 1 + 23 = 24`, and `num[3:] = 456579` does not start with `24` either.\n\nWhile `a = 1`, no `j` can work - the first number is simply too small for the tail.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "visited", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2 }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "next number", left: "1", op: "+", right: "23", result: "24", verdict: "too-big", verdictText: 'expected "24", found "45"' },
          ],
        },
        {
          title: "i = 1: a = 12",
          body:
            "The outer loop moves on: `a = int(num[:2]) = 12`. Every `j` fails the same way - for instance `b = 3` gives `c = 12 + 3 = 15`, and the digits at `k` are 456579 - no `15` prefix.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "active", 1: "active", 2: "visited" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "next number", left: "12", op: "+", right: "3", result: "15", verdict: "too-big", verdictText: 'expected "15", found "45"' },
          ],
        },
        {
          title: "i = 2: a = 123",
          body:
            "Third try: `a = 123`. With `j = 3`, `b = 4` → `c = 127` - no prefix. With `j = 4`, `b = 45` → `c = 168` - still no prefix.\n\nEach `j` is a fresh seed pair, checked by the same greedy extension.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 4 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "next number", left: "123", op: "+", right: "45", result: "168", verdict: "too-big", verdictText: 'expected "168", found "6579"' },
          ],
        },
        {
          title: "j = 5: 123 + 456 = 579 matches",
          body:
            "Finally `b = int(num[3:6]) = 456`. Compute `c = 123 + 456 = 579`, and `num[6:] = 579` starts with exactly `579`. Append it and `k` jumps to 9.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "5", "7", "9"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "active", 7: "active", 8: "active" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 5 }, { name: "k", index: 6, tone: "mint" }],
              window: { from: 6, to: 8 },
            },
            { kind: "calc", label: "next number", left: "123", op: "+", right: "456", result: "579", verdict: "match", verdictText: 'num[6:] starts with "579"' },
            { kind: "vars", items: [{ name: "fib", value: "[123, 456, 579]", state: "new" }, { name: "k", value: "9" }] },
          ],
        },
        {
          title: "k == n → return the split",
          body:
            "`k` reached the end of the string and `fib` has 3 numbers, so this seed pair produced a complete valid split: `[123, 456, 579]`.\n\nNote the two guards that never had to fire on this input: leading zeros and the 32-bit limit.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "[123, 456, 579]", sub: "O(n³) time · O(n) space" }],
        },
      ],
    },
  ],
};
