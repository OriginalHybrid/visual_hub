import type { Lesson } from "../../lib/types";

export const numberOfSubstringsContainingAllThreeCharacters: Lesson = {
  question: 1358,
  statement:
    "Given a string `s` consisting only of the characters `a`, `b` and `c`, return the number of substrings that contain at least one occurrence of all three characters.",
  example: {
    input: 's = "abcabc"',
    output: "10",
    explanation:
      "Grouped by start index: 4 substrings start at 0, 3 at 1, 2 at 2 and 1 at 3 - all 10 contain an a, a b and a c.",
  },
  tags: ["String", "Sliding Window"],
  approaches: [
    {
      id: "check-every-substring",
      name: "Check every substring",
      tagline: "For every start, grow the end and test the letter counts - the literal scan.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i from 0 to n-1:",
        "    count = {a: 0, b: 0, c: 0}",
        "    for j from i to n-1:",
        "        count[s[j]] += 1",
        "        if count[a] > 0 and count[b] > 0 and count[c] > 0:",
        "            result += 1",
        "return result",
      ],
      code: `def number_of_substrings(s):
    n, result = len(s), 0
    for i in range(n):
        count = [0, 0, 0]
        for j in range(i, n):
            count[ord(s[j]) - ord('a')] += 1
            if count[0] and count[1] and count[2]:
                result += 1
    return result`,
      steps: [
        {
          title: "i = 0: open a fresh window",
          body:
            "The outer loop fixes a start `i`, and the inner loop grows the end `j` from `i` to the last character. For each start we keep running counts of `a`, `b` and `c` (index 0, 1, 2).\n\nAt `i = 0` the window is empty and `count = [0, 0, 0]`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "0" },
                { key: "c", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: add 'a'",
          body:
            "`s[0] = 'a'`, so `count[a]` goes from 0 to 1. The window is just `\"a\"` - no `b`, no `c`, so the `if` check fails.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1", state: "new" },
                { key: "b", value: "0" },
                { key: "c", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 1: add 'b'",
          body:
            "The window `\"ab\"` now has one `a` and one `b` - but `c` is still 0, so it still does not qualify.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1", state: "new" },
                { key: "c", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 2: add 'c' → all three",
          body:
            "`\"abc\"` contains every letter: all three counters are positive.\n\nThis is the first window that satisfies the condition.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "b", value: "1", state: "found" },
                { key: "c", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All present → result = 1",
          body:
            "The `if` passes, so `result += 1`. Only the substring `\"abc\"` has been counted so far.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "result", value: "1", state: "new" }] },
          ],
        },
        {
          title: "j = 3: 'abca' still qualifies",
          body:
            "Extending a window can only add characters, never remove them - once all three are present, every longer window from the same start is valid too.\n\n`\"abca\"` → `result = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "result", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 0 finished with 4",
          body:
            "`j = 4` (`\"abcab\"`) and `j = 5` (`\"abcabc\"`) also pass, so start 0 contributes 4 substrings.\n\nNow the outer loop moves to `i = 1` and the counts reset to zero.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              window: { from: 0, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0 done" },
                { name: "result", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 3 more → 7",
          body:
            "Counting again from `i = 1`: the first valid window is `j = 3` (`\"bca\"`), then `\"bcab\"` and `\"bcabc\"` - 3 substrings.\n\n`result = 4 + 3 = 7`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 5 },
            },
            { kind: "vars", items: [{ name: "result", value: "7", state: "new" }] },
          ],
        },
        {
          title: "i = 2: 2 more → 9",
          body:
            "From `i = 2` only `\"cab\"` (j = 4) and `\"cabc\"` (j = 5) contain all three letters.\n\n`result = 7 + 2 = 9`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 5 },
            },
            { kind: "vars", items: [{ name: "result", value: "9", state: "new" }] },
          ],
        },
        {
          title: "i = 3: 1 more → 10",
          body:
            "The last contributing start is `i = 3`, where only `\"abc\"` ending at `j = 5` works. For `i = 4` and `i = 5` even the longest windows (`\"bc\"`, `\"c\"`) miss a letter.\n\n`result = 10`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 5 },
            },
            { kind: "vars", items: [{ name: "result", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Return 10",
          body:
            "Every start was tried against every end: O(n²) windows, each checked in O(1) thanks to the running counts.\n\nCorrect, but quadratic - the next approaches avoid the double scan.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "10", sub: "4 + 3 + 2 + 1" }],
        },
      ],
    },
    {
      id: "grow-and-shrink-window",
      name: "Grow and shrink window",
      tagline: "One window that expands on the right and shrinks from the left until it is minimal.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result, left, count = 0, 0, {a: 0, b: 0, c: 0}",
        "for right, c in enumerate(s):",
        "    count[c] += 1",
        "    while count[a] > 0 and count[b] > 0 and count[c] > 0:",
        "        count[s[left]] -= 1",
        "        left += 1",
        "    result += left",
        "return result",
      ],
      code: `def number_of_substrings(s):
    result, left, count = 0, 0, [0, 0, 0]
    for right, c in enumerate(s):
        count[ord(c) - ord('a')] += 1
        while all(count):
            count[ord(s[left]) - ord('a')] -= 1
            left += 1
        result += left
    return result`,
      steps: [
        {
          title: "One window, shrunk automatically",
          body:
            "Instead of restarting at every `i`, keep a single window `[left, right]`. After adding `s[right]`, while the window still contains `a`, `b` and `c`, drop `s[left]` and advance `left`.\n\nWhen the `while` stops, every start in `[0, left-1]` yields a valid substring ending at `right` - exactly `left` of them.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "0" },
                { key: "c", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 0: add 'a'",
          body:
            "`count = [1, 0, 0]`. The `while` check needs all three counters positive - it fails, so nothing is removed.\n\n`result += left` adds 0: no substring ending at 0 contains all three.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1", state: "new" },
                { key: "b", value: "0" },
                { key: "c", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 1: add 'b'",
          body:
            "`count = [1, 1, 0]` - `c` is missing, so again no shrinking and `result` stays 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1", state: "new" },
                { key: "c", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 2: add 'c' → all present",
          body:
            "`count = [1, 1, 1]`: now the `while` condition is true, so the window starts shrinking.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "b", value: "1", state: "found" },
                { key: "c", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Shrink: remove s[0] = 'a'",
          body:
            "Drop the leftmost character (`a` → 0) and move `left` to 1. The window is now `\"bc\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "out", 1: "visited", 2: "visited" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
          ],
        },
        {
          title: "No longer all present → result = 1",
          body:
            "The re-check fails (`a` is 0), so the loop exits and `result += left` runs: `result = 1`.\n\nMeaning: exactly one substring ending at index 2 contains all three - `\"abc\"`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "result", value: "0 + 1 = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 3: add 'a', drop 'b'",
          body:
            "Add `s[3] = 'a'` → `[1, 1, 1]`; shrink by removing `s[1] = 'b'` → `[1, 0, 1]` with `left = 2`.\n\n`result += 2` → 3: `\"abca\"` and `\"bca\"` both end at 3 and contain all three.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "out", 1: "out", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "0", state: "muted" },
                { key: "c", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "1 + 2 = 3", state: "new" }],
            },
          ],
        },
        {
          title: "right = 4: add 'b', drop 'c'",
          body:
            "`[1, 1, 1]` again, then remove `s[2] = 'c'` → `[1, 1, 0]`, `left = 3`.\n\n`result = 3 + 3 = 6` - three valid substrings end at 4.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "0", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "3 + 3 = 6", state: "new" }],
            },
          ],
        },
        {
          title: "right = 5: add 'c', drop 'a'",
          body:
            "All present once more, then remove `s[3] = 'a'` → `[0, 1, 1]`, `left = 4`.\n\n`result = 6 + 4 = 10`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "visited", 5: "active" },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 5, tone: "mint" },
              ],
              window: { from: 4, to: 5 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "6 + 4 = 10", state: "new" }],
            },
          ],
        },
        {
          title: "Return 10",
          body:
            "Each character enters the window once and leaves at most once, so `right` and `left` together make at most 2n moves - O(n) time and O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why left counts the substrings",
            text: "After shrinking, the window itself is missing a letter, so only starts before `left` can work - and all of them do.",
          },
          visual: [{ kind: "answer", label: "return", value: "10", sub: "0 + 0 + 1 + 2 + 3 + 4" }],
        },
      ],
    },
    {
      id: "last-occurrence",
      name: "Last occurrence of each letter",
      tagline: "Three counters remember where a, b and c were last seen - the earliest one caps the valid starts.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result, last = 0, {a: -1, b: -1, c: -1}",
        "for right, c in enumerate(s):",
        "    last[c] = right",
        "    result += min(last) + 1",
        "return result",
      ],
      code: `def number_of_substrings(s):
    result, last = 0, [-1, -1, -1]
    for right, c in enumerate(s):
        last[ord(c) - ord('a')] = right
        result += min(last) + 1
    return result`,
      steps: [
        {
          title: "Remember only the last position of each letter",
          body:
            "A substring ending at `right` contains `a`, `b` and `c` exactly when its start is at or before the most recent occurrence of each letter - i.e. `start <= min(last)`.\n\nSo there are `min(last) + 1` valid starts (indices 0 through `min(last)`). `last` begins at `{-1, -1, -1}`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "-1", state: "muted" },
                { key: "b", value: "-1", state: "muted" },
                { key: "c", value: "-1", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              pointers: [{ name: "right", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "0" }],
            },
          ],
        },
        {
          title: "right = 0: 'a' at 0",
          body:
            "Record `last[a] = 0`. The other letters were never seen, so they stay at -1 and `min(last) = -1`.\n\n`-1 + 1 = 0` → no substring ending at 0 can contain all three.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "0", state: "new" },
                { key: "b", value: "-1", state: "muted" },
                { key: "c", value: "-1", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "active" },
              pointers: [{ name: "right", index: 0 }],
            },
            { kind: "calc", label: "min(last) + 1", left: "-1", op: "+", right: "1", result: "0" },
          ],
        },
        {
          title: "right = 1: 'b' at 1",
          body:
            "`last = {a: 0, b: 1, c: -1}` - `min` is still -1 because `c` has not appeared yet.\n\n`result += 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "1", state: "new" },
                { key: "c", value: "-1", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "right", index: 1 }],
            },
            { kind: "calc", label: "min(last) + 1", left: "-1", op: "+", right: "1", result: "0" },
          ],
        },
        {
          title: "right = 2: 'c' at 2 → first hit",
          body:
            "Now every letter has been seen: `last = {0, 1, 2}` and `min(last) = 0`.\n\n`result += 0 + 1 = 1`: the only valid substring ending at 2 is `\"abc\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "0", state: "found" },
                { key: "b", value: "1", state: "found" },
                { key: "c", value: "2", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "compare", 1: "visited", 2: "active" },
              pointers: [
                { name: "min", index: 0, tone: "mint" },
                { name: "right", index: 2 },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "min(last) + 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "result", value: "1", state: "new" }] },
          ],
        },
        {
          title: "right = 3: 'a' again",
          body:
            "`last[a]` moves to 3: `{a: 3, b: 1, c: 2}`. The earliest last occurrence is `b` at 1.\n\n`result += 1 + 1 = 2` → 3: `\"abca\"` (start 0) and `\"bca\"` (start 1).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "3", state: "new" },
                { key: "b", value: "1", state: "found" },
                { key: "c", value: "2", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "visited", 1: "compare", 2: "visited", 3: "active" },
              pointers: [
                { name: "min", index: 1, tone: "mint" },
                { name: "right", index: 3 },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "min(last) + 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "3", state: "new" }] },
          ],
        },
        {
          title: "right = 4: 'b' again",
          body:
            "`{a: 3, b: 4, c: 2}` → `min` is `c` at 2. `result += 2 + 1 = 3` → 6.\n\nThree substrings end at 4: starts 0, 1 and 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "3", state: "found" },
                { key: "b", value: "4", state: "new" },
                { key: "c", value: "2", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "visited", 4: "active" },
              pointers: [
                { name: "min", index: 2, tone: "mint" },
                { name: "right", index: 4 },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "min(last) + 1", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "result", value: "6", state: "new" }] },
          ],
        },
        {
          title: "right = 5: 'c' again",
          body:
            "`{a: 3, b: 4, c: 5}` → `min` is 3. `result += 3 + 1 = 4` → 10.\n\nThe three last occurrences are now consecutive, so four starts (0-3) are valid for the final position.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "3", state: "found" },
                { key: "b", value: "4", state: "found" },
                { key: "c", value: "5", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "visited", 5: "active" },
              pointers: [
                { name: "min", index: 3, tone: "mint" },
                { name: "right", index: 5 },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "min(last) + 1", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "result", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Return 10",
          body:
            "One pass, three counters: O(n) time and O(1) space - the same answer, with no second pointer at all.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Same sum as the window",
            text: "Both O(n) solutions add 0 + 0 + 1 + 2 + 3 + 4 - the window version counts valid starts per end, this one caps them with min(last) + 1.",
          },
          visual: [{ kind: "answer", label: "return", value: "10", sub: "0 + 0 + 1 + 2 + 3 + 4" }],
        },
      ],
    },
  ],
};
