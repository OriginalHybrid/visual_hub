import type { Lesson } from "../../lib/types";

export const getEqualSubstringsWithinBudget: Lesson = {
  question: 1208,
  statement:
    "You are given two strings `s` and `t` of the same length and an integer `maxCost`. Changing `s[i]` into `t[i]` costs `|s[i] - t[i]|` - the absolute difference of their character codes. Return the maximum length of a substring of `s` that can be turned into the matching substring of `t` for a total cost of at most `maxCost`.",
  example: {
    input: 's = "abcd", t = "bcdf", maxCost = 3',
    output: "3",
    explanation: 'The per-position costs are 1, 1, 1, 2. The substring "abc" costs 3, and every longer substring costs at least 4.',
  },
  tags: ["String", "Binary Search", "Sliding Window", "Prefix Sum"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Try every start and end, keeping the running cost of the window.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    cost = 0",
        "    for j in i..n-1:",
        "        cost += |s[j] - t[j]|",
        "        if cost > maxCost: break",
        "        best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def equal_substring(s, t, maxCost):
    best = 0
    for i in range(len(s)):
        cost = 0
        for j in range(i, len(s)):
            cost += abs(ord(s[j]) - ord(t[j]))
            if cost > maxCost:
                break
            best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "Try every start and end",
          body:
            "A substring is fixed by a start `i` and an end `j`. The literal solution: for every start, walk `j` to the right, keep the running cost of `s[i..j]` versus `t[i..j]`, and record the longest window that stays within `maxCost`.\n\nFor the example the per-position costs are `|a-b| = 1`, `|b-c| = 1`, `|c-d| = 1`, `|d-f| = 2`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d"] },
            { kind: "array", label: "t", chars: true, values: ["b", "c", "d", "f"] },
            { kind: "array", label: "cost = |s[i] − t[i]|", values: [1, 1, 1, 2] },
            {
              kind: "vars",
              items: [
                { name: "maxCost", value: "3" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: cost 0 + 1 = 1",
          body:
            "Each start resets `cost` to 0, then adds the current position: `|a - b| = 1`, so `cost = 0 + 1 = 1`.\n\n`1 ≤ 3` - it fits - so the length-1 window is valid and `best` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              label: "cost += |a − b|",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 ≤ maxCost 3 · fits → best = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 1: cost 1 + 1 = 2",
          body:
            "Same start, one step further: add `|b - c| = 1` → `cost = 1 + 1 = 2`. Still within budget, so `best = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              label: "cost += |b − c|",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 ≤ maxCost 3 · fits → best = 2",
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 2: cost 2 + 1 = 3",
          body:
            "Add `|c - d| = 1`: `cost = 3`, exactly the budget. `3 ≤ 3` still fits - the window `[0..2]` is length 3, a new best.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              label: "cost += |c − d|",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 = maxCost · fits → best = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 3: cost 3 + 2 = 5 → break",
          body:
            "Add `|d - f| = 2`: `cost = 5`. Now `5 > 3`, so the inner loop breaks - every cost is non-negative, so any longer window from this start would cost even more.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              label: "cost += |d − f|",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "too-big",
              verdictText: "5 > 3 → break",
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "5", state: "muted" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 1: cost resets, breaks again",
          body:
            "`i` moves to 1 and `cost` resets to 0. The scan re-adds 1 and 1 (cost 2), then `|d - f| = 2` gives `2 + 2 = 4 > 3` → break.\n\nThe longest window from here is 2, so `best` stays 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > 3 → break",
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "4", state: "muted" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 2, 3: nothing longer",
          body:
            "From 2 the costs are 1 then `1 + 2 = 3` - length 2 at best. From 3 only `2` remains - length 1. No start can beat 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 0: "out", 1: "out", 2: "visited", 3: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "too-small",
              verdictText: "length 2 < best 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "All starts are exhausted. The best window was `[0..2]`: `\"abc\"` becomes `\"bcd\"` for `1 + 1 + 1 = 3`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "3", sub: "cost 1 + 1 + 1 = 3" },
          ],
        },
      ],
    },
    {
      id: "prefix-bisect",
      name: "Prefix sums + binary search",
      tagline: "Turn window costs into subtractions of prefix sums, then binary search the best end for each start.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "cost[k] = |s[k] - t[k]|",
        "prefix[0] = 0",
        "for k in 0..n-1: prefix[k+1] = prefix[k] + cost[k]",
        "best = 0",
        "for left in 0..n-1:",
        "    limit = prefix[left] + maxCost",
        "    end = last index with prefix[end] <= limit",
        "    best = max(best, end - left)",
        "return best",
      ],
      code: `from bisect import bisect_right
def equal_substring(s, t, maxCost):
    costs = [abs(ord(a) - ord(b)) for a, b in zip(s, t)]
    prefix = [0]
    for c in costs:
        prefix.append(prefix[-1] + c)
    best = 0
    for left in range(len(s)):
        limit = prefix[left] + maxCost
        end = bisect_right(prefix, limit) - 1
        best = max(best, end - left)
    return best`,
      steps: [
        {
          title: "Build the prefix sums",
          body:
            "`prefix[k]` is the total cost of the first `k` characters, so any window's cost is one subtraction: `cost(i..j) = prefix[j+1] - prefix[i]`.\n\nThe costs `1, 1, 1, 2` give `prefix = [0, 1, 2, 3, 5]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "cost", values: [1, 1, 1, 2] },
            { kind: "array", label: "prefix", values: [0, 1, 2, 3, 5], indexLabels: [0, 1, 2, 3, 4] },
            {
              kind: "vars",
              items: [
                { name: "maxCost", value: "3" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "left = 0: limit = 0 + 3 = 3",
          body:
            "A window starting at 0 may reach total prefix `prefix[0] + maxCost = 3`. So its right end is the largest prefix index whose value is ≤ 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3, 5],
              indexLabels: [0, 1, 2, 3, 4],
              pointers: [{ name: "left", index: 0 }],
            },
            {
              kind: "calc",
              label: "limit = prefix[left] + maxCost",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Search: end = 3 → length 3",
          body:
            "`bisect_right(prefix, 3)` returns 4 - the first index whose value exceeds 3 - so `end = 4 - 1 = 3`.\n\nCheck: `prefix[3] - prefix[0] = 3 ≤ 3` fits, while `prefix[4] - prefix[0] = 5` would not. Length `3 - 0 = 3`, so `best = 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3, 5],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "found", 4: "compare" },
              pointers: [{ name: "left", index: 0 }],
              connectors: [{ from: 0, to: 3, label: "length 3", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "cost of [0..2] = prefix[3] − prefix[0]",
              left: "3",
              op: "−",
              right: "0",
              result: "3",
              verdict: "match",
              verdictText: "= maxCost 3 → length 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "left = 1: limit = 1 + 3 = 4",
          body:
            "Next start: the prefix budget is `4`. `bisect_right` stops at index 4 again (the value 5 is the first one > 4), so `end = 3`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3, 5],
              indexLabels: [0, 1, 2, 3, 4],
              pointers: [{ name: "left", index: 1 }],
            },
            {
              kind: "calc",
              label: "limit = prefix[left] + maxCost",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Length 3 − 1 = 2",
          body:
            "The window `[1..2]` costs `prefix[3] - prefix[1] = 2` and is `3 - 1 = 2` characters long. Shorter than 3, so `best` is unchanged.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3, 5],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 3: "found" },
              pointers: [{ name: "left", index: 1 }],
            },
            {
              kind: "calc",
              label: "prefix[3] − prefix[1]",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "length 2 < best 3",
            },
          ],
        },
        {
          title: "left = 2: limit 5 → end 4",
          body:
            "`limit = 2 + 3 = 5`, and 5 is itself in the prefix array, so `bisect_right` passes it and stops at index 5 → `end = 4`.\n\nLength `4 - 2 = 2` - still not better.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3, 5],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 4: "found" },
              pointers: [{ name: "left", index: 2 }],
            },
            {
              kind: "calc",
              label: "limit = prefix[left] + maxCost",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
            },
            {
              kind: "calc",
              label: "length = end − left",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdict: "too-small",
              verdictText: "length 2 < best 3",
            },
          ],
        },
        {
          title: "left = 3: limit 6 → end 4",
          body:
            "`limit = 3 + 3 = 6` is past every prefix value, so `end = 4`, the last index. Length `4 - 3 = 1`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 3, 5],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "active", 4: "found" },
              pointers: [{ name: "left", index: 3 }],
            },
            {
              kind: "calc",
              label: "length = end − left",
              left: "4",
              op: "−",
              right: "3",
              result: "1",
              verdict: "too-small",
              verdictText: "length 1 < best 3",
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Every start was checked with one binary search: `n` searches of `log n` steps. `best = 3` is the answer.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "One window that never restarts: grow right, shrink left only while it is over budget.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left, cost, best = 0, 0, 0",
        "for right in 0..n-1:",
        "    cost += |s[right] - t[right]|",
        "    while cost > maxCost:",
        "        cost -= |s[left] - t[left]|",
        "        left += 1",
        "    best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def equal_substring(s, t, maxCost):
    left = cost = best = 0
    for right in range(len(s)):
        cost += abs(ord(s[right]) - ord(t[right]))
        while cost > maxCost:
            cost -= abs(ord(s[left]) - ord(t[left]))
            left += 1
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "One window, never restarted",
          body:
            "The brute force re-scans the same characters for every start. Instead keep **one** window `[left..right]`: `right` always moves forward, and `left` moves only when the window is over budget.\n\n`cost` is the running cost of the window - no re-summing.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d"] },
            { kind: "array", label: "t", chars: true, values: ["b", "c", "d", "f"] },
            { kind: "array", label: "cost = |s[i] − t[i]|", values: [1, 1, 1, 2] },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "cost", value: "0" },
                { name: "best", value: "0" },
                { name: "maxCost", value: "3" },
              ],
            },
          ],
        },
        {
          title: "right = 0: cost 0 + 1 = 1",
          body:
            "Add `|a - b| = 1`. The window is within budget, so it stays and `best = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              label: "cost += |a − b|",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 ≤ 3 · best = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "right = 2: cost grows to 3",
          body:
            "`right = 1` adds 1 (`cost = 2`), then `right = 2` adds 1 → `2 + 1 = 3`. Exactly at budget, so the window `[0..2]` is length 3 and `best = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              label: "cost += |c − d|",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 = maxCost · best = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "right = 3: cost 3 + 2 = 5",
          body:
            "Add `|d - f| = 2`: `cost = 5`. This is over budget - but first we just record the number; the shrinking happens next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              label: "cost += |d − f|",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "too-big",
              verdictText: "5 > 3 → must shrink",
            },
            { kind: "vars", items: [{ name: "cost", value: "5", state: "muted" }] },
          ],
        },
        {
          title: "Shrink: 5 − 1 = 4",
          body:
            "The `while` removes the leftmost cost: `cost -= |a - b|` gives `5 - 1 = 4`, and `left` becomes 1. `4 > 3` still, so it repeats.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "calc",
              label: "cost −= |a − b|",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > 3 → shrink again",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "cost", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Shrink again: 4 − 1 = 3",
          body:
            "Remove `|b - c| = 1`: `cost = 3` and `left = 2`. Now `3 ≤ 3`, so the while loop stops - the window `[2..3]` is legal again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 1: "out", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            {
              kind: "calc",
              label: "cost −= |b − c|",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ 3 → stop shrinking",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "cost", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Length 3 − 2 + 1 = 2",
          body:
            "The window is legal but short: `right - left + 1 = 2`. `best` keeps 3 - the longer `[0..2]` found earlier.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            {
              kind: "calc",
              label: "window length",
              left: "right − left + 1",
              op: "=",
              right: "3 − 2 + 1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < best 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "`right` has passed the end. Every index entered and left the window at most once, so the total work is O(n) - and `best` is 3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [1, 1, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
