import type { Lesson } from "../../lib/types";

export const flipGame: Lesson = {
  question: 293,
  statement:
    "You are given a string `currentState` made of `'+'` and `'-'`. In one move you may flip two adjacent `'+'` into `'--'`. Return every possible state after exactly one move, in left-to-right order of the flipped pair. If no move exists, return an empty list.",
  example: {
    input: 'currentState = "++++"',
    output: '["--++","+--+","++--"]',
    explanation: "The three adjacent pairs (0,1), (1,2) and (2,3) are all ++, each producing one flip.",
  },
  tags: ["String", "Enumeration"],
  approaches: [
    {
      id: "every-pair",
      name: "Check every pair",
      tagline: "For each index, test the two characters and rebuild the string when both are +.",
      time: "O(n²)",
      space: "O(n²) for the results",
      pseudocode: [
        "def next_states(s):",
        "    res = []",
        "    for i in 0..n-2:",
        "        if s[i] == '+' and s[i+1] == '+':",
        "            res.append(s[:i] + '--' + s[i+2:])",
        "    return res",
      ],
      code: `def next_states(s):
    res = []
    for i in range(len(s) - 1):
        if s[i] == '+' and s[i + 1] == '+':
            res.append(s[:i] + '--' + s[i + 2:])
    return res`,
      steps: [
        {
          title: "i = 0: check s[0] and s[1]",
          body:
            "A move needs **two adjacent** `'+'`. Start at the left: `s[0]` and `s[1]` are both `+`, so this pair qualifies.\n\nThe two cells are highlighted - this check happens before anything is flipped.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "'+'" },
                { name: "s[i+1]", value: "'+'" },
              ],
            },
          ],
        },
        {
          title: "Flip → --++",
          body:
            "Replace the two characters with `'-'`: `s[:0] + '--' + s[2:]` = `\"--++\"`. Append it to `res`.\n\nThe rest of the string is copied unchanged - the flip only touches i and i+1.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "produced",
              chars: true,
              values: ["-", "-", "+", "+"],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
              caption: "s itself is unchanged - this is a new string",
            },
            { kind: "hash", label: "res", entries: [{ key: "0", value: '"--++"', state: "new" }] },
          ],
        },
        {
          title: "i = 1: check s[1] and s[2]",
          body:
            "Slide to the next index. Both `s[1]` and `s[2]` are `'+'`, so the middle pair also qualifies.\n\nIf either character were `'-'`, this step would simply be skipped.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "res", entries: [{ key: "0", value: '"--++"' }] },
          ],
        },
        {
          title: "Flip → +--+",
          body:
            "`s[:1] + '--' + s[3:]` = `\"+--+\"`. The first `+` is copied over and only indexes 1-2 change.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "produced",
              chars: true,
              values: ["+", "-", "-", "+"],
              states: { 1: "found", 2: "found" },
            },
            {
              kind: "hash",
              label: "res",
              entries: [
                { key: "0", value: '"--++"' },
                { key: "1", value: '"+--+"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: check s[2] and s[3]",
          body: "The last pair in a 4-character string: `s[2]` and `s[3]` are both `'+'`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "res",
              entries: [
                { key: "0", value: '"--++"' },
                { key: "1", value: '"+--+"' },
              ],
            },
          ],
        },
        {
          title: "Flip → ++--",
          body: "`s[:2] + '--' + s[4:]` = `\"++--\"` (`s[4:]` is empty). Three pairs, three results.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "produced",
              chars: true,
              values: ["+", "+", "-", "-"],
              states: { 2: "found", 3: "found" },
            },
            {
              kind: "hash",
              label: "res",
              entries: [
                { key: "0", value: '"--++"' },
                { key: "1", value: '"+--+"' },
                { key: "2", value: '"++--"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: no pair left",
          body:
            "The loop runs while `i < len(s) - 1 = 3`, so `i = 3` is never visited: there is no `s[4]` to pair with.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 3: "muted" },
              caption: "i only reaches len(s) - 2 = 2",
            },
          ],
        },
        {
          title: "Return all three states",
          body:
            "`res` holds every state reachable in one move, in the order the pairs were found. If no pair existed, it would be the empty list.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["--++","+--+","++--"]',
              sub: "one entry per adjacent ++ pair",
            },
          ],
        },
      ],
    },
    {
      id: "flip-in-place",
      name: "Flip in a mutable list",
      tagline: "Work on one list of characters: flip, join a copy, restore - no prefix/suffix slicing.",
      time: "O(n²)",
      space: "O(n²) for the results",
      pseudocode: [
        "def next_states(s):",
        "    chars = list(s)",
        "    res = []",
        "    for i in 0..n-2:",
        "        if chars[i] == chars[i+1] == '+':",
        "            chars[i] = chars[i+1] = '-'",
        "            res.append(''.join(chars))",
        "            chars[i] = chars[i+1] = '+'    # restore",
        "    return res",
      ],
      code: `def next_states(s):
    chars = list(s)
    res = []
    for i in range(len(chars) - 1):
        if chars[i] == chars[i + 1] == '+':
            chars[i] = chars[i + 1] = '-'
            res.append(''.join(chars))
            chars[i] = chars[i + 1] = '+'
    return res`,
      steps: [
        {
          title: "Turn the string into a list",
          body:
            "Python strings are immutable - you cannot change one character in place. `list(s)` gives a mutable list of the same characters, which can be edited and joined back.\n\nThis approach does exactly that: flip two cells, join a copy, restore.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["+", "+", "+", "+"],
              caption: "mutable list of characters",
            },
          ],
        },
        {
          title: "i = 0: chars[0] and chars[1] are +",
          body:
            "`chars[i] == chars[i + 1] == '+'` chains two comparisons: both must hold. Here both are `+`, so the pair can flip.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "chars[i]", value: "'+'" },
                { name: "chars[i+1]", value: "'+'" },
              ],
            },
          ],
        },
        {
          title: "Flip both cells to -",
          body: "The list itself is edited: indexes 0 and 1 become `'-'`. No new string has been created yet.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["-", "-", "+", "+"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "Join a copy → --++",
          body: "`''.join(chars)` reads the whole list once and builds the result string. Append it to `res`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [{ kind: "hash", label: "res", entries: [{ key: "0", value: '"--++"', state: "new" }] }],
        },
        {
          title: "Restore the two + signs",
          body:
            "Put the cells back to `'+'`, otherwise the next iteration would see a corrupted string. The flip is undone; the saved result stays in `res`.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "muted", 1: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "res", entries: [{ key: "0", value: '"--++"' }] },
          ],
        },
        {
          title: "i = 1: flip, join, restore",
          body:
            "The middle pair is `+` again, so flip 1-2, join `\"+--+\"`, then restore. Same three lines, one index later.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars after flip",
              chars: true,
              values: ["+", "-", "-", "+"],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "res",
              entries: [
                { key: "0", value: '"--++"' },
                { key: "1", value: '"+--+"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: flip, join, restore",
          body:
            "The last pair gives `\"++--\"`. After restoring, `chars` is `++++` again - at most two cells ever differ from the input.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars after flip",
              chars: true,
              values: ["+", "+", "-", "-"],
              states: { 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "res",
              entries: [
                { key: "0", value: '"--++"' },
                { key: "1", value: '"+--+"' },
                { key: "2", value: '"++--"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return res",
          body:
            "The same three strings as the slicing version, but only one full copy is built per result instead of two substrings plus a concatenation.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["--++","+--+","++--"]',
              sub: "list(s) → flip → join → restore",
            },
          ],
        },
      ],
    },
    {
      id: "run-jump",
      name: "Jump over runs of +",
      tagline: "Find each maximal run of + once: a run of length c produces c - 1 flips, with no re-checking.",
      time: "O(n·(c+1))",
      space: "O(n²) for the results",
      pseudocode: [
        "def next_states(s):",
        "    res = []",
        "    i, n = 0, len(s) - 1",
        "    while i < n:",
        "        if s[i] == '+':",
        "            while i < n and s[i+1] == '+':",
        "                res.append(s[:i] + '--' + s[i+2:])",
        "                i += 1",
        "        i += 1",
        "    return res",
      ],
      code: `def next_states(s):
    res = []
    i, n = 0, len(s) - 1
    while i < n:
        if s[i] == '+':
            while i < n and s[i + 1] == '+':
                res.append(s[:i] + '--' + s[i + 2:])
                i += 1
        i += 1
    return res`,
      steps: [
        {
          title: "i = 0, n = 3: s[0] is + → enter the run",
          body:
            "The outer loop walks i once. When `s[i]` is `'+'`, the inner loop consumes the whole run of `+` starting there - every adjacent pair inside the run is handled in one pass.\n\n`n = len(s) - 1 = 3` is the last index a pair can start at.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "s[1] is + → flip at 0",
          body:
            "Inner condition: `i < n and s[i + 1] == '+'`. With `i = 0`, `s[1] = '+'` - true. Emit `s[:0] + '--' + s[2:]` = `\"--++\"`, then `i += 1` inside the run.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "res", entries: [{ key: "0", value: '"--++"', state: "new" }] },
          ],
        },
        {
          title: "s[2] is + → flip at 1",
          body:
            "`i` is now 1 and `s[2] = '+'`, so the run continues: emit `\"+--+\"` and advance to 2.\n\nThe pair check is never repeated for the same two cells.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "res",
              entries: [
                { key: "0", value: '"--++"' },
                { key: "1", value: '"+--+"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "s[3] is + → flip at 2",
          body:
            "`i = 2`, `s[3] = '+'`: emit `\"++--\"` and advance to 3. A run of four pluses has produced exactly 4 - 1 = 3 flips.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "res",
              entries: [
                { key: "0", value: '"--++"' },
                { key: "1", value: '"+--+"' },
                { key: "2", value: '"++--"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3 = n: the run ends",
          body:
            "Now `i < n` is false (`3 < 3`), so the inner loop stops - there is no `s[4]`. The outer loop still does its unconditional `i += 1`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 3: "muted" },
              pointers: [{ name: "i", index: 3 }],
              caption: "i == n · no s[i+1] to test",
            },
          ],
        },
        {
          title: "Outer i += 1 → 4, loop ends",
          body: "`i = 4`, and `4 < 3` is false: the scan is finished. Every index was visited once by the outer loop.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "4" },
                { name: "n", value: "3" },
                { name: "while i < n", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return res",
          body:
            "The same three strings, in the same order. For a run of length c the inner loop emits c - 1 results, so the scan is O(n·(c+1)) - much better than O(n²) checks when pluses are sparse, though building each string is still O(n).",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["--++","+--+","++--"]',
              sub: "runs of + give c - 1 flips · O(n²) worst case",
            },
          ],
        },
      ],
    },
  ],
};
