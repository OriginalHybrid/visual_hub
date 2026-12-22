import type { Lesson } from "../../lib/types";

export const shortestWayToFormString: Lesson = {
  question: 1055,
  statement:
    "You are given two strings `source` and `target`. Return the minimum number of subsequences of `source` whose concatenation equals `target`, or `-1` if `target` cannot be formed. A subsequence keeps the characters of `source` in order and may skip some.",
  example: {
    input: 'source = "abc", target = "abcbc"',
    output: "2",
    explanation: '"abc" + "bc" - two subsequences of source concatenate to "abcbc".',
  },
  tags: ["String", "Two Pointers", "Greedy"],
  approaches: [
    {
      id: "repeated-scans",
      name: "Repeated full scans",
      tagline: "Scan the whole source over and over; each pass consumes as much of target as it can.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "i = 0                       # next character of target",
        "while i < len(target):",
        "    matched = False",
        "    for ch in source:",
        "        if i < len(target) and ch == target[i]:",
        "            i += 1",
        "            matched = True",
        "    if not matched:",
        "        return -1",
        "    count += 1",
        "return count",
      ],
      code: `def shortest_way(source, target):
    count = 0
    i = 0
    while i < len(target):
        matched = False
        for ch in source:
            if i < len(target) and ch == target[i]:
                i += 1
                matched = True
        if not matched:
            return -1
        count += 1
    return count`,
      steps: [
        {
          title: "One index into target",
          body:
            "The literal strategy: keep `i`, the next character of target we still need. Scan source left to right and consume `target[i]` whenever it matches. When source runs out, start another pass - one pass = one subsequence.\n\nNothing consumed yet: `i = 0`, `count = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "source", chars: true, values: ["a", "b", "c"] },
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "c", "b", "c"],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pass 1: 'a' matches target[0]",
          body:
            "Compare the current source character, 'a', with `target[0] = 'a'`: equal, so consume it and advance `i` to 1.\n\nThe source pointer keeps moving no matter what - only `i` advances on a match.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "source",
              chars: true,
              values: ["a", "b", "c"],
              pointers: [{ name: "ch", index: 0 }],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "c", "b", "c"],
              pointers: [{ name: "i", index: 1 }],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "match", value: "'a' = 'a'" },
                { name: "i", value: "0 → 1" },
              ],
            },
          ],
        },
        {
          title: "Pass 1 consumes 'abc' → count = 1",
          body:
            "'b' matches target[1] and 'c' matches target[2], so `i = 3`. The source is exhausted, so the pass ends and `matched` is True: `count = 1`.\n\nThe first subsequence covered `target[0..2]` = \"abc\".",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "c", "b", "c"],
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 3 }],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "i", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pass 2: skip 'a', take 'b' and 'c'",
          body:
            "Start scanning source again. 'a' does not match `target[3] = 'b'` - skip. Then 'b' matches → `i = 4`, and 'c' matches → `i = 5`.\n\nThe second pass ends: `count = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "source",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "out", 1: "visited", 2: "visited" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "c", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "i", value: "5" },
              ],
            },
          ],
        },
        {
          title: "i = 5 = len(target) → return 2",
          body:
            "The while condition fails, so the loop ends and `count = 2` is returned: \"abc\" + \"bc\".\n\nIf a whole pass consumed nothing - say 'd' in target \"acdbc\" - `matched` stays False and the function returns -1 instead.",
          pseudoLine: 12,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Every pass re-scans everything",
            text: "n passes × m characters is O(m·n), and most of each scan just misses. The next approaches jump straight to the next useful character.",
          },
          visual: [{ kind: "answer", label: "return", value: "2", sub: '"abc" + "bc"' }],
        },
      ],
    },
    {
      id: "greedy-find",
      name: "Greedy with find",
      tagline: "For each target character, jump to its next occurrence in source - restart the source only when it runs out.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "count = 1",
        "pos = 0                     # where the next search starts",
        "for ch in target:",
        "    j = source.find(ch, pos)",
        "    if j == -1:",
        "        count += 1",
        "        j = source.find(ch)",
        "        if j == -1:",
        "            return -1",
        "    pos = j + 1",
        "return count",
      ],
      code: `def shortest_way(source, target):
    count = 1
    pos = 0
    for ch in target:
        j = source.find(ch, pos)
        if j == -1:
            count += 1
            j = source.find(ch)
            if j == -1:
                return -1
        pos = j + 1
    return count`,
      steps: [
        {
          title: "Start with one copy of source",
          body:
            "Instead of blindly re-scanning, ask each character: *where is the next occurrence at or after `pos`?* `pos` only moves forward inside one copy of source.\n\nWe begin with one copy in hand: `count = 1`, `pos = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "source",
              chars: true,
              values: ["a", "b", "c"],
              pointers: [{ name: "pos", index: 0, tone: "mint" }],
            },
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "c", "b", "c"],
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "pos", value: "0" },
              ],
            },
          ],
        },
        {
          title: "'a': search from pos 0 → index 0",
          body:
            "`source.find('a', 0)` returns 0, so `pos` becomes 1. Everything before `pos` is off-limits - that keeps the subsequence order.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "source",
              chars: true,
              values: ["a", "b", "c"],
              pointers: [{ name: "pos", index: 1, tone: "mint" }],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "c", "b", "c"],
              pointers: [{ name: "ch", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "find('a', 0)", value: "0" },
                { name: "pos", value: "1" },
              ],
            },
          ],
        },
        {
          title: "'b' then 'c': both found in order",
          body:
            "`find('b', 1)` = 1 → `pos = 2`. `find('c', 2)` = 2 → `pos = 3`.\n\nThe first copy of source covered \"abc\" - no restart needed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "source",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "c", "b", "c"],
              pointers: [{ name: "ch", index: 2 }],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "find('b', 1)", value: "1" },
                { name: "find('c', 2)", value: "2" },
                { name: "pos", value: "3" },
              ],
            },
          ],
        },
        {
          title: "'b' from pos 3 → -1, restart",
          body:
            "`find('b', 3)` returns -1: there is no 'b' after index 2. The current copy is used up, so `count` becomes 2 and we search again from the beginning: `find('b', 0)` = 1 → `pos = 2`.\n\nThis is the only moment `count` grows.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "source",
              chars: true,
              values: ["a", "b", "c"],
              pointers: [{ name: "pos", index: 2, tone: "mint" }],
              states: { 0: "visited", 1: "found", 2: "visited" },
            },
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "c", "b", "c"],
              pointers: [{ name: "ch", index: 3 }],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "find('b', 3)", value: "-1 → exhausted" },
                { name: "count", value: "1 → 2" },
                { name: "find('b', 0)", value: "1" },
                { name: "pos", value: "2" },
              ],
            },
          ],
        },
        {
          title: "'c' from pos 2 → index 2",
          body:
            "`find('c', 2)` returns 2 → `pos = 3`. Every target character has now been consumed by one of the two copies.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "source",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "c", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "find('c', 2)", value: "2" },
                { name: "pos", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "The loop ends and `count = 2` is returned. Greedy takes the earliest occurrence of every character, which leaves the most room for what follows - it can never need more copies than a later choice would.",
          pseudoLine: 11,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why greedy is optimal",
            text: "After matching a character as early as possible, every position a later choice could reach is still reachable. So the earliest match never hurts.",
          },
          visual: [{ kind: "answer", label: "return", value: "2", sub: '"abc" + "bc"' }],
        },
      ],
    },
    {
      id: "next-index-table",
      name: "Next-index lookup table",
      tagline: "Precompute the next position of every letter from every position, then each target character is one O(1) lookup.",
      time: "O(26 · m + n)",
      space: "O(26 · m)",
      pseudocode: [
        "m = len(source)",
        "nxt = (m + 1) rows × 26 columns, all -1",
        "for i from m - 1 down to 0:",
        "    nxt[i] = copy of nxt[i + 1]",
        "    nxt[i][source[i]] = i",
        "count, pos = 1, 0",
        "for ch in target:",
        "    j = nxt[pos][ch]",
        "    if j == -1:",
        "        count += 1",
        "        pos = 0",
        "        j = nxt[0][ch]",
        "        if j == -1: return -1",
        "    pos = j + 1",
        "return count",
      ],
      code: `def shortest_way(source, target):
    m = len(source)
    nxt = [[-1] * 26 for _ in range(m + 1)]
    for i in range(m - 1, -1, -1):
        nxt[i] = nxt[i + 1][:]
        nxt[i][ord(source[i]) - ord('a')] = i
    count, pos = 1, 0
    for ch in target:
        j = nxt[pos][ord(ch) - ord('a')]
        if j == -1:
            count += 1
            pos = 0
            j = nxt[0][ord(ch) - ord('a')]
            if j == -1:
                return -1
        pos = j + 1
    return count`,
      steps: [
        {
          title: "Initialize the table with -1",
          body:
            "`nxt` has `m + 1 = 4` rows and one column per letter. `nxt[i][c]` = the first index ≥ i where source contains c, or -1.\n\nRow 3 is past the end of source, so it is all -1 - the base case.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "source",
              chars: true,
              values: ["a", "b", "c"],
            },
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                ["nxt[0]", -1, -1, -1, -1],
                ["nxt[1]", -1, -1, -1, -1],
                ["nxt[2]", -1, -1, -1, -1],
                ["nxt[3]", -1, -1, -1, -1],
              ],
              states: { "3,1": "muted", "3,2": "muted", "3,3": "muted", "3,4": "muted" },
              caption: "columns: a, b, c, d · value = next index of that letter",
            },
          ],
        },
        {
          title: "i = 2 ('c'): copy row 3, set c = 2",
          body:
            "Walk i from right to left. First copy the row below - `nxt[2] = nxt[3]` - then overwrite the column of `source[2]`: `nxt[2][c] = 2`.\n\nRow 2 now says: c is at index 2, a and b are not found from here.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "source",
              chars: true,
              values: ["a", "b", "c"],
              pointers: [{ name: "i", index: 2 }],
              states: { 2: "active" },
            },
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                ["nxt[0]", -1, -1, -1, -1],
                ["nxt[1]", -1, -1, -1, -1],
                ["nxt[2]", -1, -1, 2, -1],
                ["nxt[3]", -1, -1, -1, -1],
              ],
              states: { "2,3": "active" },
              caption: "columns: a, b, c, d",
            },
          ],
        },
        {
          title: "i = 1 and i = 0: the table fills in",
          body:
            "`i = 1` ('b'): copy row 2 (so c = 2 survives) and set b = 1. `i = 0` ('a'): copy row 1 and set a = 0.\n\nThe table is complete - row 0 is `[0, 1, 2, -1]`: each letter's first occurrence, or -1 if absent.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "source",
              chars: true,
              values: ["a", "b", "c"],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active", 1: "found", 2: "found" },
            },
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                ["nxt[0]", 0, 1, 2, -1],
                ["nxt[1]", -1, 1, 2, -1],
                ["nxt[2]", -1, -1, 2, -1],
                ["nxt[3]", -1, -1, -1, -1],
              ],
              states: { "0,1": "active", "1,2": "active" },
              caption: "columns: a, b, c, d",
            },
          ],
        },
        {
          title: "Consume 'a', 'b', 'c' with lookups",
          body:
            "`pos = 0`. 'a': `nxt[0][a] = 0` → `pos = 1`. 'b': `nxt[1][b] = 1` → `pos = 2`. 'c': `nxt[2][c] = 2` → `pos = 3`.\n\nEach character is one table read - no scanning at all.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "c", "b", "c"],
              pointers: [{ name: "ch", index: 2 }],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                ["nxt[0]", 0, 1, 2, -1],
                ["nxt[1]", -1, 1, 2, -1],
                ["nxt[2]", -1, -1, 2, -1],
                ["nxt[3]", -1, -1, -1, -1],
              ],
              states: { "0,1": "found", "1,2": "found", "2,3": "found" },
              caption: "columns: a, b, c, d",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "pos", value: "3" },
              ],
            },
          ],
        },
        {
          title: "'b' at row 3 → -1, restart",
          body:
            "`nxt[3][b] = -1`: no 'b' at or after index 3. So `count` becomes 2, `pos` resets to 0, and `nxt[0][b] = 1` → `pos = 2`.\n\nSame restart as before - but found in O(1).",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "c", "b", "c"],
              pointers: [{ name: "ch", index: 3 }],
              states: { 3: "active" },
            },
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                ["nxt[0]", 0, 1, 2, -1],
                ["nxt[1]", -1, 1, 2, -1],
                ["nxt[2]", -1, -1, 2, -1],
                ["nxt[3]", -1, -1, -1, -1],
              ],
              states: { "3,2": "out", "0,2": "active" },
              caption: "columns: a, b, c, d",
            },
            {
              kind: "vars",
              items: [
                { name: "nxt[3][b]", value: "-1 → restart" },
                { name: "count", value: "1 → 2" },
                { name: "pos", value: "0 → 2" },
              ],
            },
          ],
        },
        {
          title: "'c' → return 2",
          body:
            "`nxt[2][c] = 2` → `pos = 3`. Target is consumed, so return `count = 2`.\n\nBuilding the table costs O(26·m); each target character costs one lookup.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "2", sub: '"abc" + "bc"' }],
        },
        {
          title: "Impossible target: \"acdbc\" → -1",
          body:
            "Same table, different target: 'a' → `pos = 1`, 'c' → `pos = 3`. Then 'd': `nxt[3][d] = -1`, restart, and `nxt[0][d] = -1` too - source has no 'd' anywhere.\n\nReturn -1.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "c", "d", "b", "c"],
              pointers: [{ name: "ch", index: 2 }],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                ["nxt[0]", 0, 1, 2, -1],
                ["nxt[1]", -1, 1, 2, -1],
                ["nxt[2]", -1, -1, 2, -1],
                ["nxt[3]", -1, -1, -1, -1],
              ],
              states: { "3,4": "out", "0,4": "out" },
              caption: "column d is -1 everywhere → impossible",
            },
            { kind: "answer", label: "return", value: "-1", sub: "target contains a letter source does not have" },
          ],
        },
      ],
    },
  ],
};
