import type { Lesson } from "../../lib/types";

export const defuseTheBomb: Lesson = {
  question: 1652,
  statement:
    "You are given `code`, a circular array of integers, and a key `k`. Build a new array where index `i` holds the sum of the `k` numbers **after** `i` when `k > 0`, the sum of the `|k|` numbers **before** `i` when `k < 0`, or `0` when `k == 0`. The array wraps around, so the index after `n - 1` is `0`.",
  example: {
    input: "code = [5,7,1,4], k = 3",
    output: "[12,10,16,13]",
    explanation:
      "12 = 7+1+4, 10 = 1+4+5, 16 = 4+5+7, 13 = 5+7+1 - each window wraps around the circle.",
  },
  tags: ["Array", "Sliding Window"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every index, add its k neighbours one by one, wrapping with modulo.",
      time: "O(n·|k|)",
      space: "O(1) extra",
      pseudocode: [
        "n = len(code)",
        "if k == 0: return [0] * n",
        "result = []",
        "for i in range(n):",
        "    total = 0",
        "    for j in range(1, abs(k) + 1):",
        "        step = i + j if k > 0 else i - j",
        "        total += code[step % n]",
        "    result.append(total)",
        "return result",
      ],
      code: `def decrypt(code, k):
    n = len(code)
    if k == 0:
        return [0] * n
    result = []
    for i in range(n):
        total = 0
        for j in range(1, abs(k) + 1):
            step = i + j if k > 0 else i - j
            total += code[step % n]
        result.append(total)
    return result`,
      steps: [
        {
          title: "k = 3 sums the next three",
          body:
            "`k > 0` means every answer is the sum of the three values to the right, wrapping with `% n`. With `code = [5, 7, 1, 4]` there are `n = 4` answers, each made of `|k| = 3` additions.\n\nStart with `i = 0` and `total = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "code",
              values: [5, 7, 1, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "n", value: "4" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 1: add code[1] = 7",
          body:
            "The offset is `i + j = 0 + 1 = 1`, so add the value under it: `total = 0 + 7 = 7`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "code",
              values: [5, 7, 1, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "+1", tone: "amber" }],
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "7", result: "7" },
          ],
        },
        {
          title: "j = 2: add code[2] = 1",
          body: "Offset `0 + 2 = 2` → add 1: `total = 7 + 1 = 8`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "code",
              values: [5, 7, 1, 4],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 2, label: "+2", tone: "amber" }],
            },
            { kind: "calc", label: "total", left: "7", op: "+", right: "1", result: "8" },
          ],
        },
        {
          title: "j = 3: add code[3] = 4 → 12",
          body:
            "Last offset: `0 + 3 = 3` → `total = 8 + 4 = 12`. The inner loop is done, so 12 is the answer for index 0.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "code",
              values: [5, 7, 1, 4],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 3, label: "+3", tone: "amber" }],
            },
            { kind: "calc", label: "total", left: "8", op: "+", right: "4", result: "12" },
          ],
        },
        {
          title: "result[0] = 12, move to i = 1",
          body:
            "Append the total: `result = [12]`. Then `i` becomes 1 and `total` resets to 0 for the next index.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "result", values: [12], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1 wraps: 1 + 4 + 5 = 10",
          body:
            "Now the offsets run past the end: `j = 1, 2` give code[2] = 1 and code[3] = 4, and `j = 3` gives `(1 + 3) % 4 = 0` → code[0] = 5. The modulo bends the window back to the front.\n\n`1 + 4 + 5 = 10`, so `result[1] = 10`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "code",
              values: [5, 7, 1, 4],
              states: { 0: "compare", 2: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 3, to: 0, label: "wrap", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "5",
              result: "10",
              verdictText: "result[1] = 10",
            },
          ],
        },
        {
          title: "i = 2 and i = 3 finish",
          body:
            "The same loop gives `result[2] = 4 + 5 + 7 = 16` and `result[3] = 5 + 7 + 1 = 13`.\n\nEvery index performs `|k|` additions, so the nested loops cost O(n·|k|) time.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [12, 10, 16, 13],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i = 2", value: "4 + 5 + 7 = 16" },
                { name: "i = 3", value: "5 + 7 + 1 = 13" },
              ],
            },
          ],
        },
        {
          title: "Negative k walks backwards",
          body:
            "If `k < 0` the same code uses `step = i - j`: for `k = -2` and `i = 0` the indices are `-1 % 4 = 3` and `-2 % 4 = 2`, giving `4 + 1 = 5` - the two values **before** index 0.\n\nPython's `%` always returns a non-negative remainder, so no special case is needed.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "code",
              values: [5, 7, 1, 4],
              states: { 0: "active", 2: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [
                { from: 0, to: 3, label: "-1", tone: "amber" },
                { from: 0, to: 2, label: "-2", tone: "muted" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "Return [12,10,16,13]",
          body:
            "All four totals collected: `[12, 10, 16, 13]`. Correct - but the nested loop repeats almost the same additions for every index. The next approaches reuse them.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [12, 10, 16, 13],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[12, 10, 16, 13]", sub: "O(n·|k|) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums on a doubled array",
      tagline: "Glue the array to itself, prefix-sum it, then every circular window is one subtraction.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(code)",
        "if k == 0: return [0] * n",
        "double = code + code",
        "prefix = [0]",
        "for x in double: prefix.append(prefix[-1] + x)",
        "result = []",
        "for i in range(n):",
        "    if k > 0: result.append(prefix[i+k+1] - prefix[i+1])",
        "    else:     result.append(prefix[i+n] - prefix[i+n+k])",
        "return result",
      ],
      code: `def decrypt(code, k):
    n = len(code)
    if k == 0:
        return [0] * n
    double = code + code
    prefix = [0]
    for x in double:
        prefix.append(prefix[-1] + x)
    result = []
    for i in range(n):
        if k > 0:
            result.append(prefix[i + k + 1] - prefix[i + 1])
        else:
            result.append(prefix[i + n] - prefix[i + n + k])
    return result`,
      steps: [
        {
          title: "Double the array",
          body:
            "A circular window becomes contiguous if the array is glued to itself: `double = [5,7,1,4,5,7,1,4]`. Every window of length at most n now appears without wrapping.\n\nThe index labels repeat (0..3, 0..3) to show where each value comes from.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "code + code",
              values: [5, 7, 1, 4, 5, 7, 1, 4],
              indexLabels: [0, 1, 2, 3, 0, 1, 2, 3],
              caption: "the second copy is the wrap-around part",
            },
          ],
        },
        {
          title: "Prefix sums: one addition per cell",
          body:
            "`prefix[t]` is the sum of the first `t` cells of `double`, starting from `prefix[0] = 0`; each new entry is `prefix[-1] + x`.\n\nThe result is `[0, 5, 12, 13, 17, 22, 29, 30, 34]` - for example `prefix[4] = 5+7+1+4 = 17`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 5, 12, 13, 17, 22, 29, 30, 34],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 4: "active" },
              caption: "prefix[t] = double[0] + ... + double[t-1]",
            },
          ],
        },
        {
          title: "i = 0: 17 − 5 = 12",
          body:
            "The next-3 window is `double[1..3]`. Its sum is `prefix[4] − prefix[1]` - everything up to index 3 minus everything up to index 0.\n\n`17 − 5 = 12`, matching `7 + 1 + 4`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "code + code",
              values: [5, 7, 1, 4, 5, 7, 1, 4],
              indexLabels: [0, 1, 2, 3, 0, 1, 2, 3],
              window: { from: 1, to: 3 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 5, 12, 13, 17, 22, 29, 30, 34],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "compare", 4: "active" },
            },
            { kind: "calc", left: "17", op: "−", right: "5", result: "12" },
          ],
        },
        {
          title: "i = 1: 22 − 12 = 10",
          body:
            "One index over, the window is `double[2..4] = [1,4,5]`, so `prefix[5] − prefix[2] = 22 − 12 = 10`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "code + code",
              values: [5, 7, 1, 4, 5, 7, 1, 4],
              indexLabels: [0, 1, 2, 3, 0, 1, 2, 3],
              window: { from: 2, to: 4 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 5, 12, 13, 17, 22, 29, 30, 34],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 2: "compare", 5: "active" },
            },
            { kind: "calc", left: "22", op: "−", right: "12", result: "10" },
          ],
        },
        {
          title: "i = 2: 29 − 13 = 16",
          body: "`double[3..5] = [4,5,7]`, so `prefix[6] − prefix[3] = 29 − 13 = 16`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "code + code",
              values: [5, 7, 1, 4, 5, 7, 1, 4],
              indexLabels: [0, 1, 2, 3, 0, 1, 2, 3],
              window: { from: 3, to: 5 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 5, 12, 13, 17, 22, 29, 30, 34],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 3: "compare", 6: "active" },
            },
            { kind: "calc", left: "29", op: "−", right: "13", result: "16" },
          ],
        },
        {
          title: "i = 3: 30 − 17 = 13",
          body:
            "`double[4..6] = [5,7,1]`, so `prefix[7] − prefix[4] = 30 − 17 = 13`.\n\nFour O(1) queries after a single O(n) build.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "code + code",
              values: [5, 7, 1, 4, 5, 7, 1, 4],
              indexLabels: [0, 1, 2, 3, 0, 1, 2, 3],
              window: { from: 4, to: 6 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 5, 12, 13, 17, 22, 29, 30, 34],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 4: "compare", 7: "active" },
            },
            { kind: "calc", left: "30", op: "−", right: "17", result: "13" },
          ],
        },
        {
          title: "k < 0: mirror the window",
          body:
            "For negative `k` the window sits **before** `i`, which in doubled coordinates is `[i + n + k, i + n - 1]`. For `k = -2`, `i = 0`: `prefix[4] − prefix[2] = 17 − 12 = 5 = code[2] + code[3]` - exactly the two values before index 0.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "code + code",
              values: [5, 7, 1, 4, 5, 7, 1, 4],
              indexLabels: [0, 1, 2, 3, 0, 1, 2, 3],
              window: { from: 2, to: 3 },
              states: { 2: "compare", 3: "compare" },
              caption: "the two cells before index 0 are at 2 and 3",
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 5, 12, 13, 17, 22, 29, 30, 34],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 2: "compare", 4: "active" },
            },
            { kind: "calc", left: "17", op: "−", right: "12", result: "5" },
          ],
        },
        {
          title: "Return [12,10,16,13]",
          body:
            "Every answer came from one subtraction: O(n) time after O(n) extra space for `double` and `prefix`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [12, 10, 16, 13],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[12, 10, 16, 13]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "Sum the first window once, then each slide subtracts the leaving value and adds the entering one.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "n = len(code)",
        "result = [0] * n",
        "if k == 0: return result",
        "left, right = 1, k",
        "if k < 0: left, right = n + k, n - 1",
        "total = sum(code[left:right + 1])",
        "for i in range(n):",
        "    result[i] = total",
        "    total += code[(right + 1) % n] - code[left % n]",
        "    left += 1; right += 1",
        "return result",
      ],
      code: `def decrypt(code, k):
    n = len(code)
    result = [0] * n
    if k == 0:
        return result
    left, right = 1, k
    if k < 0:
        left, right = n + k, n - 1
    total = sum(code[left:right + 1])
    for i in range(n):
        result[i] = total
        total += code[(right + 1) % n] - code[left % n]
        left += 1
        right += 1
    return result`,
      steps: [
        {
          title: "Window of the next k: 1..3",
          body:
            "For `k = 3` the first window is `code[1..3]`. Keep `left` and `right` as its ends; after each answer the window shifts right by one.\n\nOn the doubled array the window never wraps visually, while the code stays on one array and uses `% n`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "code + code",
              values: [5, 7, 1, 4, 5, 7, 1, 4],
              indexLabels: [0, 1, 2, 3, 0, 1, 2, 3],
              window: { from: 1, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Sum it once: 7 + 1 + 4 = 12",
          body:
            "The only full sum ever computed: `7 + 1 = 8`, then `8 + 4 = 12`. Every later window reuses this total.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "code + code",
              values: [5, 7, 1, 4, 5, 7, 1, 4],
              indexLabels: [0, 1, 2, 3, 0, 1, 2, 3],
              window: { from: 1, to: 3 },
              states: { 1: "compare", 2: "compare", 3: "compare" },
            },
            { kind: "calc", left: "7", op: "+", right: "1", result: "8" },
            { kind: "calc", left: "8", op: "+", right: "4", result: "12" },
          ],
        },
        {
          title: "i = 0: result[0] = 12",
          body: "Store the current total, then move the window.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "result", values: [12, 0, 0, 0], states: { 0: "found" } },
            {
              kind: "array",
              label: "code + code",
              values: [5, 7, 1, 4, 5, 7, 1, 4],
              indexLabels: [0, 1, 2, 3, 0, 1, 2, 3],
              window: { from: 1, to: 3 },
            },
          ],
        },
        {
          title: "Slide: drop 7, add 5 → 10",
          body:
            "The window leaves index 1 and enters index 4. In code: `total += code[4 % 4] - code[1 % 4] = 5 - 7`, so `total = 12 - 7 + 5 = 10`.\n\nSubtract the leaving value first, then add the entering one.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "code + code",
              values: [5, 7, 1, 4, 5, 7, 1, 4],
              indexLabels: [0, 1, 2, 3, 0, 1, 2, 3],
              window: { from: 2, to: 4 },
              states: { 1: "out", 4: "active" },
            },
            { kind: "calc", left: "12", op: "−", right: "7", result: "5" },
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "5",
              result: "10",
              verdictText: "next total",
            },
          ],
        },
        {
          title: "i = 1: result[1] = 10",
          body:
            "The window now covers `[1, 4, 5]` and its total is 10 - store it at index 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "result", values: [12, 10, 0, 0], states: { 1: "found" } },
            {
              kind: "array",
              label: "code + code",
              values: [5, 7, 1, 4, 5, 7, 1, 4],
              indexLabels: [0, 1, 2, 3, 0, 1, 2, 3],
              window: { from: 2, to: 4 },
            },
          ],
        },
        {
          title: "Slide: drop 1, add 7 → 16",
          body: "Leave index 2, enter index 5: `total = 10 - 1 + 7 = 16`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "code + code",
              values: [5, 7, 1, 4, 5, 7, 1, 4],
              indexLabels: [0, 1, 2, 3, 0, 1, 2, 3],
              window: { from: 3, to: 5 },
              states: { 2: "out", 5: "active" },
            },
            { kind: "calc", left: "10", op: "−", right: "1", result: "9" },
            { kind: "calc", left: "9", op: "+", right: "7", result: "16" },
          ],
        },
        {
          title: "k < 0: mirror the window",
          body:
            "For `k = -2` set `left = n + k = 2` and `right = n - 1 = 3`: the initial window is `code[2..3] = [1, 4]`, whose sum 5 is exactly the two values before index 0. The same slide then keeps the total equal to 'sum of the previous two'.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "code",
              values: [5, 7, 1, 4],
              window: { from: 2, to: 3 },
              states: { 2: "compare", 3: "compare" },
              caption: "for i = 0 these are the cells at -2 and -1",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "3" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
          ],
        },
        {
          title: "The last two answers",
          body:
            "i = 2: store 16, then slide `16 - 4 + 1 = 13`. i = 3: store 13. The final array is `[12, 10, 16, 13]`.\n\nOne initial sum plus two operations per index: O(n) time, O(1) extra space.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [12, 10, 16, 13],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i = 2", value: "16 - 4 + 1 = 13" },
                { name: "i = 3", value: "13" },
              ],
            },
            { kind: "answer", label: "return", value: "[12, 10, 16, 13]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
