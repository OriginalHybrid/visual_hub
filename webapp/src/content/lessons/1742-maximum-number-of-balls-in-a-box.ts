import type { Lesson } from "../../lib/types";

export const maximumNumberOfBallsInABox: Lesson = {
  question: 1742,
  statement:
    "You have `highLimit - lowLimit + 1` balls, numbered from `lowLimit` to `highLimit`. Ball `i` is put into the box whose number is the sum of the digits of `i`. Return the maximum number of balls in any box.",
  example: {
    input: "lowLimit = 1, highLimit = 10",
    output: "2",
    explanation:
      "Balls 1 through 10 go into boxes 1, 2, ..., 9 and 1 again (since 1 + 0 = 1). Box 1 receives balls 1 and 10, so it holds 2 balls - more than any other box.",
  },
  tags: ["Hash Table", "Math", "Counting"],
  approaches: [
    {
      id: "boxes-of-balls",
      name: "Boxes of balls",
      tagline: "Simulate the boxes literally: keep a list of balls per box, then take the longest list.",
      time: "O(n log m)",
      space: "O(n)",
      pseudocode: [
        "boxes = {}                      # box number -> balls inside",
        "for ball in range(lowLimit, highLimit + 1):",
        "    total = sum of digits of ball",
        "    boxes.setdefault(total, []).append(ball)",
        "return max(len(balls) for balls in boxes.values())",
      ],
      code: `def count_balls(low_limit, high_limit):
    boxes = {}
    for ball in range(low_limit, high_limit + 1):
        total = sum(int(d) for d in str(ball))
        boxes.setdefault(total, []).append(ball)
    return max(len(balls) for balls in boxes.values())`,
      steps: [
        {
          title: "Ten balls, empty boxes",
          body:
            "`lowLimit = 1` and `highLimit = 10` give 10 balls, numbered 1 to 10. `boxes` maps a box number to the list of balls it receives.\n\nNothing is placed yet - the dictionary starts empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "active" },
              pointers: [{ name: "ball", index: 0 }],
            },
            { kind: "hash", label: "boxes", entries: [], emptyHint: "no balls placed yet" },
            {
              kind: "vars",
              items: [
                { name: "lowLimit", value: "1" },
                { name: "highLimit", value: "10" },
                { name: "balls", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Ball 1 → box 1",
          body:
            "Ball 1 is a single digit, so its digit sum is just 1 - nothing to add. `setdefault(1, [])` finds no list for box 1, creates one, and the ball is appended.\n\nBox 1 now holds `[1]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "active" },
              pointers: [{ name: "ball", index: 0 }],
            },
            { kind: "hash", label: "boxes", entries: [{ key: "1", value: "[1]", state: "new" }] },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "Balls 2-9 fill their own boxes",
          body:
            "The loop keeps going through 2, 3, ... 9. Every one is a single digit, so the digit sum equals the ball itself, and each opens a brand-new box.\n\nAfter eight more balls, boxes 1-9 each hold exactly one ball.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "next", index: 9, tone: "muted" }],
            },
            {
              kind: "hash",
              label: "boxes",
              entries: [
                { key: "1", value: "[1]" },
                { key: "2", value: "[2]" },
                { key: "3", value: "[3]" },
                { key: "4", value: "[4]" },
                { key: "5", value: "[5]" },
                { key: "6", value: "[6]" },
                { key: "7", value: "[7]" },
                { key: "8", value: "[8]" },
                { key: "9", value: "[9]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Ball 10: add its digits",
          body:
            "Ball 10 is the first two-digit number. `str(10)` is `\"10\"`, so the digits are 1 and 0, and the generator sums them: `1 + 0 = 1`.\n\nCompute first - where the ball goes depends on this total.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits of 10",
              values: ["1", "0"],
              chars: true,
              states: { 0: "active", 1: "compare" },
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "10 joins box 1",
          body:
            "`total = 1`, and box 1 already exists, so `setdefault` returns the existing list `[1]` and appends 10: `[1, 10]`.\n\nEvery other box still holds one ball - box 1 is now the leader with two.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "found" },
              connectors: [{ from: 0, to: 9, label: "same box", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "boxes",
              entries: [
                { key: "1", value: "[1, 10]", state: "found" },
                { key: "2", value: "[2]", state: "muted" },
                { key: "3", value: "[3]", state: "muted" },
                { key: "4", value: "[4]", state: "muted" },
                { key: "5", value: "[5]", state: "muted" },
                { key: "6", value: "[6]", state: "muted" },
                { key: "7", value: "[7]", state: "muted" },
                { key: "8", value: "[8]", state: "muted" },
                { key: "9", value: "[9]", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "len(box 1)", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Take the longest box",
          body:
            "The generator produces the length of every box list: 2, 1, 1, ... and `max` keeps the largest, 2.\n\nBox 1 is the busiest box, so the answer is 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "boxes",
              entries: [
                { key: "1", value: "[1, 10]", state: "found" },
                { key: "2", value: "[2]", state: "muted" },
                { key: "3", value: "[3]", state: "muted" },
                { key: "4", value: "[4]", state: "muted" },
                { key: "5", value: "[5]", state: "muted" },
                { key: "6", value: "[6]", state: "muted" },
                { key: "7", value: "[7]", state: "muted" },
                { key: "8", value: "[8]", state: "muted" },
                { key: "9", value: "[9]", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "box 1 holds balls [1, 10]" },
          ],
        },
      ],
    },
    {
      id: "string-counter",
      name: "Digit sum + Counter",
      tagline: "Turn each number into a string, sum its digits, and let a Counter do the tallying.",
      time: "O(n log m)",
      space: "O(log m)",
      pseudocode: [
        "count = Counter()",
        "for ball in range(lowLimit, highLimit + 1):",
        "    count[digit_sum(ball)] += 1",
        "return max(count.values())",
      ],
      code: `from collections import Counter

def count_balls(low_limit, high_limit):
    count = Counter()
    for ball in range(low_limit, high_limit + 1):
        count[sum(int(d) for d in str(ball))] += 1
    return max(count.values())`,
      steps: [
        {
          title: "An empty Counter",
          body:
            "A `Counter` is a dictionary that pretends missing keys are 0 - exactly what counting boxes needs. `count[s]` will hold how many balls have digit sum `s`.\n\nThe range is 1..10 and nothing has been counted yet.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "active" },
              pointers: [{ name: "ball", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "every box reads as 0" },
          ],
        },
        {
          title: "Ball 1 → count[1] = 1",
          body:
            "`str(1)` is `\"1\"`, one character. `int` turns it back into 1, and the Counter increments that slot from its default 0 to 1.\n\nOne ball, one box.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: ["1"],
              chars: true,
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "digit_sum", value: "1" }] },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Ball 2 → count[2] = 1",
          body:
            "Same story for ball 2: the digit sum is 2, so `count[2]` goes from 0 to 1.\n\nEach single-digit ball gets its own fresh slot.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: ["2"],
              chars: true,
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "digit_sum", value: "2" }] },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Balls 3-9 repeat the pattern",
          body:
            "The loop walks the remaining single digits. Every digit sum is unique, so `count` ends up with nine slots, each equal to 1.\n\nNo box has more than one ball yet - `max` would still be 1.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "next", index: 9, tone: "muted" }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
                { key: "9", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Ball 10: sum \"1\" + \"0\"",
          body:
            "Ball 10 has two characters. The generator converts each one and adds them: `1 + 0 = 1`.\n\nSo 10 competes for box 1, which already contains ball 1.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits of 10",
              values: ["1", "0"],
              chars: true,
              states: { 0: "active", 1: "compare" },
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "digit_sum", value: "1" }] },
          ],
        },
        {
          title: "count[1] becomes 2",
          body:
            "The Counter increments box 1 from 1 to 2. Now one slot holds two balls while the others hold one.\n\nThis is the only collision in the whole range.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "found" },
              connectors: [{ from: 0, to: 9, label: "both sum to 1", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "1", state: "muted" },
                { key: "5", value: "1", state: "muted" },
                { key: "6", value: "1", state: "muted" },
                { key: "7", value: "1", state: "muted" },
                { key: "8", value: "1", state: "muted" },
                { key: "9", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "max of the values",
          body:
            "`count.values()` are 2, 1, 1, ... 1. `max` returns 2.\n\nOne loop to count, one call to finish - the Counter does the bookkeeping for us.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "1", state: "muted" },
                { key: "5", value: "1", state: "muted" },
                { key: "6", value: "1", state: "muted" },
                { key: "7", value: "1", state: "muted" },
                { key: "8", value: "1", state: "muted" },
                { key: "9", value: "1", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log m) time · O(log m) boxes" },
          ],
        },
      ],
    },
    {
      id: "peel-and-run-max",
      name: "Peel digits + running max",
      tagline: "No strings, no Counter, no second pass: strip digits with % and //, count in a fixed array.",
      time: "O(n log m)",
      space: "O(1)",
      pseudocode: [
        "count, best = [0] * 37, 0",
        "for ball in range(lowLimit, highLimit + 1):",
        "    total, n = 0, ball",
        "    while n:",
        "        total += n % 10",
        "        n //= 10",
        "    count[total] += 1",
        "    best = max(best, count[total])",
        "return best",
      ],
      code: `def count_balls(low_limit, high_limit):
    count, best = [0] * 37, 0
    for ball in range(low_limit, high_limit + 1):
        total, n = 0, ball
        while n:
            total += n % 10
            n //= 10
        count[total] += 1
        best = max(best, count[total])
    return best`,
      steps: [
        {
          title: "37 counters, one best",
          body:
            "For numbers up to 10^4 the largest digit sum is 36 (from 9999), so 37 fixed counters cover every box. `count[s]` counts the balls in box `s`.\n\n`best` tracks the largest counter as we go, so the final `max` pass disappears.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "active" },
              pointers: [{ name: "ball", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count[0..36]", value: "all 0" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "Balls 1-9: one digit each",
          body:
            "For a single digit the while loop runs once: `total += n % 10` adds the digit and `n //= 10` makes n zero. Nine counters become 1.\n\n`best` is 1 so far.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "next", index: 9, tone: "muted" }],
            },
            {
              kind: "hash",
              label: "count (nonzero)",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
                { key: "9", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Ball 10: reset total and n",
          body:
            "Start the tenth ball: `total = 0` and `n = 10`. The number is copied into n so it can be destroyed digit by digit.\n\n`ball` itself stays 10 - it is never modified.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "ball", index: 9 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ball", value: "10" },
                { name: "total", value: "0", state: "new" },
                { name: "n", value: "10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Peel the ones digit: 10 % 10",
          body:
            "`n % 10` is the last digit: `10 % 10 = 0`. Add it to total - still 0.\n\nThis is the digit sum being built from right to left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "10", op: "%", right: "10", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0 + 0 = 0", state: "active" },
                { name: "n", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Drop it: 10 // 10 = 1",
          body:
            "Integer division removes the digit just processed: `10 // 10 = 1`. Now n is 1 and the while loop runs again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "10", op: "//", right: "10", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "n", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Peel the next digit: 1 % 10",
          body:
            "`1 % 10 = 1` is the remaining digit. `total` grows to `0 + 1 = 1`.\n\nBoth digits have now been added - the same sum as the string version, without ever building a string.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "10", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0 + 1 = 1", state: "active" },
                { name: "n", value: "1" },
              ],
            },
          ],
        },
        {
          title: "n = 0 → loop ends",
          body:
            "`1 // 10 = 0`, so the while condition fails and the digit sum is final: 1.\n\nThe next line records it in the counter for box 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "//", right: "10", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1", state: "found" },
                { name: "n", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "count[1] goes 1 → 2",
          body:
            "Box 1 already held ball 1, so its counter increments from 1 to 2. Every other counter stays at 1.\n\nThis is the first time any box reaches 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count (nonzero)",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "1", state: "muted" },
                { key: "5", value: "1", state: "muted" },
                { key: "6", value: "1", state: "muted" },
                { key: "7", value: "1", state: "muted" },
                { key: "8", value: "1", state: "muted" },
                { key: "9", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "best = max(1, 2) = 2",
          body:
            "`best` was 1 and the updated counter is 2, so `max(1, 2)` stores 2. Had the counter stayed at 1, nothing would change.\n\nKeeping the maximum on the fly costs one comparison per ball.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "count[1]", value: "2" },
                { name: "best", value: "max(1, 2) = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best",
          body:
            "After the last ball the loop ends and `best = 2` is returned directly.\n\nO(n log m) time for n balls with at most m digits, and only 37 counters of space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "single pass · 37 counters" },
          ],
        },
      ],
    },
  ],
};
