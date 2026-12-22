import type { Lesson } from "../../lib/types";

export const longestNiceSubstring: Lesson = {
  question: 1763,
  statement:
    "A string is **nice** if, for every letter it contains, both its uppercase and lowercase forms appear. Given `s`, return the longest nice substring of `s` - the first one on ties - or `\"\"` if there is none.",
  example: {
    input: 's = "YazaAay"',
    output: '"aAa"',
    explanation: "The substring aAa contains both 'a' and 'A', and no longer substring of YazaAay is nice.",
  },
  tags: ["String", "Divide and Conquer", "Sliding Window"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Try every substring and ask a set whether it is nice.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "for i in range(n):",
        "    for j in range(i + 1, n + 1):",
        "        sub = s[i:j]",
        "        if every char of sub has its other case in sub:",
        "            if len(sub) > len(best): best = sub",
        "return best",
      ],
      code: `def longest_nice_substring(s):
    best = ""
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            sub = s[i:j]
            chars = set(sub)
            if all(c.swapcase() in chars for c in chars):
                if len(sub) > len(best):
                    best = sub
    return best`,
      steps: [
        {
          title: "Try every substring",
          body:
            "A window `s[i:j]` is nice when each character in it also has its opposite case inside it. The plan is literal: every start `i`, every end `j`, test the window, keep the longest.\n\nOnly a **strictly** longer window replaces `best`, so ties keep the earlier substring. With `n = 7` there are 7·8/2 = 28 windows to test.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: '""' },
                { name: "n", value: "7" },
                { name: "windows", value: "28" },
              ],
            },
          ],
        },
        {
          title: 'i = 0, j = 1 · window "Y"',
          body:
            'The first window is the single character `"Y"`. Its set is `{Y}`.\n\n`Y` needs a `y`, and there is none in the window - rejected. No one-character window can ever be nice: a letter never equals its own other case.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              window: { from: 0, to: 0 },
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "set(sub)",
              entries: [{ key: "Y", value: "needs y", state: "active" }],
            },
          ],
        },
        {
          title: "Grow to the full string",
          body:
            'Keep `i = 0` and slide `j` to the end: the window is `"YazaAay"` with set `{Y, a, z, A, y}`.\n\n`Y/y` and `a/A` pair up, but `z` has no `Z` partner, so the check fails. Any window containing index 2 fails the same way - there is no uppercase `Z` anywhere in `s`.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              window: { from: 0, to: 6 },
              states: { 0: "active", 2: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "set(sub)",
              entries: [
                { key: "Y", value: "paired with y", state: "found" },
                { key: "a", value: "paired with A", state: "found" },
                { key: "z", value: "no Z inside", state: "muted" },
                { key: "A", value: "paired with a", state: "found" },
                { key: "y", value: "paired with Y", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · still stuck on z",
          body:
            'Shift the start: `"azaAay"` still contains `z`, so it is rejected too.\n\nStarts 1 and 2 both keep index 2 inside any window of length at least 2, so we can skip straight to `i = 3`.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              window: { from: 1, to: 6 },
              states: { 2: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "set(sub)", entries: [{ key: "z", value: "still no Z", state: "muted" }] },
          ],
        },
        {
          title: 'i = 3 · window "a"',
          body:
            'Now `i = 3`: the single character `"a"` needs an `A`. None inside yet - rejected.\n\nThe next windows finally pair letters up.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              window: { from: 3, to: 3 },
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "hash", label: "set(sub)", entries: [{ key: "a", value: "no A yet", state: "active" }] },
          ],
        },
        {
          title: '"aA" is nice → best = "aA"',
          body:
            'Grow `j` to 5: `"aA"` contains both the lowercase and the uppercase `a`, so the niceness test passes.\n\nLength 2 beats the empty `best`, so we save it.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              window: { from: 3, to: 4 },
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "set(sub)",
              entries: [
                { key: "a", value: "paired with A", state: "found" },
                { key: "A", value: "paired with a", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: '"aA"', state: "new" }] },
          ],
        },
        {
          title: '"aAa" is even longer',
          body:
            'One more character: `"aAa"`. The set is still just `{a, A}`, so it is nice again - and length 3 beats 2.\n\n`best` becomes `"aAa"`.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              window: { from: 3, to: 5 },
              states: { 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "best", value: '"aAa"', state: "new" }] },
          ],
        },
        {
          title: '"aAay" breaks the niceness',
          body:
            'Add the final `y`: the window now contains `y` but no `Y` - rejected.\n\nThis is why we cannot stop at the first nice window: extending can add a letter whose partner is missing.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              window: { from: 3, to: 6 },
              states: { 3: "found", 4: "found", 5: "found", 6: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "hash", label: "set(sub)", entries: [{ key: "y", value: "no Y inside", state: "muted" }] },
            { kind: "vars", items: [{ name: "best", value: '"aAa"' }] },
          ],
        },
        {
          title: "Return the best",
          body:
            'From `i = 4` on, at most 3 characters remain - never more than `best` - so no later window can win. Return `"aAa"`.\n\nIn the worst case all 28 windows are tested, each check costing O(n): that is the O(n³) price of re-checking every window from scratch.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found", 5: "found", 6: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: '"aAa"',
              sub: "length 3 · the earliest longest nice substring",
            },
          ],
        },
      ],
    },
    {
      id: "case-bitmasks",
      name: "Case bitmasks",
      tagline: "Keep two 26-bit masks per window: a window is nice exactly when they are equal.",
      time: "O(n²)",
      space: "O(1) extra",
      pseudocode: [
        "best = \"\"",
        "for i in range(n):",
        "    upper = lower = 0",
        "    for j in range(i, n):",
        "        set the bit of s[j] in upper or lower",
        "        if upper == lower and j - i + 1 > len(best):",
        "            best = s[i:j + 1]",
        "return best",
      ],
      code: `def longest_nice_substring(s):
    best = ""
    for i in range(len(s)):
        upper = lower = 0
        for j in range(i, len(s)):
            bit = 1 << (ord(s[j].lower()) - ord('a'))
            if s[j].isupper():
                upper |= bit
            else:
                lower |= bit
            if upper == lower and j - i + 1 > len(best):
                best = s[i:j + 1]
    return best`,
      steps: [
        {
          title: "Two masks instead of a set",
          body:
            "For each window keep two 26-bit masks: `lower` for lowercase letters seen, `upper` for uppercase ones.\n\nA window is nice exactly when the masks are **equal** - every letter is either in both masks or in neither. Extending the window by one character flips a single bit.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "upper mask", value: "∅" },
                { name: "lower mask", value: "∅" },
                { name: "best", value: '""' },
              ],
            },
          ],
        },
        {
          title: "i = 0 · no window matches",
          body:
            "Extend from `i = 0` to the end: `Y` and `A` set bits in `upper`, while `a`, `z`, `y` only set bits in `lower`.\n\nAt `j = 6` the masks are `{A, Y}` vs `{a, z, y}` - and they are never equal at any `j`, so no window starting at 0 is nice.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              window: { from: 0, to: 6 },
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "upper mask", value: "{A, Y}" },
                { name: "lower mask", value: "{a, z, y}", state: "active" },
                { name: "best", value: '""' },
              ],
            },
          ],
        },
        {
          title: "Skip to i = 3",
          body:
            "Starts 1 and 2 still include `z`, whose bit can never appear in `upper` (there is no `Z`). Those windows can never match, so jump to `i = 3`.\n\n`best` is still empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              states: { 2: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "best", value: '""' }] },
          ],
        },
        {
          title: 'i = 3, j = 3 · "a"',
          body:
            "Reset the masks and add `a`: `lower = {a}` but `upper = ∅`.\n\nNot equal - a lowercase letter without its uppercase partner.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              window: { from: 3, to: 3 },
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "upper mask", value: "∅" },
                { name: "lower mask", value: "{a}" },
              ],
            },
          ],
        },
        {
          title: '"aA" → the masks match',
          body:
            'Add `A`: now `upper = {a}` and `lower = {a}` - equal! The window is nice.\n\nLength 2 > 0, so `best = "aA"`.',
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              window: { from: 3, to: 4 },
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "upper mask", value: "{a}", state: "found" },
                { name: "lower mask", value: "{a}", state: "found" },
                { name: "best", value: '"aA"', state: "new" },
              ],
            },
          ],
        },
        {
          title: '"aAa" → still matching',
          body:
            "Add another `a`: the bit is already set in `lower`, so nothing changes - the masks stay equal.\n\nLength 3 > 2, so `best` becomes `\"aAa\"`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              window: { from: 3, to: 5 },
              states: { 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "upper mask", value: "{a}" },
                { name: "lower mask", value: "{a}" },
                { name: "best", value: '"aAa"', state: "new" },
              ],
            },
          ],
        },
        {
          title: '"aAay" → y breaks the match',
          body:
            "Add `y`: `lower` becomes `{a, y}` while `upper` stays `{a}`.\n\nMismatch - the window is no longer nice, even though it was nice one step ago.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              window: { from: 3, to: 6 },
              states: { 3: "found", 4: "found", 5: "found", 6: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "upper mask", value: "{a}" },
                { name: "lower mask", value: "{a, y}", state: "active" },
                { name: "best", value: '"aAa"' },
              ],
            },
          ],
        },
        {
          title: "Return the best",
          body:
            'Later starts have at most 3 characters available, and a window must be **strictly** longer than 3 to replace `best`. Return `"aAa"`.\n\nEach start extends its window once, so there are O(n²) bit updates in total - with only two integers of extra state.',
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found", 5: "found", 6: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: '"aAa"',
              sub: "guaranteed O(n²) · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "divide-on-bad",
      name: "Divide on bad characters",
      tagline: "A letter with no opposite case can never be in a nice substring - split around it and recurse.",
      time: "O(n²) worst case",
      space: "O(n) recursion",
      pseudocode: [
        "if len(s) < 2: return \"\"",
        "chars = set of letters in s",
        "for i, c in enumerate(s):",
        "    if c.swapcase() not in chars:",
        "        left = solve(s[:i])",
        "        right = solve(s[i + 1:])",
        "        return the longer of left and right (left on ties)",
        "return s    # every letter has its pair",
      ],
      code: `def longest_nice_substring(s):
    if len(s) < 2:
        return ""
    chars = set(s)
    for i, c in enumerate(s):
        if c.swapcase() not in chars:
            left = longest_nice_substring(s[:i])
            right = longest_nice_substring(s[i + 1:])
            return left if len(left) >= len(right) else right
    return s`,
      steps: [
        {
          title: "A bad character splits the string",
          body:
            "Scan `s` keeping the set of letters. If the scan finds no bad letter, every letter has its opposite case and the whole string is nice - return it.\n\nThe moment a letter `c` has no `c.swapcase()` anywhere, **no** nice substring can contain `c`: solve the left and right pieces separately and keep the longer.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve", args: '"YazaAay"', state: "active" }],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "z is bad at index 2",
          body:
            "The set is `{Y, a, z, A, y}`. `Y` has `y`, `a` has `A`... but `z` has no `Z` in the whole string.\n\nSplit around index 2: solve `\"Ya\"` and solve `\"aAay\"`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve", args: '"YazaAay"', state: "active" }],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["Y", "a", "z", "a", "A", "a", "y"],
              states: { 2: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "split char", value: "z" }, { name: "pieces", value: '"Ya" · "aAay"' }] },
          ],
        },
        {
          title: 'Left piece "Ya" · Y is bad',
          body:
            'In `"Ya"` the set is `{Y, a}`. `Y` needs a `y` - missing - so split around index 0 into `""` and `"a"`.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: '"Ya"', state: "active" },
                { name: "solve", args: '"YazaAay"', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "piece",
              chars: true,
              values: ["Y", "a"],
              indexLabels: [0, 1],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "Pieces shorter than 2 return empty",
          body:
            'Both pieces have length < 2, so the base case returns `""` for each. The longer of `""` and `""` is `""` - `"Ya"` contributes nothing.',
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: '"Ya"', state: "returning" },
                { name: "solve", args: '"YazaAay"', state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: 'solve("Ya")', value: '""', state: "muted" }] },
          ],
        },
        {
          title: 'Right piece "aAay" · y is bad',
          body:
            'Set `{a, A, y}`: `a` and `A` pair up, but `y` does not (`Y` is not inside this piece).\n\nSplit around the final index: solve `"aAa"` and solve `""`.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: '"aAay"', state: "active" },
                { name: "solve", args: '"YazaAay"', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "piece",
              chars: true,
              values: ["a", "A", "a", "y"],
              indexLabels: [3, 4, 5, 6],
              states: { 3: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: '"aAa" is entirely nice',
          body:
            'Every letter in `"aAa"` has its other case, so the scan finishes without a split and the whole piece is returned.\n\nNo work is wasted on characters that could never be part of a nice substring.',
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: '"aAa"', state: "returning" },
                { name: "solve", args: '"aAay"', state: "waiting" },
                { name: "solve", args: '"YazaAay"', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "piece",
              chars: true,
              values: ["a", "A", "a"],
              indexLabels: [3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: 'Max at "aAay": "aAa" vs ""',
          body:
            'The empty piece returns `""`; the left piece returned `"aAa"`. Take the longer: `"aAa"`.',
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: '"aAay"', state: "returning" },
                { name: "solve", args: '"YazaAay"', state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: '"aAa"', state: "found" },
                { name: "right", value: '""', state: "muted" },
                { name: "kept", value: '"aAa"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root: max of the two sides",
          body:
            'Left side gave `""`, right side gave `"aAa"` - return `"aAa"`.\n\nEach level only scans its own piece, so the work per level is O(n); with one bad character removed at a time the worst case is O(n²).',
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve", args: '"YazaAay"', state: "returning" }],
            },
            {
              kind: "answer",
              label: "return",
              value: '"aAa"',
              sub: "found by pruning around z and y",
            },
          ],
        },
      ],
    },
  ],
};
