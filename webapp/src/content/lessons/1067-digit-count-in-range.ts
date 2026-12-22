import type { Lesson } from "../../lib/types";

export const digitCountInRange: Lesson = {
  question: 1067,
  statement:
    "Given a digit `d` (0-9) and two integers `low` and `high`, count how many times digit `d` appears in all the numbers from `low` to `high` inclusive. Each number contributes once per occurrence - 11 contains two 1s.",
  example: {
    input: "d = 1, low = 1, high = 13",
    output: "6",
    explanation: "The digit 1 appears in 1, 10, 11 (twice), 12 and 13: 1 + 1 + 2 + 1 + 1 = 6.",
  },
  tags: ["Math", "Dynamic Programming", "Digit DP"],
  approaches: [
    {
      id: "count-every-number",
      name: "Count in every number",
      tagline: "Walk the range, turn each number into text, and count matching characters.",
      time: "O((high − low + 1) · log high)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for n in range(low, high + 1):",
        "    for ch in str(n):",
        "        if ch == str(d):",
        "            total += 1",
        "return total",
      ],
      code: `def digits_count(d, low, high):
    total = 0
    for n in range(low, high + 1):
        for ch in str(n):
            if ch == str(d):
                total += 1
    return total`,
      steps: [
        {
          title: "Scan every number in the range",
          body:
            "The literal reading of the problem: look at every number from `low` to `high`, turn it into text, and count matching characters.\n\nThe range 1..13 holds 13 numbers. Most of them contribute nothing, but the loop must still visit them all.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "range",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "active" },
              pointers: [{ name: "n", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "n = 1: one match",
          body:
            "`str(1)` is `'1'` and the target is `'1'` - one match, so `total = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "range",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited" },
              pointers: [{ name: "n", index: 0 }],
            },
            {
              kind: "array",
              label: "str(n)",
              chars: true,
              values: ["1"],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "ch == str(d)", value: "1 == 1 → yes", state: "found" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "n = 10: '1' matches, '0' does not",
          body:
            "`'10'` has two characters. `'1'` equals the target and `'0'` does not, so `total = 1 + 1 = 2`.\n\nThe tens digit counts even though it sits in front - every position is scanned.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "range",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 9: "visited" },
              pointers: [{ name: "n", index: 9 }],
            },
            {
              kind: "array",
              label: "str(n)",
              chars: true,
              values: ["1", "0"],
              states: { 0: "found", 1: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "matches", value: "1" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "n = 11: both digits match",
          body:
            "`'11'` contains the digit twice, so the `if` fires two times: `total = 2 + 2 = 4`.\n\nThis is why the answer counts occurrences, not numbers - 11 alone gives two.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "range",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 9: "visited", 10: "visited" },
              pointers: [{ name: "n", index: 10 }],
            },
            {
              kind: "array",
              label: "str(n)",
              chars: true,
              values: ["1", "1"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", label: "total", left: "2", op: "+", right: "2", result: "4" },
          ],
        },
        {
          title: "n = 12 and 13 add one each",
          body:
            "`'12'` and `'13'` each contain exactly one `'1'`, so the total grows by 2: `4 + 2 = 6`.\n\nThe remaining numbers - 2 through 9 - never matched.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "range",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 9: "visited", 10: "visited", 11: "found", 12: "found" },
              pointers: [{ name: "n", index: 12 }],
            },
            { kind: "calc", label: "total", left: "4", op: "+", right: "2", result: "6" },
          ],
        },
        {
          title: "Return 6",
          body:
            "The loop ends after 13 and returns 6.\n\nIt visited 13 numbers and scanned about 20 characters - fine here, but `high` can reach 10^8, where visiting every number is hopeless.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "1 + 1 + 2 + 1 + 1" }],
        },
      ],
    },
    {
      id: "digit-dp",
      name: "Digit DP",
      tagline: "Build numbers left to right, memoize on (pos, tight, started), and carry the occurrence count along.",
      time: "O(10 · log n)",
      space: "O(log n)",
      pseudocode: [
        "dp(pos, tight, started):",
        "    if pos == len(digits): return (1, 0)      # (numbers, occurrences)",
        "    limit = digits[pos] if tight else 9",
        "    ways = total = 0",
        "    for dig in 0..limit:",
        "        w, t = dp(pos + 1, tight and dig == limit, started or dig > 0)",
        "        ways, total = ways + w, total + t",
        "        if (started or dig > 0) and dig == d:",
        "            total += w",
        "    return ways, total",
        "def count_upto(n):",
        "    return dp(0, True, False)[1]",
        "return count_upto(high) - count_upto(low - 1)",
      ],
      code: `from functools import lru_cache

def count_upto(n, d):
    digits = list(map(int, str(n)))

    @lru_cache(maxsize=None)
    def dp(pos, tight, started):
        if pos == len(digits):
            return 1, 0
        limit = digits[pos] if tight else 9
        ways = total = 0
        for dig in range(limit + 1):
            w, t = dp(pos + 1, tight and dig == limit, started or dig > 0)
            ways += w
            total += t
            if (started or dig > 0) and dig == d:
                total += w
        return ways, total

    return dp(0, True, False)[1]

def digits_count(d, low, high):
    return count_upto(high, d) - count_upto(low - 1, d)`,
      steps: [
        {
          title: "Build the number digit by digit",
          body:
            "Instead of listing numbers, build them left to right. Each call knows `pos`, whether the prefix still equals the prefix of 13 (`tight`), and whether a non-zero digit has appeared (`started`).\n\nIt returns a pair: how many numbers it completed, and how many `1`s those numbers contain. Tracing `count_upto(13, 1)`.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "digits of n",
              values: [1, 3],
              indexLabels: [0, 1],
              caption: "n = 13",
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0" },
                { name: "tight", value: "True" },
                { name: "started", value: "False" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing computed yet" },
          ],
        },
        {
          title: "Base case: pos = 2 returns (1, 0)",
          body:
            "When every digit is placed, exactly one number is finished and nothing more can add an occurrence: `(1, 0)`.\n\nThat pair is the seed every longer prefix builds on. The first descent reaches it through `pos = 0 → 1 → 2`, all with digit 0.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(2, False, False)", args: "pos = 2 → base case", state: "returning" },
                { name: "dp(1, False, False)", args: "limit 9", state: "waiting" },
                { name: "dp(0, True, False)", args: "digits [1, 3]", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(2, ·, ·)", value: "(1, 0)", state: "new" }],
            },
          ],
        },
        {
          title: "dp(1, free, unstarted) = (10, 1)",
          body:
            "Take `pos = 1`, `tight = False`, `started = False`: all ten digits 0..9 are allowed, so 10 numbers are completed, and exactly one of them - the number 1 - contains a `1`. Result: `(10, 1)`.\n\n`started` stays False for the number 0, so its leading zero is never counted as a digit.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "digits of n",
              values: [1, 3],
              indexLabels: [0, 1],
              states: { 1: "active" },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, ·, ·)", value: "(1, 0)" },
                { key: "(1, False, False)", value: "(10, 1)", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ways", value: "10" },
                { name: "occurrences", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dp(1, tight, started) = (4, 1)",
          body:
            "Now `pos = 1`, `tight = True`, `started = True`: the limit is `digits[1] = 3`, so the digits 0..3 complete the numbers 10, 11, 12, 13. Exactly one has a `1` in the ones place - 11. Result: `(4, 1)`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "digits of n",
              values: [1, 3],
              indexLabels: [0, 1],
              states: { 1: "active" },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, ·, ·)", value: "(1, 0)" },
                { key: "(1, False, False)", value: "(10, 1)" },
                { key: "(1, True, True)", value: "(4, 1)", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ways", value: "4" },
                { name: "occurrences", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Top call, dig 0: add the suffix's 1",
          body:
            "Back at `pos = 0`, `tight = True` limits the first digit to `digits[0] = 1`, so it is 0 or 1.\n\nBranch `dig = 0`: the number has not started and is no longer tight, so it hands over to `dp(1, False, False) = (10, 1)`. The suffix's 1 occurrence is added: `total = 0 + 1 = 1`. The digit 0 itself is not a `1`, so nothing extra.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "digits of n",
              values: [1, 3],
              indexLabels: [0, 1],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, ·, ·)", value: "(1, 0)" },
                { key: "(1, False, False)", value: "(10, 1)", state: "found" },
                { key: "(1, True, True)", value: "(4, 1)" },
              ],
            },
            { kind: "calc", label: "total after dig 0", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Top call, dig 1: 1 + 4 = 5",
          body:
            "Branch `dig = 1`: tight stays True and the number starts - `dp(1, True, True) = (4, 1)`, so the suffix contributes 1.\n\nOn top of that, this digit is itself a `1`, sitting in front of all 4 completed numbers: `total += 4`. Branch total: `1 + 4 = 5`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "digits of n",
              values: [1, 3],
              indexLabels: [0, 1],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, ·, ·)", value: "(1, 0)" },
                { key: "(1, False, False)", value: "(10, 1)" },
                { key: "(1, True, True)", value: "(4, 1)", state: "found" },
              ],
            },
            { kind: "calc", label: "dig 1 branch", left: "1", op: "+", right: "4", result: "5" },
          ],
        },
        {
          title: "Total 6; subtract count_upto(0)",
          body:
            "Both branches summed: `dp(0, True, False) = (14, 6)`, so `count_upto(13) = 6`. For n = 0 the only digit is 0 and no number ever starts, so `count_upto(0) = 0`.\n\nRange answer: `6 − 0 = 6`. The memo has only a handful of states - that is the whole point of the DP.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            { kind: "calc", label: "range", left: "6", op: "−", right: "0", result: "6", verdict: "match" },
            { kind: "answer", label: "return", value: "6", sub: "1 + 1 + 2 + 1 + 1" },
          ],
        },
      ],
    },
    {
      id: "count-by-place",
      name: "Count by place value",
      tagline: "For each power of ten, count how often d sits at that position - then subtract leading zeros - in O(log n).",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "def count_upto(n):",
        "    count, pivot = 0, 1",
        "    while pivot <= n:",
        "        high = n // (10 * pivot)",
        "        cur = (n // pivot) % 10",
        "        low = n % pivot",
        "        count += high * pivot",
        "        if cur == d: count += low + 1",
        "        elif cur > d: count += pivot",
        "        if d == 0: count -= pivot",
        "        pivot *= 10",
        "    return count",
        "return count_upto(high) - count_upto(low - 1)",
      ],
      code: `def count_upto(n, d):
    count, pivot = 0, 1
    while pivot <= n:
        high = n // (pivot * 10)
        cur = (n // pivot) % 10
        low = n % pivot
        count += high * pivot
        if cur == d:
            count += low + 1
        elif cur > d:
            count += pivot
        if d == 0:
            count -= pivot
        pivot *= 10
    return count

def digits_count(d, low, high):
    return count_upto(high, d) - count_upto(low - 1, d)`,
      steps: [
        {
          title: "pivot = 1: split 13 into high | cur | low",
          body:
            "`pivot` is the place value being counted - here the units. The number 13 splits as `high = 13 // 10 = 1`, `cur = 13 % 10 = 3`, `low = 13 % 1 = 0`.\n\nRead it as: 1 full ten-block, then a partial block whose units digit is 3, with 0 digits after it.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "high", left: "13", op: "//", right: "10", result: "1" },
            { kind: "calc", label: "cur", left: "13", op: "%", right: "10", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "low = 13 % 1", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Full blocks: high · pivot = 1",
          body:
            "The units digit cycles 0-9 every 10 numbers. Inside the 1 complete block (`0..9`) the digit 1 shows up once as a units digit. So `high · pivot = 1 · 1 = 1`.\n\nThe highlighted cell is that number: 1.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "numbers 0..13",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 1: "found" },
              caption: "units digit 1 counted so far",
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "cur = 3 > 1 → add pivot",
          body:
            "The partial block is `10..13`; its units digit runs 0, 1, 2, 3. Since `cur = 3` is bigger than 1, the digit 1 appears a full `pivot = 1` time there - the number 11.\n\n`count = 1 + 1 = 2`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "numbers 0..13",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 1: "found", 11: "found" },
              caption: "units digit 1: the 1 and the 11",
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "3" },
                { name: "d", value: "1" },
                { name: "cur > d", value: "yes", state: "active" },
              ],
            },
            { kind: "calc", label: "count", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "pivot = 10: split again → 0 | 1 | 3",
          body:
            "Multiply `pivot` by 10 and repeat: `high = 13 // 100 = 0`, `cur = (13 // 10) % 10 = 1`, `low = 13 % 10 = 3`.\n\nNow we are counting tens digits.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "cur", left: "(13 // 10)", op: "%", right: "10", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "high", value: "0" },
                { name: "cur", value: "1" },
                { name: "low", value: "3" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Full blocks: 0 · 10 = 0",
          body:
            "`high = 0`, so there is no complete hundred-block whose tens digit cycles - `0 · 10 = 0`. The count stays 2.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0", op: "×", right: "10", result: "0" },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "cur = 1 → add low + 1 = 4",
          body:
            "The partial block is `10..13` and its tens digit is exactly 1 for all of them: `low + 1 = 3 + 1 = 4` numbers. The count becomes `2 + 4 = 6`.\n\nIf `cur` had been smaller than 1, this term would be 0 instead.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "numbers 0..13",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 1: "found", 10: "found", 11: "found", 12: "found", 13: "found" },
              caption: "tens digit 1: 10, 11, 12, 13",
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "calc", label: "count", left: "2", op: "+", right: "4", result: "6" },
          ],
        },
        {
          title: "pivot = 100 > 13 → loop ends",
          body:
            "The `while pivot <= n` condition fails at 100, so `count_upto(13, 1) = 6`. For 0 the loop never runs at all, so `count_upto(0, 1) = 0`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "count_upto(13)", value: "6", state: "found" },
                { name: "count_upto(0)", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "Subtract the two prefixes: `6 − 0 = 6`.\n\nTwo place values were processed with a constant amount of work each - O(log n) time and O(1) memory. The `if d == 0` correction (line 13) cancels leading zeros, which would otherwise be counted as real zeros.",
          pseudoLine: 13,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why subtract?",
            text: "Counting in [0, high] and in [0, low − 1] and subtracting leaves exactly [low, high].",
          },
          visual: [
            { kind: "calc", label: "range", left: "6", op: "−", right: "0", result: "6", verdict: "match" },
            { kind: "answer", label: "return", value: "6", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
