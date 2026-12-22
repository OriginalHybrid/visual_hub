import type { Lesson } from "../../lib/types";

export const shuffleString: Lesson = {
  question: 1528,
  statement:
    "You are given a string `s` and an integer array `indices` of the same length. The string is shuffled so that the character at `s[i]` moves to position `indices[i]`. Return the shuffled string.",
  example: {
    input: 's = "codeleet", indices = [4,5,6,7,0,2,1,3]',
    output: '"leetcode"',
    explanation:
      "s[0]='c' goes to 4, s[1]='o' to 5, s[4]='l' to 0, s[6]='e' to 1 ... reading positions 0-7 spells \"leetcode\".",
  },
  tags: ["Array", "String"],
  approaches: [
    {
      id: "scan-for-each-position",
      name: "Scan for each position",
      tagline: "For every output position, search indices for the character that belongs there.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        'result = ""',
        "for pos in range(n):",
        "    for i in range(n):",
        "        if indices[i] == pos:",
        "            result += s[i]",
        "return result",
      ],
      code: `def restore_string(s, indices):
    result = ""
    for pos in range(len(s)):
        for i in range(len(s)):
            if indices[i] == pos:
                result += s[i]
    return result`,
      steps: [
        {
          title: "pos = 0: hunt for its character",
          body:
            "The answer is built left to right. Position 0 is empty, so scan `indices` from `i = 0`, looking for the entry equal to `pos = 0`.\n\nThe cell that matches tells us which character of `s` belongs at this position.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "o", "d", "e", "l", "e", "e", "t"] },
            { kind: "array", label: "indices", values: [4, 5, 6, 7, 0, 2, 1, 3], pointers: [{ name: "i", index: 0 }] },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "active" },
              caption: "· = empty slot",
            },
          ],
        },
        {
          title: "i = 0..3: no match",
          body:
            "`indices[0..3]` are 4, 5, 6, 7 - none of them equals 0, so the `if` is False each time and `i` keeps advancing.\n\nEvery checked cell is greyed out.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "o", "d", "e", "l", "e", "e", "t"] },
            {
              kind: "array",
              label: "indices",
              values: [4, 5, 6, 7, 0, 2, 1, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "i = 4 matches → append 'l'",
          body:
            "`indices[4] = 0` equals `pos`, so `result += s[4]` appends `'l'`.\n\nPosition 0 is filled and the inner scan stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "o", "d", "e", "l", "e", "e", "t"], states: { 4: "found" } },
            {
              kind: "array",
              label: "indices",
              values: [4, 5, 6, 7, 0, 2, 1, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "pos = 1 → 'e' from i = 6",
          body:
            "Move to position 1 and rescan from the top. `indices[6] = 1`, so the character is `s[6] = 'e'`.\n\nOn this pass cells 0-5 were all rejected first.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "o", "d", "e", "l", "e", "e", "t"], states: { 4: "visited", 6: "found" } },
            {
              kind: "array",
              label: "indices",
              values: [4, 5, 6, 7, 0, 2, 1, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "found" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "·", "·", "·", "·", "·", "·"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "pos = 2, 3 → 'e', 't'",
          body:
            "The same scan gives `indices[5] = 2` → `s[5] = 'e'`, then `indices[7] = 3` → `s[7] = 't'`.\n\nResult so far: `leet`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "o", "d", "e", "l", "e", "e", "t"], states: { 5: "found", 7: "found" } },
            {
              kind: "array",
              label: "indices",
              values: [4, 5, 6, 7, 0, 2, 1, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "found", 6: "out", 7: "found" },
              pointers: [
                { name: "pos 2", index: 5 },
                { name: "pos 3", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "t", "·", "·", "·", "·"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Fill positions 4-7",
          body:
            "The last four positions use the remaining indices: pos 4 → `s[0] = 'c'`, pos 5 → `s[1] = 'o'`, pos 6 → `s[2] = 'd'`, pos 7 → `s[3] = 'e'`.\n\nEvery position needed its own full scan of `indices`.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The cost",
            text: "n positions × n comparisons = n² checks. For n = 1000 that is a million comparisons for a task that needs a thousand.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "o", "d", "e", "l", "e", "e", "t"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            {
              kind: "array",
              label: "indices",
              values: [4, 5, 6, 7, 0, 2, 1, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
          ],
        },
        {
          title: "Return “leetcode”",
          body:
            "The outer loop ends after pos 7 and `result` is returned.\n\nCorrect, but O(n²) - the next approach places each character in one step.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: '"leetcode"', sub: "positions 0-7 filled one by one" },
          ],
        },
      ],
    },
    {
      id: "place-directly",
      name: "Place each character directly",
      tagline: "One pass: drop every character straight into its destination slot.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = [empty] * n",
        "for i, ch in enumerate(s):",
        "    result[indices[i]] = ch",
        'return "".join(result)',
      ],
      code: `def restore_string(s, indices):
    result = [""] * len(s)
    for i, ch in enumerate(s):
        result[indices[i]] = ch
    return "".join(result)`,
      steps: [
        {
          title: "Allocate eight empty slots",
          body:
            "Read `indices` as a forwarding address: `s[i]` belongs exactly at `result[indices[i]]`.\n\nInstead of searching, create a list of `n` empty slots - `·` in the picture - ready to receive characters.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "o", "d", "e", "l", "e", "e", "t"] },
            { kind: "array", label: "indices", values: [4, 5, 6, 7, 0, 2, 1, 3] },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["·", "·", "·", "·", "·", "·", "·", "·"],
              caption: "· = empty slot",
            },
          ],
        },
        {
          title: "i = 0: 'c' → slot 4",
          body:
            "`indices[0] = 4`, so `s[0] = 'c'` is written into `result[4]`.\n\nSlot 4 lights up as it fills.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "o", "d", "e", "l", "e", "e", "t"], states: { 0: "active" } },
            { kind: "array", label: "indices", values: [4, 5, 6, 7, 0, 2, 1, 3], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["·", "·", "·", "·", "c", "·", "·", "·"],
              states: { 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "ch", value: "'c'" },
                { name: "dest", value: "indices[0] = 4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1, 2: 'o' → 5, 'd' → 6",
          body:
            "`indices[1] = 5` puts `'o'` at slot 5, and `indices[2] = 6` puts `'d'` at slot 6.\n\nNo searching at all - each character knows its address.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "o", "d", "e", "l", "e", "e", "t"], states: { 0: "visited", 1: "active", 2: "active" } },
            { kind: "array", label: "indices", values: [4, 5, 6, 7, 0, 2, 1, 3], states: { 0: "visited", 1: "active", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["·", "·", "·", "·", "c", "o", "d", "·"],
              states: { 4: "found", 5: "active", 6: "active" },
            },
          ],
        },
        {
          title: "i = 3, 4: 'e' → 7, 'l' → 0",
          body:
            "`'e'` lands in slot 7 and `'l'` jumps back to slot 0.\n\nFive characters placed - five of the eight slots are filled.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "o", "d", "e", "l", "e", "e", "t"], states: { 1: "visited", 2: "visited", 3: "active", 4: "active" } },
            { kind: "array", label: "indices", values: [4, 5, 6, 7, 0, 2, 1, 3], states: { 1: "visited", 2: "visited", 3: "active", 4: "active" }, pointers: [{ name: "i", index: 4 }] },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "·", "·", "·", "c", "o", "d", "e"],
              states: { 0: "active", 4: "found", 5: "found", 6: "found", 7: "active" },
            },
          ],
        },
        {
          title: "i = 5, 6: two more 'e's",
          body:
            "`indices[5] = 2` puts `'e'` at slot 2 and `indices[6] = 1` puts `'e'` at slot 1.\n\nOnly slot 3 is still empty.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "o", "d", "e", "l", "e", "e", "t"], states: { 3: "visited", 4: "visited", 5: "active", 6: "active" } },
            { kind: "array", label: "indices", values: [4, 5, 6, 7, 0, 2, 1, 3], states: { 3: "visited", 4: "visited", 5: "active", 6: "active" }, pointers: [{ name: "i", index: 6 }] },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "·", "c", "o", "d", "e"],
              states: { 0: "found", 1: "active", 2: "active", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
          ],
        },
        {
          title: "i = 7: 't' → slot 3",
          body:
            "The last character `'t'` goes to slot 3 - the final gap.\n\nEvery slot is now filled exactly once.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "o", "d", "e", "l", "e", "e", "t"], states: { 7: "active" } },
            { kind: "array", label: "indices", values: [4, 5, 6, 7, 0, 2, 1, 3], states: { 7: "active" }, pointers: [{ name: "i", index: 7 }] },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
          ],
        },
        {
          title: "Join → “leetcode”",
          body:
            "`\"\".join(result)` glues the slots in order: `l e e t c o d e` → `leetcode`.\n\nEach character was placed once, so the loop is O(n) time; the result list costs O(n) space.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: '"leetcode"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "in-place-cycles",
      name: "In-place cycles",
      tagline: "Follow where each character must go and swap it home - no second array.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = list(s)",
        "for i in range(n):",
        "    while indices[i] != i:",
        "        j = indices[i]",
        "        swap result[i], result[j]",
        "        swap indices[i], indices[j]",
        'return "".join(result)',
      ],
      code: `def restore_string(s, indices):
    result = list(s)
    for i in range(len(result)):
        while indices[i] != i:
            j = indices[i]
            result[i], result[j] = result[j], result[i]
            indices[i], indices[j] = indices[j], indices[i]
    return "".join(result)`,
      steps: [
        {
          title: "Destination labels travel with the characters",
          body:
            "`result` starts as a copy of `s`, and `indices` travels with it: **the destination of the character in cell k is `indices[k]`**.\n\nA cell is finished when `indices[k] == k` - the character sitting there already belongs there. `i` walks left to right looking for unfinished cells.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "o", "d", "e", "l", "e", "e", "t"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "indices (destination of each cell)",
              values: [4, 5, 6, 7, 0, 2, 1, 3],
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "i = 0: 4 ≠ 0 → j = 4",
          body:
            "`indices[0] = 4`, so the character in cell 0 belongs at position 4. The connector points from the cell to its destination.\n\nSet `j = 4`: cells 0 and 4 are about to swap.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "o", "d", "e", "l", "e", "e", "t"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 4, label: "j = indices[0]", tone: "amber" }],
            },
            {
              kind: "array",
              label: "indices",
              values: [4, 5, 6, 7, 0, 2, 1, 3],
              states: { 0: "active", 4: "compare" },
            },
            { kind: "calc", label: "while condition", left: "4", op: "≠", right: "0", result: "True" },
          ],
        },
        {
          title: "Swap 0 ↔ 4: 'l' comes home",
          body:
            "Swapping the characters puts `'l'` at 0 and `'c'` at 4. Swapping the destination labels too keeps the invariant: each cell again stores the right destination for the character it holds.\n\n`indices[0]` is now 0, so the while loop exits for `i = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "o", "d", "e", "c", "e", "e", "t"],
              states: { 0: "found", 4: "found" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 4, label: "swapped", tone: "mint" }],
            },
            {
              kind: "array",
              label: "indices",
              values: [0, 5, 6, 7, 4, 2, 1, 3],
              states: { 0: "found", 4: "found" },
            },
          ],
        },
        {
          title: "i = 1: 5 ≠ 1 → j = 5",
          body:
            "Cell 0 is done, so `i` moves on. `indices[1] = 5` → the character in cell 1 belongs at 5.\n\nSet `j = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "o", "d", "e", "c", "e", "e", "t"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 5, label: "j = indices[1]", tone: "amber" }],
            },
            {
              kind: "array",
              label: "indices",
              values: [0, 5, 6, 7, 4, 2, 1, 3],
              states: { 0: "found", 1: "active", 5: "compare" },
            },
            { kind: "calc", label: "while condition", left: "5", op: "≠", right: "1", result: "True" },
          ],
        },
        {
          title: "Swap 1 ↔ 5: not home yet",
          body:
            "`'e'` moves from cell 5 to cell 1, and `'o'` travels to 5.\n\nBut `indices[1]` is now 2, not 1 - the character in cell 1 still belongs somewhere else, so the while loop continues with `j = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "d", "e", "c", "o", "e", "t"],
              states: { 0: "found", 1: "active", 5: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "indices",
              values: [0, 2, 6, 7, 4, 5, 1, 3],
              states: { 0: "found", 1: "active", 5: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "indices[1]", value: "2 → keep going", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Swap 1 ↔ 2",
          body:
            "Following the chain: `indices[1] = 2`, so swap cells 1 and 2.\n\nNow `indices[1] = 6` - still not 1, so the walk continues.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "d", "e", "e", "c", "o", "e", "t"],
              states: { 0: "found", 1: "active", 2: "active", 5: "found" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "swapped", tone: "mint" }],
            },
            {
              kind: "array",
              label: "indices",
              values: [0, 6, 2, 7, 4, 5, 1, 3],
              states: { 0: "found", 1: "active", 2: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Swap 1 ↔ 6: cycle closed",
          body:
            "`indices[1] = 6`, so swap cells 1 and 6. Afterwards `indices[1] = 1`: the 4-cycle 1 → 5 → 2 → 6 → 1 is closed.\n\nCell 2 was fixed along the way, which is why `i = 2` will skip it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "e", "c", "o", "d", "t"],
              states: { 0: "found", 1: "found", 2: "found", 5: "found", 6: "found" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 6, label: "swapped", tone: "mint" }],
            },
            {
              kind: "array",
              label: "indices",
              values: [0, 1, 2, 7, 4, 5, 6, 3],
              states: { 0: "found", 1: "found", 2: "found", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "calc", label: "while condition", left: "1", op: "≠", right: "1", result: "False", verdictText: "cell 1 is home" },
          ],
        },
        {
          title: "i = 3: swap 3 ↔ 7",
          body:
            "Cell 2 already had `indices[2] == 2`, so it is skipped. Cell 3 is not home: `indices[3] = 7` → swap → `indices[3] = 3` immediately.\n\nEvery label now equals its index.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "indices",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
          ],
        },
        {
          title: "Join → “leetcode”",
          body:
            "`\"\".join(result)` gives `leetcode`.\n\nEvery cell was visited once and all swaps happened inside the same list, so this is O(n) time with **O(1) extra space** beyond the output - the indices array doubles as the visited marker.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: '"leetcode"', sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
