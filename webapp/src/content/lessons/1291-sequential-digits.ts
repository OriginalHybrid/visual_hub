import type { Lesson } from "../../lib/types";

export const sequentialDigits: Lesson = {
  question: 1291,
  statement:
    "An integer has sequential digits when every digit is exactly one more than the digit before it - `123`, `2345` and `89` all qualify. Given `low` and `high`, return a sorted list of all sequential-digit integers in the range `[low, high]`.",
  example: {
    input: "low = 100, high = 300",
    output: "[123, 234]",
    explanation: "123 (1→2→3) and 234 (2→3→4) are the only sequential numbers in the range.",
  },
  tags: ["Enumeration", "String"],
  approaches: [
    {
      id: "range-scan",
      name: "Scan every number",
      tagline: "Try each number in the range and check its digits one by one.",
      time: "O(high − low)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for num in range(low, high + 1):",
        "    s = str(num)",
        "    if all adjacent digits differ by +1:",
        "        result.append(num)",
        "return result",
      ],
      code: `def sequential_digits(low, high):
    result = []
    for num in range(low, high + 1):
        s = str(num)
        if all(int(s[i]) + 1 == int(s[i + 1]) for i in range(len(s) - 1)):
            result.append(num)
    return result`,
      steps: [
        {
          title: "Try all 201 numbers",
          body:
            "The range holds `300 − 100 + 1 = 201` numbers. For each one we turn it into a string and check that every adjacent pair grows by exactly 1.\n\n`result` collects the survivors.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "low", value: "100" },
                { name: "high", value: "300" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "100: 1 → 0 is not +1",
          body:
            "Digits `1, 0`: after 1 we need 2, but the next digit is 0. The subtraction shows the gap: `0 − 1 = −1`.\n\nRejected - no append.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num = 100",
              values: ["1", "0", "0"],
              chars: true,
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "1→0", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "0",
              op: "−",
              right: "1",
              result: "−1",
              verdictText: "need +1 → reject",
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "110: 1 → 1 is not +1",
          body:
            "A repeated digit fails the same test: `1 − 1 = 0 ≠ 1`. Numbers with a 0 or a repeat can never be sequential, so these early rejects are cheap.\n\nStill nothing in `result`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num = 110",
              values: ["1", "1", "0"],
              chars: true,
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "1→1", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdictText: "need +1 → reject",
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "123: both gaps are 1 → keep",
          body:
            "`2 − 1 = 1` and `3 − 2 = 1`, so every adjacent pair is +1. Append 123.\n\nThis is the first hit - and the example's first answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "num = 123",
              values: ["1", "2", "3"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
              connectors: [
                { from: 0, to: 1, label: "1→2", tone: "mint" },
                { from: 1, to: 2, label: "2→3", tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "and 3 − 2 = 1 → keep",
            },
            { kind: "vars", items: [{ name: "result", value: "[123]" }] },
          ],
        },
        {
          title: "129: 2 → 9 jumps by 7",
          body:
            "The prefix `12` looks promising, but `9 − 2 = 7`: after 2 we need 3, not 9. Rejected.\n\nOne bad pair is enough - the check stops there.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num = 129",
              values: ["1", "2", "9"],
              chars: true,
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [
                { from: 0, to: 1, label: "1→2", tone: "mint" },
                { from: 1, to: 2, label: "2→9", tone: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "9",
              op: "−",
              right: "2",
              result: "7",
              verdictText: "need +1 → reject",
            },
            { kind: "vars", items: [{ name: "result", value: "[123]" }] },
          ],
        },
        {
          title: "234: 2 → 3 → 4 → keep",
          body:
            "Both gaps are 1 again, so append 234. After it the scan continues to 300 without another hit.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "num = 234",
              values: ["2", "3", "4"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
              connectors: [
                { from: 0, to: 1, label: "2→3", tone: "mint" },
                { from: 1, to: 2, label: "3→4", tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "and 4 − 3 = 1 → keep",
            },
            { kind: "vars", items: [{ name: "result", value: "[123, 234]" }] },
          ],
        },
        {
          title: "Return [123, 234]",
          body:
            "All 201 numbers were tested; only two survived. Correct, but almost every number was checked digit by digit for nothing - the next approaches generate only sequential numbers.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[123, 234]",
              sub: "the only sequential numbers in [100, 300]",
            },
          ],
        },
      ],
    },
    {
      id: "generate-filter",
      name: "Generate all + filter",
      tagline: "Grow sequential numbers from single-digit seeds, then keep those in range.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "nums = []",
        "for start in 1..8:",
        "    num = start",
        "    while num <= high:",
        "        nums.append(num)",
        "        if num % 10 == 9: break",
        "        num = num * 10 + (num % 10) + 1",
        "return sorted(n for n in nums if n >= low)",
      ],
      code: `def sequential_digits(low, high):
    nums = []
    for start in range(1, 9):
        num = start
        while num <= high:
            nums.append(num)
            if num % 10 == 9:
                break
            num = num * 10 + num % 10 + 1
    return sorted(n for n in nums if n >= low)`,
      steps: [
        {
          title: "nums = [] · seeds 1..8",
          body:
            "Every sequential number is a prefix of `123456789`: start from a digit and keep appending `last + 1`. There are only 8 useful seeds - 9 has no next digit.\n\n`nums` will hold every sequential number up to `high`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "seeds", values: [1, 2, 3, 4, 5, 6, 7, 8] },
            {
              kind: "vars",
              items: [
                { name: "nums", value: "[]" },
                { name: "low", value: "100" },
                { name: "high", value: "300" },
              ],
            },
          ],
        },
        {
          title: "Seed 1 grows: 1 → 12 → 123",
          body:
            "From 1 the next number is `1·10 + 2 = 12`, then `12·10 + 3 = 123`. The next would be 1234, already `> high = 300`, so this seed stops.\n\nAll three were appended to `nums`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 12, 123] },
            { kind: "vars", items: [{ name: "start", value: "1" }] },
          ],
        },
        {
          title: "Seed 2 grows: 2 → 23 → 234",
          body:
            "Same growth from 2. 234 ≤ 300 so it is kept; 2345 would not be.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 12, 123, 2, 23, 234] },
            { kind: "vars", items: [{ name: "start", value: "2" }] },
          ],
        },
        {
          title: "Seeds 3..8 fill the rest",
          body:
            "Each seed grows until it passes 300 or its last digit is 9 (`89` has no next digit). That gives 18 candidates - a fixed, tiny amount of work.\n\nThey sit in blocks by seed, not in sorted order.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, 123, 2, 23, 234, 3, 34, 4, 45, 5, 56, 6, 67, 7, 78, 8, 89],
              caption: "18 numbers - many below low",
            },
          ],
        },
        {
          title: "Filter n ≥ 100",
          body:
            "Only 123 and 234 reach `low = 100`. The generator expression `n for n in nums if n >= low` drops the rest.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, 123, 2, 23, 234, 3, 34, 4, 45, 5, 56, 6, 67, 7, 78, 8, 89],
              states: {
                0: "muted",
                1: "muted",
                2: "found",
                3: "muted",
                4: "muted",
                5: "found",
                6: "muted",
                7: "muted",
                8: "muted",
                9: "muted",
                10: "muted",
                11: "muted",
                12: "muted",
                13: "muted",
                14: "muted",
                15: "muted",
                16: "muted",
                17: "muted",
              },
              caption: "only the two green cells pass n >= 100",
            },
            { kind: "vars", items: [{ name: "kept", value: "[123, 234]" }] },
          ],
        },
        {
          title: "Sort and return",
          body:
            "`sorted()` orders the survivors: `[123, 234]`. Here they were already in order - but with `low = 12` the blocks would mix (`12, 123, 23`) and sorting would matter.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [123, 234],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[123, 234]",
              sub: "every sequential number in range",
            },
          ],
        },
      ],
    },
    {
      id: "digit-window",
      name: "Sliding window on 123456789",
      tagline: "Every sequential number is a window of consecutive digits of 123456789.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        's = "123456789"',
        "result = []",
        "for length in len(low) .. len(high):",
        "    for i in 0 .. 9 - length:",
        "        num = int(s[i:i+length])",
        "        if low <= num <= high:",
        "            result.append(num)",
        "return result",
      ],
      code: `def sequential_digits(low, high):
    s = "123456789"
    result = []
    lo, hi = len(str(low)), len(str(high))
    for length in range(lo, hi + 1):
        for i in range(10 - length):
            num = int(s[i:i + length])
            if low <= num <= high:
                result.append(num)
    return result`,
      steps: [
        {
          title: "Only 3-digit windows matter",
          body:
            "Any sequential number is a run of consecutive digits of `123456789` - that string contains all of them. `low = 100` and `high = 300` both have 3 digits, so only length 3 is tried.\n\nThere are `10 − 3 = 7` windows of that length.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
              chars: true,
              caption: "s = 123456789",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3" },
                { name: "hi", value: "3" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Window 123: read it",
          body:
            "The first window is `s[0:3] = “123”`, converted to `num = 123`.\n\nReading a window is one slice plus one int() - no digit-by-digit checks.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
              chars: true,
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "s[0:3]",
            },
            { kind: "vars", items: [{ name: "num", value: "123" }] },
          ],
        },
        {
          title: "Check 100 ≤ 123 ≤ 300",
          body:
            "Both bounds hold, so 123 belongs in the answer. One chained comparison decides it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
              chars: true,
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "calc",
              left: "100 ≤ 123",
              op: "≤",
              right: "300",
              result: "true",
              verdict: "match",
              verdictText: "in range",
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Append 123",
          body:
            "Accepted, so append: `result = [123]`.\n\nThen the window slides one cell right.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
              chars: true,
              window: { from: 0, to: 2 },
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[123]" }] },
          ],
        },
        {
          title: "Window 234: check the bounds",
          body:
            "The next window is `s[1:4] = “234”`: `100 ≤ 234 ≤ 300` is true again.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
              chars: true,
              window: { from: 1, to: 3 },
              states: { 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "calc",
              left: "100 ≤ 234",
              op: "≤",
              right: "300",
              result: "true",
              verdict: "match",
              verdictText: "in range",
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "234" },
                { name: "result", value: "[123]" },
              ],
            },
          ],
        },
        {
          title: "Append 234",
          body:
            "`result = [123, 234]`. The window keeps sliding: 345, 456, 567, 678, 789 remain.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
              chars: true,
              window: { from: 1, to: 3 },
              states: { 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[123, 234]" }] },
          ],
        },
        {
          title: "Window 345: too big",
          body:
            "`100 ≤ 345` holds but `345 ≤ 300` does not: the window overshoots `high`. Since windows only grow as they slide right, every remaining one is rejected too.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
              chars: true,
              window: { from: 2, to: 4 },
              states: { 2: "active", 3: "active", 4: "active" },
            },
            {
              kind: "calc",
              left: "100 ≤ 345",
              op: "≤",
              right: "300",
              result: "false",
              verdict: "too-big",
              verdictText: "345 > high",
            },
            { kind: "vars", items: [{ name: "result", value: "[123, 234]" }] },
          ],
        },
        {
          title: "Last window 789: still too big",
          body:
            "The final window is the largest, `789 > 300`. The inner loop ends, then the outer loop finds no more lengths to try.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
              chars: true,
              window: { from: 6, to: 8 },
              states: { 6: "active", 7: "active", 8: "active" },
            },
            {
              kind: "calc",
              left: "100 ≤ 789",
              op: "≤",
              right: "300",
              result: "false",
              verdict: "too-big",
              verdictText: "789 > high",
            },
            { kind: "vars", items: [{ name: "result", value: "[123, 234]" }] },
          ],
        },
        {
          title: "Return [123, 234]",
          body:
            "Seven slices and seven comparisons - two passed. No per-number digit checking at all, and the work is O(1) because the digit string is fixed at 9 characters.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[123, 234]",
              sub: "windows 123 and 234 of 123456789",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-queue",
      name: "BFS queue",
      tagline: "Queue the seeds, pop the front, keep it if in range, and enqueue its one-digit extension.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "q = deque(1 .. 8)",
        "while q:",
        "    num = q.popleft()",
        "    if num > high: continue",
        "    if low <= num: result.append(num)",
        "    if num % 10 + 1 < 10:",
        "        q.append(num * 10 + num % 10 + 1)",
        "return result",
      ],
      code: `from collections import deque
def sequential_digits(low, high):
    result = []
    q = deque(range(1, 9))
    while q:
        num = q.popleft()
        if num > high:
            continue
        if low <= num:
            result.append(num)
        if num % 10 + 1 < 10:
            q.append(num * 10 + num % 10 + 1)
    return result`,
      steps: [
        {
          title: "Seed the queue with 1..8",
          body:
            "Think of the queue as a to-do list of partial numbers. Every sequential number starts with one of the digits 1..8, so those are the seeds (9 can never be extended).\n\n`result` starts empty.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[]" },
                { name: "low", value: "100" },
                { name: "high", value: "300" },
              ],
            },
          ],
        },
        {
          title: "Pop 1, push 12",
          body:
            "Take the front: `num = 1`. It is below `low`, so it is not kept. Its last digit is 1, so the next number in its family, `12`, joins the back of the queue.\n\nAfter the pop, the front is 2.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [2, 3, 4, 5, 6, 7, 8, 12],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "1" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Pop 8, push 89",
          body:
            "The seeds 2..8 do the same: each is below 100, each pushes its two-digit extension. When 8 is processed the queue holds exactly `12, 23, …, 89` - all 2-digit sequential numbers, in order.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [12, 23, 34, 45, 56, 67, 78, 89],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "8" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Pop 12, push 123",
          body:
            "Now the front is two-digit. 12 is still below `low = 100`, so it is skipped, and 123 is queued at the back.\n\nNotice the order: shorter numbers always leave the queue before longer ones.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [23, 34, 45, 56, 67, 78, 89, 123],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "12" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Pop 123 → it is in range",
          body:
            "`100 ≤ 123 ≤ 300`, so 123 is appended to the result. Its extension 1234 is queued as well - it will be rejected later by the `> high` check.\n\nThis `if` is the filter: everything generated is checked against the bounds exactly once.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [234, 345, 456, 567, 678, 789, 1234],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "123" },
                { name: "result", value: "[123]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 234 → keep 234 too",
          body:
            "Another hit: `234 ≤ 300`. Append it, queue 2345, and move on.\n\nEvery other number popped from here on is larger than 300.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [345, 456, 567, 678, 789, 1234, 2345],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "234" },
                { name: "result", value: "[123, 234]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 345 → too big, skip",
          body:
            "`345 > high`, so `continue` throws it away without appending or extending. The same happens to 456, 567, 678, 789, 1234 and 2345 - every one exceeds 300.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [456, 567, 678, 789, 1234, 2345],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "345", state: "muted" },
                { name: "result", value: "[123, 234]" },
              ],
            },
          ],
        },
        {
          title: "Queue empty → return",
          body:
            "After the last pop the queue is empty, the `while q` loop ends, and the result is returned: `[123, 234]`.\n\nEach number is generated and checked once, and the queue keeps them in increasing order - no sorting needed.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: "empty" },
                { name: "result", value: "[123, 234]" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[123, 234]",
              sub: "generated in order · O(1) work",
            },
          ],
        },
      ],
    },
  ],
};
