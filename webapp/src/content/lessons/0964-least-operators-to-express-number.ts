import type { Lesson } from "../../lib/types";

export const leastOperatorsToExpressNumber: Lesson = {
  question: 964,
  statement:
    "Given a single positive integer `x`, you write an expression that uses `x` as many times as you like, joined by `+`, `-`, `*` and `/`. Normal precedence applies and no parentheses are allowed. Return the minimum number of operators needed for the expression to evaluate to `target`. Writing `x` itself is free - only operators count - and `x / x` is a legal way to write 1 with one operator.",
  example: {
    input: "x = 3, target = 19",
    output: "5",
    explanation: "19 = 3 * 3 + 3 * 3 + 3 / 3 = 9 + 9 + 1, which uses 5 operators.",
  },
  tags: ["Math", "Dynamic Programming", "Memoization"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline:
        "Walk the base-x digits from the bottom, trying both 'pay this digit' and 'borrow from the next one' - with no memory.",
      time: "O(2^D), D = digits of target",
      space: "O(D)",
      pseudocode: [
        "digits = base-x digits of target, least significant first",
        "f(k, carry):              # k = digit index, carry = borrow from below",
        "    if k == len(digits):",
        "        return carry * k  # leftover borrow still needs one x^k term",
        "    d = digits[k] + carry",
        "    weight = 2 if k == 0 else k",
        "    keep   = d * weight + f(k + 1, 0)",
        "    borrow = (x - d) * weight + f(k + 1, 1)",
        "    return min(keep, borrow)",
        "return f(0, 0) - 1",
      ],
      code: `def least_ops(x, target):
    digits = []
    while target:
        digits.append(target % x)
        target //= x
    def f(k, carry):
        if k == len(digits):
            return carry * k
        d = digits[k] + carry
        weight = 2 if k == 0 else k
        keep = d * weight + f(k + 1, 0)
        borrow = (x - d) * weight + f(k + 1, 1)
        return min(keep, borrow)
    return f(0, 0) - 1`,
      steps: [
        {
          title: "Write 19 in base 3",
          body:
            "With no parentheses, any expression made of 3s is a sum of signed terms `±3^k` (a term is a chain of multiplications and divisions).\n\nPeel 19 into digits, least significant first: `19 // 3 = 6` remainder `1`, `6 // 3 = 2` remainder `0`, `2 // 3 = 0` remainder `2` - so `19 = 2·9 + 0·3 + 1` and `digits = [1, 0, 2]`.",
          pseudoLine: 1,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why a term 3^k weighs k",
            text:
              "3^k is k copies of 3 joined by k-1 multiplications, and one more + or - attaches it to the rest: weight k. A lone 1 is 3/3: weight 2. The very first term needs no join, so operators = (sum of weights) - 1.",
          },
          visual: [
            {
              kind: "array",
              label: "digits (least significant first)",
              values: [1, 0, 2],
              indexLabels: ["3^0", "3^1", "3^2"],
              caption: "digits[k] = how many 3^k",
            },
            {
              kind: "vars",
              items: [
                { name: "digits", value: "[1, 0, 2]" },
                { name: "19", value: "2·9 + 0·3 + 1" },
              ],
            },
          ],
        },
        {
          title: "f(0, 0): d = 1, weight 2",
          body:
            "At `k = 0` (the units place) the digit is 1 and the carry is 0, so `d = digits[0] + carry = 1`. Each unit costs 2, so `weight = 2`.\n\nTwo ways to pay: **keep** it (`+1` copy → `1·2 = 2`, then solve the rest with `f(1, 0)`) or **borrow** (`-(3-1) = -2` copies → `2·2 = 4`, and 1 is carried into the 3s place: `f(1, 1)`). Both branches get explored.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 0, 2],
              indexLabels: ["3^0", "3^1", "3^2"],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "calc", label: "d = digits[k] + carry", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "weight", value: "2" },
                { name: "keep", value: "2 + f(1, 0)", state: "active" },
                { name: "borrow", value: "4 + f(1, 1)" },
              ],
            },
          ],
        },
        {
          title: "Keep first: f(1, 0)",
          body:
            "`keep` is finished before `borrow` is touched. At `k = 1`: `d = 0 + 0 = 0`, `weight = 1`.\n\nThe candidates are `keep = 0·1 + f(2, 0)` and `borrow = (3-0)·1 + f(2, 1) = 3 + f(2, 1)`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 0, 2],
              indexLabels: ["3^0", "3^1", "3^2"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "k", index: 1 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "f(1, 0)", state: "active" }, { name: "f(0, 0)", state: "waiting" }] },
            {
              kind: "vars",
              items: [
                { name: "d", value: "0" },
                { name: "keep", value: "0 + f(2, 0)" },
                { name: "borrow", value: "3 + f(2, 1)" },
              ],
            },
          ],
        },
        {
          title: "Base case at k = 3",
          body:
            "`f(1, 0)` needs `f(2, 0)` first, and `f(2, 0)` needs `f(3, 0)` and `f(3, 1)` - but `k = 3 = len(digits)`, so those calls stop immediately: `return carry * k`.\n\nCompute both: `f(3, 0) = 0·3 = 0` and `f(3, 1) = 1·3 = 3` (a leftover borrow is one `3^3` term, weight 3).",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(3, carry)", args: "k = len(digits) → stop", state: "active" },
                { name: "f(2, 0)", state: "waiting" },
                { name: "f(1, 0)", state: "waiting" },
                { name: "f(0, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "carry = 0", left: "0", op: "×", right: "3", result: "0" },
            { kind: "calc", label: "carry = 1", left: "1", op: "×", right: "3", result: "3" },
          ],
        },
        {
          title: "f(2, 0) = min(4, 5) = 4",
          body:
            "Back in `f(2, 0)`: `d = 2`, `weight = 2`. Compute each candidate with the base values: `keep = 2·2 + 0 = 4`, `borrow = (3-2)·2 + 3 = 2 + 3 = 5`.\n\n`min(4, 5) = 4`, so `f(2, 0)` returns 4.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "keep", left: "2 × 2", op: "+", right: "0", result: "4" },
            { kind: "calc", label: "borrow", left: "1 × 2", op: "+", right: "3", result: "5" },
            { kind: "vars", items: [{ name: "f(2, 0)", value: "min(4, 5) = 4", state: "found" }] },
          ],
        },
        {
          title: "f(2, 1): d = 2 + 1 = 3",
          body:
            "`f(1, 0)`'s borrow branch now runs `f(2, 1)`: the carry is 1, so `d = 2 + 1 = 3` and `weight = 2`.\n\nCandidates: `keep = 3·2 + f(3, 0) = 6 + 0 = 6`, `borrow = (3-3)·2 + f(3, 1) = 0 + 3 = 3` - `min(6, 3) = 3`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "d = digits[2] + carry", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "keep", left: "3 × 2", op: "+", right: "0", result: "6" },
            { kind: "calc", label: "borrow", left: "0 × 2", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "f(2, 1)", value: "min(6, 3) = 3", state: "found" }] },
          ],
        },
        {
          title: "f(1, 0) = min(0 + 4, 3 + 3) = 4",
          body:
            "Both children of `f(1, 0)` are known now: `f(2, 0) = 4` and `f(2, 1) = 3`.\n\nFill them in: `keep = 0 + 4 = 4`, `borrow = 3 + 3 = 6` → `min(4, 6) = 4`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "keep", left: "0", op: "+", right: "4", result: "4" },
            { kind: "calc", label: "borrow", left: "3", op: "+", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "f(1, 0)", value: "min(4, 6) = 4", state: "found" }] },
          ],
        },
        {
          title: "f(1, 1): the same work again",
          body:
            "Now the top-level borrow: `f(1, 1)` with carry 1, so `d = 0 + 1 = 1`, `weight = 1`.\n\nIt needs `f(2, 0)` and `f(2, 1)` - and recomputes both from scratch: `keep = 1 + 4 = 5`, `borrow = 2 + 3 = 5` → 5.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "No memory",
            text:
              "Nothing is reused. f(2, 0) already ran once and runs again here - with D digits the tree has up to 2^D leaves. The next approach fixes exactly this.",
          },
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "f(1, 1)", state: "active" }, { name: "f(0, 0)", state: "waiting" }] },
            { kind: "calc", label: "keep = 1 + f(2, 0) - recomputed", left: "1", op: "+", right: "4", result: "5" },
            { kind: "calc", label: "borrow = 2 + f(2, 1) - recomputed", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "f(0, 0) = min(2 + 4, 4 + 5) = 6",
          body:
            "Every branch is resolved: `keep = 2 + f(1, 0) = 2 + 4 = 6`, `borrow = 4 + f(1, 1) = 4 + 5 = 9`.\n\n`min(6, 9) = 6` - the weight of the best sum of signed powers.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "keep", left: "2", op: "+", right: "4", result: "6" },
            { kind: "calc", label: "borrow", left: "4", op: "+", right: "5", result: "9" },
            { kind: "vars", items: [{ name: "f(0, 0)", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6 - 1 = 5",
          body:
            "Subtract 1 for the first term, which needs no join: `6 - 1 = 5`.\n\nThe matching expression is `3·3 + 3·3 + 3/3 = 9 + 9 + 1 = 19`, with weights 2 + 2 + 2 = 6.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "19", values: [9, 9, 1], states: { 0: "found", 1: "found", 2: "found" }, connectors: [{ from: 0, to: 1, label: "+", tone: "mint" }, { from: 1, to: 2, label: "+", tone: "mint" }] },
            { kind: "answer", label: "return", value: "5", sub: "3·3 + 3·3 + 3/3" },
          ],
        },
      ],
    },
    {
      id: "memo-recursion",
      name: "Memoized recursion",
      tagline: "The same add-or-borrow recursion, with @cache so each (digit, carry) state is solved once.",
      time: "O(D)",
      space: "O(D)",
      pseudocode: [
        "from functools import cache",
        "digits = base-x digits of target, least significant first",
        "@cache",
        "f(k, carry):",
        "    if k == len(digits): return carry * k",
        "    d = digits[k] + carry",
        "    weight = 2 if k == 0 else k",
        "    keep   = d * weight + f(k + 1, 0)",
        "    borrow = (x - d) * weight + f(k + 1, 1)",
        "    return min(keep, borrow)",
        "return f(0, 0) - 1",
      ],
      code: `from functools import cache
def least_ops(x, target):
    digits = []
    while target:
        digits.append(target % x)
        target //= x
    @cache
    def f(k, carry):
        if k == len(digits):
            return carry * k
        d = digits[k] + carry
        weight = 2 if k == 0 else k
        keep = d * weight + f(k + 1, 0)
        borrow = (x - d) * weight + f(k + 1, 1)
        return min(keep, borrow)
    return f(0, 0) - 1`,
      steps: [
        {
          title: "One decorator, no repeats",
          body:
            "`f` only depends on `(k, carry)` - and there are just `2·(D+1)` such pairs (here 2·4 = 8) instead of 2^D calls. `@cache` remembers each result the first time it is computed.\n\nThe trace is the same as before, so watch the cache instead: every entry is a call that will never run again.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 0, 2],
              indexLabels: ["3^0", "3^1", "3^2"],
            },
            { kind: "hash", label: "cache", entries: [], emptyHint: "empty - nothing solved yet" },
            { kind: "vars", items: [{ name: "distinct states", value: "2 × 4 = 8" }] },
          ],
        },
        {
          title: "f(0, 0): d = 1, weight 2",
          body:
            "Units digit 1, carry 0 → `d = 1`, `weight = 2`. The two candidates are `keep = 2 + f(1, 0)` and `borrow = 4 + f(1, 1)`, exactly as in the plain recursion.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 0, 2],
              indexLabels: ["3^0", "3^1", "3^2"],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "calc", label: "d = digits[k] + carry", left: "1", op: "+", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "keep", value: "2 + f(1, 0)" }, { name: "borrow", value: "4 + f(1, 1)" }] },
          ],
        },
        {
          title: "f(1, 0) asks f(2, 0)",
          body:
            "At `k = 1`: `d = 0`, `weight = 1`. The keep branch calls `f(2, 0)` - a state that has never been solved, so the call goes deeper.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 0, 2],
              indexLabels: ["3^0", "3^1", "3^2"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "k", index: 1 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "f(2, 0)", state: "active" }, { name: "f(1, 0)", state: "waiting" }, { name: "f(0, 0)", state: "waiting" }] },
          ],
        },
        {
          title: "Base case: f(3, 0) = 0, f(3, 1) = 3",
          body:
            "`f(2, 0)` asks for `f(3, 0)` and `f(3, 1)`. Since `k = 3 = len(digits)`, both stop at `return carry * k` immediately: `0·3 = 0` and `1·3 = 3`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "carry = 0", left: "0", op: "×", right: "3", result: "0" },
            { kind: "calc", label: "carry = 1", left: "1", op: "×", right: "3", result: "3" },
            { kind: "hash", label: "cache", entries: [{ key: "(3, 0)", value: "0", state: "new" }, { key: "(3, 1)", value: "3", state: "new" }] },
          ],
        },
        {
          title: "f(2, 0) = min(4, 5) = 4 → cached",
          body:
            "`d = 2`, `weight = 2`: `keep = 2·2 + 0 = 4`, `borrow = 1·2 + 3 = 5` → 4. The result is stored under `(2, 0)`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "keep", left: "2 × 2", op: "+", right: "0", result: "4" },
            { kind: "calc", label: "borrow", left: "1 × 2", op: "+", right: "3", result: "5" },
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "(3, 0)", value: "0" },
                { key: "(3, 1)", value: "3" },
                { key: "(2, 0)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "f(2, 1): d = 3 → min(6, 3) = 3 → cached",
          body:
            "Carry 1 makes `d = 2 + 1 = 3`: `keep = 3·2 + 0 = 6`, `borrow = 0·2 + 3 = 3` → 3, stored under `(2, 1)`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "d", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "keep", left: "3 × 2", op: "+", right: "0", result: "6" },
            { kind: "calc", label: "borrow", left: "0 × 2", op: "+", right: "3", result: "3" },
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "(3, 0)", value: "0" },
                { key: "(3, 1)", value: "3" },
                { key: "(2, 0)", value: "4" },
                { key: "(2, 1)", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "f(1, 0) = min(0 + 4, 3 + 3) = 4",
          body:
            "Both children are in the cache now: `keep = 0 + 4 = 4`, `borrow = 3 + 3 = 6` → 4, stored under `(1, 0)`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "keep", left: "0", op: "+", right: "4", result: "4" },
            { kind: "calc", label: "borrow", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "(1, 0)", value: "4", state: "new" },
                { key: "(2, 1)", value: "3" },
                { key: "(2, 0)", value: "4" },
                { key: "(3, 1)", value: "3" },
                { key: "(3, 0)", value: "0" },
              ],
            },
          ],
        },
        {
          title: "f(1, 1): two cache hits",
          body:
            "The call that recomputed everything before now finds `(2, 0)` and `(2, 1)` already solved: `keep = 1 + 4 = 5`, `borrow = 2 + 3 = 5` → 5.\n\nEvery state is computed once, so the work drops from 2^D to 2·D.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "keep = 1 + f(2, 0) - cache hit", left: "1", op: "+", right: "4", result: "5" },
            { kind: "calc", label: "borrow = 2 + f(2, 1) - cache hit", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "(2, 0)", value: "4", state: "found" },
                { key: "(2, 1)", value: "3", state: "found" },
                { key: "(1, 0)", value: "4" },
                { key: "(3, 1)", value: "3" },
                { key: "(3, 0)", value: "0" },
              ],
            },
          ],
        },
        {
          title: "f(0, 0) = min(2 + 4, 4 + 5) = 6",
          body:
            "Top level: `keep = 2 + 4 = 6`, `borrow = 4 + 5 = 9` → 6. Subtract 1 for the first join: the answer is 5.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "keep", left: "2", op: "+", right: "4", result: "6" },
            { kind: "calc", label: "borrow", left: "4", op: "+", right: "5", result: "9" },
            { kind: "answer", label: "return", value: "5", sub: "min(6, 9) - 1" },
          ],
        },
      ],
    },
    {
      id: "digit-dp",
      name: "Digit DP (iterative)",
      tagline: "Two rolling costs - with or without a borrow - updated once per base-x digit. No recursion at all.",
      time: "O(log target)",
      space: "O(1)",
      pseudocode: [
        "pos, neg, k = 0, 0, 0",
        "while target > 0:",
        "    target, r = divmod(target, x)",
        "    if k == 0:",
        "        pos, neg = r * 2, (x - r) * 2",
        "    else:",
        "        new_pos = min(r*k + pos, (r+1)*k + neg)",
        "        new_neg = min((x-r)*k + pos, (x-r-1)*k + neg)",
        "        pos, neg = new_pos, new_neg",
        "    k += 1",
        "return min(pos, k + neg) - 1",
      ],
      code: `def least_ops(x, target):
    pos, neg, k = 0, 0, 0
    while target:
        target, r = divmod(target, x)
        if k == 0:
            pos, neg = r * 2, (x - r) * 2
        else:
            new_pos = min(r * k + pos, (r + 1) * k + neg)
            new_neg = min((x - r) * k + pos, (x - r - 1) * k + neg)
            pos, neg = new_pos, new_neg
        k += 1
    return min(pos, k + neg) - 1`,
      steps: [
        {
          title: "Two costs per digit",
          body:
            "Process the digits from the units up and keep two costs. `pos` = cheapest weight when the digits seen so far are written exactly. `neg` = cheapest weight when they borrowed one `x^k` from the digit above - the part seen is `x^k` too small, so the next digit must pay it back.\n\nAt digit `r` of weight `k` there are only two moves: pay `r` copies (or `r+1` if we already borrowed), or borrow and pay `x-r` copies (`x-r-1` if we already borrowed).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "digits of 19 (base 3)", values: [1, 0, 2], indexLabels: ["3^0", "3^1", "3^2"] },
            {
              kind: "vars",
              items: [
                { name: "target", value: "19" },
                { name: "pos", value: "0" },
                { name: "neg", value: "0" },
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Digit 0: 19 // 3 = 6, 19 % 3 = 1",
          body:
            "`divmod(19, 3) = (6, 1)`: the digit is `r = 1` and the remaining quotient becomes the new target, 6.\n\nNothing is decided yet - the digit and the quotient are just read off.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 0, 2],
              indexLabels: ["3^0", "3^1", "3^2"],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "calc", label: "target // x", left: "19", op: "//", right: "3", result: "6" },
            { kind: "calc", label: "r = target % x", left: "19", op: "%", right: "3", result: "1" },
          ],
        },
        {
          title: "Units: pos = 2, neg = 4",
          body:
            "`k = 0` is special: one copy of 1 is `3/3`, weight 2. Exact (`pos`): `r·2 = 1·2 = 2`, one positive unit. Borrowed (`neg`): `(x-r)·2 = 2·2 = 4` - write `-2` units and carry 1 into the 3s place, since `1 = 3 - 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "pos = r × 2", left: "1", op: "×", right: "2", result: "2" },
            { kind: "calc", label: "neg = (x - r) × 2", left: "3 - 1", op: "×", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "pos", value: "2", state: "new" }, { name: "neg", value: "4", state: "new" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: "Digit 1: 6 // 3 = 2, 6 % 3 = 0",
          body: "`divmod(6, 3) = (2, 0)`: this digit is `r = 0`, and the new target is 2. The weight is now `k = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 0, 2],
              indexLabels: ["3^0", "3^1", "3^2"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "k", index: 1 }],
            },
            { kind: "calc", left: "6", op: "//", right: "3", result: "2" },
            { kind: "calc", left: "6", op: "%", right: "3", result: "0" },
          ],
        },
        {
          title: "new pos = min(0 + 2, 1 + 4) = 2",
          body:
            "Two ways to end this digit exactly: pay `r` copies and stay exact → `r·k + pos = 0·1 + 2 = 2`; or pay `r+1` copies to settle a borrow → `(r+1)·k + neg = 1·1 + 4 = 5`.\n\n`min(2, 5) = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "exact: r·k + pos", left: "0 × 1", op: "+", right: "2", result: "2" },
            { kind: "calc", label: "settle borrow: (r+1)·k + neg", left: "1 × 1", op: "+", right: "4", result: "5" },
            { kind: "vars", items: [{ name: "new_pos", value: "min(2, 5) = 2", state: "found" }] },
          ],
        },
        {
          title: "new neg = min(3 + 2, 2 + 4) = 5",
          body:
            "Two ways to end this digit in debt: borrow now → `(x-r)·k + pos = 3·1 + 2 = 5`; borrow again on top of an existing borrow → `(x-r-1)·k + neg = 2·1 + 4 = 6`.\n\n`min(5, 6) = 5`. Assign both: `pos = 2`, `neg = 5`, then `k = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "borrow now: (x-r)·k + pos", left: "3 × 1", op: "+", right: "2", result: "5" },
            { kind: "calc", label: "borrow again: (x-r-1)·k + neg", left: "2 × 1", op: "+", right: "4", result: "6" },
            { kind: "vars", items: [{ name: "pos", value: "2", state: "active" }, { name: "neg", value: "5", state: "active" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "Digit 2: 2 // 3 = 0, 2 % 3 = 2",
          body: "`divmod(2, 3) = (0, 2)`: the top digit is `r = 2` and the quotient is 0 - after this digit the loop will stop. Weight `k = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 0, 2],
              indexLabels: ["3^0", "3^1", "3^2"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "k", index: 2 }],
            },
            { kind: "calc", left: "2", op: "//", right: "3", result: "0" },
            { kind: "calc", left: "2", op: "%", right: "3", result: "2" },
          ],
        },
        {
          title: "new pos = min(4 + 2, 6 + 5) = 6",
          body:
            "Exact: `r·k + pos = 2·2 + 2 = 6`. Settle a borrow: `(r+1)·k + neg = 3·2 + 5 = 11`.\n\n`min(6, 11) = 6`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "exact: r·k + pos", left: "2 × 2", op: "+", right: "2", result: "6" },
            { kind: "calc", label: "settle borrow: (r+1)·k + neg", left: "3 × 2", op: "+", right: "5", result: "11" },
            { kind: "vars", items: [{ name: "new_pos", value: "min(6, 11) = 6", state: "found" }] },
          ],
        },
        {
          title: "new neg = min(2 + 2, 0 + 5) = 4",
          body:
            "Borrow now: `(x-r)·k + pos = 1·2 + 2 = 4`. Borrow again: `(x-r-1)·k + neg = 0·2 + 5 = 5`.\n\n`min(4, 5) = 4`, so after the assignment `pos = 6`, `neg = 4` and `k = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "borrow now: (x-r)·k + pos", left: "1 × 2", op: "+", right: "2", result: "4" },
            { kind: "calc", label: "borrow again: (x-r-1)·k + neg", left: "0 × 2", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "pos", value: "6", state: "active" }, { name: "neg", value: "4", state: "active" }, { name: "k", value: "3" }] },
          ],
        },
        {
          title: "Target is 0: return 5",
          body:
            "The quotient reached 0, so the loop ends. `pos = 6` is a complete exact representation. `neg = 4` borrowed past the top digit, so it owes one more `3^3` term of weight `k = 3`: `3 + 4 = 7`.\n\nReturn `min(6, 7) - 1 = 5`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "neg with the final term", left: "3", op: "+", right: "4", result: "7" },
            { kind: "calc", label: "answer", left: "min(6, 7)", op: "-", right: "1", result: "5" },
            { kind: "answer", label: "return", value: "5", sub: "O(log target) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
