import type { Lesson } from "../../lib/types";

export const twentyFourGame: Lesson = {
  question: 679,
  statement:
    "You are given four cards, each showing a number from 1 to 9. Using every card exactly once, together with the operators `+`, `-`, `*`, `/` and parentheses, return `true` if you can build an expression whose value is exactly 24, and `false` otherwise.",
  example: {
    input: "cards = [4, 1, 8, 7]",
    output: "true",
    explanation: "(8 − 4) × (7 − 1) = 4 × 6 = 24.",
  },
  tags: ["Array", "Math", "Backtracking"],
  approaches: [
    {
      id: "enumerate-all",
      name: "Enumerate all",
      tagline: "Try every order, every operator triple and every bracketing - 7680 expressions in total.",
      time: "O(1) - 7680 fixed expressions",
      space: "O(1)",
      pseudocode: [
        "for (a, b, c, d) in all 24 orders of the cards:",
        "    for (o1, o2, o3) in 4³ = 64 operator choices:",
        "        for each of the 5 bracket shapes:",
        "            value = evaluate the expression",
        "            if value == 24:",
        "                return True",
        "return False",
      ],
      code: `from itertools import permutations, product
from fractions import Fraction

def judge_point24(cards):
    def op(x, y, o):
        if x is None or y is None: return None
        if o == "+": return x + y
        if o == "-": return x - y
        if o == "*": return x * y
        return x / y if y != 0 else None

    for a, b, c, d in permutations([Fraction(x) for x in cards]):
        for o1, o2, o3 in product("+-*/", repeat=3):
            values = [
                op(op(op(a, b, o1), c, o2), d, o3),
                op(op(a, op(b, c, o2), o1), d, o3),
                op(a, op(op(b, c, o2), d, o3), o1),
                op(a, op(b, op(c, d, o3), o2), o1),
                op(op(a, b, o1), op(c, d, o3), o2),
            ]
            if any(v == 24 for v in values if v is not None):
                return True
    return False`,
      steps: [
        {
          title: "7680 expressions to try",
          body:
            "Four cards can be ordered in 4! = 24 ways. Three operator slots with 4 choices each give 4³ = 64 fillings, and the same operators can be bracketed in 5 different shapes.\n\n24 × 64 × 5 = **7680** candidate expressions. The brute force evaluates every single one and stops on the first hit.",
          pseudoLine: 1,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [4, 1, 8, 7],
            },
            {
              kind: "vars",
              items: [
                { name: "orders", value: "24" },
                { name: "operator triples", value: "64" },
                { name: "bracket shapes", value: "5" },
                { name: "expressions", value: "7680", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Candidate ((4+1)+8)+7 = 20",
          body:
            "Take order `(4, 1, 8, 7)`, operators `(+, +, +)` and the shape `((a b) c) d`. Evaluate inside out: `4 + 1 = 5`, then `5 + 8 = 13`, then `13 + 7 = 20`.\n\nOnly now compare: 20 is 4 short of 24, so this candidate is rejected and the loops move on.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "order (4, 1, 8, 7)",
              values: [4, 1, 8, 7],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "operators (+, +, +) · shape ((a b) c) d",
            },
            {
              kind: "calc",
              left: "13",
              op: "+",
              right: "7",
              result: "20",
              verdict: "too-small",
              verdictText: "20 ≠ 24 → reject",
            },
          ],
        },
        {
          title: "Candidate ((4+1)×8)−7 = 33",
          body:
            "Same order and same first bracket, different operators: `(+, ×, −)`. Now `4 + 1 = 5`, `5 × 8 = 40`, `40 − 7 = 33`.\n\nThis one overshoots - 33 ≠ 24 - so it is rejected too. Neither too small nor too big survives.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "order (4, 1, 8, 7)",
              values: [4, 1, 8, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              caption: "operators (+, ×, −) · shape ((a b) c) d",
            },
            {
              kind: "calc",
              left: "40",
              op: "−",
              right: "7",
              result: "33",
              verdict: "too-big",
              verdictText: "33 ≠ 24 → reject",
            },
          ],
        },
        {
          title: "Winning order: (8, 4, 7, 1)",
          body:
            "Keep searching - eventually the order `(8, 4, 7, 1)`, operators `(−, ×, −)` and the shape `(a b)(c d)` appears. Evaluate the two brackets first: `8 − 4 = 4` and `7 − 1 = 6`.\n\nNo decision yet: we now hold a left value and a right value with one operator between them.",
          pseudoLine: 4,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "order (8, 4, 7, 1)",
              values: [8, 4, 7, 1],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              connectors: [
                { from: 0, to: 1, label: "8 − 4", tone: "amber" },
                { from: 2, to: 3, label: "7 − 1", tone: "amber" },
              ],
              caption: "shape (a b)(c d): each bracket is evaluated on its own",
            },
            { kind: "calc", label: "left bracket", left: "8", op: "−", right: "4", result: "4" },
            { kind: "calc", label: "right bracket", left: "7", op: "−", right: "1", result: "6" },
          ],
        },
        {
          title: "4 × 6 = 24 → return True",
          body:
            "The outer operator is `×`: `4 × 6 = 24`. The `if` fires and the function returns `True` immediately - every remaining candidate is skipped.\n\nThe worst case still walks all 7680 expressions, but this early exit is exactly what the recursive approaches exploit.",
          pseudoLine: 6,
          codeLine: 22,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "6",
              result: "24",
              verdict: "match",
              verdictText: "= 24 → return True",
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "(8 − 4) × (7 − 1) = 24",
            },
          ],
        },
      ],
    },
    {
      id: "subset-dp",
      name: "Subset DP",
      tagline: "For every subset of cards, collect every value it can make. The last operation always splits the cards into two groups.",
      time: "O(3ⁿ) splits - constant for n = 4",
      space: "O(2ⁿ) value sets",
      pseudocode: [
        "values[1 << i] = {card i} for every card",
        "for mask in 1 .. 2^n - 1:",
        "    for each split mask = left | right (both non-empty):",
        "        for a in values[left], b in values[right]:",
        "            add a+b, a-b, b-a, a*b",
        "            add a/b and b/a (skip division by 0)",
        "return 24 in values[all cards]",
      ],
      code: `from fractions import Fraction

def judge_point24(cards):
    n = len(cards)
    values = [set() for _ in range(1 << n)]
    for i, x in enumerate(cards):
        values[1 << i].add(Fraction(x))
    for mask in range(1, 1 << n):
        sub = (mask - 1) & mask
        while sub:
            other = mask ^ sub
            for a in values[sub]:
                for b in values[other]:
                    values[mask] |= {a + b, a - b, b - a, a * b}
                    if b: values[mask].add(a / b)
                    if a: values[mask].add(b / a)
            sub = (sub - 1) & mask
    return Fraction(24) in values[(1 << n) - 1]`,
      steps: [
        {
          title: "Singletons: one card, one value",
          body:
            "`values[mask]` holds **every value** that can be made using exactly the cards in `mask`. Bit `i` stands for card `i`, so card 4 lives in mask `0001`, card 1 in `0010`, card 8 in `0100`, card 7 in `1000`.\n\nFor a single card there is nothing to combine - each set holds just the card itself.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "cards (bit order)",
              values: [4, 1, 8, 7],
              indexLabels: ["bit 0", "bit 1", "bit 2", "bit 3"],
            },
            {
              kind: "hash",
              label: "values",
              entries: [
                { key: "0001", value: "{4}" },
                { key: "0010", value: "{1}" },
                { key: "0100", value: "{8}" },
                { key: "1000", value: "{7}" },
              ],
            },
          ],
        },
        {
          title: "Mask {4, 1}: combine the pair",
          body:
            "For mask `0011` the splits are `{4}|{1}` and `{1}|{4}`. Combining `a = 4` and `b = 1` with every operator gives `4+1 = 5`, `4−1 = 3`, `1−4 = −3`, `4×1 = 4`, `4/1 = 4` and `1/4`.\n\nDuplicates collapse in the set: `{5, 3, −3, 4, 1/4}`. Each entry remembers which operation produced it.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "hash",
              label: "values[{4, 1}]",
              entries: [
                { key: "5", value: "4 + 1", state: "new" },
                { key: "3", value: "4 − 1" },
                { key: "−3", value: "1 − 4" },
                { key: "4", value: "4 × 1" },
                { key: "1/4", value: "1 / 4" },
              ],
            },
          ],
        },
        {
          title: "Mask {8, 4}: 8 − 4 = 4",
          body:
            "Same rule for the pair `{8, 4}`: `8+4 = 12`, `8−4 = 4`, `4−8 = −4`, `8×4 = 32`, `8/4 = 2` and `4/8 = 1/2`.\n\nEvery value is kept - the DP never guesses in advance which one will matter later.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "4", result: "4" },
            {
              kind: "hash",
              label: "values[{8, 4}]",
              entries: [
                { key: "12", value: "8 + 4" },
                { key: "4", value: "8 − 4", state: "new" },
                { key: "−4", value: "4 − 8" },
                { key: "32", value: "8 × 4" },
                { key: "2", value: "8 / 4" },
                { key: "1/2", value: "4 / 8" },
              ],
            },
          ],
        },
        {
          title: "Mask {7, 1}: 7 − 1 = 6",
          body:
            "And `{7, 1}`: `7+1 = 8`, `7−1 = 6`, `1−7 = −6`, `7×1 = 7`, `7/1 = 7` and `1/7`.\n\nThe set is `{8, 6, −6, 7, 1/7}` - six operations, five distinct values.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "7", op: "−", right: "1", result: "6" },
            {
              kind: "hash",
              label: "values[{7, 1}]",
              entries: [
                { key: "8", value: "7 + 1" },
                { key: "6", value: "7 − 1", state: "new" },
                { key: "−6", value: "1 − 7" },
                { key: "7", value: "7 × 1" },
                { key: "1/7", value: "1 / 7" },
              ],
            },
          ],
        },
        {
          title: "Full mask: split {8,4} | {7,1}",
          body:
            "Now take the mask with all four cards. One of its splits is `{8,4} | {7,1}` - and both value sets are already known. Pick `a = 4` from the left set and `b = 6` from the right set: `4 × 6 = 24`.\n\nWhy is this complete? In any expression the **last** operation merges the cards into two groups - some split of the full mask is always the final one, so checking all splits misses nothing.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "value sets used",
              entries: [
                { key: "{8, 4}", value: "contains 4" },
                { key: "{7, 1}", value: "contains 6", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "6",
              result: "24",
              verdict: "match",
              verdictText: "24 is reachable",
            },
          ],
        },
        {
          title: "24 ∈ values[all cards] → True",
          body:
            "The answer is a membership test on the full mask: 24 was added to its set, so `Fraction(24) in values[1111]` is `True`.\n\nNo expression is evaluated twice - every mask is built once from its submasks.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "values[{4, 1, 8, 7}]",
              entries: [{ key: "24", value: "4 × 6", state: "found" }],
            },
            { kind: "answer", label: "return", value: "true", sub: "24 ∈ values[1111]" },
          ],
        },
      ],
    },
    {
      id: "pick-two",
      name: "Pick two + recurse",
      tagline: "Replace any two numbers by one combined value and recurse. One number left means the expression is finished.",
      time: "O(n³ · 4ⁿ) - constant for n = 4",
      space: "O(n²) call stack - constant for n = 4",
      pseudocode: [
        "def dfs(nums):",
        "    if len(nums) == 1:",
        "        return nums[0] == 24",
        "    for every pair (i, j), i < j:",
        "        rest = the other numbers",
        "        for value in {a+b, a-b, b-a, a*b, a/b, b/a}:",
        "            if dfs(rest + [value]):",
        "                return True",
        "    return False",
        "return dfs(cards)",
      ],
      code: `from fractions import Fraction

def judge_point24(cards):
    def dfs(nums):
        if len(nums) == 1:
            return nums[0] == 24
        for i in range(len(nums)):
            for j in range(i + 1, len(nums)):
                a, b = nums[i], nums[j]
                rest = [nums[k] for k in range(len(nums)) if k != i and k != j]
                results = [a + b, a - b, b - a, a * b]
                if b: results.append(a / b)
                if a: results.append(b / a)
                for value in results:
                    if dfs(rest + [value]):
                        return True
        return False

    return dfs([Fraction(x) for x in cards])`,
      steps: [
        {
          title: "Root: dfs([4, 1, 8, 7])",
          body:
            "The recursive idea is the move a human makes: pick any two numbers, replace them with the result of one operation, and solve the smaller problem. With `n` numbers there are `n(n−1)/2` pairs and up to 6 operations per pair.\n\nWhen only one number is left, it either is 24 or it is not. The call stack below grows by one frame per choice.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "nums=[4, 1, 8, 7]", state: "active" }],
            },
            { kind: "vars", items: [{ name: "numbers left", value: "4" }] },
          ],
        },
        {
          title: "Pick 4 and 8 → 8 − 4 = 4",
          body:
            "Take the pair at indices 0 and 2. Six values can replace them: `4+8 = 12`, `4−8 = −4`, `8−4 = 4`, `4×8 = 32`, `4/8 = 1/2` and `8/4 = 2`.\n\nFollow the `8 − 4 = 4` branch - the other five are simply tried as separate recursive calls.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 8, 7],
              states: { 0: "active", 2: "active", 1: "muted", 3: "muted" },
              connectors: [{ from: 0, to: 2, label: "pair", tone: "amber" }],
            },
            { kind: "calc", left: "8", op: "−", right: "4", result: "4" },
          ],
        },
        {
          title: "Recurse: dfs([1, 7, 4])",
          body:
            "The pair is removed and `4` is appended: `rest + [value] = [1, 7, 4]`. A new frame starts on top while the parent waits for its answer.\n\nThree numbers left - one fewer pair to try at this level.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "nums=[1, 7, 4]", state: "active" },
                { name: "dfs", args: "nums=[4, 1, 8, 7]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Pick 7 and 1 → 7 − 1 = 6",
          body:
            "Inside the new frame, pair `1` and `7`: `1+7 = 8`, `1−7 = −6`, `7−1 = 6`, `1×7 = 7`, `1/7` and `7/1`.\n\nFollow `7 − 1 = 6`: the rest is `[4]`, so the next call receives `[4, 6]`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 7, 4],
              states: { 0: "active", 1: "active", 2: "muted" },
              connectors: [{ from: 0, to: 1, label: "pair", tone: "amber" }],
            },
            { kind: "calc", left: "7", op: "−", right: "1", result: "6" },
          ],
        },
        {
          title: "Recurse: dfs([4, 6])",
          body:
            "The second frame pushes a third: two numbers left, `[4, 6]`. The stack now holds every waiting decision - when a deep call returns `True`, each parent immediately returns `True` as well.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "nums=[4, 6]", state: "active" },
                { name: "dfs", args: "nums=[1, 7, 4]", state: "waiting" },
                { name: "dfs", args: "nums=[4, 1, 8, 7]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "4 × 6 = 24",
          body:
            "The only pair is `4, 6`: `4+6 = 10`, `4−6 = −2`, `6−4 = 2`, `4×6 = 24`, `4/6` and `6/4`.\n\nThe value `24` appears in the results, so one more call is made with `[24]`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 6],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "6",
              result: "24",
              verdict: "match",
              verdictText: "24 is one of the results",
            },
          ],
        },
        {
          title: "One number left: 24 == 24 → True",
          body:
            "The base case: `len(nums) == 1` returns `nums[0] == 24`, which is `True`. Every waiting frame passes that `True` straight up - the whole search stops at the first success.\n\nThat early exit is why the recursion explores far fewer than 7680 expressions on most inputs.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "nums=[24]", state: "returning" },
                { name: "dfs", args: "nums=[4, 6]", state: "waiting" },
                { name: "dfs", args: "nums=[1, 7, 4]", state: "waiting" },
                { name: "dfs", args: "nums=[4, 1, 8, 7]", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "nums[0]", value: "24" }, { name: "== 24", value: "True", state: "found" }] },
            { kind: "answer", label: "return", value: "true", sub: "(8 − 4) × (7 − 1) = 24" },
          ],
        },
      ],
    },
  ],
};
