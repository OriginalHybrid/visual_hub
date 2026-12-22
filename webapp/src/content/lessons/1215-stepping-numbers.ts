import type { Lesson } from "../../lib/types";

export const steppingNumbers: Lesson = {
  question: 1215,
  statement:
    "A stepping number is a non-negative integer whose adjacent digits differ by exactly 1; single-digit numbers (including 0) always qualify. Given `low` and `high`, return the sorted list of all stepping numbers in the inclusive range `[low, high]`.",
  example: {
    input: "low = 0, high = 21",
    output: "[0,1,2,3,4,5,6,7,8,9,10,12,21]",
    explanation: "13 stepping numbers fit in the range - 13 is not one of them because |3 − 1| = 2.",
  },
  tags: ["Math", "Breadth-First Search", "Enumeration"],
  approaches: [
    {
      id: "scan-and-check",
      name: "Scan the range",
      tagline: "Check every number in [low, high] digit by digit.",
      time: "O((high − low) · digits)",
      space: "O(result)",
      pseudocode: [
        "def is_stepping(num):",
        "    for each adjacent digit pair (prev, cur):",
        "        if abs(cur - prev) != 1: return False",
        "    return True",
        "result = []",
        "for num in low..high:",
        "    if is_stepping(num): result.append(num)",
        "return result",
      ],
      code: `def count_stepping_numbers(low, high):
    def is_stepping(num):
        digits = str(num)
        for i in range(1, len(digits)):
            if abs(int(digits[i]) - int(digits[i - 1])) != 1:
                return False
        return True

    result = []
    for num in range(low, high + 1):
        if is_stepping(num):
            result.append(num)
    return result`,
      steps: [
        {
          title: "22 candidates",
          body:
            "The most literal solution: check every integer in the range. `[0, 21]` holds 22 numbers.\n\nA single digit has no adjacent pair to compare, so 0-9 pass automatically. From 10 upward `is_stepping` compares each digit with the one before it.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "range [0, 21]",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
              },
              caption: "single digits are stepping by definition",
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: "0" },
                { name: "high", value: "21" },
                { name: "candidates", value: "22" },
              ],
            },
          ],
        },
        {
          title: "Check 10: gap |0 − 1| = 1",
          body:
            "First two-digit number: `digits = \"10\"`, the only adjacent pair is (1, 0).\n\nCompute the gap first: `|0 - 1| = 1`, exactly 1, so 10 is kept.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num = 10 · digits",
              values: [1, 0],
              indexLabels: ["d0", "d1"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "|0 − 1|", tone: "amber" }],
            },
            { kind: "calc", label: "digit gap", left: "1", op: "−", right: "0", result: "1", verdictText: "gap 1 → keep 10" },
            {
              kind: "array",
              label: "range [0, 21]",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
              states: { 10: "active" },
            },
          ],
        },
        {
          title: "Check 12: gap |2 − 1| = 1",
          body:
            "Next candidate 12: the only pair is (1, 2), and `2 - 1 = 1`. Kept as well.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num = 12 · digits",
              values: [1, 2],
              indexLabels: ["d0", "d1"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "|2 − 1|", tone: "amber" }],
            },
            { kind: "calc", label: "digit gap", left: "2", op: "−", right: "1", result: "1", verdictText: "gap 1 → keep 12" },
            {
              kind: "array",
              label: "range [0, 21]",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
              states: { 10: "found", 12: "active" },
            },
          ],
        },
        {
          title: "Check 13: gap |3 − 1| = 2",
          body:
            "Now the gap is computed and it is not 1: `3 - 1 = 2`. The condition `abs(...) != 1` is true, so `is_stepping` returns `False` immediately - 13 is rejected.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num = 13 · digits",
              values: [1, 3],
              indexLabels: ["d0", "d1"],
              states: { 0: "active", 1: "out" },
              connectors: [{ from: 0, to: 1, label: "|3 − 1|", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "digit gap",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "gap 2 ≠ 1 → reject 13",
            },
            {
              kind: "array",
              label: "range [0, 21]",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
              states: { 10: "found", 12: "found", 13: "out" },
            },
          ],
        },
        {
          title: "Check 21: gap |1 − 2| = 1",
          body:
            "Later in the scan, 21: digits (2, 1) give `2 - 1 = 1`, so it is kept. The scan simply repeats this check for every number in the range.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num = 21 · digits",
              values: [2, 1],
              indexLabels: ["d0", "d1"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "|1 − 2|", tone: "amber" }],
            },
            { kind: "calc", label: "digit gap", left: "2", op: "−", right: "1", result: "1", verdictText: "gap 1 → keep 21" },
            {
              kind: "array",
              label: "range [0, 21]",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
              states: { 10: "found", 12: "found", 13: "out", 21: "active" },
            },
          ],
        },
        {
          title: "Return the kept numbers",
          body:
            "Thirteen numbers survive. This works, but it checks all 22 candidates - and for `high = 2·10⁹` that is two billion digit scans. The next approach only ever visits actual stepping numbers.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 21],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "found",
                12: "found",
              },
            },
            { kind: "answer", label: "return", value: "[0,1,2,3,4,5,6,7,8,9,10,12,21]", sub: "13 numbers" },
          ],
        },
      ],
    },
    {
      id: "bfs-digit-growth",
      name: "BFS digit by digit",
      tagline: "Grow stepping numbers from their digits: append last − 1 and last + 1, prune above high.",
      time: "O(stepping numbers ≤ high)",
      space: "O(stepping numbers ≤ high)",
      pseudocode: [
        "queue = [1, 2, ..., 9]",
        "result = [0] if low == 0 else []",
        "while queue:",
        "    num = queue.popleft()",
        "    if num > high: continue",
        "    if num >= low: result.append(num)",
        "    last = num % 10",
        "    for d in (last - 1, last + 1):",
        "        if 0 <= d <= 9: queue.append(num * 10 + d)",
        "return result",
      ],
      code: `from collections import deque

def count_stepping_numbers(low, high):
    queue = deque(range(1, 10))
    result = [0] if low == 0 else []
    while queue:
        num = queue.popleft()
        if num > high:
            continue
        if num >= low:
            result.append(num)
        last = num % 10
        for d in (last - 1, last + 1):
            if 0 <= d <= 9:
                queue.append(num * 10 + d)
    return result`,
      steps: [
        {
          title: "Seed the queue with 1..9",
          body:
            "Every stepping number is built by appending one digit to a shorter stepping number. The one-digit numbers are the seeds - they are all stepping.\n\nA BFS from these seeds will generate numbers in increasing order: all 1-digit numbers, then all 2-digit ones, and so on.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "queue (front →)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              pointers: [{ name: "front", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: "0" },
                { name: "high", value: "21" },
              ],
            },
          ],
        },
        {
          title: "0 joins the result directly",
          body:
            "0 is a stepping number, but it cannot be a seed: extending it would produce `0·10 + 1 = 1`, which is already in the queue. So it is added to the result directly when `low == 0`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "queue (front →)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "array", label: "result", values: [0], states: { 0: "found" }, caption: "low == 0, so 0 is included" },
          ],
        },
        {
          title: "Pop 1 → in range, keep",
          body:
            "The front is 1. It is between `low` and `high`, so it is appended: `result = [0, 1]`.\n\nIts last digit is 1 - that digit decides which children come next.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "queue (front →)",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              pointers: [{ name: "front", index: 0 }],
              states: { 0: "muted" },
              caption: "1 was popped; front is now 2",
            },
            { kind: "array", label: "result", values: [0, 1], states: { 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "num", value: "1" },
                { name: "last", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Extend 1 → 10 and 12",
          body:
            "Compute both neighbours of the last digit before touching the queue: `1 - 1 = 0` and `1 + 1 = 2`.\n\nBoth are valid digits, so enqueue `1·10 + 0 = 10` and `1·10 + 2 = 12`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "0 ≥ 0 → child 10" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "2 ≤ 9 → child 12" },
            {
              kind: "array",
              label: "queue (front →)",
              values: [2, 3, 4, 5, 6, 7, 8, 9, 10, 12],
              pointers: [{ name: "front", index: 0 }],
              states: { 8: "active", 9: "active" },
            },
          ],
        },
        {
          title: "Extend 2 → 21 and 23",
          body:
            "Pop 2, keep it (`result = [0, 1, 2]`) and extend: `2 - 1 = 1` gives 21, `2 + 1 = 3` gives 23.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "1 ≥ 0 → child 21" },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdictText: "3 ≤ 9 → child 23" },
            {
              kind: "array",
              label: "queue (front →)",
              values: [3, 4, 5, 6, 7, 8, 9, 10, 12, 21, 23],
              pointers: [{ name: "front", index: 0 }],
              states: { 9: "active", 10: "active" },
            },
            { kind: "array", label: "result", values: [0, 1, 2], states: { 2: "active" } },
          ],
        },
        {
          title: "9 + 1 = 10 is not a digit",
          body:
            "Skipping ahead - 3 through 8 extend the same way. At 9: the lower neighbour `9 - 1 = 8` is fine (child 98), but `9 + 1 = 10` is not a digit.\n\nThe check `0 <= d <= 9` fails, so nothing is enqueued for 10.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "1", result: "8", verdictText: "8 ≤ 9 → child 98" },
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "1",
              result: "10",
              verdict: "too-big",
              verdictText: "10 > 9 → no child",
            },
            {
              kind: "array",
              label: "queue front at pop time",
              values: [9, 10, 12, 21, 23, "…"],
              pointers: [{ name: "front", index: 0 }],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "0 − 1 is not a digit either",
          body:
            "Pop 10: it is in range, so it joins the result. Its last digit is 0.\n\n`0 - 1 = -1` is rejected - digits never go below 0 - while `0 + 1 = 1` enqueues `10·10 + 1 = 101`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "−",
              right: "1",
              result: "−1",
              verdict: "too-small",
              verdictText: "−1 < 0 → no child",
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "1 ≤ 9 → child 101" },
            {
              kind: "array",
              label: "result",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 10: "active" },
            },
          ],
        },
        {
          title: "21 joins the result",
          body:
            "Pop 21: it is between `low` and `high`, so it is appended - the final value of the answer list.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 21],
              states: { 12: "active" },
              caption: "12 was kept the same way a moment earlier",
            },
          ],
        },
        {
          title: "Extend 21 → 210 and 212",
          body:
            "Now extend it: `last = 1`, so compute `1 - 1 = 0` and `1 + 1 = 2` first.\n\nBoth are valid digits, so 210 and 212 are enqueued.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "0 ≥ 0 → child 210" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "2 ≤ 9 → child 212" },
          ],
        },
        {
          title: "23 > 21 → discard",
          body:
            "The next value is 23. Compare it with `high` first: `23 > 21`.\n\nSince children are always larger, 23 and everything below it in the queue is useless - `continue` skips it without any digit work.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "23",
              op: ">",
              right: "21",
              result: "True",
              verdict: "too-big",
              verdictText: "skip 23 - its children would be even bigger",
            },
            {
              kind: "array",
              label: "queue front at pop time",
              values: [23, "…"],
              pointers: [{ name: "front", index: 0 }],
              states: { 0: "out" },
            },
          ],
        },
        {
          title: "Return the sorted result",
          body:
            "Only stepping numbers were ever generated, in increasing order, so no sorting and no digit checks are needed. Work is proportional to how many stepping numbers are ≤ high - here 13 kept and a handful pruned.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 21],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "found",
                12: "found",
              },
            },
            { kind: "answer", label: "return", value: "[0,1,2,3,4,5,6,7,8,9,10,12,21]", sub: "generated in sorted order" },
          ],
        },
      ],
    },
  ],
};
