import type { Lesson } from "../../lib/types";

export const constructTheRectangle: Lesson = {
  question: 492,
  statement:
    "A web developer wants to build a web page with a rectangular area of exactly `area`. Given the integer `area`, return `[length, width]` of the rectangle such that `length * width == area`, `length >= width`, and the difference `length - width` is as small as possible.",
  example: {
    input: "area = 4",
    output: "[2, 2]",
    explanation: "2 × 2 = 4 - the sides are equal, so the difference is 0 and cannot be beaten.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "every-width",
      name: "Try every width",
      tagline: "For each width from 1 to area, keep the legal factor pair that is closest to a square.",
      time: "O(area)",
      space: "O(1)",
      pseudocode: [
        "best = None",
        "for w in range(1, area + 1):",
        "    if area % w != 0: continue",
        "    l = area // w",
        "    if l < w: continue",
        "    if best is None or l - w < best[0] - best[1]:",
        "        best = [l, w]",
        "return best",
      ],
      code: `def construct_rectangle(area):
    best = None
    for w in range(1, area + 1):
        if area % w != 0:
            continue
        l = area // w
        if l < w:
            continue
        if best is None or l - w < best[0] - best[1]:
            best = [l, w]
    return best`,
      steps: [
        {
          title: "Try every width from 1 to area",
          body:
            "The literal search: for each width `w`, ask whether it divides `area`. If it does, `l = area // w` is the matching length; accept the pair only if `l >= w` and it is closer to a square than the best so far.\n\nFor `area = 4` there are just four widths to try - good for watching every decision.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "widths to try", values: [1, 2, 3, 4], pointers: [{ name: "w", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "area", value: "4" },
                { name: "best", value: "None" },
              ],
            },
          ],
        },
        {
          title: "w = 1: 4 % 1 = 0 → factor",
          body:
            "Compute the remainder first: `4 % 1 = 0`. Zero means 1 divides 4, so the `continue` on the next line is not taken.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "widths to try", values: [1, 2, 3, 4], states: { 0: "active" }, pointers: [{ name: "w", index: 0 }] },
            { kind: "calc", left: "4", op: "%", right: "1", result: "0", verdict: "match", verdictText: "remainder 0 → factor" },
          ],
        },
        {
          title: "w = 1 → candidate [4, 1], gap 3",
          body:
            "`l = 4 // 1 = 4`, and `l < w` is `4 < 1` → false, so the pair is legal. `best` is still `None`, so it is accepted immediately: `best = [4, 1]`, gap `4 - 1 = 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "4", op: "//", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "l", value: "4" },
                { name: "l ≥ w", value: "4 ≥ 1 → true" },
                { name: "gap", value: "4 − 1 = 3" },
                { name: "best", value: "[4, 1]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "w = 2: 4 % 2 = 0 → factor",
          body: "The next remainder: `4 % 2 = 0`. Again a divisor, so a length can be computed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "widths to try", values: [1, 2, 3, 4], states: { 0: "visited", 1: "active" }, pointers: [{ name: "w", index: 1 }] },
            { kind: "calc", left: "4", op: "%", right: "2", result: "0", verdict: "match", verdictText: "remainder 0 → factor" },
          ],
        },
        {
          title: "w = 2 → [2, 2] beats gap 3",
          body:
            "`l = 4 // 2 = 2` and `2 >= 2` passes. Now compare gaps: the new gap is `2 - 2 = 0`, the old one was `4 - 1 = 3`, and `0 < 3` is true - so `best` is replaced.\n\nThe square is always the winner.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdict: "match", verdictText: "new gap" },
            { kind: "calc", left: "0", op: "<", right: "3", result: "True", verdict: "match", verdictText: "0 < 3 → replace best" },
            {
              kind: "vars",
              items: [
                { name: "old best", value: "[4, 1]", state: "muted" },
                { name: "new best", value: "[2, 2]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "w = 3: 4 % 3 = 1 → skip",
          body:
            "`4 % 3 = 1` is not zero, so 3 is not a factor - `continue` and move on. No length is computed at all.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "widths to try", values: [1, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "w", index: 2 }] },
            { kind: "calc", left: "4", op: "%", right: "3", result: "1", verdictText: "remainder 1 → not a factor" },
          ],
        },
        {
          title: "w = 4: divides, but 1 < 4 → reject",
          body:
            "`4 % 4 = 0` - a factor - and `l = 4 // 4 = 1`. Then the legality check: `l < w` is `1 < 4` → true, so `continue` throws this pair away.\n\nA width larger than its length is just the same rectangle flipped, already covered by a smaller `w`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "widths to try", values: [1, 2, 3, 4], states: { 2: "visited", 3: "active" }, pointers: [{ name: "w", index: 3 }] },
            { kind: "calc", left: "4", op: "%", right: "4", result: "0", verdict: "match", verdictText: "factor" },
            { kind: "calc", left: "4", op: "//", right: "4", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "l", value: "1" },
                { name: "w", value: "4" },
                { name: "l < w", value: "1 < 4 → True", state: "muted" },
                { name: "action", value: "reject" },
              ],
            },
          ],
        },
        {
          title: "Return [2, 2]",
          body:
            "The loop ends with `best = [2, 2]`. Every width was tried, so the answer is guaranteed - at the cost of touching all `area` widths.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "best", value: "[2, 2]", state: "found" }] },
            { kind: "answer", label: "return", value: "[2, 2]", sub: "O(area) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "up-to-sqrt",
      name: "Scan up to √area",
      tagline: "Each factor pair has one side at most √area - scan only those widths and overwrite the best each time.",
      time: "O(√area)",
      space: "O(1)",
      pseudocode: [
        "limit = isqrt(area)",
        "best = None",
        "for w in range(1, limit + 1):",
        "    if area % w == 0:",
        "        best = [area // w, w]",
        "return best",
      ],
      code: `import math

def construct_rectangle(area):
    best = None
    for w in range(1, math.isqrt(area) + 1):
        if area % w == 0:
            best = [area // w, w]
    return best`,
      steps: [
        {
          title: "Only widths ≤ √4 = 2 matter",
          body:
            "Every factor pair has one member at most `√area`: if both sides were larger than the root, their product would exceed `area`. We always call the smaller side the width, so scanning `w = 1 … 2` covers every pair.\n\nEach divisor found simply overwrites `best` - no gap comparison needed.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "all possible widths",
              values: [1, 2, 3, 4],
              states: { 2: "out", 3: "out" },
              caption: "widths above √area only mirror lengths below it",
            },
            {
              kind: "vars",
              items: [
                { name: "√area", value: "isqrt(4) = 2" },
                { name: "range", value: "1 … 2" },
                { name: "best", value: "None" },
              ],
            },
          ],
        },
        {
          title: "w = 1: 4 % 1 = 0",
          body: "Compute the remainder: `4 % 1 = 0` → 1 is a divisor, so the body runs.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "widths in range", values: [1, 2], states: { 0: "active" }, pointers: [{ name: "w", index: 0 }] },
            { kind: "calc", left: "4", op: "%", right: "1", result: "0", verdict: "match", verdictText: "divides" },
          ],
        },
        {
          title: "Record [4, 1]",
          body: "The divisor is accepted: `best = [4 // 1, 1] = [4, 1]`, gap 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "best", value: "[4, 1]", state: "active" }, { name: "gap", value: "3" }] },
          ],
        },
        {
          title: "w = 2: 4 % 2 = 0",
          body: "`4 % 2 = 0` again - the second (and last) width in range is also a divisor.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "widths in range", values: [1, 2], states: { 0: "visited", 1: "active" }, pointers: [{ name: "w", index: 1 }] },
            { kind: "calc", left: "4", op: "%", right: "2", result: "0", verdict: "match", verdictText: "divides" },
          ],
        },
        {
          title: "Overwrite → [2, 2], gap 0",
          body:
            "`best` is replaced: `[4 // 2, 2] = [2, 2]`, gap 0.\n\nOverwriting blindly is safe because `w` only grows, so `l = area // w` only shrinks - each new divisor is at least as close to the square as the previous one.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "old best", value: "[4, 1]", state: "muted" }, { name: "new best", value: "[2, 2]", state: "found" }, { name: "gap", value: "2 − 2 = 0" }] },
          ],
        },
        {
          title: "The last write wins",
          body:
            "After the loop `best = [2, 2]`. The last accepted width is the largest divisor ≤ `√area`, and a larger width means a smaller length - hence the smallest possible gap.\n\nOnly 2 widths were scanned instead of 4; for `area = 10⁶` that is 1000 checks instead of a million.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "factor pairs",
              entries: [
                { key: "w = 1", value: "[4, 1] · gap 3" },
                { key: "w = 2", value: "[2, 2] · gap 0", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 2]", sub: "O(√area) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "sqrt-downward",
      name: "√area downward scan",
      tagline: "Start at the integer square root and walk down: the first divisor is already the best pair.",
      time: "O(√area) worst case",
      space: "O(1)",
      pseudocode: [
        "w = isqrt(area)",
        "while area % w != 0:",
        "    w -= 1",
        "return [area // w, w]",
      ],
      code: `import math

def construct_rectangle(area):
    w = math.isqrt(area)
    while area % w:
        w -= 1
    return [area // w, w]`,
      steps: [
        {
          title: "Start at the square root",
          body:
            "Walk down instead of up: `w = isqrt(4) = 2` is the largest width a legal pair can have. The first divisor found going down is automatically the best pair.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "candidates, largest first", values: [2, 1], pointers: [{ name: "w", index: 0 }], caption: "w only ever decreases from √area" },
            {
              kind: "vars",
              items: [
                { name: "area", value: "4" },
                { name: "w", value: "isqrt(4) = 2" },
              ],
            },
          ],
        },
        {
          title: "Compute 4 % 2 before deciding",
          body:
            "The `while` condition is evaluated first: `4 % 2 = 0` → falsy. The loop body never runs, so `w` stays 2.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "candidates", values: [2, 1], states: { 0: "active" }, pointers: [{ name: "w", index: 0 }] },
            { kind: "calc", left: "4", op: "%", right: "2", result: "0", verdict: "match", verdictText: "remainder 0 → stop" },
          ],
        },
        {
          title: "Length = 4 // 2 = 2",
          body: "The return line computes `l = area // w = 4 // 2 = 2` - the pair is `[2, 2]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
            { kind: "array", label: "pair", values: [2, 2], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Verify the constraints",
          body:
            "`2 >= 2` holds, and `2 * 2 = 4` is exactly `area`. The gap `2 - 2 = 0` cannot be improved - two equal sides are the best a rectangle can do.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "match", verdictText: "equals area" },
            {
              kind: "vars",
              items: [
                { name: "length", value: "2" },
                { name: "width", value: "2" },
                { name: "length ≥ width", value: "true" },
                { name: "gap", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Non-square aside: area = 37",
          body:
            "When the root is not a divisor the loop really walks: `isqrt(37) = 6`, and `37 % 6 = 1`, `37 % 5 = 2`, `37 % 4 = 1`, `37 % 3 = 1`, `37 % 2 = 1` - five decrements - until `37 % 1 = 0` returns `[37, 1]`.\n\nWorst case is still O(√area), but most inputs stop much sooner.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "candidates for area = 37",
              values: [6, 5, 4, 3, 2, 1],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "found" },
              caption: "every w fails 37 % w until w = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "isqrt(37)", value: "6" },
                { name: "37 % 1", value: "0" },
                { name: "result", value: "[37, 1]" },
              ],
            },
          ],
        },
        {
          title: "Why the first hit is optimal",
          body:
            "Going down from `√area`, the first `w` that divides is the **largest** width with `l >= w`. A larger width means a smaller length, so the gap `l - w` is minimal.\n\nFor `area = 4` the very first check succeeded - no walking was needed.",
          pseudoLine: 2,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why downward is fast",
            text: "Most areas have a divisor near the root, so the loop usually runs a handful of times; the worst case stays O(√area).",
          },
          visual: [
            {
              kind: "hash",
              label: "pairs for area = 4",
              entries: [
                { key: "w = 1", value: "[4, 1] · gap 3" },
                { key: "w = 2", value: "[2, 2] · gap 0", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "checks needed", value: "1" }, { name: "best", value: "[2, 2]" }] },
          ],
        },
        {
          title: "Return [2, 2]",
          body:
            "The downward scan found the square immediately. Its result matches the full search, with far fewer checks on large inputs.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "[2, 2]", sub: "O(√area) worst case · O(1) space" }],
        },
      ],
    },
  ],
};
