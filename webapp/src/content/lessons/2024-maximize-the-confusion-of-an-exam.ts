import type { Lesson } from "../../lib/types";

export const maximizeTheConfusionOfAnExam: Lesson = {
  question: 2024,
  statement:
    "A test has `answerKey[i]` equal to `'T'` or `'F'`. You may change at most `k` answers. Return the maximum number of consecutive questions that can end up with the same answer.",
  example: {
    input: 'answerKey = "TTFF", k = 2',
    output: "4",
    explanation: "Flip the two F's to T (or the two T's to F) and all 4 answers match.",
  },
  tags: ["String", "Sliding Window"],
  approaches: [
    {
      id: "every-substring",
      name: "Check every substring",
      tagline: "For every window, count how many answers must be flipped. Keep the best valid one.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    for j in range(i, n):",
        "        window = answerKey[i:j + 1]",
        "        flips = len(window) - max(window.count('T'), window.count('F'))",
        "        if flips <= k:",
        "            best = max(best, len(window))",
        "return best",
      ],
      code: `def max_consecutive_answers(answer_key, k):
    best = 0
    for i in range(len(answer_key)):
        for j in range(i, len(answer_key)):
            window = answer_key[i:j + 1]
            flips = len(window) - max(window.count('T'), window.count('F'))
            if flips <= k:
                best = max(best, len(window))
    return best`,
      steps: [
        {
          title: "Every start i, every end j",
          body:
            "A block of equal answers is just a window of `answerKey`. To make a window uniform we keep its **larger** group and flip the rest.\n\nSo try every window: `i` is its start, `j` its end, and `best` remembers the longest one we could afford.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "k", value: "2" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = i → window 'T'",
          body:
            "`j` starts at `i`, so the first window is the single character `answerKey[0:1] = 'T'`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "window", value: "'T'" }] },
          ],
        },
        {
          title: "0 flips for 'T'",
          body:
            "Count `T = 1`, `F = 0`. The larger group has 1 answer, so `1 - 1 = 0` flips are needed - the window is already uniform.\n\n`0 <= k`, so `best` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "T", value: "1", state: "active" },
                { key: "F", value: "0" },
              ],
            },
            { kind: "calc", label: "flips", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "'TT': 2 − 2 = 0",
          body:
            "Extend to `j = 1`: now `T = 2`, `F = 0`. Keep both T's, flip nothing: `2 - 2 = 0`.\n\n`best` grows to 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "T", value: "2", state: "active" },
                { key: "F", value: "0" },
              ],
            },
            { kind: "calc", label: "flips", left: "2", op: "−", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "'TTF': 3 − 2 = 1",
          body:
            "Add the first `F`: `T = 2`, `F = 1`. Keep the T's, flip the single F: `3 - 2 = 1` flip. Still within `k = 2`, so `best = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "active", 1: "active", 2: "compare" },
              window: { from: 0, to: 2 },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "T", value: "2", state: "active" },
                { key: "F", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "flips", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "'TTFF': 4 − 2 = 2 = k",
          body:
            "The full string has `T = 2`, `F = 2`. Keep either pair and flip the other: `4 - 2 = 2` flips, exactly the budget.\n\n`2 <= k`, so this window is valid and `best` becomes 4 - the canonical answer.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              window: { from: 0, to: 3 },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "T", value: "2" },
                { key: "F", value: "2", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "flips",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "2 ≤ k = 2 → allowed",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "No longer window exists → return 4",
          body:
            "Any window starting at `i = 1` or later has length at most 3, so nothing can beat 4. Return `best = 4`.\n\nThe price: about `n²/2` windows, each recounted from scratch.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Repeated counting is the waste",
            text: "Every window recounts its characters from zero. The sliding windows below reuse the counts as the window moves, which removes the extra n factor.",
          },
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            { kind: "answer", label: "return", value: "4", sub: "flip both F's to T, or both T's to F" },
          ],
        },
      ],
    },
    {
      id: "window-per-target",
      name: "Sliding window per target",
      tagline: "Fix the letter you want ('T', then 'F') and find the longest window with at most k of the other.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for target in 'TF':",
        "    left = flips = 0",
        "    for right in range(n):",
        "        if answerKey[right] != target: flips += 1",
        "        while flips > k:",
        "            if answerKey[left] != target: flips -= 1",
        "            left += 1",
        "        best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def max_consecutive_answers(answer_key, k):
    best = 0
    for target in 'TF':
        left = flips = 0
        for right in range(len(answer_key)):
            if answer_key[right] != target:
                flips += 1
            while flips > k:
                if answer_key[left] != target:
                    flips -= 1
                left += 1
            best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "Two passes: target 'T', then 'F'",
          body:
            "Instead of scoring every window, ask: *how long can a window be if it must become all 'T'?* Then repeat for 'F' and take the larger answer.\n\n`best` starts at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
            },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "Target 'T': fresh window",
          body:
            "For this pass, every `F` inside the window is a character we must flip. `left` marks the window start and `flips` counts those F's.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              pointers: [{ name: "left", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "'T'" },
                { name: "left", value: "0" },
                { name: "flips", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 0: T is free",
          body:
            "`answerKey[0] = 'T'` already equals the target, so no flip is charged. The window `[0..0]` is valid and `best = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "flips", value: "0" }, { name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "right = 1: 'TT' → best 2",
          body:
            "The second character is also `'T'`, so `flips` stays 0 and the window grows to length 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "vars", items: [{ name: "flips", value: "0" }, { name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "right = 2: F costs a flip",
          body:
            "`answerKey[2] = 'F'` differs from the target, so `flips` becomes 1. One flip is affordable, so the window `[0..2]` is valid and `best = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "flips", value: "1", state: "active" }, { name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "right = 3: flips = 2 = k",
          body:
            "The last `F` brings `flips` to 2. The while check is `2 > 2` - false - so nothing is removed. The whole string can become 'T', `best = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "found", 1: "found", 2: "compare", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              label: "while flips > k",
              left: "2",
              op: ">",
              right: "2",
              result: "false",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Second pass: target 'F'",
          body:
            "Reset `left = 0` and `flips = 0`, now counting T's as the expensive letter. `best` keeps its value from the first pass.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              pointers: [{ name: "left", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "'F'", state: "active" },
                { name: "left", value: "0" },
                { name: "flips", value: "0" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Target 'F' also spans all 4",
          body:
            "The two T's cost a flip each - exactly `k = 2` - and the F's are free, so the window reaches length 4 again. `best = max(4, 4) = 4`.\n\nIf a third T had appeared, `flips` would exceed `k` and the while loop would drop characters from the left.",
          pseudoLine: 9,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why left only moves forward",
            text: "Shrinking from the left is enough: a window that is invalid for the target stays invalid if only its right end grows. Each index enters and leaves the window once, so each pass is O(n).",
          },
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "compare", 1: "compare", 2: "found", 3: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "flips", value: "2" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "Return 4",
          body: "The better of the two passes is 4. Two passes, each `O(n)` - `O(n)` overall with `O(1)` extra space.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "max(4 for 'T', 4 for 'F')" },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One-pass sliding window",
      tagline: "Count both letters in one window; shrink only while the minority exceeds k.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = {'T': 0, 'F': 0}",
        "left = best = 0",
        "for right, ch in enumerate(answerKey):",
        "    count[ch] += 1",
        "    while min(count['T'], count['F']) > k:",
        "        count[answerKey[left]] -= 1",
        "        left += 1",
        "    best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def max_consecutive_answers(answer_key, k):
    count = {'T': 0, 'F': 0}
    left = best = 0
    for right, ch in enumerate(answer_key):
        count[ch] += 1
        while min(count['T'], count['F']) > k:
            count[answer_key[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "Count both letters in one window",
          body:
            "A window can become uniform if we flip the **minority** letter - so it is valid exactly when `min(count['T'], count['F']) <= k`.\n\nKeep one window `[left..right]` and both counts; no target letter needed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "T", value: "0" },
                { key: "F", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "left", value: "0" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "right = 0: T = 1",
          body:
            "Add the first character to the counts: `T = 1`, `F = 0`. The minority is `min(1, 0) = 0`, well under `k`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "active" },
              pointers: [{ name: "right", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "T", value: "1", state: "new" },
                { key: "F", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "minority", value: "0" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "right = 1: T = 2",
          body:
            "Another `T`: `T = 2`, `F = 0`, minority 0. The window is `[0..1]`, so `best = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "right", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "T", value: "2", state: "new" },
                { key: "F", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "minority", value: "0" }, { name: "best", value: "2" }] },
          ],
        },
        {
          title: "right = 2: F = 1",
          body:
            "The first `F` appears: `T = 2`, `F = 1`. The minority is 1, which is `<= 2`, so the window stays whole and `best = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "right", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "T", value: "2" },
                { key: "F", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "minority", value: "1" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "right = 3: minority = 2",
          body:
            "The last `F` makes `T = 2`, `F = 2`. Compute the minority before deciding anything: `min(2, 2) = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "right", index: 3 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "T", value: "2" },
                { key: "F", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "minority", value: "2", state: "active" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "2 > 2? No → keep the window",
          body:
            "The while condition fails, so `left` does not move and the window covers all four characters.\n\nWith `k = 1` it would be different: `2 > 1`, so we would drop `answerKey[left]` from the counts and advance `left` until the minority was 1 again.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "The window never needs to shrink below the best",
            text: "When the minority exceeds k, left advances just enough. Removing a majority character does not help, but the loop is still correct and each index is removed at most once.",
          },
          visual: [
            {
              kind: "calc",
              label: "while minority > k",
              left: "2",
              op: ">",
              right: "2",
              result: "false",
            },
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "left", value: "0" }] },
          ],
        },
        {
          title: "best = max(0, 4) = 4",
          body:
            "The window length is `right - left + 1 = 3 - 0 + 1 = 4`, so `best` becomes 4.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "window length = (right − left) + 1", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "One pass, two counters, constant extra space - the expected interview solution. Return 4.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "answerKey",
              chars: true,
              values: ["T", "T", "F", "F"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
