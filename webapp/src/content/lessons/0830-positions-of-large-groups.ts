import type { Lesson } from "../../lib/types";

export const positionsOfLargeGroups: Lesson = {
  question: 830,
  statement:
    "In a string `s` of lowercase letters, consecutive equal characters form a group (a maximal run). A group is large when it has 3 or more characters. Return the `[start, end]` intervals of every large group, 0-indexed and inclusive, in order of appearance.",
  example: {
    input: 's = "abbxxxxzzy"',
    output: "[[3, 6]]",
    explanation: 'The only group with 3+ equal characters is "xxxx", at indices 3 through 6.',
  },
  tags: ["String"],
  approaches: [
    {
      id: "group-then-filter",
      name: "Group, then filter",
      tagline: "Store every group as a [start, end] pair first, then keep the ones that are at least 3 long.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "groups = []",
        "start = 0",
        "for end in 1..len(s):",
        "    if end == len(s) or s[end] != s[start]:",
        "        groups.append([start, end - 1])",
        "        start = end",
        "return [g for g in groups if g[1] - g[0] + 1 >= 3]",
      ],
      code: `def large_group_positions(s):
    groups = []
    start = 0
    for end in range(1, len(s) + 1):
        if end == len(s) or s[end] != s[start]:
            groups.append([start, end - 1])
            start = end
    return [g for g in groups if g[1] - g[0] + 1 >= 3]`,
      steps: [
        {
          title: "Open a group at 0",
          body:
            "`start` marks the first index of the group being read, and `groups` collects every closed group as a `[start, end]` pair.\n\nThe loop pushes `end` forward from 1; a group closes when the character changes - or when `end` runs off the string.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "groups", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "end = 1: 'b' vs 'a'",
          body:
            "`s[end]` is compared with `s[start]`, not with the previous character: while they are equal the group is still open.\n\nHere `'b' == 'a'` is false, so the a-group ends at index 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "b ≠ a", tone: "amber" }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'a'", result: "False" },
          ],
        },
        {
          title: "Append [0, 0] → start 1",
          body:
            "Append `[start, end - 1] = [0, 0]` - `end - 1` because `end` already points at the new character. Then `start = end = 1` opens the next group.\n\nNothing checks the length yet: every group is stored.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "groups",
              rows: [[0, 0]],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "start", index: 1 }],
            },
          ],
        },
        {
          title: "end = 3: 'x' ≠ 'b' → close [1, 2]",
          body:
            "At `end = 2` the characters still match ('b' = 'b'), but `end = 3` reads 'x' against `s[start] = 'b'`. The bb group is closed as `[1, 2]` and `start` moves to 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "groups",
              rows: [[0, 0], [1, 2]],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "active", "1,1": "active" },
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              states: { 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "start", index: 1 },
                { name: "end", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "x ≠ b", tone: "amber" }],
            },
          ],
        },
        {
          title: "end = 7: 'z' ≠ 'x' → close [3, 6]",
          body:
            "The x-run lasts from index 3 to 6: `end = 4, 5, 6` all read 'x' equal to `s[start]`. At `end = 7` the character is 'z', so the group `[3, 6]` is stored and `start` becomes 7.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "groups",
              rows: [[0, 0], [1, 2], [3, 6]],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "active",
                "2,1": "active",
              },
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "compare" },
              pointers: [
                { name: "start", index: 3 },
                { name: "end", index: 7, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 7, label: "z ≠ x", tone: "amber" }],
            },
          ],
        },
        {
          title: "end = 10 == len(s) → close [9, 9]",
          body:
            "The loop reaches `end = len(s) = 10`: there is no `s[10]`, so the first half of the condition closes the final group `[9, 9]`. The zz group was closed the usual way at `end = 9`.\n\nAll five groups are stored: `[[0, 0], [1, 2], [3, 6], [7, 8], [9, 9]]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "groups",
              rows: [[0, 0], [1, 2], [3, 6], [7, 8], [9, 9]],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "3,0": "muted",
                "3,1": "muted",
                "4,0": "active",
                "4,1": "active",
              },
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              states: { 9: "active" },
              pointers: [{ name: "start", index: 9 }],
            },
            {
              kind: "vars",
              items: [{ name: "groups", value: "[[0, 0], [1, 2], [3, 6], [7, 8], [9, 9]]" }],
            },
          ],
        },
        {
          title: "Measure [3, 6]: 6 − 3 + 1 = 4",
          body:
            "Now the filter walks the groups and computes `g[1] - g[0] + 1` - the inclusive length. For `[3, 6]`: 6 - 3 = 3, plus 1 = 4 characters.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              window: { from: 3, to: 6 },
              states: { 3: "active", 4: "active", 5: "active", 6: "active" },
            },
            { kind: "calc", left: "6 − 3", op: "+", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "g", value: "[3, 6]" },
                { name: "length", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Keep only length ≥ 3",
          body:
            "Every group gets the same test: `[0, 0] → 1`, `[1, 2] → 2`, `[3, 6] → 4`, `[7, 8] → 2`, `[9, 9] → 1`. Only `[3, 6]` passes `>= 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "groups (start, end)",
              rows: [[0, 0], [1, 2], [3, 6], [7, 8], [9, 9]],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "found",
                "2,1": "found",
                "3,0": "muted",
                "3,1": "muted",
                "4,0": "muted",
                "4,1": "muted",
              },
              caption: "lengths: 1, 2, 4, 2, 1",
            },
          ],
        },
        {
          title: "Return [[3, 6]]",
          body:
            "The filtered list holds a single interval. Every character was read once - but all groups were stored before filtering.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "[[3, 6]]", sub: "the xxxx run at indices 3-6" },
          ],
        },
      ],
    },
    {
      id: "run-length-scan",
      name: "Run-length scan",
      tagline: "One pass with a run start i and a moving end j - check each run's length the moment it closes.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "i = 0",
        "for j in 0..n-1:",
        "    if j == n - 1 or s[j] != s[j + 1]:",
        "        length = j - i + 1",
        "        if length >= 3:",
        "            result.append([i, j])",
        "        i = j + 1",
        "return result",
      ],
      code: `def large_group_positions(s):
    result = []
    i = 0
    for j in range(len(s)):
        if j == len(s) - 1 or s[j] != s[j + 1]:
            length = j - i + 1
            if length >= 3:
                result.append([i, j])
            i = j + 1
    return result`,
      steps: [
        {
          title: "One scan, run [i..j]",
          body:
            "`i` is the start of the run being read and `j` walks over every index. The current run is `[i..j]`; it ends when `s[j]` differs from `s[j + 1]` - or when `j` is the last index, since there is no next character to compare.\n\nUnlike the previous approach, the length is checked on the spot: no group list is built.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "j = 0: 'a' vs 'b'",
          body:
            "At `j = 0` the condition reads `j == n - 1` (false) or `s[j] != s[j + 1]`. Comparing the neighbours: `'a' != 'b'` is true - the run `[0, 0]` is over.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "a ≠ b", tone: "amber" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
          ],
        },
        {
          title: "Length = 0 − 0 + 1 = 1",
          body:
            "Before deciding whether the run is large, compute its length: `length = j - i + 1 = 0 - 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              window: { from: 0, to: 0 },
              states: { 0: "active" },
            },
            { kind: "calc", left: "0 − 0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "length", value: "1" }] },
          ],
        },
        {
          title: "Too short → i = 1",
          body:
            "`1 >= 3` is false, so nothing is appended. The next run starts right after j: `i = j + 1 = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "result", value: "[]" },
                { name: "1 >= 3", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "j = 2: 'b' vs 'x'",
          body:
            "At `j = 1`, `s[1] = 'b'` still equals `s[2]`. At `j = 2`, `s[2] = 'b'` differs from `s[3] = 'x'` - the bb run `[1, 2]` ends.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              states: { 1: "visited", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "b ≠ x", tone: "amber" }],
            },
          ],
        },
        {
          title: "Length = 2 − 1 + 1 = 2",
          body: "`length = j - i + 1 = 2 - 1 + 1 = 2` - the bb run has two characters.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              window: { from: 1, to: 2 },
              states: { 1: "active", 2: "active" },
            },
            { kind: "calc", left: "2 − 1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "length", value: "2" }] },
          ],
        },
        {
          title: "Too short → i = 3",
          body: "2 < 3, so it is skipped again. `i = j + 1 = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              states: { 1: "out", 2: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "j = 6: 'x' vs 'z'",
          body:
            "`j = 3, 4, 5` are all 'x' and match their neighbour. At `j = 6`, `s[6] = 'x'` differs from `s[7] = 'z'` - the xxxx run ends.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              window: { from: 3, to: 6 },
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 6, tone: "mint" },
              ],
              connectors: [{ from: 6, to: 7, label: "x ≠ z", tone: "amber" }],
            },
          ],
        },
        {
          title: "Length = 6 − 3 + 1 = 4",
          body: "Compute first: `6 - 3 + 1 = 4` characters, from index 3 through 6.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              window: { from: 3, to: 6 },
              states: { 3: "active", 4: "active", 5: "active", 6: "active" },
            },
            { kind: "calc", left: "6 − 3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "length", value: "4" }] },
          ],
        },
        {
          title: "4 ≥ 3 → record [3, 6]",
          body:
            "Only now the decision: `4 >= 3` is true, so `[i, j] = [3, 6]` is appended to the result.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[3, 6]],
              states: { "0,0": "found", "0,1": "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[[3, 6]]", state: "found" }] },
          ],
        },
        {
          title: "Tail runs are short",
          body:
            "`i` becomes 7. The zz run closes with length 2 and the final y with length 1 - both below 3, so nothing more is appended.\n\nEvery index was read once and no group list was stored.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "x", "x", "x", "x", "z", "z", "y"],
              states: { 7: "visited", 8: "visited", 9: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "10" },
                { name: "result", value: "[[3, 6]]" },
              ],
            },
          ],
        },
        {
          title: "Return [[3, 6]]",
          body:
            "The answer is the single large group. One pass over the string, and O(1) extra space besides the output.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "[[3, 6]]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
