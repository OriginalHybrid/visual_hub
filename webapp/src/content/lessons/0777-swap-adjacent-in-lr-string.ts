import type { Lesson } from "../../lib/types";

export const swapAdjacentInLRString: Lesson = {
  question: 777,
  statement:
    "You are given two strings `start` and `end` built from `L`, `R` and `X`. A move replaces one `XL` with `LX`, or one `RX` with `XR`. Return `true` if `start` can be turned into `end` using any number of moves.",
  example: {
    input: 'start = "RXXLRXRXL", end = "XRLXXRRLX"',
    output: "true",
    explanation:
      "Four moves: RXXLRXRXL → XRXLRXRXL → XRLXRXRXL → XRLXXRRXL → XRLXXRRLX.",
  },
  tags: ["Two Pointers", "String"],
  approaches: [
    {
      id: "search-moves",
      name: "Search every move",
      tagline: "Strings are states and swaps are edges - explore until end appears.",
      time: "Exponential in n",
      space: "Exponential in n",
      pseudocode: [
        "frontier = {start}",
        "while frontier is not empty:",
        "    if end is in frontier: return True",
        "    next = set()",
        "    for s in frontier:",
        '        for every "XL" or "RX" in s:',
        "            next.add(s with that pair swapped)",
        "    frontier = next",
        "return False",
      ],
      code: `def can_transform(start, end):
    frontier, seen = {start}, {start}
    while frontier:
        if end in frontier:
            return True
        nxt = set()
        for s in frontier:
            for i in range(len(s) - 1):
                if s[i:i+2] in ("XL", "RX"):
                    t = s[:i] + s[i+1] + s[i] + s[i+2:]
                    if t not in seen:
                        seen.add(t)
                        nxt.add(t)
        frontier = nxt
    return False`,
      steps: [
        {
          title: "Every string is a state",
          body:
            "A move only swaps two adjacent characters, so each string is a node and each legal swap is an edge. Brute force means exploring this graph from `start` until `end` shows up.\n\n`frontier` holds the strings at the current distance; `seen` stops us from revisiting one.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "start",
              chars: true,
              values: ["R", "X", "X", "L", "R", "X", "R", "X", "L"],
            },
            {
              kind: "array",
              label: "end",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "L", "X"],
            },
            {
              kind: "hash",
              label: "frontier",
              entries: [{ key: "RXXLRXRXL", value: "depth 0", state: "new" }],
            },
          ],
        },
        {
          title: "Expand start: 5 swaps",
          body:
            "Scan every adjacent pair of `RXXLRXRXL`: `RX` at 0–1, `XL` at 2–3, `RX` at 4–5, `RX` at 6–7 and `XL` at 7–8. Each pair gives one neighbour, so five strings enter the next frontier.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "start",
              chars: true,
              values: ["R", "X", "X", "L", "R", "X", "R", "X", "L"],
              states: { 1: "muted", 2: "muted", 5: "muted", 7: "muted" },
              caption: "X cells are the gaps a swap can use",
            },
            {
              kind: "hash",
              label: "neighbours (depth 1)",
              entries: [
                { key: "XRXLRXRXL", value: "RX 0–1 → XR" },
                { key: "RXLXRXRXL", value: "XL 2–3 → LX" },
                { key: "RXXLXRRXL", value: "RX 4–5 → XR" },
                { key: "RXXLRXXRL", value: "RX 6–7 → XR" },
                { key: "RXXLRXRLX", value: "XL 7–8 → LX" },
              ],
            },
            { kind: "vars", items: [{ name: "moves from start", value: "5" }] },
          ],
        },
        {
          title: "Follow one branch: RX at 0–1",
          body:
            "The search explores level by level; this branch reaches `end` after four swaps. Swap `R X` at 0–1 - it becomes `X R`.\n\n`RXXLRXRXL` → `XRXLRXRXL`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "before",
              chars: true,
              values: ["R", "X", "X", "L", "R", "X", "R", "X", "L"],
              states: { 0: "compare", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "RX → XR", tone: "amber" }],
            },
            {
              kind: "array",
              label: "after",
              chars: true,
              values: ["X", "R", "X", "L", "R", "X", "R", "X", "L"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Next: XL at 2–3",
          body:
            "In `XRXLRXRXL` the pair at 2–3 is `XL`, so the `L` slides one cell left.\n\n`XRXLRXRXL` → `XRLXRXRXL`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "before",
              chars: true,
              values: ["X", "R", "X", "L", "R", "X", "R", "X", "L"],
              states: { 2: "compare", 3: "active" },
              connectors: [{ from: 2, to: 3, label: "XL → LX", tone: "amber" }],
            },
            {
              kind: "array",
              label: "after",
              chars: true,
              values: ["X", "R", "L", "X", "R", "X", "R", "X", "L"],
              states: { 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Next: RX at 4–5",
          body:
            "Now the `R` at 4 steps right over the `X` at 5.\n\n`XRLXRXRXL` → `XRLXXRRXL`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "before",
              chars: true,
              values: ["X", "R", "L", "X", "R", "X", "R", "X", "L"],
              states: { 4: "compare", 5: "active" },
              connectors: [{ from: 4, to: 5, label: "RX → XR", tone: "amber" }],
            },
            {
              kind: "array",
              label: "after",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "X", "L"],
              states: { 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Last swap: XL at 7–8",
          body:
            "`X` at 7 and `L` at 8 swap, and the string becomes exactly `end`.\n\n`XRLXXRRXL` → `XRLXXRRLX`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "before",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "X", "L"],
              states: { 7: "compare", 8: "active" },
              connectors: [{ from: 7, to: 8, label: "XL → LX", tone: "amber" }],
            },
            {
              kind: "array",
              label: "after",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "L", "X"],
              states: { 7: "found", 8: "found" },
              caption: "= end",
            },
          ],
        },
        {
          title: "End found → True",
          body:
            "`end` appears in the frontier after four moves, so the search returns `True`.\n\nThe catch: every `L` can sit anywhere in a range and so can every `R`, so the reachable set can grow exponentially. The next approaches check the conditions directly.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "Exponential worst case",
            text: "A long string of alternating R X L X blocks has exponentially many reachable arrangements - exploring them all is hopeless.",
          },
          visual: [
            {
              kind: "hash",
              label: "frontier",
              entries: [{ key: "XRLXXRRLX", value: "depth 4 · = end", state: "found" }],
            },
            { kind: "answer", label: "return", value: "True", sub: "end reached in 4 moves" },
          ],
        },
      ],
    },
    {
      id: "position-lists",
      name: "Pair positions with lists",
      tagline: "Strip the X's, then compare where each L and R sits: L may only move left, R only right.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if count of X differs: return False",
        "if start without X != end without X: return False",
        'for ch in ("L", "R"):',
        "    pos_start = positions of ch in start",
        "    pos_end = positions of ch in end",
        "    for i, j in zip(pos_start, pos_end):",
        "        if ch is L and i < j: return False",
        "        if ch is R and i > j: return False",
        "return True",
      ],
      code: `def can_transform(start, end):
    if start.count('X') != end.count('X'):
        return False
    if start.replace('X', '') != end.replace('X', ''):
        return False
    for ch in 'LR':
        pos_start = [i for i, c in enumerate(start) if c == ch]
        pos_end = [j for j, c in enumerate(end) if c == ch]
        for i, j in zip(pos_start, pos_end):
            if ch == 'L' and i < j:
                return False
            if ch == 'R' and i > j:
                return False
    return True`,
      steps: [
        {
          title: "X count: 4 vs 4",
          body:
            "X's are never created or destroyed - every move swaps an `X` with a neighbouring `L` or `R`. Different X counts mean impossible.\n\n`start` has X at 1, 2, 5, 7 → 4. `end` has X at 0, 3, 4, 8 → 4. Equal, so keep going.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "start",
              chars: true,
              values: ["R", "X", "X", "L", "R", "X", "R", "X", "L"],
              states: { 1: "muted", 2: "muted", 5: "muted", 7: "muted" },
            },
            {
              kind: "array",
              label: "end",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "L", "X"],
              states: { 0: "muted", 3: "muted", 4: "muted", 8: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "X in start", value: "4" },
                { name: "X in end", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Same L/R order",
          body:
            "Delete the X's: `start` → `RLRRL`, `end` → `RLRRL`. Characters slide past X's but can never jump over each other, so this sequence must match exactly.\n\nIt does - now only the positions are in question.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "start without X",
              chars: true,
              values: ["R", "L", "R", "R", "L"],
            },
            {
              kind: "array",
              label: "end without X",
              chars: true,
              values: ["R", "L", "R", "R", "L"],
            },
          ],
        },
        {
          title: "Pair equal letters",
          body:
            "Pair the k-th `L` of `start` with the k-th `L` of `end`, and the same for `R`. `L` positions: [3, 8] vs [2, 7]. `R` positions: [0, 4, 6] vs [1, 5, 6].",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "start",
              chars: true,
              values: ["R", "X", "X", "L", "R", "X", "R", "X", "L"],
              states: { 0: "visited", 3: "active", 4: "visited", 6: "visited", 8: "active" },
            },
            {
              kind: "array",
              label: "end",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "L", "X"],
              states: { 1: "visited", 2: "active", 5: "visited", 6: "visited", 7: "active" },
            },
            {
              kind: "hash",
              label: "position lists",
              entries: [
                { key: "L", value: "[3, 8] → [2, 7]" },
                { key: "R", value: "[0, 4, 6] → [1, 5, 6]" },
              ],
            },
          ],
        },
        {
          title: "L pairs: 3 ≥ 2, 8 ≥ 7",
          body:
            "`L` only moves left, so each pair needs `i ≥ j`.\n\n3 ≥ 2 ✓ and 8 ≥ 7 ✓ - both L's can travel.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "L pairs",
              entries: [
                { key: "L#1", value: "start 3 → end 2", state: "found" },
                { key: "L#2", value: "start 8 → end 7", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "rule", value: "L: i ≥ j" },
                { name: "check", value: "3 ≥ 2 and 8 ≥ 7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "R pairs: 0 ≤ 1, 4 ≤ 5, 6 ≤ 6",
          body:
            "`R` only moves right, so each pair needs `i ≤ j`.\n\nAll three pass: the R's never need to move left.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "R pairs",
              entries: [
                { key: "R#1", value: "start 0 → end 1", state: "found" },
                { key: "R#2", value: "start 4 → end 5", state: "found" },
                { key: "R#3", value: "start 6 → end 6", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "rule", value: "R: i ≤ j" },
                { name: "check", value: "all three pass", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All checks pass → True",
          body:
            "Same X count, same L/R order, and every character moved in its allowed direction - so `start` can be transformed into `end`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "same X count · same order · allowed directions" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Walk both strings, skip X's, and check each L/R pair on the fly with O(1) extra space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if count of X differs: return False",
        "i = j = 0",
        "while i < len(start) and j < len(end):",
        "    skip X's in start → next non-X at i",
        "    skip X's in end → next non-X at j",
        "    if one side ran out but not the other: return False",
        "    if start[i] != end[j]: return False",
        '    if start[i] == "L" and i < j: return False',
        '    if start[i] == "R" and i > j: return False',
        "    i += 1; j += 1",
        "return True",
      ],
      code: `def can_transform(start, end):
    if start.count('X') != end.count('X'):
        return False
    i = j = 0
    while i < len(start) and j < len(end):
        while i < len(start) and start[i] == 'X':
            i += 1
        while j < len(end) and end[j] == 'X':
            j += 1
        if (i < len(start)) != (j < len(end)):
            return False
        if i < len(start):
            c = start[i]
            if c != end[j] or (c == 'L' and i < j) or (c == 'R' and i > j):
                return False
        i += 1
        j += 1
    return True`,
      steps: [
        {
          title: "Two pointers, skipping X's",
          body:
            "Same logic as the lists, but positions are found on the fly: `i` walks `start`, `j` walks `end`, and both skip over X's. Whatever non-X characters they land on are the next pair.\n\nCount X's first: 4 = 4, so the search is possible.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "start",
              chars: true,
              values: ["R", "X", "X", "L", "R", "X", "R", "X", "L"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "end",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "L", "X"],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "X in start", value: "4" },
                { name: "X in end", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Skip the leading X: j = 0 → 1",
          body:
            "`start[0] = R` is not an X, so `i` stays at 0. In `end`, index 0 is `X`, so `j` advances once and lands on `R` at 1.\n\nNow both pointers sit on non-X characters - a real pair.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "start",
              chars: true,
              values: ["R", "X", "X", "L", "R", "X", "R", "X", "L"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "end",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "L", "X"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pair 1: R at 0 ↔ R at 1",
          body:
            "Compare the letters: `R` = `R` ✓. `R` only moves right, so its end position must be at or after its start position.\n\n0 ≤ 1 ✓ - this pair is fine.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "start",
              chars: true,
              values: ["R", "X", "X", "L", "R", "X", "R", "X", "L"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "end",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "L", "X"],
              states: { 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "R moves right",
              left: "i = 0",
              op: "≤",
              right: "j = 1",
              result: "✓",
              verdict: "match",
              verdictText: "R can travel from 0 to 1",
            },
          ],
        },
        {
          title: "Pair 2: L at 3 ↔ L at 2",
          body:
            "Advance to `i = 1, j = 2`. `start[1]` and `start[2]` are X's, so `i` skips to 3; `end[2] = L` stays. Pair: `L` at 3 vs `L` at 2.\n\n`L` only moves left: 3 ≥ 2 ✓.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "start",
              chars: true,
              values: ["R", "X", "X", "L", "R", "X", "R", "X", "L"],
              states: { 1: "muted", 2: "muted", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "end",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "L", "X"],
              states: { 2: "compare" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "L moves left",
              left: "i = 3",
              op: "≥",
              right: "j = 2",
              result: "✓",
              verdict: "match",
              verdictText: "L can travel from 3 to 2",
            },
          ],
        },
        {
          title: "Pair 3: R at 4 ↔ R at 5",
          body:
            "Advance to `i = 4, j = 3`. Both `end[3]` and `end[4]` are X's, so `j` skips to 5. Pair: `R` at 4 vs `R` at 5.\n\n4 ≤ 5 ✓ - another R moving right.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "start",
              chars: true,
              values: ["R", "X", "X", "L", "R", "X", "R", "X", "L"],
              states: { 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "end",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "L", "X"],
              states: { 3: "muted", 4: "muted", 5: "compare" },
              pointers: [{ name: "j", index: 5, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "R moves right",
              left: "i = 4",
              op: "≤",
              right: "j = 5",
              result: "✓",
              verdict: "match",
              verdictText: "R can travel from 4 to 5",
            },
          ],
        },
        {
          title: "Pair 4: R at 6 ↔ R at 6",
          body:
            "Advance to `i = 5, j = 6`. `start[5]` is an X so `i` skips to 6; `end[6] = R`. Pair: `R` at 6 vs `R` at 6.\n\n6 ≤ 6 ✓ - this R does not move at all.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "start",
              chars: true,
              values: ["R", "X", "X", "L", "R", "X", "R", "X", "L"],
              states: { 5: "muted", 6: "compare" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "array",
              label: "end",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "L", "X"],
              states: { 6: "compare" },
              pointers: [{ name: "j", index: 6, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "R moves right",
              left: "i = 6",
              op: "≤",
              right: "j = 6",
              result: "✓",
              verdict: "match",
              verdictText: "R stays put",
            },
          ],
        },
        {
          title: "Pair 5: L at 8 ↔ L at 7",
          body:
            "Advance to `i = 7, j = 7`. `start[7]` is an X so `i` skips to 8; `end[7] = L`. Pair: `L` at 8 vs `L` at 7.\n\n8 ≥ 7 ✓ - the L moves one cell left.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "start",
              chars: true,
              values: ["R", "X", "X", "L", "R", "X", "R", "X", "L"],
              states: { 7: "muted", 8: "compare" },
              pointers: [{ name: "i", index: 8 }],
            },
            {
              kind: "array",
              label: "end",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "L", "X"],
              states: { 7: "compare" },
              pointers: [{ name: "j", index: 7, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "L moves left",
              left: "i = 8",
              op: "≥",
              right: "j = 7",
              result: "✓",
              verdict: "match",
              verdictText: "L can travel from 8 to 7",
            },
          ],
        },
        {
          title: "Pointers run out → True",
          body:
            "After the last pair, `i = 9` and `j = 8`. `i` has reached the end of `start`, so the while loop stops.\n\nNo pair ever failed, so the answer is `True` - and each string was walked once with O(1) extra space.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "start",
              chars: true,
              values: ["R", "X", "X", "L", "R", "X", "R", "X", "L"],
              states: { 0: "found", 3: "found", 4: "found", 6: "found", 8: "found" },
            },
            {
              kind: "array",
              label: "end",
              chars: true,
              values: ["X", "R", "L", "X", "X", "R", "R", "L", "X"],
              states: { 1: "found", 2: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
