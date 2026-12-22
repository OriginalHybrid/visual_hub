import type { Lesson } from "../../lib/types";

export const detectPatternOfLengthMRepeatedKOrMoreTimes: Lesson = {
  question: 1566,
  statement:
    "Given an array of positive integers `arr` and two integers `m` and `k`, return `true` if there is a pattern of length `m` that repeats `k` or more times consecutively somewhere in the array.",
  example: {
    input: "arr = [1,2,1,2,1,1,1,2], m = 2, k = 2",
    output: "true",
    explanation: "The pattern [1,2] of length 2 repeats 2 times consecutively at the start.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every start and compare all m·k cells with the cell m positions earlier.",
      time: "O(n · m · k)",
      space: "O(1)",
      pseudocode: [
        "n = len(arr)",
        "for start in range(n - m*k + 1):",
        "    ok = True",
        "    for t in range(m*k):",
        "        if arr[start + t] != arr[start + t % m]:",
        "            ok = False",
        "            break",
        "    if ok:",
        "        return True",
        "return False",
      ],
      code: `def contains_pattern(arr, m, k):
    n = len(arr)
    for start in range(n - m * k + 1):
        ok = True
        for t in range(m * k):
            if arr[start + t] != arr[start + t % m]:
                ok = False
                break
        if ok:
            return True
    return False`,
      steps: [
        {
          title: "Only five windows fit",
          body:
            "A valid pattern is `k` copies of a block of `m` cells, so it occupies `m·k = 2·2 = 4` consecutive positions. With `n = 8` the window can start at 0 through 4 - five candidates.\n\nFor each start we assume `ok = True`, then compare every cell of the window with the cell `m` positions earlier.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              window: { from: 0, to: 3 },
              caption: "the first candidate window: m·k = 4 cells",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "m", value: "2" },
                { name: "k", value: "2" },
                { name: "windows", value: "8 − 4 + 1 = 5" },
              ],
            },
          ],
        },
        {
          title: "start = 0 · assume ok",
          body:
            "The first window is `arr[0:4] = [1,2,1,2]`. Set `ok = True` and begin the inner scan at `t = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              window: { from: 0, to: 3 },
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: "0" },
                { name: "ok", value: "True" },
              ],
            },
          ],
        },
        {
          title: "t = 0, 1 · compare with itself",
          body:
            "While `t < m`, the offset `t % m` equals `t`, so each cell is compared with itself and always matches. The first interesting comparison is `t = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              window: { from: 0, to: 3 },
              states: { 0: "compare", 1: "compare" },
              caption: "t = 0: arr[0] vs arr[0] · t = 1: arr[1] vs arr[1]",
            },
            { kind: "vars", items: [{ name: "ok", value: "True" }] },
          ],
        },
        {
          title: "t = 2 · arr[2] vs arr[0]",
          body:
            "`t % m = 0`, so compare `arr[2] = 1` with `arr[0] = 1`. Equal, so `ok` stays True and the scan continues.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              window: { from: 0, to: 3 },
              states: { 0: "compare", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "1 vs 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "difference 0 → equal",
            },
          ],
        },
        {
          title: "t = 3 · arr[3] vs arr[1]",
          body:
            "`t % m = 1`, so compare `arr[3] = 2` with `arr[1] = 2`. Equal again - every comparison of this window has passed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              window: { from: 0, to: 3 },
              states: { 0: "visited", 1: "compare", 2: "visited", 3: "compare" },
              connectors: [{ from: 1, to: 3, label: "2 vs 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "difference 0 → equal",
            },
          ],
        },
        {
          title: "ok → return True",
          body:
            "All `m·k = 4` comparisons passed, so the window `[1,2,1,2]` is exactly two copies of `[1,2]`. Return True.\n\nHad any comparison failed, `break` would leave the inner loop with `ok = False`, and `start` would advance to 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "[1,2] repeated 2 times" },
          ],
        },
      ],
    },
    {
      id: "block-comparison",
      name: "Block comparison",
      tagline: "Slice the window into blocks of m and count how many consecutive blocks equal the first.",
      time: "O(n²) worst case",
      space: "O(m)",
      pseudocode: [
        "n = len(arr)",
        "for start in range(n - m*k + 1):",
        "    block = arr[start : start + m]",
        "    reps = 1",
        "    i = start + m",
        "    while i + m <= n and arr[i : i + m] == block:",
        "        reps += 1",
        "        i += m",
        "    if reps >= k:",
        "        return True",
        "return False",
      ],
      code: `def contains_pattern(arr, m, k):
    n = len(arr)
    for start in range(n - m * k + 1):
        block = arr[start:start + m]
        reps = 1
        i = start + m
        while i + m <= n and arr[i:i + m] == block:
            reps += 1
            i += m
        if reps >= k:
            return True
    return False`,
      steps: [
        {
          title: "Count matching blocks",
          body:
            "Treat the window as blocks of `m` cells. Keep the first block, then count how many following blocks are identical to it - `reps` starts at 1 because the block counts as its own first repetition.\n\nAs soon as `reps` reaches `k`, the same pattern has repeated `k` times.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "active" },
              caption: "a block is m = 2 adjacent cells",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "start = 0 · take the first block",
          body:
            "`block = arr[0:2] = [1,2]`, `reps = 1`, and `i` jumps to the next block at index 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "block", value: "[1, 2]" },
                { name: "reps", value: "1" },
                { name: "i", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Compare arr[2:4] with the block",
          body:
            "The next block is `arr[2:4] = [1,2]`. Compare it with `block = [1,2]`: identical, so the `while` body runs.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              window: { from: 2, to: 3 },
              states: { 0: "muted", 1: "muted", 2: "compare", 3: "compare" },
              caption: "arr[2:4] = [1,2] equals block [1,2]",
            },
          ],
        },
        {
          title: "reps = 1 + 1 = 2",
          body: "One more matching block, so the repetition count grows by one.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "reps", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "reps", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i moves to 4",
          body:
            "Advance `i` by `m` so it points at the next block. `i + m = 6 <= 8`, so the loop condition still holds and the blocks are compared again.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              window: { from: 4, to: 5 },
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 4, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "i", value: "4" }] },
          ],
        },
        {
          title: "arr[4:6] = [1,1] differs",
          body:
            "`[1,1]` is not `[1,2]`, so the `while` loop stops. `reps` stays 2 - the run of equal blocks has ended.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              window: { from: 4, to: 5 },
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "compare", 5: "compare" },
              caption: "arr[4:6] = [1,1] vs block [1,2]",
            },
          ],
        },
        {
          title: "reps 2 ≥ k 2",
          body:
            "Two consecutive blocks equal the first one, which is exactly the pattern repeated `k = 2` times. The condition passes.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "reps", value: "2", state: "found" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The first start already produced `k` equal blocks, so the answer is `true`.\n\nHad `reps` stayed below `k`, `start` would advance and the count would restart from a fresh block.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out", 5: "out" },
            },
            { kind: "answer", label: "return", value: "true", sub: "2 identical blocks in a row" },
          ],
        },
      ],
    },
    {
      id: "running-match-count",
      name: "Running match count",
      tagline: "Compare each cell with the one m ahead and keep a streak - a streak of (k−1)·m means k repeats.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "cnt = 0",
        "for i in range(len(arr) - m):",
        "    if arr[i] != arr[i + m]:",
        "        cnt = 0",
        "        continue",
        "    cnt += 1",
        "    if cnt == (k - 1) * m:",
        "        return True",
        "return False",
      ],
      code: `def contains_pattern(arr, m, k):
    cnt = 0
    for i in range(len(arr) - m):
        if arr[i] != arr[i + m]:
            cnt = 0
            continue
        cnt += 1
        if cnt == (k - 1) * m:
            return True
    return False`,
      steps: [
        {
          title: "Matches m apart must chain",
          body:
            "Compare each cell with the cell `m` positions later. If that equality holds for `(k−1)·m` consecutive positions, then a stretch of `m·k` cells is periodic with period `m` - the same block appears `k` times.\n\n`cnt` counts the current chain of equalities; the target is `(k−1)·m = 2`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 1, 2, 1, 1, 1, 2] },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2" },
                { name: "k", value: "2" },
                { name: "target", value: "(2 − 1)·2 = 2" },
                { name: "cnt", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · arr[0] vs arr[2]",
          body:
            "`arr[0] = 1` and `arr[2] = 1`. Compute the difference - zero means equal.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              states: { 0: "compare", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "m = 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "equal → extend the chain",
            },
          ],
        },
        {
          title: "cnt = 0 + 1 = 1",
          body: "The chain grows by one. It is still below the target of 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "cnt", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "cnt", value: "1" }] },
          ],
        },
        {
          title: "Check 1 == 2 → no",
          body:
            "One match is not enough: `(k−1)·m = 2` consecutive matches are needed. The loop continues.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "cnt", value: "1" },
                { name: "target", value: "2" },
                { name: "cnt == target", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · arr[1] vs arr[3]",
          body:
            "`arr[1] = 2` and `arr[3] = 2` - equal again, so the chain continues.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              states: { 0: "visited", 1: "compare", 2: "visited", 3: "compare" },
              connectors: [{ from: 1, to: 3, label: "m = 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "equal → extend the chain",
            },
          ],
        },
        {
          title: "cnt = 1 + 1 = 2",
          body: "The second consecutive match - now `cnt` equals the target.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "cnt", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "cnt", value: "2", state: "found" },
                { name: "target", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Check 2 == 2 → return True",
          body:
            "Two consecutive equalities at distance `m` mean `arr[0..3] = [1,2,1,2]` - the block `[1,2]` repeated twice. The condition passes.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "a chain of 2 matches spans m·k = 4 cells",
            },
            {
              kind: "vars",
              items: [
                { name: "cnt", value: "2", state: "found" },
                { name: "target", value: "2" },
                { name: "cnt == target", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "One pass, one counter: O(n) time and O(1) space. A mismatch would simply reset `cnt` to 0 and the scan would continue.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 1, 2, 1, 1, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
