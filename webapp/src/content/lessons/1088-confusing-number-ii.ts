import type { Lesson } from "../../lib/types";

export const confusingNumberII: Lesson = {
  question: 1088,
  statement:
    "A number is confusing if rotating it 180 degrees gives a different number while every digit stays valid. Rotation maps `0→0`, `1→1`, `6→9`, `8→8`, `9→6`, and the digits `2, 3, 4, 5, 7` have no rotated form at all. Given an integer `n`, return how many confusing numbers exist in `[1, n]`.",
  example: {
    input: "n = 20",
    output: "6",
    explanation: "6, 9, 10, 16, 18 and 19 are confusing - each rotates to a different valid number.",
  },
  tags: ["Math", "Depth-First Search", "Backtracking"],
  approaches: [
    {
      id: "check-every-number",
      name: "Check every number",
      tagline: "Rotate each x in 1..n digit by digit and count it if the result is valid and different.",
      time: "O(n log n)",
      space: "O(log n)",
      pseudocode: [
        "rotate = {0: 0, 1: 1, 6: 9, 8: 8, 9: 6}",
        "count = 0",
        "for x from 1 to n:",
        "    y, rotated, valid = x, 0, True",
        "    while y > 0:",
        "        d = y % 10",
        "        if d not in rotate: valid = False; break",
        "        rotated = rotated * 10 + rotate[d]",
        "        y = y // 10",
        "    if valid and rotated != x: count += 1",
        "return count",
      ],
      code: `def confusing_number_ii(n):
    rotate = {0: 0, 1: 1, 6: 9, 8: 8, 9: 6}
    count = 0
    for x in range(1, n + 1):
        y, rotated, valid = x, 0, True
        while y:
            d = y % 10
            if d not in rotate:
                valid = False
                break
            rotated = rotated * 10 + rotate[d]
            y //= 10
        if valid and rotated != x:
            count += 1
    return count`,
      steps: [
        {
          title: "Try every number from 1 to n",
          body:
            "The literal plan: for each `x` in `1..20`, peel its digits from the right, rotate them one by one, and count `x` only if every digit survives **and** the rotated value differs from `x`.\n\n`rotate` maps the five digits that survive a 180° turn; `count` starts at 0 and `x` at 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "rotate",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "20" },
                { name: "x", value: "1" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: peel 1 → rotate → 1",
          body:
            "`y = 1`, so `d = 1 % 10 = 1`. The map sends 1 to 1, so `rotated = 0 * 10 + 1 = 1`, and `y` becomes 0 - nothing left to peel.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits of x",
              values: [1],
              states: { 0: "active" },
              pointers: [{ name: "y % 10", index: 0 }],
            },
            { kind: "hash", label: "rotate", entries: [{ key: "1", value: "1", state: "found" }] },
            { kind: "calc", label: "rotated = rotated × 10 + rotate[d]", left: "0 × 10", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "1 == 1 → not confusing",
          body:
            "`rotated = 1` equals `x = 1`: the rotation changes nothing. `valid` is true but the values match, so `count` stays 0.\n\nOnly numbers that rotate to something *different* pass the test.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "digits of x", values: [1], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "rotated", value: "1" },
                { name: "rotated != x", value: "False", state: "muted" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 6: 6 → 9, different",
          body:
            "`d = 6`, and the map has `6 → 9`. With nothing else to peel, `rotated = 0 * 10 + 9 = 9`.\n\n`9 != 6` and every digit was valid, so 6 is confusing: `count = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "digits of x",
              values: [6],
              states: { 0: "active" },
              pointers: [{ name: "y % 10", index: 0 }],
            },
            { kind: "hash", label: "rotate", entries: [{ key: "6", value: "9", state: "found" }] },
            { kind: "calc", left: "0 × 10", op: "+", right: "9", result: "9" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 9: 9 → 6, count = 2",
          body:
            "The digit 9 maps to 6, so `rotated = 6`, different from 9 → `count = 2`.\n\n8 is skipped on the way: 8 rotates to 8, the same symmetric case as 1.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "x",
              values: [8, 9],
              states: { 0: "muted", 1: "active" },
              indexLabels: ["8 → 8", "9 → 6"],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "x = 10: two digits → 1",
          body:
            "Peel the rightmost digit first: `0 → 0`, so `rotated = 0` and `y = 1`. Then `1 → 1`: `rotated = 0 * 10 + 1 = 1`.\n\nThe rotated number is 1, not 10 → confusing: `count = 3`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "digits of x",
              values: [1, 0],
              states: { 1: "out", 0: "active" },
              pointers: [{ name: "y", index: 0 }],
            },
            { kind: "calc", left: "0 × 10", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "10" },
                { name: "rotated", value: "1" },
                { name: "count", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "16, 18, 19 all rotate away",
          body:
            "The same test on the remaining two-digit candidates: `16 → 91`, `18 → 81`, `19 → 61` - none equals itself, so each increments `count`, from 3 to 6.\n\n11 is the only two-digit number in this range that rotates to itself, so it is skipped.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "x",
              values: [16, 18, 19],
              states: { 0: "found", 1: "found", 2: "found" },
              indexLabels: ["→ 91", "→ 81", "→ 61"],
            },
            { kind: "vars", items: [{ name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "x = 20: digit 2 has no rotation",
          body:
            "`d = 0` rotates fine, so `y` becomes 2. Then `d = 2` is not a key of `rotate` - there is no digit that turns into 2. `valid` becomes False and the inner loop breaks.\n\nNothing is counted for 20.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits of x",
              values: [2, 0],
              states: { 1: "visited", 0: "compare" },
              pointers: [{ name: "d", index: 0 }],
            },
            {
              kind: "hash",
              label: "rotate",
              entries: [
                { key: "0", value: "0", state: "muted" },
                { key: "1", value: "1", state: "muted" },
                { key: "6", value: "9", state: "muted" },
                { key: "8", value: "8", state: "muted" },
                { key: "9", value: "6", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "valid", value: "False", state: "muted" },
                { name: "count", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Return count = 6",
          body:
            "All 20 candidates were tested: 6, 9, 10, 16, 18, 19 are confusing, so `count = 6`.\n\nCost: n numbers × up to log n digits each - the reason this is only the baseline for a HARD problem.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "n = 20 · O(n log n)" }],
        },
      ],
    },
    {
      id: "digit-dfs",
      name: "Digit DFS",
      tagline: "Only ever build numbers from {0,1,6,8,9}, prune branches above n, and count the ones that rotate away.",
      time: "O(5^d)",
      space: "O(d)",
      pseudocode: [
        "rotate = {0: 0, 1: 1, 6: 9, 8: 8, 9: 6}",
        "count = 0",
        "def dfs(x):",
        "    if x > n: return",
        "    if x > 0 and rotate_num(x) != x: count += 1",
        "    for d in rotate:",
        "        if x > 0 or d > 0: dfs(x * 10 + d)",
        "dfs(0)",
        "return count",
      ],
      code: `def confusing_number_ii(n):
    rotate = {0: 0, 1: 1, 6: 9, 8: 8, 9: 6}
    count = 0

    def rotate_num(x):
        rotated = 0
        while x:
            rotated = rotated * 10 + rotate[x % 10]
            x //= 10
        return rotated

    def dfs(x):
        nonlocal count
        if x > n:
            return
        if x > 0 and rotate_num(x) != x:
            count += 1
        for d in rotate:
            if x > 0 or d > 0:
                dfs(x * 10 + d)

    dfs(0)
    return count`,
      steps: [
        {
          title: "Start the tree at 0",
          body:
            "Instead of testing 1..n, **build** only numbers whose digits come from `{0, 1, 6, 8, 9}` - anything else could never rotate.\n\n`dfs(0)` is not counted (`x > 0` fails) and spawns the children `1, 6, 8, 9`: digit 0 is skipped at the root to avoid leading zeros.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "x = 0", state: "active" }] },
            {
              kind: "hash",
              label: "rotate",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "20" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "dfs(1): rotate 1 → 1, same",
          body:
            "`rotate_num(1) = 1`, equal to x, so it is not counted. But 1 is a valid prefix: its children `10, 11, 16, 18, 19` are all ≤ 20 and get explored next.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "x = 1", state: "active" },
                { name: "dfs", args: "x = 0", state: "waiting" },
              ],
            },
            { kind: "array", label: "digits of x", values: [1], states: { 0: "active" } },
            { kind: "hash", label: "rotate", entries: [{ key: "1", value: "1", state: "found" }] },
            { kind: "vars", items: [{ name: "confusing", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "dfs(10): rotate 10 → 1 ≠ 10",
          body:
            "Peeling 10 gives `0 → 0`, then `1 → 1`, so `rotated = 0 * 10 + 1 = 1`. Different from 10 → `count = 1`.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "x = 10", state: "active" },
                { name: "dfs", args: "x = 1", state: "waiting" },
                { name: "dfs", args: "x = 0", state: "waiting" },
              ],
            },
            { kind: "array", label: "digits of x", values: [1, 0], states: { 1: "visited", 0: "active" } },
            { kind: "calc", left: "0 × 10", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Every child of 10 exceeds n",
          body:
            "The next calls would be `100, 101, 106, 108, 109` - the smallest is 100, and `100 > 20`. Each one hits `if x > n: return` and is discarded.\n\nThis guard is the pruning: branches outside the range stop instantly.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "x = 100", state: "returning" },
                { name: "dfs", args: "x = 10", state: "active" },
                { name: "dfs", args: "x = 1", state: "waiting" },
                { name: "dfs", args: "x = 0", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "smallest child",
              left: "10 × 10",
              op: "+",
              right: "0",
              result: "100",
              verdict: "too-big",
              verdictText: "100 > n = 20 → return",
            },
          ],
        },
        {
          title: "dfs(11): rotates to itself",
          body:
            "`rotate_num(11) = 11` - symmetric, so no count. These self-rotating numbers (1, 8, 11, 69, 88, 96...) are exactly the strobogrammatic ones.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "x = 11", state: "active" },
                { name: "dfs", args: "x = 1", state: "waiting" },
                { name: "dfs", args: "x = 0", state: "waiting" },
              ],
            },
            { kind: "array", label: "digits of x", values: [1, 1], states: { 0: "compare", 1: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "rotated", value: "11" },
                { name: "confusing", value: "False", state: "muted" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dfs(16): 6→9, 1→1 → 91",
          body:
            "The rightmost 6 becomes 9, the leading 1 stays 1: `rotated = 9 * 10 + 1 = 91`, which differs from 16 → `count = 2`.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "x = 16", state: "active" },
                { name: "dfs", args: "x = 1", state: "waiting" },
                { name: "dfs", args: "x = 0", state: "waiting" },
              ],
            },
            { kind: "array", label: "digits of x", values: [1, 6], states: { 1: "active", 0: "visited" } },
            { kind: "calc", left: "9 × 10", op: "+", right: "1", result: "91" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "dfs(18) and dfs(19): count = 4",
          body: "`18 → 81` and `19 → 61` - both differ from themselves, so two more counts: `count = 4`.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "x = 19", state: "active" },
                { name: "dfs", args: "x = 1", state: "waiting" },
                { name: "dfs", args: "x = 0", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "x",
              values: [18, 19],
              states: { 0: "found", 1: "found" },
              indexLabels: ["→ 81", "→ 61"],
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "dfs(6): 6 → 9, count = 5",
          body:
            "The whole 1-subtree is done, so the next child of 0 is 6. `rotate_num(6) = 9 != 6` → `count = 5`.\n\nIts children start at 60, all > 20, so the subtree dies immediately.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "x = 6", state: "active" },
                { name: "dfs", args: "x = 0", state: "waiting" },
              ],
            },
            { kind: "array", label: "digits of x", values: [6], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "rotated", value: "9" },
                { name: "count", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "dfs(8) skipped, dfs(9) counts",
          body:
            "`rotate_num(8) = 8` - symmetric, skipped. `rotate_num(9) = 6 != 9` → `count = 6`.\n\nNo number with a bad digit was ever visited: for n = 20 the tree holds just 10 numbers, and for a 10-digit n it holds at most 5^10 nodes instead of 10^10 candidates.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "x = 9", state: "active" },
                { name: "dfs", args: "x = 0", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "x",
              values: [8, 9],
              states: { 0: "muted", 1: "found" },
              indexLabels: ["8 → 8 skip", "9 → 6 count"],
            },
            { kind: "vars", items: [{ name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "The DFS visits at most `5^d` nodes (d = digits of n) and never touches a number containing 2, 3, 4, 5 or 7. For n = 20 it counted 6 confusing numbers.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(5^d) time · O(d) space" }],
        },
      ],
    },
    {
      id: "count-valid-minus-strobogrammatic",
      name: "Count valid, subtract self-rotating",
      tagline: "Every valid-digit number is confusing or strobogrammatic - count the first family by prefix, the second by mirroring halves.",
      time: "O(d · 5^(d/2))",
      space: "O(d)",
      pseudocode: [
        'digits = "01689"; rotate = {0:0, 1:1, 6:9, 8:8, 9:6}',
        "# total = numbers in [0, n] using only these digits",
        "for i, ch in enumerate(str(n)):",
        "    total += (# digits < ch) * 5 ** (digits left)",
        "    if ch not in digits: stop",
        "total += 1                     # n itself, if every digit was valid",
        "# same = of those, how many rotate onto themselves",
        "for length in 1..len(n):",
        "    for each half prefix of that length:",
        "        mirror = rotate of the reversed prefix",
        "        if prefix + mirror <= n: same += 1",
        "return total - same - 1        # 0 was counted in total but not in same",
      ],
      code: `from itertools import product

def confusing_number_ii(n):
    digits, s = "01689", str(n)
    rotate = {"0": "0", "1": "1", "6": "9", "8": "8", "9": "6"}
    total = 0                                  # numbers in [0, n] using only 0,1,6,8,9
    for i, ch in enumerate(s):
        total += sum(d < ch for d in digits) * 5 ** (len(s) - i - 1)
        if ch not in digits:
            break
    else:
        total += 1                             # n itself
    same = 0                                   # how many of those rotate onto themselves
    for length in range(1, len(s) + 1):
        half = (length + 1) // 2
        for prefix in product(digits, repeat=half):
            if prefix[0] == "0" or (length % 2 and prefix[-1] not in "018"):
                continue
            mirror = "".join(rotate[d] for d in reversed(prefix[:length // 2]))
            if int("".join(prefix) + mirror) <= n:
                same += 1
    return total - same - 1                    # -1 drops 0`,
      steps: [
        {
          title: "Count families, don't test numbers",
          body:
            "Every number made of `0, 1, 6, 8, 9` rotates to another valid number. Among them the non-confusing ones are exactly those whose rotation equals themselves - so **confusing = valid − self-rotating**.\n\nThis counts whole families with arithmetic instead of visiting numbers one by one. For n = 20, `s = \"20\"`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "rotate",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            { kind: "array", label: "s", chars: true, values: ["2", "0"] },
          ],
        },
        {
          title: "Position 0: 2 × 5 = 10 valid numbers",
          body:
            "`ch = '2'`: allowed digits smaller than 2 are `0` and `1` → 2 choices, and each leaves 1 remaining position with 5 choices → `2 * 5 = 10`.\n\nThese are `0x` and `1x`: every one- and two-digit valid number below 20, with 0 written as `00`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "0"], states: { 0: "active" } },
            { kind: "calc", label: "total += smaller × 5^(left)", left: "2", op: "×", right: "5", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "10", state: "new" }] },
          ],
        },
        {
          title: "'2' is not rotatable → stop",
          body:
            "The next digit of n is 2, which has no rotated form, so the loop breaks. Because it broke, `n` itself is never added (the `else` on the for-loop).\n\n`total = 10` covers `0, 1, 6, 8, 9, 10, 11, 16, 18, 19`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["2", "0"], states: { 0: "compare", 1: "muted" } },
            {
              kind: "hash",
              label: "rotate",
              entries: [
                { key: "0", value: "0", state: "muted" },
                { key: "1", value: "1", state: "muted" },
                { key: "6", value: "9", state: "muted" },
                { key: "8", value: "8", state: "muted" },
                { key: "9", value: "6", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ch in rotate", value: "False", state: "muted" },
                { name: "total", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Self-rotating, length 1: 1 and 8",
          body:
            "Now enumerate the **first half** of a number and mirror it. Length 1: prefix `1` mirrors to 1, prefix `8` mirrors to 8 - both ≤ 20. Prefix `0` is skipped (leading zero), and `6`/`9` cannot sit in the middle: a middle digit must rotate to itself, so only `0, 1, 8` are allowed.\n\n`same = 2`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 8],
              states: { 0: "found", 1: "found" },
              indexLabels: ["→ 1", "→ 8"],
            },
            { kind: "vars", items: [{ name: "same", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Length 2: 1 mirrors to 11 ≤ 20",
          body:
            "For length 2 the mirror of prefix `d` is `rotate[d]`: `1 → 11`, `6 → 69`, `8 → 88`, `9 → 96`.\n\nOnly `11` is at most 20, so `same = 3`.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "prefix → mirrored",
              entries: [
                { key: "1", value: "11", state: "found" },
                { key: "6", value: "69", state: "muted" },
                { key: "8", value: "88", state: "muted" },
                { key: "9", value: "96", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "same", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Answer: 10 − 3 − 1 = 6",
          body:
            "`total - same = 7` still includes 0: it was counted in `total` (as `00`) but never in `same`, because halves may not start with 0. 0 is outside `[1, n]`, so remove it.\n\n`10 - 3 - 1 = 6` - matches the brute force.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            { kind: "calc", left: "10", op: "−", right: "3", result: "7" },
            { kind: "calc", left: "7", op: "−", right: "1", result: "6", verdict: "match", verdictText: "the 0 correction" },
            { kind: "answer", label: "return", value: "6", sub: "n = 20" },
          ],
        },
      ],
    },
  ],
};
